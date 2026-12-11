// Canjea el enlace mágico por una sesión.
import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { one, query } from '@/lib/db';
import { createSession, cookieName, cookieOptions } from '@/lib/portal/session';
import { isAllowedLoginEmail } from '@/lib/portal/allowed-emails';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const token = new URL(request.url).searchParams.get('token') || '';
  const hash = createHash('sha256').update(token).digest('hex');
  const row = await one(
    `update login_tokens set used_at = now()
     where token_hash = $1 and used_at is null and expires_at > now()
     returning email`,
    [hash]
  );
  const site = process.env.SITE_URL || new URL(request.url).origin;
  if (!row) return NextResponse.redirect(`${site}/panel?error=enlace_invalido`, 303);
  if (!isAllowedLoginEmail(row.email)) return NextResponse.redirect(`${site}/panel?error=acceso_restringido`, 303);

  await query(
    `insert into users (email) values ($1)
     on conflict ((lower(email))) where email is not null do nothing`,
    [row.email]
  );
  const user = await one('select id, email from users where lower(email) = lower($1)', [row.email]);
  const session = await createSession(user.id);
  const res = NextResponse.redirect(`${site}/panel`, 303);
  res.cookies.set(cookieName, session, cookieOptions);
  return res;
}
