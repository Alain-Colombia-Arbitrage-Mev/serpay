// Cifrado en reposo del portal: clave de datos por proyecto envuelta con la maestra.
const enc = new TextEncoder();
const dec = new TextDecoder();

function b64(bytes) {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s);
}
function unb64(str) {
  return Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
}

async function masterKey() {
  const { masterKeyB64 } = await import('./env');
  const raw = await masterKeyB64();
  if (!raw) throw new Error('falta MASTER_KEY');
  const bytes = unb64(raw);
  if (bytes.length !== 32) throw new Error('MASTER_KEY debe ser 32 bytes en base64');
  return crypto.subtle.importKey('raw', bytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

// Genera una clave de datos y la devuelve envuelta (base64 de iv+cifrado).
export async function newWrappedKey() {
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key));
  const master = await masterKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const wrapped = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, master, raw));
  const out = new Uint8Array(iv.length + wrapped.length);
  out.set(iv);
  out.set(wrapped, iv.length);
  return { key, wrapped: b64(out) };
}

export async function unwrapKey(wrappedB64) {
  const blob = unb64(wrappedB64);
  const master = await masterKey();
  const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: blob.slice(0, 12) }, master, blob.slice(12));
  return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
}

// Cifra bytes con AAD ligado al proyecto/archivo. Devuelve bytes iv+cifrado.
export async function seal(key, bytes, aad) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(aad) }, key, bytes)
  );
  const out = new Uint8Array(iv.length + ct.length);
  out.set(iv);
  out.set(ct, iv.length);
  return out;
}

export async function open(key, blob, aad) {
  const iv = blob.slice(0, 12);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv, additionalData: enc.encode(aad) },
    key,
    blob.slice(12)
  );
  return new Uint8Array(plain);
}

export { b64, unb64, dec };
