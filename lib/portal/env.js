// Variables del Worker (bindings y secretos) con respaldo en el .env del proyecto.
let devLoaded = false;

// En desarrollo carga el .env de la carpeta padre (no se versiona).
function loadDevEnv() {
  if (devLoaded) return;
  devLoaded = true;
  if (process.env.NODE_ENV === 'production') return;
  try {
    const fs = require('node:fs');
    const path = require('node:path');
    const file = path.resolve(process.cwd(), '../.env');
    if (!fs.existsSync(file)) return;
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch {
    /* sin sistema de archivos (Workers) */
  }
}

export async function env() {
  loadDevEnv();
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return { ...process.env, ...(ctx.env || {}) };
  } catch {
    return { ...process.env };
  }
}

// La clave maestra puede venir como MASTER_KEY o INKUBY_MASTER_KEY.
export async function masterKeyB64() {
  const e = await env();
  return e.MASTER_KEY || e.INKUBY_MASTER_KEY || '';
}
