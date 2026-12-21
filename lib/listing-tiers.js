// Escalones del listing fee según el capital objetivo (en centavos de USD).
// Starter $10.000 · Growth $15.000 · Enterprise $20.000.
export const LISTING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    fee_cents: 1000000,
    min_cents: 100000000, // $1M
    max_cents: 500000000, // $5M (exclusivo)
    capital_label: '$1M – $5M',
    note: 'Costos operativos incluidos',
  },
  {
    id: 'growth',
    name: 'Growth',
    fee_cents: 1500000,
    min_cents: 500000000, // $5M
    max_cents: 1500000000, // $15M (exclusivo)
    capital_label: '$5M – $15M',
    note: 'Costos operativos incluidos',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    fee_cents: 2000000,
    min_cents: 1500000000, // $15M
    max_cents: 2000000000, // $20M (incluido)
    capital_label: '$15M – $20M',
    note: 'Costos operativos incluidos',
  },
];

export const MIN_CAPITAL_CENTS = 100000000; // $1M
export const MAX_CAPITAL_CENTS = 2000000000; // $20M

export function tierForCapital(cents) {
  const n = Number(cents);
  if (!Number.isFinite(n) || n < MIN_CAPITAL_CENTS || n > MAX_CAPITAL_CENTS) return null;
  return (
    LISTING_TIERS.find((t) => n >= t.min_cents && (n < t.max_cents || t.id === 'enterprise')) || null
  );
}

export function feeForCapital(cents) {
  const tier = tierForCapital(cents);
  return tier ? { tier, fee_cents: tier.fee_cents } : null;
}

export function usd(cents) {
  return `$${Math.round(Number(cents) / 100).toLocaleString('en-US')}`;
}

export function usdBand(tier) {
  return tier?.capital_label || 'Fuera de rango';
}

export function planById(id) {
  return LISTING_TIERS.find((t) => t.id === id) || null;
}

export function bandForTier(tier) {
  return tier ? `${usd(tier.min_cents)} – ${usd(tier.max_cents)}` : '';
}
