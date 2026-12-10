import { json } from '@/lib/portal/auth-helpers';
import { CATEGORIES } from '@/lib/portal/categories';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json({ categories: CATEGORIES });
}
