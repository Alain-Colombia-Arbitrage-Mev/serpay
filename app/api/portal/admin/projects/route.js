import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const status = new URL(request.url).searchParams.get('status');
  const params = [];
  let sql = `select p.id, p.slug, p.title, p.summary, p.sector, p.country, p.category, p.status,
                    p.currency, p.soft_cap, p.hard_cap, p.target_bps as target, p.term_months,
                    p.ticket_min as ticket, p.score, p.cover_file_id, p.published_at,
                    p.created_at, p.updated_at, u.email as owner_email, u.wallet as owner_wallet,
                    (select count(*)::int from files f where f.project_id = p.id) as files_count
             from projects p left join users u on u.id = p.user_id`;
  if (status) {
    params.push(status);
    sql += ` where p.status = $1`;
  }
  sql += ` order by p.created_at desc limit 200`;
  const { rows } = await query(sql, params);
  return json({ projects: rows });
}
