// Subida de brochure, vídeo o imagen: se cifra antes de guardarse.
import { json, fail, userRow, isAdmin } from '@/lib/portal/auth-helpers';
import { query, one } from '@/lib/db';
import { unwrapKey, seal } from '@/lib/portal/crypto';
import { putObject } from '@/lib/portal/storage';
import { recordEvent } from '@/lib/portal/events';

export const dynamic = 'force-dynamic';

const ALLOWED = new Set([
  'application/pdf',
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const KINDS = new Set(['brochure', 'video', 'image', 'logo', 'banner']);
const MAX_BYTES = 100 * 1024 * 1024; // límite de cuerpo del Worker

export async function POST(request, { params }) {
  const { id } = await params;
  const project = await one('select id, user_id, status, wrapped_key from projects where id = $1', [id]);
  if (!project) return fail('no_encontrado', 404);

  const user = await userRow();
  const admin = isAdmin(request);
  if (!(admin || (user && user.id === project.user_id))) return fail('sin_permiso', 403);

  const form = await request.formData();
  const kind = String(form.get('kind') || '');
  const file = form.get('file');
  if (!KINDS.has(kind)) return fail('tipo_invalido', 400);
  if (!file || typeof file === 'string') return fail('falta_archivo', 400);
  if (!ALLOWED.has(file.type)) return fail('formato_no_permitido', 415);
  if (file.size > MAX_BYTES) return fail('archivo_demasiado_grande', 413);

  const key = await unwrapKey(project.wrapped_key);
  const plain = new Uint8Array(await file.arrayBuffer());
  const cipher = await seal(key, plain, `${id}:${kind}`);

  const inserted = await one(
    `insert into files (project_id, kind, name, content_type, size_bytes, object_key)
     values ($1,$2,$3,$4,$5,$6) returning id`,
    [id, kind, file.name || 'archivo', file.type, file.size, 'pending']
  );
  const objectKey = `${id}/${inserted.id}.bin`;
  await putObject(objectKey, cipher, 'application/octet-stream');
  const saved = await one(
    `update files set object_key = $2 where id = $1
     returning id, kind, name, content_type, size_bytes as size, created_at`,
    [inserted.id, objectKey]
  );
  if (kind === 'image' || kind === 'banner') {
    await query(
      `update projects set cover_file_id = coalesce(cover_file_id, $2) where id = $1`,
      [id, inserted.id]
    );
  }
  await recordEvent(id, 'file_uploaded', {
    actor: admin ? 'admin' : 'user',
    actorId: user ? user.id : null,
    data: { kind, fileId: inserted.id, size: file.size },
  });
  return json(saved, 201);
}
