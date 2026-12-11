// Alta de email marketing desde cualquier formulario del sitio.
import { json, fail } from '@/lib/portal/auth-helpers';
import { subscribe } from '@/lib/portal/subscriptions';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);
  const result = await subscribe({
    email: body.email,
    source: String(body.source || 'footer'),
    interest: body.interest,
    tags: Array.isArray(body.tags) ? body.tags.slice(0, 10).map((t) => String(t).slice(0, 40)) : [],
    metadata: body.metadata && typeof body.metadata === 'object' ? body.metadata : {},
    consent: body.consent === true,
  });
  if (!result.ok) return json({ ok: false, error: result.error, message: result.message }, 422);
  return json({ ok: true });
}
