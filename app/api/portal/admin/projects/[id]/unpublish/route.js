import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { one } from '@/lib/db';
import { recordEvent } from '@/lib/portal/events';

export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const { id } = await params;
  const updated = await one(
    `update projects set status = 'draft', published_at = null where id = $1 returning id, status`,
    [id]
  );
  if (!updated) return fail('no_encontrado', 404);
  await recordEvent(id, 'project_unpublished', { actor: 'admin' });
  return json(updated);
}
