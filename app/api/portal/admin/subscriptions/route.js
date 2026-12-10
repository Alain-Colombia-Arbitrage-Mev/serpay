// Listado de suscripciones para el equipo (solo administración).
import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const { rows } = await query(
    `select id, email, source, interest, status, tags, created_at, unsubscribed_at
     from subscriptions order by created_at desc limit 500`
  );
  const { rows: stats } = await query(
    `select source, status, count(*)::int as total from subscriptions group by source, status order by source`
  );
  return json({ subscriptions: rows, stats });
}
