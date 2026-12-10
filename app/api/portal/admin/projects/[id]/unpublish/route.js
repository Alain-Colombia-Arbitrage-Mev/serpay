import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { one } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const { id } = await params;
  const updated = await one(
    `update projects set status = 'draft', updated_at = now() where id = $1 returning id, status`,
    [id]
  );
  if (!updated) return fail('no_encontrado', 404);
  return json(updated);
}
