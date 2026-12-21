// POST /api/listing/checkout — guarda la solicitud y crea la factura de NOWPayments del listing fee.
import { cfEnv, cfRequest } from '../../../../lib/cf.js';
import { apiBase, json, key, kv } from '../../../../lib/listing.js';
import { feeForCapital, planById, usd } from '../../../../lib/listing-tiers.js';
import { checkEligibility } from '../../../../lib/portal/eligibility.js';
import { validateRealEstate, requiredDocs, DOC_IDS } from '../../../../lib/real-estate.js';
import { validateFinancial, FINANCIAL_DOCS } from '../../../../lib/financials.js';
import { BILLING } from '../../../../lib/billing.js';
import { one } from '../../../../lib/db.js';
import { ID_RE } from '../../../../lib/listing.js';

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
    draft_id: ID_RE.test(String(d.draft_id || '')) ? String(d.draft_id) : null,
    plan_id: clean(d.plan_id, 20),
    docs: Array.isArray(d.docs)
      ? d.docs
          .filter((x) => x && DOC_IDS.includes(String(x.kind)) && ID_RE.test(String(x.id)))
          .slice(0, 40)
          .map((x) => ({
            id: String(x.id),
            kind: String(x.kind),
            name: clean(x.name, 120),
            size: Number(x.size) || 0,
            content_type: clean(x.content_type, 80),
          }))
      : [],
    real_estate: sanitizeRealEstate(d.real_estate),
    financial_profile: sanitizeFinancial(d.financial_profile),
    social: sanitizeSocial(d.social),
    representative: sanitizeRepresentative(d.representative),
    ubos: sanitizeUbos(d.ubos),
    media: sanitizeMedia(d.media),
    financial_skipped: d.financial_skipped === true || Object.keys(sanitizeFinancial(d.financial_profile)).length === 0,
    docs_skipped: Array.isArray(d.docs_skipped)
      ? d.docs_skipped.filter((k) => DOC_IDS.includes(String(k))).slice(0, 40).map(String)
      : [],
  };

  if (!a.representative || String(a.representative.name || '').trim().length < 3 || String(a.representative.document || '').trim().length < 4 || String(a.representative.nationality || '').trim().length < 2) {
    return json({ ok: false, error: 'representante', message: 'Completa el onboarding del representante legal: nombre, documento y nacionalidad.' }, 422);
  }
  if (!Array.isArray(a.ubos) || a.ubos.length === 0) {
    return json({ ok: false, error: 'ubos', message: 'Indica al menos un UBO (beneficiario final) con su participación.' }, 422);
  }
  if (Array.isArray(a.ubos) && a.ubos.length > 0) {
    const sum = a.ubos.reduce((acc, u) => acc + Number(u.ownership || 0), 0);
    if (Math.abs(sum - 100) > 1) {
      return json({ ok: false, error: 'ubos', message: `La participación de los UBOs debe sumar 100 % (suma ${sum} %).` }, 422);
    }
  }

  const isRealEstate = a.category === 'real-estate';
  const eligibility = checkEligibility({
    categoryId: a.category,
    targetBps: a.target_bps,
    // En Real Estate no preguntamos por comida: la ficha inmobiliaria la reemplaza.
    foodType: isRealEstate ? 'no' : a.food_type,
    locationsCount: isRealEstate ? 0 : a.locations_count,
  });
  if (!eligibility.ok) return json({ ok: false, error: eligibility.error, message: eligibility.message }, 422);

  if (!isRealEstate && !a.financial_skipped) {
    const fin = validateFinancial(a.financial_profile);
    if (!fin.ok) return json({ ok: false, error: fin.error, message: fin.message }, 422);
  }

  // Solo KYC/KYB es obligatorio para cobrar: el resto se puede adjuntar después.
  const requiredKyc = isRealEstate ? 'kyc' : 'kyc_emisor';
  const gotDocs = new Set(a.docs.map((doc) => doc.kind));
  if (!gotDocs.has(requiredKyc)) {
    return json(
      {
        ok: false,
        error: 'kyc_faltante',
        message: 'Para continuar necesitamos el documento KYC/KYB. El resto de documentos se puede subir después.',
        missing: [requiredKyc],
      },
      422
    );
  }

  if (isRealEstate) {
    const re = validateRealEstate(a.real_estate);
    if (!re.ok) return json({ ok: false, error: re.error, message: re.message }, 422);
    const need = requiredDocs(a.real_estate).filter((doc) => doc.required).map((doc) => doc.id);
    const got = new Set(a.docs.map((doc) => doc.kind));
    const missing = need.filter((id) => !got.has(id));
    if (missing.length) {
      const names = requiredDocs(a.real_estate).filter((doc) => missing.includes(doc.id)).map((doc) => doc.name);
      return json(
        { ok: false, error: 'documentacion_faltante', message: `Falta documentación obligatoria: ${names.join(', ')}.`, missing },
        422
      );
    }
  }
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

  // El listing fee se cobra NETO según el plan seleccionado (Starter 10K, Growth 15K, Enterprise 20K).
  // Los fees de éxito y comisiones se descuentan después, del desembolso efectivo.
  const capitalCents = Math.round(a.hardcap * 100);
  const selectedPlan = planById(String(d.plan_id || ''));
  const feeInfo = selectedPlan
    ? { tier: selectedPlan, fee_cents: selectedPlan.fee_cents }
    : feeForCapital(capitalCents);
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
      order_description: `Fee de ingreso inkuby (neto) · Plan ${feeInfo.tier.name} · ${usd(feeInfo.fee_cents)} · ${a.project}`.slice(0, 200),
      // Cobro exacto del plan: tarifa fija y sin comisiones de NOWPayments sumadas al pagador.
      is_fixed_rate: true,
      is_fee_paid_by_user: false,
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
    fee_net: true,
    plan_id: feeInfo.tier.id,
    tier_id: feeInfo.tier.id,
    tier_name: feeInfo.tier.name,
    commission_deducted_later: true,
    capital_cents: capitalCents,
    billing: BILLING,
    invoice_amount: inv.price_amount ?? fee,
    invoice_currency: String(inv.price_currency || 'usd'),
    invoice_id: String(inv.id),
    invoice_url: inv.invoice_url,
    application: a,
    country: cf.country || null,
    created_at: now,
    updated_at: now,
    events: [],
  };
  await store.put(key(id), JSON.stringify(record), { metadata: { status: 'pending', email: a.email, project: a.project } });

  // Espejo en base de datos para el panel de finanzas (no bloquea el cobro si falla).
  try {
    await one(
      `insert into listing_orders
         (id, email, project, category, plan_id, tier_name, fee_cents, fee_usd, status, np_status,
          invoice_id, invoice_url, docs_count, docs_skipped, financial_skipped, real_estate_type)
       values ($1,$2,$3,$4,$5,$6,$7,$8,'pending','waiting',$9,$10,$11,$12::jsonb,$13,$14)
       on conflict (id) do nothing`,
      [
        id, a.email, a.project, a.category, feeInfo.tier.id, feeInfo.tier.name,
        feeInfo.fee_cents, fee, String(inv.id), inv.invoice_url,
        a.docs.length, JSON.stringify(a.docs_skipped), a.financial_skipped,
        isRealEstate ? (a.real_estate.type || null) : null,
      ]
    );
  } catch (err) {
    console.error('[listing] espejo finanzas falló', err.message);
  }
  return json({ ok: true, id, invoice_url: inv.invoice_url });
}

const RE_STR = ['type', 'status', 'address', 'city', 'token_type', 'chain', 'distribution', 'flipping', 'owner_kind'];
const RE_NUM = ['units', 'bedrooms', 'bathrooms', 'm2_built', 'm2_lot', 'appraisal', 'monthly_rent', 'occupancy',
  'monthly_expenses', 'max_investors', 'flip_buy_price', 'flip_renovation', 'flip_months', 'flip_target_sale',
  'num_tokens', 'token_price', 'min_investment'];

function sanitizeRealEstate(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const k of RE_STR) if (raw[k] !== undefined) out[k] = clean(raw[k], 120);
  for (const k of RE_NUM) {
    const n = money(Number(String(raw[k] ?? '').replace(/[^\d.]/g, '')));
    if (n !== null) out[k] = n;
  }
  return out;
}

const SOCIAL_KEYS = ['website', 'instagram', 'linkedin', 'x', 'tiktok', 'youtube', 'facebook', 'whatsapp'];
const SOCIAL_URL_KEYS = ['website', 'instagram', 'linkedin', 'x', 'tiktok', 'youtube', 'facebook'];
const MEDIA_NUM = ['size'];

function sanitizeSocial(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const k of SOCIAL_KEYS) {
    const v = clean(raw[k], 300);
    if (!v) continue;
    if (SOCIAL_URL_KEYS.includes(k) && !/^https?:\/\//i.test(v) && !/^@/.test(v)) continue;
    out[k] = v;
  }
  return out;
}

function sanitizeMedia(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const kind of ['logo', 'banner']) {
    const m = raw[kind];
    if (m && typeof m === 'object' && ID_RE.test(String(m.id || '')) && /^https?:\/\//i.test(String(m.url || ''))) {
      out[kind] = {
        id: String(m.id),
        name: clean(m.name, 120),
        size: Number(m.size) || 0,
        content_type: clean(m.content_type, 80),
        url: clean(m.url, 500),
      };
    }
  }
  const uploaded = raw.video && typeof raw.video === 'object' ? String(raw.video.url || '') : '';
  const linked = clean(raw.video_url, 500);
  const video = /^https?:\/\//i.test(uploaded) ? uploaded : /^https?:\/\//i.test(linked) ? linked : '';
  if (video) {
    out.video_url = video;
    out.video_provider = /youtu\.?be/i.test(video) ? 'youtube' : /vimeo/i.test(video) ? 'vimeo' : /r2\.dev/i.test(video) ? 'r2' : 'link';
    if (uploaded) out.video = { url: video, name: clean(raw.video.name, 120), size: Number(raw.video.size) || 0, content_type: clean(raw.video.content_type, 80) };
  }
  return out;
}

function sanitizeRepresentative(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const k of ['name', 'document', 'nationality', 'role', 'email', 'phone']) {
    const v = clean(raw[k], 160);
    if (v) out[k] = v;
  }
  return out;
}

function sanitizeUbos(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 10)
    .map((u) => (u && typeof u === 'object'
      ? {
          name: clean(u.name, 160),
          document: clean(u.document, 80),
          nationality: clean(u.nationality, 80),
          ownership: Math.round(Number(String(u.ownership ?? '').replace(/[^\d.]/g, '')) * 100) / 100 || 0,
          pep: u.pep === true,
        }
      : null))
    .filter((u) => u && u.name && u.document);
}

const FIN_STR = ['stage', 'business_model', 'plan_summary', 'use_of_funds', 'projection'];
const FIN_NUM = ['mrr', 'growth_mom', 'customers', 'cash', 'burn', 'gross_margin', 'cac', 'ltv', 'churn'];

function sanitizeFinancial(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const k of FIN_STR) if (raw[k] !== undefined) out[k] = clean(raw[k], 4000);
  for (const k of FIN_NUM) {
    const n = money(Number(String(raw[k] ?? '').replace(/[^\d.]/g, '')));
    if (n !== null) out[k] = n;
  }
  return out;
}

export async function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
