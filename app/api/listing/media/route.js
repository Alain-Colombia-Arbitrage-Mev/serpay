// POST /api/listing/media — sube logo o banner de la empresa para la solicitud.
import { cfEnv } from '../../../../lib/cf.js';
import { json, ID_RE } from '../../../../lib/listing.js';
import { storeMedia, readMedia } from '../../../../lib/portal/listing-media.js';

export const dynamic = 'force-dynamic';

const KINDS = { logo: 5 * 1024 * 1024, banner: 8 * 1024 * 1024 };
const TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

export async function POST(request) {
  const form = await request.formData().catch(() => null);
  if (!form) return json({ ok: false, error: 'Solicitud no válida.' }, 400);
  const draftId = String(form.get('draft_id') || '');
  const kind = String(form.get('kind') || '');
  const file = form.get('file');

  if (!ID_RE.test(draftId)) return json({ ok: false, error: 'draft_invalido' }, 422);
  if (!KINDS[kind]) return json({ ok: false, error: 'tipo_invalido', message: 'Solo aceptamos logo o banner.' }, 422);
  if (!file || typeof file === 'string') return json({ ok: false, error: 'archivo_requerido' }, 422);
  if (!TYPES.has(file.type)) return json({ ok: false, error: 'formato_invalido', message: 'Aceptamos PNG, JPG o WebP.' }, 422);
  if (file.size > KINDS[kind]) {
    return json({ ok: false, error: 'archivo_grande', message: kind === 'logo' ? 'El logo no puede superar 5 MB.' : 'El banner no puede superar 8 MB.' }, 422);
  }

  const id = crypto.randomUUID();
  await storeMedia({ draftId, kind, id, bytes: new Uint8Array(await file.arrayBuffer()) });
  return json({
    ok: true,
    media: { id, kind, name: String(file.name || kind).slice(0, 120), size: file.size, content_type: file.type },
  }, 201);
}

// GET interno para administración.
export async function GET(request) {
  const env = await cfEnv();
  const admin = request.headers.get('x-admin-token');
  if (!env.ADMIN_TOKEN || admin !== env.ADMIN_TOKEN) return json({ ok: false, error: 'no_autorizado' }, 401);
  const url = new URL(request.url);
  const draftId = url.searchParams.get('draft') || '';
  const kind = url.searchParams.get('kind') || '';
  const id = url.searchParams.get('id') || '';
  if (!ID_RE.test(draftId) || !ID_RE.test(id) || !KINDS[kind]) return json({ ok: false, error: 'solicitud_invalida' }, 422);
  try {
    const bytes = await readMedia({ draftId, kind, id });
    if (!bytes) return json({ ok: false, error: 'no_encontrado' }, 404);
    return new Response(bytes, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' } });
  } catch {
    return json({ ok: false, error: 'no_encontrado' }, 404);
  }
}
