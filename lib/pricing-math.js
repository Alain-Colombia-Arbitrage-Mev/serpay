// Cálculos de economía de proyectos, compartidos por servidor y cliente.
// Dinero siempre en centavos enteros (sin coma flotante).
export const MIN_CAPITAL_CENTS = 100_000_000; // $1M
export const MAX_CAPITAL_CENTS = 2_000_000_000; // $20M
export const COMMISSION_PENDING_LABEL = 'Tarifa personalizada';

export function tierFor(tiers, capitalCents) {
  const list = [...(tiers || [])].sort((a, b) => Number(a.min_cents) - Number(b.min_cents));
  if (list.length === 0) return null;
  const last = list[list.length - 1];
  return list.find((t) => {
    const min = Number(t.min_cents);
    if (capitalCents < min) return false;
    if (t.max_cents === null) return true;
    // El tramo superior incluye su tope ($20M entra en Enterprise).
    return t.id === last.id ? capitalCents <= Number(t.max_cents) : capitalCents < Number(t.max_cents);
  }) || null;
}

export function feeFromCapital(settings, override) {
  if (typeof override === 'boolean') return override;
  return Boolean(settings && settings.fee_timing === 'from_capital');
}

export function simulate({ tiers, categories, settings, categoryId, targetCents, expectedCents, feeFromCapital: override }) {
  const category = (categories || []).find((c) => c.id === categoryId) || null;
  const target = Math.max(MIN_CAPITAL_CENTS, Math.min(MAX_CAPITAL_CENTS, Math.round(Number(targetCents) || 0)));
  const expected = Math.max(0, Math.min(target, Math.round(Number(expectedCents ?? target))));
  const tier = tierFor(tiers, target);
  const fee = tier ? Number(tier.fee_cents) : null;
  const bps = category ? category.commission_bps : null;
  const commission = bps === null || bps === undefined ? null : Math.round((expected * Number(bps)) / 10_000);
  const discountFee = feeFromCapital(settings, override);
  const feeInCapital = fee !== null && discountFee ? fee : 0;
  const total = fee === null || commission === null ? null : fee + commission;
  const net = total === null ? null : expected - commission - feeInCapital;
  return {
    category: category ? { id: category.id, name: category.name } : null,
    tier: tier ? { id: tier.id, name: tier.name } : null,
    target_cents: target,
    expected_cents: expected,
    fee_cents: fee,
    fee_from_capital: discountFee,
    commission_bps: bps ?? null,
    commission_cents: commission,
    total_cost_cents: total,
    net_capital_cents: net,
    pending: {
      commission: commission === null,
      fee: fee === null,
      fee_timing: !settings || settings.fee_timing === null || settings.fee_timing === undefined,
    },
  };
}

export function usd(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format((Number(cents) || 0) / 100);
}

export function usdCompact(cents) {
  const n = (Number(cents) || 0) / 100;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  return `$${Math.round(n / 1000)}K`;
}
