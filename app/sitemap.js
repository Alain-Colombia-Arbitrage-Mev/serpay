import { PUBLIC_PAGES, SITE_INDEXABLE, SITE_URL } from '@/lib/company';

export default function sitemap() {
  return SITE_INDEXABLE ? PUBLIC_PAGES.map(([path]) => ({ url: SITE_URL + path })) : [];
}
