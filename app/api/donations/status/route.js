// GET /api/donations/status?id=<uuid> — estado de una donación (sin datos personales).
import { cfEnv } from '../../../../lib/cf.js';
import { ID_RE } from '../../../../lib/listing.js';
import { donationJson, donationKey, donationKv } from '../../../../lib/donations.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const env = await cfEnv();
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_RE.test(id)) return donationJson({ ok: false, error: 'not_found' }, 404);
  const raw = await donationKv(env)?.get(donationKey(id));
  if (!raw) return donationJson({ ok: false, error: 'not_found' }, 404);
  const r = JSON.parse(raw);
  return donationJson({ ok: true, status: r.status, amount_usd: r.amount_usd, recipient: r.recipient, updated_at: r.updated_at });
}
