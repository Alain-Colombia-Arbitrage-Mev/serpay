// Fuerza HTTPS en todo el sitio: redirige http:// → https:// (301) y agrega HSTS.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.protocol === 'http:') {
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  return out;
}
