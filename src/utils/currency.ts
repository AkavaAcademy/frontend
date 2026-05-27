/** Official fixed BGN/EUR exchange rate */
export const BGN_TO_EUR_RATE = 1.95583;

export function convertBgnToEur(bgn: number): number {
  return Math.round(bgn / BGN_TO_EUR_RATE);
}

export function formatEurPrice(eur: number): string {
  return `${eur.toLocaleString('bg-BG')} €`;
}

export function formatEurRange(minBgn: number, maxBgn: number): string {
  return `${formatEurPrice(convertBgnToEur(minBgn))} - ${formatEurPrice(convertBgnToEur(maxBgn))}`;
}
