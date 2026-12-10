// Valida el código OTP y abre sesión.
import { json, fail } from '@/lib/portal/auth-helpers';
import { one, query } from '@/lib/db';
import { checkCode } from '@/lib/portal/otp';
import { createSession, cookieName, cookieOptions } from '@/lib/portal/session';
import { RESTRICTED_MESSAGE, isAllowedLoginEmail } from '@/lib/portal/allowed-emails';

export const dynamic = 'force-dynamic';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = String((body && body.email) || '').trim().toLowerCase();
  const code = String((body && body.code) || '').replace(/\s/g, '');
  if (!emailRe.test(email) || !/^\d{6}$/.test(code)) return fail('codigo_invalido', 422);
  if (!isAllowedLoginEmail(email)) return fail('acceso_restringido', 403, RESTRICTED_MESSAGE);

  const result = await checkCode(email, code);
  if (!result.ok) {
    return json({ ok: false, error: result.reason, intentos: result.intentos }, 401);
  }

  await query(
    `insert into users (email) values ($1)
     on conflict ((lower(email))) where email is not null do nothing`,
    [email]
  );
  const user = await one('select id from users where lower(email) = lower($1)', [email]);
  if (!user) return fail('no_se_pudo_crear_usuario', 500);

  const res = json({ ok: true, email });
  res.cookies.set(cookieName, await createSession(user.id), cookieOptions);
  return res;
}
