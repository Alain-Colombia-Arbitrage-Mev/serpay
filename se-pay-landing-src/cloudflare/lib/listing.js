// Lógica compartida del cobro del listing fee con NOWPayments.
// Secretos (Cloudflare Pages → Settings → Variables and Secrets, nunca en el repositorio):
//   NOWPAYMENTS_API_KEY     clave de API de NOWPayments
//   NOWPAYMENTS_IPN_SECRET  secreto IPN (Settings → Payments → Instant payment notifications)
// Variables opcionales:
//   NOWPAYMENTS_SANDBOX = "true"  usa api-sandbox.nowpayments.io
//   SITE_URL            = "https://tu-dominio"  base de las URLs de retorno e IPN
//   LISTING_FEE_USD     = "15000"  tarifa en USD (por defecto 15.000)
// Almacenamiento: binding KV LISTINGS si existe; si no, el KV LEADS con el prefijo "listing:".

export const feeUsd = env => {
  const n = Number(env.LISTING_FEE_USD);
  return Number.isFinite(n) && n > 0 ? n : 15000;
};
export const kv = env => env.LISTINGS || env.LEADS;
export const apiBase = env =>
  env.NOWPAYMENTS_SANDBOX === 'true' ? 'https://api-sandbox.nowpayments.io/v1' : 'https://api.nowpayments.io/v1';
export const key = id => `listing:${id}`;
export const ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// Estados de NOWPayments → estados de la solicitud.
export function mapStatus(s) {
  switch (s) {
    case 'finished':
    case 'confirmed':
      return 'paid';
    case 'confirming':
    case 'sending':
      return 'confirming';
    case 'partially_paid':
      return 'partially_paid';
    case 'failed':
    case 'expired':
    case 'refunded':
      return 'failed';
    default:
      return 'pending'; // waiting y desconocidos
  }
}

// NOWPayments firma el JSON con las claves ordenadas alfabéticamente (también las anidadas).
export function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === 'object') {
    return Object.keys(v).sort().reduce((o, k) => ((o[k] = sortKeys(v[k])), o), {});
  }
  return v;
}

const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

export async function hmacSha512Hex(secret, message) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(message)));
}

// Comparación en tiempo constante.
export function safeEqual(a, b) {
  a = String(a || '').toLowerCase();
  b = String(b || '').toLowerCase();
  if (a.length !== b.length || a.length === 0) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function verifyIpn(rawBody, signature, secret) {
  let payload;
  try { payload = JSON.parse(rawBody); } catch { return null; }
  const expected = await hmacSha512Hex(secret, JSON.stringify(sortKeys(payload)));
  return safeEqual(expected, signature) ? payload : null;
}
