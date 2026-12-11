// Configuración pública de economía de proyectos.
import { json } from '@/lib/portal/auth-helpers';
import { getPricing } from '@/lib/portal/pricing';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return json(await getPricing());
  } catch (err) {
    console.error('[portal] pricing', err.message);
    return json({ error: 'no_se_pudo_cargar' }, 500);
  }
}
