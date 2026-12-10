// Catálogo público y alta de proyectos.
import { json, fail, userRow } from '@/lib/portal/auth-helpers';
import { query, one } from '@/lib/db';
import { newWrappedKey } from '@/lib/portal/crypto';
import { STATUS } from '@/lib/portal/categories';

export const dynamic = 'force-dynamic';

function slugify(title) {
  return String(title || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'proyecto';
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || 'published';
  const category = searchParams.get('category');
  const limit = Math.min(Number(searchParams.get('limit') || 24), 100);
  const params = [status];
  let sql = `select id, slug, title, summary, sector, country, category, status, currency,
                    soft_cap, hard_cap, target, term_months, ticket, score, cover_file_id,
                    created_at, updated_at
             from projects where status = $1`;
  if (category) {
    params.push(category);
    sql += ` and category = $${params.length}`;
  }
  params.push(limit);
  sql += ` order by score desc, created_at desc limit $${params.length}`;
  const { rows } = await query(sql, params);
  return json({ projects: rows });
}

export async function POST(request) {
  const user = await userRow();
  if (!user) return fail('sin_sesion', 401);
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);

  const title = String(body.title || '').trim();
  const softCap = Number(body.soft_cap || 0);
  const hardCap = Number(body.hard_cap || 0);
  if (!title || softCap <= 0 || hardCap < softCap) return fail('revisa_titulo_y_caps', 422);

  const { wrapped } = await newWrappedKey();
  const p = await one(
    `insert into projects (user_id, slug, title, summary, sector, country, category, status,
                           currency, soft_cap, hard_cap, target, term_months, ticket, wrapped_key)
     values ($1,$2,$3,$4,$5,$6,$7,'draft','USD',$8,$9,$10,$11,$12,$13)
     returning id, slug, title, summary, sector, country, category, status, currency,
               soft_cap, hard_cap, target, term_months, ticket, score, cover_file_id, created_at, updated_at`,
    [
      user.id, slugify(title), title, String(body.summary || ''), String(body.sector || ''),
      String(body.country || ''), String(body.category || 'recomendado'),
      softCap, hardCap, Number(body.target || 0), Number(body.term_months || 0),
      Number(body.ticket || 0), wrapped,
    ]
  );
  return json(p, 201);
}

export { STATUS };
