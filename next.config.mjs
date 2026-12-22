/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'standalone',
  images: { unoptimized: true },
  env: { ASSET_V: Date.now().toString(36) },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page.html', destination: '/:page', permanent: true },
      // Red de seguridad: HTML cacheado antiguo pedía las fotos en .jpg (ahora son .webp)
      { source: '/assets/img/:file.jpg', destination: '/assets/img/:file.webp', permanent: false },
    ];
  },
  async headers() {
    const hsts = { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' };
    const security = [
      hsts,
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'" },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];
    return [
      { source: '/:path*', headers: security },
      { source: '/assets/investors.json', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      { source: '/assets/styles.css', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/assets/app.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/assets/projects.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      // HTML siempre fresco: los cambios del sitio no deben quedar cacheados un año en el borde.
      { source: '/:path((?!assets/|_next/).*)', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};

export default nextConfig;
