// Ficha de proyecto: lectura pública, edición y borrado del dueño.
import { json, fail, userRow, isAdmin } from '@/lib/portal/auth-helpers';
import { query, one } from '@/lib/db';

export const dynamic = 'force-dynamic';

const PUBLIC_FIELDS = `id, slug, title, summary, sector, country, category, status, currency,
  soft_cap, hard_cap, target, term_months, ticket, score, cover_file_id, created_at, updated_at`;

async function load(id) {
  return one(`select ${PUBLIC_FIELDS}, user_id from projects where id = $1`, [id]);
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const project = await load(id);
  if (!project) return fail('no_encontrado', 404);
  const { rows: files } = await query(
    `select id, kind, name, content_type, size, created_at from files where project_id = $1 order by created_at`,
    [id]
  );
  const { user_id, ...pub } = project;
  return json({ ...pub, files });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const project = await load(id);
  if (!project) return fail('no_encontrado', 404);
  const user = await userRow();
  const allowed = isAdmin(request) || (user && user.id === project.user_id);
  if (!allowed) return fail('sin_permiso', 403);

  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);
  const status = isAdmin(request) && ['draft', 'pending', 'paid', 'published'].includes(body.status)
    ? body.status
    : project.status;
  const score = isAdmin(request) && Number.isInteger(body.score) ? body.score : project.score;

  const updated = await one(
    `update projects set
       title = coalesce(nullif($2, ''), title),
       summary = $3,
       sector = $4,
       country = $5,
       category = coalesce(nullif($6, ''), category),
       soft_cap = $7, hard_cap = $8, target = $9, term_months = $10, ticket = $11,
       status = $12, score = $13, updated_at = now()
     where id = $1 returning ${PUBLIC_FIELDS}`,
    [
      id, String(body.title || '').trim(), String(body.summary || ''), String(body.sector || ''),
      String(body.country || ''), String(body.category || ''),
      Number(body.soft_cap ?? project.soft_cap), Number(body.hard_cap ?? project.hard_cap),
      Number(body.target ?? project.target), Number(body.term_months ?? project.term_months),
      Number(body.ticket ?? project.ticket), status, score,
    ]
  );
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
