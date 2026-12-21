// GET /api/listing/status?id=<uuid> — estado del pago de una solicitud (sin datos personales).
import { cfEnv } from '../../../../lib/cf.js';
import { ID_RE, json, key, kv } from '../../../../lib/listing.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const env = await cfEnv();
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_RE.test(id)) return json({ ok: false, error: 'not_found' }, 404);
  const raw = await kv(env)?.get(key(id));
  if (!raw) return json({ ok: false, error: 'not_found' }, 404);
  const r = JSON.parse(raw);
  return json({ ok: true, status: r.status, updated_at: r.updated_at });
}
