// Donaciones para SER ESPECIAL (Brasil) procesadas con NOWPayments.
// El dinero se recauda con la cuenta de inkuby y se transfiere a la asociación.
export const DONATION_MIN_USD = 5;
export const DONATION_MAX_USD = 10000;
export const DONATION_PREFIX = 'donation:';
export const donationKey = (id) => `${DONATION_PREFIX}${id}`;
export const donationKv = (env) => env.LISTINGS || env.LEADS;
export const DONATION_ORIGIN = 'https://inkuby.com';

export function parseDonationAmount(value) {
  const n = Number(String(value ?? '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(n) || n < DONATION_MIN_USD || n > DONATION_MAX_USD) return null;
  return Math.round(n * 100) / 100;
}

export const donationJson = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
