// Acceso a los bindings de Cloudflare (KV, secretos) desde route handlers.
// En Workers los entrega OpenNext; en `next start` caemos a process.env.
export async function cfEnv() {
  // En pruebas (node --test) se inyecta el entorno con globalThis.__CF_ENV__.
  if (globalThis.__CF_ENV__) return globalThis.__CF_ENV__;
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return ctx.env || process.env;
  } catch {
    return process.env;
  }
}

export async function cfRequest(request) {
  let cf = request.cf;
  if (!cf) {
    try {
      const { getCloudflareContext } = await import('@opennextjs/cloudflare');
      cf = (await getCloudflareContext({ async: true })).cf;
    } catch {}
  }
  return cf || {};
}
