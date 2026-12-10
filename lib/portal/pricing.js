// Economía de proyectos: tramos de fee y comisión por categoría.
// Todo el dinero se maneja en centavos (enteros) para evitar errores de coma flotante.
import { query } from '@/lib/db';
import { simulate as computeSimulation } from '@/lib/pricing-math';

export { MIN_CAPITAL_CENTS, MAX_CAPITAL_CENTS } from '@/lib/pricing-math';

export async function getPricing() {
  const [tiers, categories, settings] = await Promise.all([
    query(`select id, name, min_cents, max_cents, fee_cents, sort_order, active
           from pricing_tiers where active order by sort_order`),
    query(`select id, name, icon, commission_bps, sort_order, active
           from pricing_categories where active order by sort_order`),
    query(`select key, value from pricing_settings`),
  ]);
  const settingsMap = Object.fromEntries(settings.rows.map((r) => [r.key, r.value]));
  return {
    tiers: tiers.rows,
    categories: categories.rows,
    settings: settingsMap,
    range: { min_cents: 100_000_000, max_cents: 2_000_000_000 },
  };
}

export function simulate(input) {
  return computeSimulation(input);
}
