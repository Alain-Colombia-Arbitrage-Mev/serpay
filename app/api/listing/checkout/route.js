// POST /api/listing/checkout — guarda la solicitud y crea la factura de NOWPayments del listing fee.
import { cfEnv, cfRequest } from '../../../../lib/cf.js';
import { apiBase, json, key, kv } from '../../../../lib/listing.js';
import { feeForCapital } from '../../../../lib/listing-tiers.js';
import { checkEligibility } from '../../../../lib/portal/eligibility.js';

export const dynamic = 'force-dynamic';

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const money = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= -1e12 && v <= 1e12 ? v : null);

export async function POST(request) {
  const env = await cfEnv();
  if (!env.NOWPAYMENTS_API_KEY) return json({ ok: false, error: 'Los pagos no están configurados todavía.' }, 503);
  const store = kv(env);
  if (!store) return json({ ok: false, error: 'Almacenamiento no configurado.' }, 503);

  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: 'Solicitud no válida.' }, 400);
  }
  if (clean(d.website, 200)) return json({ ok: false, error: 'Solicitud no válida.' }, 400); // campo trampa

  const a = {
    name: clean(d.name, 100),
    email: clean(d.email, 160).toLowerCase(),
    phone: clean(d.phone, 30),
    project: clean(d.project, 120),
    url: clean(d.url, 300),
    pitch: clean(d.pitch, 3000),
    company: clean(d.company, 160),
    taxid: clean(d.taxid, 80),
    city: clean(d.city, 120),
    legal: clean(d.legal, 120),
    kpis: clean(d.kpis, 3000),
    cash: money(d.cash),
    burn: money(d.burn),
    softcap: money(d.softcap),
    hardcap: money(d.hardcap),
    valuation: money(d.valuation),
    horizon: money(d.horizon),
    use: clean(d.use, 3000),
    category: clean(d.category, 40),
    target_bps: Math.round(Number(d.target || 0)),
    food_type: clean(d.food_type, 20) || 'no',
    locations_count: Math.round(Number(d.locations_count || 0)),
    consent_contact: d.consent_contact === true,
  };

  const eligibility = checkEligibility({
    categoryId: a.category,
    targetBps: a.target_bps,
    foodType: a.food_type,
    locationsCount: a.locations_count,
  });
  if (!eligibility.ok) return json({ ok: false, error: eligibility.error, message: eligibility.message }, 422);
  const missing = ['name', 'email', 'phone', 'project', 'pitch', 'company', 'taxid', 'city', 'legal'].filter((k) => !a[k]);
  if (missing.length || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email) || a.phone.replace(/\D/g, '').length < 7)
    return json({ ok: false, error: 'Revisa los datos de contacto y de la empresa.' }, 422);
  if (!(a.softcap > 0) || !(a.hardcap >= a.softcap)) return json({ ok: false, error: 'Revisa el soft cap y el hard cap.' }, 422);
  if (a.hardcap < 1000000 || a.hardcap > 20000000) {
    return json({
      ok: false,
      error: 'capital_fuera_de_rango',
      message: 'El hard cap debe estar entre $1M y $20M. Fuera de ese rango hacemos una evaluación personalizada.',
    }, 422);
  }
  if (a.url && !/^https?:\/\/\S+\.\S+/.test(a.url)) a.url = '';

  // El listing fee se calcula con el HARD CAP (capital objetivo máximo): Starter 5K, Growth 15K, Enterprise 20K.
  const capitalCents = Math.round(a.hardcap * 100);
  const feeInfo = feeForCapital(capitalCents);
  if (!feeInfo) {
    return json(
      {
        ok: false,
        error: 'capital_fuera_de_rango',
        message: 'El capital objetivo debe estar entre $1M y $20M. Fuera de ese rango hacemos una evaluación personalizada.',
      },
      422
    );
  }

  const cf = await cfRequest(request);
  const id = crypto.randomUUID();
  const fee = feeInfo.fee_cents / 100;
  const origin = (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');
  const back = `${origin}/presentar-proyecto?solicitud=${id}`;

  const res = await fetch(`${apiBase(env)}/invoice`, {
    method: 'POST',
    headers: { 'x-api-key': env.NOWPAYMENTS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      price_amount: fee,
      price_currency: 'usd',
      order_id: id,
      order_description: `Listing fee inkuby · ${a.project}`.slice(0, 200),
      ipn_callback_url: `${origin}/api/nowpayments/ipn`,
      success_url: `${back}&pago=ok#solicitud`,
      cancel_url: `${back}&pago=cancelado#solicitud`,
    }),
  });
  const inv = await res.json().catch(() => ({}));
  if (!res.ok || !inv.invoice_url) {
    console.error('nowpayments_invoice_error', res.status, JSON.stringify(inv).slice(0, 500));
    return json({ ok: false, error: 'No pudimos crear la factura.' }, 502);
  }

  const now = new Date().toISOString();
  const record = {
    id,
    status: 'pending',
    np_status: 'waiting',
    fee_usd: fee,
    fee_cents: feeInfo.fee_cents,
    tier_id: feeInfo.tier.id,
    tier_name: feeInfo.tier.name,
    capital_cents: capitalCents,
    invoice_id: String(inv.id),
    invoice_url: inv.invoice_url,
    application: a,
    country: cf.country || null,
    created_at: now,
    updated_at: now,
    events: [],
  };
  await store.put(key(id), JSON.stringify(record), { metadata: { status: 'pending', email: a.email, project: a.project } });
  return json({ ok: true, id, invoice_url: inv.invoice_url });
}

export async function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
