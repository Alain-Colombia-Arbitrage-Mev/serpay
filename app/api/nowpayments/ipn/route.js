// POST /api/nowpayments/ipn — webhook IPN de NOWPayments.
// Verifica la firma x-nowpayments-sig (HMAC-SHA512 con NOWPAYMENTS_IPN_SECRET) y actualiza la solicitud.
// La solicitud queda pagada solo con estado confirmed/finished, en USD y por el importe completo del fee.
import { cfEnv } from '../../../../lib/cf.js';
import { ID_RE, json, key, kv, mapStatus, verifyIpn } from '../../../../lib/listing.js';
import { sendReceiptEmail } from '../../../../lib/listing-receipt.js';
import { query } from '../../../../lib/db.js';

export const dynamic = 'force-dynamic';

const RANK = { pending: 0, confirming: 1, partially_paid: 2, failed: 3, paid: 4 };

export async function POST(request) {
  const env = await cfEnv();
  if (!env.NOWPAYMENTS_IPN_SECRET) return json({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  const p = await verifyIpn(raw, request.headers.get('x-nowpayments-sig'), env.NOWPAYMENTS_IPN_SECRET);
  if (!p) return json({ ok: false, error: 'bad_signature' }, 401);

  const id = String(p.order_id || '');
  if (!ID_RE.test(id)) return json({ ok: true, ignored: 'unknown_order' });
  const store = kv(env);
  const raw2 = await store.get(key(id));
  if (!raw2) return json({ ok: true, ignored: 'unknown_order' });
  const r = JSON.parse(raw2);

  if (r.invoice_id && p.invoice_id != null && String(p.invoice_id) !== r.invoice_id)
    return json({ ok: true, ignored: 'invoice_mismatch' });

  let next = mapStatus(p.payment_status);
  if (next === 'paid') {
    const currencyOk = String(p.price_currency || '').toLowerCase() === 'usd';
    const amountOk = Number(p.price_amount) >= r.fee_usd;
    if (!currencyOk || !amountOk) next = 'partially_paid';
  }

  // Los avisos pueden llegar desordenados: un pago confirmado no vuelve atrás, salvo reembolso.
  const refunded = p.payment_status === 'refunded';
  if (r.status === 'paid' && !refunded) next = 'paid';
  else if (!refunded && RANK[next] < RANK[r.status] && r.status !== 'failed') next = r.status;

  const now = new Date().toISOString();
  r.events = [
    ...(r.events || []),
    { at: now, np_status: p.payment_status, payment_id: p.payment_id ?? null, pay_currency: p.pay_currency ?? null, actually_paid: p.actually_paid ?? null },
  ].slice(-30);
  r.np_status = p.payment_status;
  r.payment_id = p.payment_id ?? r.payment_id ?? null;
  if (next === 'paid' && r.status !== 'paid') r.paid_at = now;
  r.status = next;
  r.updated_at = now;
  if (r.status === 'paid' && !r.receipt_sent_at) {
    try {
      if (await sendReceiptEmail(env, r)) {
        r.receipt_sent_at = now;
        r.receipt_channel = 'email';
      }
    } catch (err) {
      console.error('[ipn] comprobante falló', err.message);
    }
  }
  await store.put(key(id), JSON.stringify(r), { metadata: { status: r.status, email: r.application?.email, project: r.application?.project } });

  // Actualiza el espejo de finanzas con el estado del pago.
  try {
    await query(
      `update listing_orders set status = $2, np_status = $3,
         paid_at = case when $2 = 'paid' then coalesce(paid_at, now()) else paid_at end,
         updated_at = now() where id = $1`,
      [id, r.status, r.np_status || '']
    );
  } catch (err) {
    console.error('[ipn] espejo finanzas falló', err.message);
  }
  return json({ ok: true });
}

export async function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
