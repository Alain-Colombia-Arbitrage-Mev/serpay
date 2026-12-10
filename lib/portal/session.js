// Sesiones del portal: cookie firmada con HMAC-SHA256 (WebCrypto).
import { cookies } from 'next/headers';

const COOKIE = 'inkuby_session';
const DAY = 24 * 60 * 60;

function secret() {
  return process.env.SESSION_SECRET || process.env.INKUBY_SECRET || 'desarrollo-clave-de-sesion';
}

function b64url(bytes) {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function hmac(data) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
}

export async function createSession(userId) {
  const payload = JSON.stringify({ uid: userId, exp: Math.floor(Date.now() / 1000) + 30 * DAY });
  const body = b64url(new TextEncoder().encode(payload));
  const sig = b64url(await hmac(body));
  return `${body}.${sig}`;
}

export async function readSession(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = b64url(await hmac(body));
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(fromB64url(body)));
    if (!data.uid || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}

export async function currentUser() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  return readSession(token);
}

export const cookieName = COOKIE;
export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 30 * DAY,
};
