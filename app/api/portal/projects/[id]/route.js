// Ficha de proyecto: lectura pública, edición y borrado del dueño.
import { json, fail, userRow, isAdmin } from '@/lib/portal/auth-helpers';
import { query, one } from '@/lib/db';
import { PROJECT_COLUMNS } from '@/lib/portal/queries';
import { recordEvent } from '@/lib/portal/events';

export const dynamic = 'force-dynamic';

const STATUSES = ['draft', 'pending', 'paid', 'published', 'rejected', 'archived'];

async function load(id) {
  return one(`select ${PROJECT_COLUMNS}, user_id, wrapped_key from projects where id = $1`, [id]);
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const project = await load(id);
  if (!project) return fail('no_encontrado', 404);
  const { user_id, wrapped_key, ...pub } = project;
  const { rows: files } = await query(
    `select id, kind, name, content_type, size_bytes as size, created_at from files
     where project_id = $1 order by created_at`,
    [id]
  );
  return json({ ...pub, files });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const project = await load(id);
  if (!project) return fail('no_encontrado', 404);
  const user = await userRow();
  const admin = isAdmin(request);
  const allowed = admin || (user && user.id === project.user_id);
  if (!allowed) return fail('sin_permiso', 403);

  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);

  const status = admin && STATUSES.includes(body.status) ? body.status : project.status;
  const score = admin && Number.isInteger(body.score) ? Math.max(0, Math.min(100, body.score)) : project.score;
  const publishedAt = status === 'published' && project.status !== 'published' ? new Date().toISOString() : project.published_at;

  const updated = await one(
    `update projects set
       title = coalesce(nullif($2, ''), title),
       summary = $3,
       sector = $4,
       country = $5,
       category = coalesce(nullif($6, ''), category),
       soft_cap = $7, hard_cap = $8, target_bps = $9, term_months = $10, ticket_min = $11,
       status = $12, score = $13, published_at = $14
     where id = $1 returning ${PROJECT_COLUMNS}`,
    [
      id, String(body.title || '').trim(), String(body.summary || ''), String(body.sector || ''),
      String(body.country || ''), String(body.category || ''),
      Number(body.soft_cap ?? project.soft_cap), Number(body.hard_cap ?? project.hard_cap),
      Number(body.target ?? project.target), Number(body.term_months ?? project.term_months),
      Number(body.ticket ?? project.ticket), status, score, publishedAt,
    ]
  );
  await recordEvent(id, 'project_updated', { actor: admin ? 'admin' : 'user', actorId: user ? user.id : null });
  return json(updated);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const project = await load(id);
  if (!project) return fail('no_encontrado', 404);
  const user = await userRow();
  const allowed = isAdmin(request) || (user && user.id === project.user_id);
  if (!allowed) return fail('sin_permiso', 403);
  if (project.status !== 'draft' && project.status !== 'pending') return fail('no_se_puede_borrar', 409);
  await query('delete from projects where id = $1', [id]);
  return new Response(null, { status: 204 });
}
