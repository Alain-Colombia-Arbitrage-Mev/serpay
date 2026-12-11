// POST /api/listing/docs — sube la documentación de una solicitud (cifrada en R2).
import { cfEnv } from '../../../../lib/cf.js';
import { json, ID_RE } from '../../../../lib/listing.js';
import { storeDoc, readDoc } from '../../../../lib/portal/listing-docs.js';
import { DOC_IDS } from '../../../../lib/real-estate.js';

export const dynamic = 'force-dynamic';

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = new Set(['application/pdf', 'image/png', 'image/jpeg', 'image/webp']);

export async function POST(request) {
  const form = await request.formData().catch(() => null);
  if (!form) return json({ ok: false, error: 'Solicitud no válida.' }, 400);
  const draftId = String(form.get('draft_id') || '');
  const kind = String(form.get('kind') || '');
  const file = form.get('file');

  if (!ID_RE.test(draftId)) return json({ ok: false, error: 'draft_invalido' }, 422);
  if (!DOC_IDS.includes(kind)) return json({ ok: false, error: 'documento_invalido' }, 422);
  if (!file || typeof file === 'string') return json({ ok: false, error: 'archivo_requerido' }, 422);
  if (file.size > MAX_BYTES) return json({ ok: false, error: 'archivo_grande', message: 'El archivo supera 10 MB.' }, 422);
  if (!TYPES.has(file.type)) return json({ ok: false, error: 'formato_invalido', message: 'Aceptamos PDF, JPG, PNG o WebP.' }, 422);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const docId = crypto.randomUUID();
  await storeDoc({ draftId, docId, kind, bytes });
  return json({
    ok: true,
    doc: { id: docId, kind, name: String(file.name || kind).slice(0, 120), size: file.size, content_type: file.type },
  }, 201);
}

// GET /api/listing/docs?draft=&doc=&kind= — descarga interna (solo administración).
export async function GET(request) {
  const env = await cfEnv();
  const admin = request.headers.get('x-admin-token');
  if (!env.ADMIN_TOKEN || admin !== env.ADMIN_TOKEN) return json({ ok: false, error: 'no_autorizado' }, 401);
  const url = new URL(request.url);
  const draftId = url.searchParams.get('draft') || '';
  const docId = url.searchParams.get('doc') || '';
  const kind = url.searchParams.get('kind') || '';
  if (!ID_RE.test(draftId) || !ID_RE.test(docId) || !DOC_IDS.includes(kind)) return json({ ok: false, error: 'solicitud_invalida' }, 422);
  try {
    const bytes = await readDoc({ draftId, docId, kind });
    if (!bytes) return json({ ok: false, error: 'no_encontrado' }, 404);
    return new Response(bytes, {
      headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' },
    });
  } catch {
    return json({ ok: false, error: 'no_encontrado' }, 404);
  }
}
