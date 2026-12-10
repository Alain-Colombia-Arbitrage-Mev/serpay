// Verifica la firma de la wallet y abre sesión.
import { verifyMessage } from 'viem';
import { json, fail } from '@/lib/portal/auth-helpers';
import { one, query } from '@/lib/db';
import { createSession, cookieName, cookieOptions } from '@/lib/portal/session';

export const dynamic = 'force-dynamic';

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const address = String((body && body.address) || '');
  const signature = String((body && body.signature) || '');
  const nonce = String((body && body.nonce) || '');
  if (!ADDRESS.test(address) || !signature || !nonce) return fail('firma_invalida', 401);

  const challenge = await one(
    `delete from wallet_challenges
     where nonce = $1 and address = $2 and expires_at > now()
     returning message`,
    [nonce, address.toLowerCase()]
  );
  if (!challenge) return fail('reto_invalido', 401);

  let valid = false;
  try {
    valid = await verifyMessage({ address, message: challenge.message, signature });
  } catch {
    valid = false;
  }
  if (!valid) return fail('firma_invalida', 401);

  const user = await query(
    `insert into users (wallet) values ($1)
     on conflict (wallet) do update set wallet = excluded.wallet
     returning id`,
    [address.toLowerCase()]
  );
  const session = await createSession(user.rows[0].id);
  const res = json({ ok: true, wallet: address });
  res.cookies.set(cookieName, session, cookieOptions);
  return res;
}
