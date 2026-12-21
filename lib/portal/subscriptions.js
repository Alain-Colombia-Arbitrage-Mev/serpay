// Altas y bajas de email marketing (una fila por email y formulario de origen).
import { one, query } from '@/lib/db';

export const SOURCES = ['registro', 'lead', 'proyecto', 'footer', 'presentar', 'contacto', 'pricing'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validEmail(email) {
  return EMAIL.test(String(email || '').trim().toLowerCase());
}

export async function subscribe({ email, source, interest, tags = [], metadata = {}, consent = true }) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!validEmail(normalized)) {
    return { ok: false, error: 'email_invalido', message: 'El correo no es válido.' };
  }
  if (!SOURCES.includes(source)) {
    return { ok: false, error: 'origen_invalido', message: 'Origen de suscripción no permitido.' };
  }
  if (!consent) {
    return { ok: false, error: 'consentimiento_requerido', message: 'Necesitamos tu consentimiento para suscribirte.' };
  }
  const row = await one(
    `insert into subscriptions (email, source, interest, consent, tags, metadata, status)
     values ($1, $2, $3, true, $4::jsonb, $5::jsonb, 'active')
     on conflict ((lower(email)), source) do update set
       status = 'active', consent = true, interest = coalesce(excluded.interest, subscriptions.interest),
       tags = subscriptions.tags || excluded.tags, metadata = subscriptions.metadata || excluded.metadata,
       updated_at = now(), unsubscribed_at = null
     returning id, email, source, status`,
    [normalized, source, interest ? String(interest).slice(0, 80) : null, JSON.stringify(tags), JSON.stringify(metadata)]
  );
  return { ok: true, subscription: row };
}

export async function unsubscribe(email) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!validEmail(normalized)) return { ok: false, error: 'email_invalido' };
  const { rows } = await query(
    `update subscriptions set status = 'unsubscribed', unsubscribed_at = now(), updated_at = now()
     where lower(email) = lower($1) returning id`,
    [normalized]
  );
  return { ok: true, updated: rows.length };
}
