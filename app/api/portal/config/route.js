import { json } from '@/lib/portal/auth-helpers';
import { listCategories, LISTING_FEE_USD } from '@/lib/portal/categories';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json({ listing_fee_usd: LISTING_FEE_USD, categories: await listCategories() });
}
