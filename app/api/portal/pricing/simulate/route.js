// Simulación validada en el servidor (el frontend solo muestra el resultado).
import { json, fail } from '@/lib/portal/auth-helpers';
import { getPricing, simulate } from '@/lib/portal/pricing';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);
  const target = Number(body.target_cents);
  const expected = body.expected_cents === undefined ? target : Number(body.expected_cents);
  if (!Number.isFinite(target) || target <= 0) return fail('capital_invalido', 422);
  if (!Number.isFinite(expected) || expected < 0) return fail('capital_levantado_invalido', 422);
  if (expected > target) return fail('levantado_mayor_que_objetivo', 422);

  const pricing = await getPricing();
  const result = simulate({
    tiers: pricing.tiers,
    categories: pricing.categories,
    settings: pricing.settings,
    categoryId: String(body.category_id || ''),
    targetCents: target,
    expectedCents: expected,
    feeFromCapital: body.fee_from_capital,
  });
  return json({ simulation: result, settings: pricing.settings });
}
