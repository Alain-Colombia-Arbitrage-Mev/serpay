// POST /api/donations/checkout — crea la factura NOWPayments de una donación para SER ESPECIAL.
import { cfEnv, cfRequest } from '../../../../lib/cf.js';
import { apiBase } from '../../../../lib/listing.js';
import { DONATION_MAX_USD, DONATION_MIN_USD, donationJson, donationKey, donationKv, parseDonationAmount } from '../../../../lib/donations.js';
import { BILLING } from '../../../../lib/billing.js';

export const dynamic = 'force-dynamic';

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  const env = await cfEnv();
  if (!env.NOWPAYMENTS_API_KEY) return donationJson({ ok: false, error: 'Los pagos no están configurados todavía.' }, 503);
  const store = donationKv(env);
  if (!store) return donationJson({ ok: false, error: 'Almacenamiento no configurado.' }, 503);

  const body = await request.json().catch(() => null);
  if (!body) return donationJson({ ok: false, error: 'Solicitud no válida.' }, 400);
  if (clean(body.website, 200)) return donationJson({ ok: false, error: 'Solicitud no válida.' }, 400);

  const amount = parseDonationAmount(body.amount);
  if (!amount) {
    return donationJson({ ok: false, error: 'monto_invalido', message: `La donación debe estar entre $${DONATION_MIN_USD} y $${DONATION_MAX_USD} USD.` }, 422);
  }
  const name = clean(body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  const message = clean(body.message, 300);
  if (email && !EMAIL.test(email)) return donationJson({ ok: false, error: 'email_invalido', message: 'Revisa tu correo.' }, 422);

  const id = crypto.randomUUID();
  const origin = (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');
  const back = `${origin}/filantropia?donacion=${id}`;

  const res = await fetch(`${apiBase(env)}/invoice`, {
    method: 'POST',
    headers: { 'x-api-key': env.NOWPAYMENTS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      price_amount: amount,
      price_currency: 'usd',
      order_id: id,
      order_description: `Donación a SER ESPECIAL (Brasil) · vía inkuby`.slice(0, 200),
      ipn_callback_url: `${origin}/api/donations/ipn`,
      success_url: `${back}&pago=ok`,
      cancel_url: `${back}&pago=cancelado`,
      is_fixed_rate: true,
      is_fee_paid_by_user: false,
    }),
  });
  const inv = await res.json().catch(() => ({}));
  if (!res.ok || !inv.invoice_url) {
    console.error('donation_invoice_error', res.status, JSON.stringify(inv).slice(0, 400));
    return donationJson({ ok: false, error: 'No pudimos crear la factura de la donación.' }, 502);
  }

  const now = new Date().toISOString();
  const record = {
    id,
    status: 'pending',
    np_status: 'waiting',
    amount_usd: amount,
    amount_cents: Math.round(amount * 100),
    invoice_id: String(inv.id),
    invoice_url: inv.invoice_url,
    invoice_amount: inv.price_amount ?? amount,
    donor: { name, email, message },
    recipient: 'SER ESPECIAL · Brasil',
    channel: 'inkuby',
    billing: BILLING.company,
    created_at: now,
    updated_at: now,
    events: [],
  };
  await store.put(donationKey(id), JSON.stringify(record), { metadata: { status: 'pending', email } });
  return donationJson({ ok: true, id, invoice_url: inv.invoice_url });
}

export async function GET() {
  return donationJson({ ok: false, error: 'method_not_allowed' }, 405);
}
