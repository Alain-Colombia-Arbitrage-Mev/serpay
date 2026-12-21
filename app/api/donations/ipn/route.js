// POST /api/donations/ipn — webhook IPN de NOWPayments para donaciones.
import { cfEnv } from '../../../../lib/cf.js';
import { mapStatus, verifyIpn } from '../../../../lib/listing.js';
import { donationJson, donationKey, donationKv } from '../../../../lib/donations.js';
import { sendDonationEmail } from '../../../../lib/donation-email.js';

export const dynamic = 'force-dynamic';

const RANK = { pending: 0, confirming: 1, partially_paid: 2, failed: 3, paid: 4 };

export async function POST(request) {
  const env = await cfEnv();
  if (!env.NOWPAYMENTS_IPN_SECRET) return donationJson({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  const p = await verifyIpn(raw, request.headers.get('x-nowpayments-sig'), env.NOWPAYMENTS_IPN_SECRET);
  if (!p) return donationJson({ ok: false, error: 'bad_signature' }, 401);

  const id = String(p.order_id || '');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) return donationJson({ ok: true, ignored: 'unknown_order' });
  const store = donationKv(env);
  const raw2 = await store.get(donationKey(id));
  if (!raw2) return donationJson({ ok: true, ignored: 'unknown_order' });
  const r = JSON.parse(raw2);

  if (r.invoice_id && p.invoice_id != null && String(p.invoice_id) !== String(r.invoice_id)) {
    return donationJson({ ok: true, ignored: 'invoice_mismatch' });
  }

  let next = mapStatus(p.payment_status);
  if (next === 'paid') {
    const currencyOk = String(p.price_currency || '').toLowerCase() === 'usd';
    const amountOk = Number(p.price_amount) >= Number(r.amount_usd || 0);
    if (!currencyOk || !amountOk) next = 'partially_paid';
  }
  const refunded = p.payment_status === 'refunded';
  if (r.status === 'paid' && !refunded) next = 'paid';
  else if (!refunded && RANK[next] < RANK[r.status] && r.status !== 'failed') next = r.status;

  const now = new Date().toISOString();
  r.events = [...(r.events || []), { at: now, np_status: p.payment_status, payment_id: p.payment_id ?? null, pay_currency: p.pay_currency ?? null, actually_paid: p.actually_paid ?? null }].slice(-30);
  r.np_status = p.payment_status;
  r.payment_id = p.payment_id ?? r.payment_id ?? null;
  if (next === 'paid' && r.status !== 'paid') r.paid_at = now;
  r.status = next;
  r.updated_at = now;

  if (r.status === 'paid' && !r.receipt_sent_at && r.donor && r.donor.email) {
    try {
      if (await sendDonationEmail(env, r)) {
        r.receipt_sent_at = now;
      }
    } catch (err) {
      console.error('[donations] email falló', err.message);
    }
  }
  await store.put(donationKey(id), JSON.stringify(r), { metadata: { status: r.status, email: r.donor?.email } });
  return donationJson({ ok: true });
}

export async function GET() {
  return donationJson({ ok: false, error: 'method_not_allowed' }, 405);
}
