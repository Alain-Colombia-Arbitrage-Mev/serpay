// Catálogo público y alta de proyectos.
import { json, fail, userRow } from '@/lib/portal/auth-helpers';
import { query, one } from '@/lib/db';
import { newWrappedKey } from '@/lib/portal/crypto';
import { PROJECT_COLUMNS, PUBLIC_PROJECT_COLUMNS } from '@/lib/portal/queries';
import { recordEvent } from '@/lib/portal/events';
import { checkEligibility } from '@/lib/portal/eligibility';
import { subscribe } from '@/lib/portal/subscriptions';
import { normalizeStages } from '@/lib/portal/stages';

export const dynamic = 'force-dynamic';

const STATUSES = ['draft', 'pending', 'paid', 'published', 'rejected', 'archived'];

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
  let sql = `select ${PUBLIC_PROJECT_COLUMNS} from projects where status = $1`;
  if (category) {
    params.push(category);
    sql += ` and category = $${params.length}`;
  }
  params.push(limit);
  sql += ` order by score desc, published_at desc nulls last, created_at desc limit $${params.length}`;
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
  if (title.length < 3 || softCap <= 0 || hardCap < softCap) return fail('revisa_titulo_y_caps', 422);

  const category = String(body.category || '');
  const targetBps = Number(body.target || 0);
  const foodType = String(body.food_type || 'no');
  const locationsCount = Number(body.locations_count || 0);
  const eligibility = checkEligibility({ categoryId: category, targetBps, foodType, locationsCount });
  if (!eligibility.ok) return json({ ok: false, error: eligibility.error, message: eligibility.message }, 422);

  const stages = normalizeStages(category, body.stages);
  if (!stages.ok) return json({ ok: false, error: stages.error, message: stages.message }, 422);

  const { wrapped } = await newWrappedKey();

  // El slug es único: si ya existe se prueba con sufijo.
  let project = null;
  let lastError = null;
  for (let attempt = 0; attempt < 6 && !project; attempt += 1) {
    const slug = attempt === 0 ? slugify(title) : `${slugify(title)}-${attempt + 1}`;
    try {
      project = await one(
        `insert into projects (user_id, slug, title, summary, sector, country, category, status,
                               currency, soft_cap, hard_cap, target_bps, term_months, ticket_min,
                               is_food_business, is_chain, locations_count, disbursement_stages, wrapped_key)
         values ($1,$2,$3,$4,$5,$6,$7,'draft','USD',$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17)
         returning ${PROJECT_COLUMNS}`,
        [
          user.id, slug, title, String(body.summary || ''), String(body.sector || ''),
          String(body.country || ''), category,
          softCap, hardCap, targetBps, Number(body.term_months || 0),
          Number(body.ticket || 0),
          eligibility.isFood, eligibility.isChain, eligibility.locations, JSON.stringify(stages.stages), wrapped,
        ]
      );
    } catch (err) {
      lastError = err;
      if (err.code === '23503') return fail('categoria_invalida', 422);
      if (err.code !== '23505') throw err;
    }
  }
  if (!project) {
    console.error('[portal] no se pudo crear el proyecto', lastError && lastError.message);
    return fail('no_se_pudo_guardar', 500);
  }
  await recordEvent(project.id, 'project_created', { actor: 'user', actorId: user.id });
  if (user.email) {
    try {
      await subscribe({
        email: user.email,
        source: 'proyecto',
        interest: 'fundador',
        tags: ['owner', category],
        metadata: { project_id: project.id },
        consent: true,
      });
    } catch (err) {
      console.error('[projects] suscripción fallida', err.message);
    }
  }
  return json(project, 201);
}

export { STATUSES };
