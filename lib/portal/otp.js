// Códigos OTP de 6 dígitos: se guardan con HMAC, caducan y limitan intentos.
import { createHmac, randomInt } from 'node:crypto';
import { one, query } from '@/lib/db';

const TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const MAX_CODES_PER_WINDOW = 3;

function secret() {
  return process.env.SESSION_SECRET || process.env.INKUBY_SECRET || 'desarrollo-clave-de-sesion';
}

function hashCode(email, code) {
  return createHmac('sha256', secret()).update(`${email.toLowerCase()}:${code}`).digest('hex');
}

export async function canRequestCode(email) {
  const row = await one(
    `select count(*)::int as total from otp_codes
     where lower(email) = lower($1) and created_at > now() - interval '10 minutes'`,
    [email]
  );
  return (row?.total || 0) < MAX_CODES_PER_WINDOW;
}

export async function createCode(email) {
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  await query(
    `insert into otp_codes (email, code_hash, expires_at)
     values ($1, $2, now() + interval '${TTL_MINUTES} minutes')`,
    [email.toLowerCase(), hashCode(email, code)]
  );
  return code;
}

export async function checkCode(email, code) {
  const row = await one(
    `select id, code_hash, attempts from otp_codes
     where lower(email) = lower($1) and used_at is null and expires_at > now()
     order by created_at desc limit 1`,
    [email]
  );
  if (!row) return { ok: false, reason: 'codigo_expirado' };
  if (row.attempts >= MAX_ATTEMPTS) return { ok: false, reason: 'demasiados_intentos_otp' };

  const ok = hashCode(email, code) === row.code_hash;
  if (!ok) {
    await query('update otp_codes set attempts = attempts + 1 where id = $1', [row.id]);
    return { ok: false, reason: 'codigo_invalido', intentos: MAX_ATTEMPTS - row.attempts - 1 };
  }
  await query('update otp_codes set used_at = now() where id = $1', [row.id]);
  return { ok: true };
}
