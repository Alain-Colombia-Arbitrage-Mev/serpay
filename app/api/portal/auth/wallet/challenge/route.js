// Reto de firma para entrar con wallet (EIP-191).
import { randomBytes } from 'node:crypto';
import { json, fail } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;

export async function GET(request) {
  const address = new URL(request.url).searchParams.get('address') || '';
  if (!ADDRESS.test(address)) return fail('direccion_invalida', 422);

  const nonce = randomBytes(16).toString('hex');
  const message =
    `inkuby.com quiere que inicies sesión con tu wallet:\n\n${address}\n\n` +
    `Nonce: ${nonce}\nEmitido: ${new Date().toISOString()}`;
  await query(
    `insert into wallet_challenges (nonce, address, message, expires_at)
     values ($1, $2, $3, now() + interval '10 minutes')`,
    [nonce, address.toLowerCase(), message]
  );
  return json({ nonce, message });
}
