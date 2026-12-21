// Multimedia de las solicitudes de proyecto (logo y banner) cifrada en R2.
import { putObject, getObject } from './storage';

const AAD = (draftId, kind) => `listing-media:${draftId}:${kind}`;

async function masterKey() {
  const { masterKeyB64 } = await import('./env');
  const raw = await masterKeyB64();
  if (!raw) throw new Error('falta MASTER_KEY');
  const bytes = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0));
  if (bytes.length !== 32) throw new Error('MASTER_KEY debe ser 32 bytes en base64');
  return crypto.subtle.importKey('raw', bytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

export function mediaKey(draftId, kind, id) {
  return `listing-media/${draftId}/${kind}-${id}.bin`;
}

export async function sealMedia(draftId, kind, bytes) {
  const key = await masterKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(AAD(draftId, kind)) }, key, bytes)
  );
  const out = new Uint8Array(iv.length + ct.length);
  out.set(iv);
  out.set(ct, iv.length);
  return out;
}

export async function storeMedia({ draftId, kind, id, bytes }) {
  await putObject(mediaKey(draftId, kind, id), await sealMedia(draftId, kind, bytes));
  return mediaKey(draftId, kind, id);
}

export async function readMedia({ draftId, kind, id }) {
  const blob = await getObject(mediaKey(draftId, kind, id));
  if (!blob) return null;
  const key = await masterKey();
  return new Uint8Array(
    await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: blob.slice(0, 12), additionalData: new TextEncoder().encode(AAD(draftId, kind)) },
      key,
      blob.slice(12)
    )
  );
}
