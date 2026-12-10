import { json, fail, userRow } from '@/lib/portal/auth-helpers';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await userRow();
  if (!user) return fail('sin_sesion', 401);
  return json({ email: user.email || '', wallet: user.wallet || '' });
}
