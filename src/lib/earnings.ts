/** Same fee as the app (lib/fees.ts in the app repo): 15%, in basis points, rounded to the cent. */
export const PLATFORM_FEE_BPS = 1500;

export interface Earnings {
  totalCents: number;
  feeCents: number;
  payoutCents: number;
  monthlyCents: number;
}

/** Reads a number typed into a field and keeps it between min and max. */
function parseClamped(value: string, min: number, max: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
}

export function estimateEarnings(price: string, spaces: string, events: string): Earnings {
  const priceCents = Math.round(parseClamped(price, 0, 500) * 100);
  const totalCents = priceCents * Math.round(parseClamped(spaces, 1, 50));
  const feeCents = Math.round((totalCents * PLATFORM_FEE_BPS) / 10000);
  const payoutCents = totalCents - feeCents;
  const monthlyCents = payoutCents * Math.round(parseClamped(events, 1, 31));
  return { totalCents, feeCents, payoutCents, monthlyCents };
}

export function formatMoney(cents: number): string {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
