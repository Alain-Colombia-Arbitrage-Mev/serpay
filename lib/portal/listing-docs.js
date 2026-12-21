// Documentación de solicitudes de listing: cifrada con MASTER_KEY y guardada en R2.
import { putObject, getObject } from './storage';

const AAD = (draftId, kind) => `listing-doc:${draftId}:${kind}`;

async function masterKey() {
  const { masterKeyB64 } = await import('./env');
  const raw = await masterKeyB64();
  if (!raw) throw new Error('falta MASTER_KEY');
  const bytes = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0));
  if (bytes.length !== 32) throw new Error('MASTER_KEY debe ser 32 bytes en base64');
  return crypto.subtle.importKey('raw', bytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

export function docKey(draftId, docId) {
  return `listing-docs/${draftId}/${docId}.bin`;
}

export async function sealDoc(draftId, kind, bytes) {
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

export async function openDoc(draftId, kind, blob) {
  const key = await masterKey();
  return new Uint8Array(
    await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: blob.slice(0, 12), additionalData: new TextEncoder().encode(AAD(draftId, kind)) },
      key,
      blob.slice(12)
    )
  );
}

export async function storeDoc({ draftId, docId, kind, bytes }) {
  await putObject(docKey(draftId, docId), await sealDoc(draftId, kind, bytes));
  return docKey(draftId, docId);
}

export async function readDoc({ draftId, docId, kind }) {
  const blob = await getObject(docKey(draftId, docId));
  if (!blob) return null;
  return openDoc(draftId, kind, blob);
}
