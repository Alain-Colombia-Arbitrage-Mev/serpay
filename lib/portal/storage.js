// Almacenamiento de objetos: R2 en producción, disco en desarrollo.
import fs from 'node:fs';
import path from 'node:path';

async function bucket() {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return ctx && ctx.env && ctx.env.MEDIA ? ctx.env.MEDIA : null;
  } catch {
    return null;
  }
}

const DEV_DIR = path.resolve(process.cwd(), '.dev-media');

export async function putObject(key, bytes, contentType) {
  const r2 = await bucket();
  if (r2) {
    await r2.put(key, bytes, { httpMetadata: { contentType: 'application/octet-stream' } });
    return;
  }
  const file = path.join(DEV_DIR, key);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(bytes));
}

export async function getObject(key) {
  const r2 = await bucket();
  if (r2) {
    const obj = await r2.get(key);
    if (!obj) return null;
    return new Uint8Array(await obj.arrayBuffer());
  }
  const file = path.join(DEV_DIR, key);
  if (!fs.existsSync(file)) return null;
  return new Uint8Array(fs.readFileSync(file));
}

export async function deleteObject(key) {
  const r2 = await bucket();
  if (r2) {
    await r2.delete(key);
    return;
  }
  try {
    fs.unlinkSync(path.join(DEV_DIR, key));
  } catch {
    /* ya no existe */
  }
}
