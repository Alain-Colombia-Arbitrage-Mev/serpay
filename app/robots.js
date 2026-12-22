import { SITE_INDEXABLE, SITE_URL } from '@/lib/company';

export default function robots() {
  if (!SITE_INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/panel'] },
    sitemap: SITE_URL + '/sitemap.xml',
  };
}
