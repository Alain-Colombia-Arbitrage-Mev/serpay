import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { one } from '@/lib/db';
import { recordEvent } from '@/lib/portal/events';

export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const { id } = await params;
  const project = await one('select id, status from projects where id = $1', [id]);
  if (!project) return fail('no_encontrado', 404);
  if (project.status !== 'paid' && project.status !== 'published') return fail('el_proyecto_no_esta_pagado', 409);

  const updated = await one(
    `update projects set status = 'published', published_at = coalesce(published_at, now())
     where id = $1 returning id, status, published_at`,
    [id]
  );
  await recordEvent(id, 'project_published', { actor: 'admin' });
  return json(updated);
}
