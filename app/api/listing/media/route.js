// POST /api/listing/media — material promocional público en el bucket inkuby-marketing.
// Los documentos sensibles siguen cifrados en inkuby-media (sin acceso público).
import { json, ID_RE } from '../../../../lib/listing.js';
import { putObject, publicObjectUrl } from '../../../../lib/portal/storage.js';

export const dynamic = 'force-dynamic';

const KINDS = {
  logo: { max: 5 * 1024 * 1024, types: ['image/png', 'image/jpeg', 'image/webp'] },
  banner: { max: 8 * 1024 * 1024, types: ['image/png', 'image/jpeg', 'image/webp'] },
  video: { max: 60 * 1024 * 1024, types: ['video/mp4', 'video/webm', 'video/quicktime'] },
};
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };

export async function POST(request) {
  const form = await request.formData().catch(() => null);
  if (!form) return json({ ok: false, error: 'Solicitud no válida.' }, 400);
  const draftId = String(form.get('draft_id') || '');
  const kind = String(form.get('kind') || '');
  const file = form.get('file');

  if (!ID_RE.test(draftId)) return json({ ok: false, error: 'draft_invalido' }, 422);
  const conf = KINDS[kind];
  if (!conf) return json({ ok: false, error: 'tipo_invalido', message: 'Solo aceptamos logo, banner o vídeo.' }, 422);
  if (!file || typeof file === 'string') return json({ ok: false, error: 'archivo_requerido' }, 422);
  if (!conf.types.includes(file.type)) {
    return json({ ok: false, error: 'formato_invalido', message: kind === 'video' ? 'Aceptamos MP4, WebM o MOV.' : 'Aceptamos PNG, JPG o WebP.' }, 422);
  }
  if (file.size > conf.max) {
    return json({ ok: false, error: 'archivo_grande', message: kind === 'video' ? 'El vídeo no puede superar 60 MB.' : kind === 'logo' ? 'El logo no puede superar 5 MB.' : 'El banner no puede superar 8 MB.' }, 422);
  }

  const id = crypto.randomUUID();
  const base = kind === 'video' ? 'videos' : 'media';
  const key = `marketing/${base}/${draftId}/${kind}-${id}.${EXT[file.type] || 'bin'}`;
  await putObject(key, new Uint8Array(await file.arrayBuffer()), { bucket: 'MARKETING', contentType: file.type });
  return json({
    ok: true,
    media: {
      id,
      kind,
      name: String(file.name || kind).slice(0, 120),
      size: file.size,
      content_type: file.type,
      url: publicObjectUrl(key),
    },
  }, 201);
}

// Los objetos de marketing son públicos: el GET redirige a su URL pública.
export async function GET(request) {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!/^marketing\//.test(key)) return json({ ok: false, error: 'solicitud_invalida' }, 422);
  return Response.redirect(publicObjectUrl(key), 308);
}
