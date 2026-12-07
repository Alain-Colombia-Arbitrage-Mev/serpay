// Pruebas del cobro del listing fee: node --test se-pay-landing-src/cloudflare/test/listing.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hmacSha512Hex, sortKeys, verifyIpn, mapStatus } from '../lib/listing.js';
import { onRequestPost as checkout } from '../functions/api/listing/checkout.js';
import { onRequestPost as ipn } from '../functions/api/nowpayments/ipn.js';
import { onRequestGet as status } from '../functions/api/listing/status.js';

const SECRET = 'test-ipn-secret';
const kvMock = () => { const m = new Map(); return { m, get: async k => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); } }; };
const app = { name: 'Ana', email: 'ana@example.com', phone: '+57 300 123 4567', project: 'Solar', pitch: 'Planta', company: 'Solar SAS', taxid: 'NIT 1', city: 'Neiva', legal: 'Ana', softcap: 500000, hardcap: 1000000 };
const sign = async body => hmacSha512Hex(SECRET, JSON.stringify(sortKeys(body)));
const ipnReq = async (body, sig) => new Request('https://x.test/api/nowpayments/ipn', { method: 'POST', body: JSON.stringify(body), headers: { 'x-nowpayments-sig': sig ?? await sign(body) } });

async function newListing(env) {
  let sent;
  globalThis.fetch = async (url, init) => { sent = { url, body: JSON.parse(init.body), key: init.headers['x-api-key'] }; return new Response(JSON.stringify({ id: 987, invoice_url: 'https://nowpayments.io/payment/?iid=987' }), { status: 200 }); };
  const r = await checkout({ request: new Request('https://site.test/api/listing/checkout', { method: 'POST', body: JSON.stringify(app) }), env });
  return { res: await r.json(), status: r.status, sent };
}

test('la firma IPN ordena las claves, también las anidadas', async () => {
  const body = { b: 1, a: { d: 2, c: 3 } };
  assert.equal(JSON.stringify(sortKeys(body)), '{"a":{"c":3,"d":2},"b":1}');
  assert.ok(await verifyIpn(JSON.stringify(body), await sign(body), SECRET));
  assert.equal(await verifyIpn(JSON.stringify(body), 'deadbeef', SECRET), null);
});

test('estados de NOWPayments', () => {
  assert.equal(mapStatus('finished'), 'paid');
  assert.equal(mapStatus('confirmed'), 'paid');
  assert.equal(mapStatus('waiting'), 'pending');
  assert.equal(mapStatus('partially_paid'), 'partially_paid');
  assert.equal(mapStatus('expired'), 'failed');
});

test('checkout crea la factura de US$15.000 y guarda la solicitud', async () => {
  const LEADS = kvMock(); const env = { LEADS, NOWPAYMENTS_API_KEY: 'k' };
  const { res, status: st, sent } = await newListing(env);
  assert.equal(st, 200);
  assert.equal(sent.url, 'https://api.nowpayments.io/v1/invoice');
  assert.equal(sent.key, 'k');
  assert.equal(sent.body.price_amount, 15000);
  assert.equal(sent.body.price_currency, 'usd');
  assert.equal(sent.body.order_id, res.id);
  assert.equal(sent.body.ipn_callback_url, 'https://site.test/api/nowpayments/ipn');
  const rec = JSON.parse(LEADS.m.get('listing:' + res.id));
  assert.equal(rec.status, 'pending');
  assert.equal(rec.invoice_id, '987');
});

test('checkout sin clave de API responde 503', async () => {
  const r = await checkout({ request: new Request('https://s.test/x', { method: 'POST', body: '{}' }), env: { LEADS: kvMock() } });
  assert.equal(r.status, 503);
});

test('IPN: firma inválida → 401 y no cambia nada', async () => {
  const LEADS = kvMock(); const env = { LEADS, NOWPAYMENTS_API_KEY: 'k', NOWPAYMENTS_IPN_SECRET: SECRET };
  const { res } = await newListing(env);
  const r = await ipn({ request: await ipnReq({ order_id: res.id, payment_status: 'finished' }, 'bad'), env });
  assert.equal(r.status, 401);
  assert.equal(JSON.parse(LEADS.m.get('listing:' + res.id)).status, 'pending');
});

test('IPN: confirmado por el importe completo → pagado, y no retrocede', async () => {
  const LEADS = kvMock(); const env = { LEADS, NOWPAYMENTS_API_KEY: 'k', NOWPAYMENTS_IPN_SECRET: SECRET };
  const { res } = await newListing(env);
  const base = { order_id: res.id, invoice_id: 987, payment_id: 5, price_amount: 15000, price_currency: 'usd', pay_currency: 'usdttrc20', actually_paid: 15000 };
  await ipn({ request: await ipnReq({ ...base, payment_status: 'confirming' }), env });
  assert.equal(JSON.parse(LEADS.m.get('listing:' + res.id)).status, 'confirming');
  await ipn({ request: await ipnReq({ ...base, payment_status: 'finished' }), env });
  let rec = JSON.parse(LEADS.m.get('listing:' + res.id));
  assert.equal(rec.status, 'paid'); assert.ok(rec.paid_at);
  await ipn({ request: await ipnReq({ ...base, payment_status: 'confirming' }), env });
  assert.equal(JSON.parse(LEADS.m.get('listing:' + res.id)).status, 'paid');
  const s = await (await status({ request: new Request('https://s.test/api/listing/status?id=' + res.id), env })).json();
  assert.deepEqual([s.status, s.application], ['paid', undefined]);
});

test('IPN: importe menor o moneda distinta no marca como pagado', async () => {
  const LEADS = kvMock(); const env = { LEADS, NOWPAYMENTS_API_KEY: 'k', NOWPAYMENTS_IPN_SECRET: SECRET };
  const { res } = await newListing(env);
  await ipn({ request: await ipnReq({ order_id: res.id, invoice_id: 987, payment_status: 'finished', price_amount: 15, price_currency: 'usd' }), env });
  assert.equal(JSON.parse(LEADS.m.get('listing:' + res.id)).status, 'partially_paid');
});

test('IPN: factura de otra solicitud se ignora', async () => {
  const LEADS = kvMock(); const env = { LEADS, NOWPAYMENTS_API_KEY: 'k', NOWPAYMENTS_IPN_SECRET: SECRET };
  const { res } = await newListing(env);
  await ipn({ request: await ipnReq({ order_id: res.id, invoice_id: 1, payment_status: 'finished', price_amount: 15000, price_currency: 'usd' }), env });
  assert.equal(JSON.parse(LEADS.m.get('listing:' + res.id)).status, 'pending');
});
