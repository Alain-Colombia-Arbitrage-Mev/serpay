// Worker que expone la API de Go dentro de un contenedor de Cloudflare.
// El Durable Object arranca la instancia, espera /health y reenvía las peticiones.
import { DurableObject } from 'cloudflare:workers';

const PORT = 8080;
const INACTIVITY_MS = 15 * 60 * 1000;
const STARTUP_TRIES = 150;

export class PortalApi extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.starting = undefined;
  }

  async fetch(request) {
    this.starting ??= this.startAndWait().finally(() => {
      this.starting = undefined;
    });
    await this.starting;

    const url = new URL(request.url);
    url.protocol = 'http:';
    url.host = 'container';
    const forwarded = new Request(url, request);
    forwarded.headers.delete('host');
    return this.ctx.container.getTcpPort(PORT).fetch(forwarded);
  }

  async startAndWait() {
    const c = this.ctx.container;
    if (!c.running) {
      c.start({
        image: c.images.base,
        instance: 'lite',
        enableInternet: true,
        env: this.containerEnv(),
      });
    }
    await c.setInactivityTimeout(INACTIVITY_MS);

    const port = c.getTcpPort(PORT);
    let lastError;
    for (let i = 0; i < STARTUP_TRIES; i++) {
      try {
        const res = await port.fetch('http://container/health', { signal: AbortSignal.timeout(1500) });
        await res.body?.cancel();
        if (res.ok) return;
        lastError = new Error(`health ${res.status}`);
      } catch (err) {
        lastError = err;
      }
      await scheduler.wait(200);
    }
    throw new Error('El contenedor no arrancó a tiempo', { cause: lastError });
  }

  // Todo lo que necesita el binario, tomado de las variables y secretos del Worker.
  containerEnv() {
    const e = this.env;
    const names = [
      'PUBLIC_URL', 'PANEL_URL', 'ALLOWED_ORIGIN', 'ADMIN_TOKEN', 'MASTER_KEY', 'SESSION_SECRET',
      'R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET',
      'D1_ACCOUNT_ID', 'D1_DATABASE_ID', 'D1_API_TOKEN',
      'NOWPAYMENTS_API_KEY', 'NOWPAYMENTS_IPN_SECRET', 'NOWPAYMENTS_SANDBOX',
      'RESEND_API_KEY', 'EMAIL_FROM', 'STORAGE_DIR',
    ];
    const out = { PORT: String(PORT), STORAGE_DIR: '/data' };
    for (const name of names) {
      if (e[name] !== undefined && e[name] !== null && e[name] !== '') out[name] = String(e[name]);
    }
    return out;
  }
}

export default {
  fetch(request, env) {
    const id = env.PORTAL_API.idFromName('api');
    return env.PORTAL_API.get(id).fetch(request);
  },
};
