import { json, fail, userRow } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await userRow();
  if (!user) return fail('sin_sesion', 401);
  const { rows } = await query(
    `select id, slug, title, summary, sector, country, category, status, currency,
            soft_cap, hard_cap, target, term_months, ticket, score, cover_file_id, created_at, updated_at
     from projects where user_id = $1 order by created_at desc`,
    [user.id]
  );
  return json({ projects: rows });
}
