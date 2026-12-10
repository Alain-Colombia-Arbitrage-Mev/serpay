import { json, fail, userRow } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';
import { PROJECT_COLUMNS } from '@/lib/portal/queries';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await userRow();
  if (!user) return fail('sin_sesion', 401);
  const { rows } = await query(
    `select ${PROJECT_COLUMNS} from projects where user_id = $1 order by created_at desc`,
    [user.id]
  );
  return json({ projects: rows });
}
