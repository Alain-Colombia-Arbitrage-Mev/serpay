// Cliente del portal: las rutas viven en el propio sitio bajo /api/portal.
const BASE = '/api/portal';

// Compatibilidad: el panel usa API para construir URLs de archivos.
export const API = '';

function resolvePath(path) {
  if (path.startsWith(BASE)) return path;
  if (path.startsWith('/api/')) return BASE + path.slice(4);
  return BASE + path;
}

export function fileUrl(id) {
  return `${BASE}/files/${id}`;
}

export const isConfigured = () => true;

export async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(resolvePath(path), { credentials: 'same-origin', ...options, headers });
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
  rejected: 'Rechazado',
  archived: 'Archivado',
};

export const STATUS_STYLE = {
  draft: 'bg-inset text-muted',
  pending: 'bg-warning-soft text-warning',
  paid: 'bg-lime-soft text-petrol',
  published: 'bg-petrol text-white',
};
