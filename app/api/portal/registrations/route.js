// Alta de personas y empresas con datos internacionales y contacto.
import { json, fail } from '@/lib/portal/auth-helpers';
import { one } from '@/lib/db';

export const dynamic = 'force-dynamic';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REQ_PERSON = ['full_name', 'tax_id', 'country', 'address', 'city', 'postal_code', 'phone', 'email', 'whatsapp'];
const REQ_COMPANY = ['company_name', 'tax_id', 'country', 'address', 'city', 'postal_code', 'phone', 'email', 'whatsapp'];
const KINDS = ['person', 'company', 'colegios', 'clinicas', 'ong'];

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);

  const kind = String(body.kind || '');
  if (!KINDS.includes(kind)) return fail('tipo_invalido', 422);

  const data = {
    kind,
    full_name: String(body.full_name || '').trim(),
    company_name: String(body.company_name || '').trim(),
    tax_id: String(body.tax_id || '').trim(),
    country: String(body.country || '').trim(),
    address: String(body.address || '').trim(),
    city: String(body.city || '').trim(),
    postal_code: String(body.postal_code || '').trim(),
    phone: String(body.phone || '').trim(),
    email: String(body.email || '').trim().toLowerCase(),
    whatsapp: String(body.whatsapp || '').trim(),
    telegram: String(body.telegram || '').trim(),
    interest: String(body.interest || '').trim(),
    consent: Boolean(body.consent),
  };

  const required = kind === 'person' ? REQ_PERSON : REQ_COMPANY;
  const missing = required.filter((k) => !data[k]);
  if (missing.length) return json({ ok: false, error: 'faltan_datos', fields: missing }, 422);
  if (!EMAIL.test(data.email)) return fail('email_invalido', 422);
  if (!data.consent) return fail('consentimiento_requerido', 422);
  if (data.telegram && !/^@?[a-zA-Z0-9_]{4,64}$/.test(data.telegram)) return fail('telegram_invalido', 422);

  const row = await one(
    `insert into registrations
       (kind, full_name, company_name, tax_id, country, address, city, postal_code, phone, email, whatsapp, telegram, interest, consent)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
     returning id, created_at`,
    [
      data.kind, data.full_name || null, data.company_name || null, data.tax_id, data.country,
      data.address, data.city, data.postal_code, data.phone, data.email, data.whatsapp,
      data.telegram, data.interest, data.consent,
    ]
  );
  return json({ ok: true, id: row.id }, 201);
}
