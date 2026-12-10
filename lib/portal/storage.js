// Almacenamiento de objetos: R2 en producción, disco en desarrollo.
// Las APIs de Node se importan solo cuando no hay binding (en Workers no existen).
const DEV_DIR = '.dev-media';

async function bucket() {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return ctx && ctx.env && ctx.env.MEDIA ? ctx.env.MEDIA : null;
  } catch {
    return null;
  }
}

async function devFile(key, { write } = {}) {
  const { default: fs } = await import('node:fs');
  const { default: path } = await import('node:path');
  const file = path.resolve(process.cwd(), DEV_DIR, key);
  if (write) fs.mkdirSync(path.dirname(file), { recursive: true });
  return { fs, file };
}

export async function putObject(key, bytes) {
  const r2 = await bucket();
  if (r2) {
    await r2.put(key, bytes, { httpMetadata: { contentType: 'application/octet-stream' } });
    return;
  }
  const { fs, file } = await devFile(key, { write: true });
  fs.writeFileSync(file, Buffer.from(bytes));
}

export async function getObject(key) {
  const r2 = await bucket();
  if (r2) {
    const obj = await r2.get(key);
    if (!obj) return null;
    return new Uint8Array(await obj.arrayBuffer());
  }
  const { fs, file } = await devFile(key);
  if (!fs.existsSync(file)) return null;
  return new Uint8Array(fs.readFileSync(file));
}

export async function deleteObject(key) {
  const r2 = await bucket();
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
