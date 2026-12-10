// Almacenamiento de objetos: R2 en producción, disco en desarrollo.
// Las APIs de Node se importan solo cuando no hay binding (en Workers no existen).
const DEV_DIR = '.dev-media';

async function bucket(binding = 'MEDIA') {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return ctx && ctx.env && ctx.env[binding] ? ctx.env[binding] : null;
  } catch {
    return null;
  }
}

export const MARKETING_BASE =
  process.env.R2_MARKETING_BASE || 'https://pub-6ced3f181a69453faa39a33f1c190a0f.r2.dev';

// URL pública de un objeto del bucket de marketing (p. ej. inkuby-marketing).
export function publicObjectUrl(key) {
  return `${MARKETING_BASE.replace(/\/$/, '')}/${String(key).split('/').map(encodeURIComponent).join('/')}`;
}

async function devFile(key, { write } = {}) {
  const { default: fs } = await import('node:fs');
  const { default: path } = await import('node:path');
  const file = path.resolve(process.cwd(), DEV_DIR, key);
  if (write) fs.mkdirSync(path.dirname(file), { recursive: true });
  return { fs, file };
}

export async function putObject(key, bytes, { bucket: binding = 'MEDIA', contentType = 'application/octet-stream' } = {}) {
  const r2 = await bucket(binding);
  if (r2) {
    await r2.put(key, bytes, { httpMetadata: { contentType } });
    return;
  }
  const { fs, file } = await devFile(key, { write: true });
  fs.writeFileSync(file, Buffer.from(bytes));
}

export async function getObject(key, { bucket: binding = 'MEDIA' } = {}) {
  const r2 = await bucket(binding);
  if (r2) {
    const obj = await r2.get(key);
    if (!obj) return null;
    return new Uint8Array(await obj.arrayBuffer());
  }
  const { fs, file } = await devFile(key);
  if (!fs.existsSync(file)) return null;
  return new Uint8Array(fs.readFileSync(file));
}

export async function deleteObject(key, { bucket: binding = 'MEDIA' } = {}) {
  const r2 = await bucket(binding);
  if (r2) {
    await r2.delete(key);
    return;
  }
  const { fs, file } = await devFile(key);
  try {
    fs.unlinkSync(file);
  } catch {
    /* ya no existe */
  }
}
