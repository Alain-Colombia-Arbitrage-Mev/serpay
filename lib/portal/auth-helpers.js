// Utilidades comunes de autenticación y respuestas del portal.
import { NextResponse } from 'next/server';
import { currentUser } from './session';
import { one } from '@/lib/db';

export function json(data, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(code, status = 400, message) {
  return NextResponse.json({ ok: false, error: code, ...(message ? { message } : {}) }, { status });
}

export async function userRow() {
  const session = await currentUser();
  if (!session) return null;
  return one('select id, email, wallet from users where id = $1', [session.uid]);
}

export async function requireUser() {
  const user = await userRow();
  if (!user) throw Object.assign(new Error('sin_sesion'), { status: 401 });
  return user;
}

export function isAdmin(request) {
  const expected = process.env.ADMIN_TOKEN;
  const got = request.headers.get('x-admin-token');
  return Boolean(expected) && got === expected;
}
