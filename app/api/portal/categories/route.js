import { json } from '@/lib/portal/auth-helpers';
import { listCategories } from '@/lib/portal/categories';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json({ categories: await listCategories() });
}
