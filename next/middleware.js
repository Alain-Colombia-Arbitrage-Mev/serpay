// Fuerza HTTPS cuando la petición llega por http (Cloudflare envía x-forwarded-proto).
// El HSTS y las redirecciones de *.html → ruta limpia están en next.config.mjs.
import { NextResponse } from 'next/server';

const LOCAL = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);

export function middleware(request) {
  const host = request.nextUrl.hostname;
  if (!LOCAL.has(host) && request.headers.get('x-forwarded-proto') === 'http') {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|assets/|favicon.ico).*)'],
};
