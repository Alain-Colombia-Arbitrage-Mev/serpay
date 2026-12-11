import { json, fail } from '@/lib/portal/auth-helpers';
import { unsubscribe } from '@/lib/portal/subscriptions';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);
  const result = await unsubscribe(body.email);
  if (!result.ok) return fail(result.error, 422);
  return json({ ok: true, updated: result.updated });
}
