// Descarga descifrada de un archivo del proyecto.
import { one } from '@/lib/db';
import { unwrapKey, open } from '@/lib/portal/crypto';
import { getObject } from '@/lib/portal/storage';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const { id } = await params;
  const file = await one('select * from files where id = $1', [id]);
  if (!file) return new Response(JSON.stringify({ error: 'no_encontrado' }), { status: 404 });
  const project = await one('select id, status, wrapped_key from projects where id = $1', [file.project_id]);
  if (!project) return new Response(JSON.stringify({ error: 'no_encontrado' }), { status: 404 });
  if (project.status !== 'published') {
    // Solo el dueño o el admin pueden abrirlo antes de publicarse.
    const { userRow, isAdmin } = await import('@/lib/portal/auth-helpers');
    const user = await userRow();
    const owner = await one('select user_id from projects where id = $1', [project.id]);
    if (!(isAdmin(request) || (user && owner && user.id === owner.user_id))) {
      return new Response(JSON.stringify({ error: 'no_publicado' }), { status: 403 });
    }
  }

  const blob = await getObject(file.r2_key);
  if (!blob) return new Response(JSON.stringify({ error: 'sin_objeto' }), { status: 404 });
  const key = await unwrapKey(project.wrapped_key);
  let plain;
  try {
    plain = await open(key, blob, `${file.project_id}:${file.kind}`);
  } catch {
    return new Response(JSON.stringify({ error: 'no_se_pudo_descifrar' }), { status: 500 });
  }

  const headers = {
    'Content-Type': file.content_type,
    'Content-Disposition': `inline; filename="${file.name}"`,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'private, max-age=0, must-revalidate',
  };
  return new Response(plain, { headers });
}
