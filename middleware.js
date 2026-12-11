// Dominio canónico y HTTPS.
// - www.inkuby.com → 301 a inkuby.com (misma ruta y query)
// - http → https cuando Cloudflare lo informa por x-forwarded-proto
// El HSTS y las redirecciones de *.html → ruta limpia están en next.config.mjs.
import { NextResponse } from 'next/server';

const LOCAL = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);
const CANONICAL_HOST = 'inkuby.com';
const WWW = new Set(['www.inkuby.com']);

export function middleware(request) {
  const url = request.nextUrl.clone();
  const host = url.hostname;

  if (WWW.has(host)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  if (!LOCAL.has(host) && request.headers.get('x-forwarded-proto') === 'http') {
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|assets/|favicon.ico).*)'],
};
