// Cliente del API del portal (servicio Go). En local apunta a localhost:8099;
// en producción se define NEXT_PUBLIC_PORTAL_API con la URL pública del API.
// En desarrollo apunta al servicio Go local; en producción se define al construir.
export const API =
  process.env.NEXT_PUBLIC_PORTAL_API ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:8099' : '');

export const isConfigured = () => Boolean(API);

export async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(API + path, { credentials: 'include', ...options, headers });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error((data && data.error) || `http_${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const money = (cents, currency = 'USD') =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency, maximumFractionDigits: 0 }).format((cents || 0) / 100);

export const STATUS_LABEL = {
  draft: 'Borrador',
  pending: 'Pendiente de pago',
  paid: 'Pagado, en revisión',
  published: 'Publicado',
};

export const STATUS_STYLE = {
  draft: 'bg-inset text-muted',
  pending: 'bg-warning-soft text-warning',
  paid: 'bg-lime-soft text-petrol',
  published: 'bg-petrol text-white',
};
