import type { MarketMode, Product } from '../types';

export function formatPLN(amount: number): string {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getUnitPrice(product: Product, mode: MarketMode, quantity = 1, variantDelta = 0): number {
  if (mode === 'b2c') {
    return product.retailGrossPrice + variantDelta;
  }

  // Find highest matching B2B tier
  const sortedTiers = [...product.tiers].sort((a, b) => b.minQty - a.minQty);
  const matching = sortedTiers.find((t) => quantity >= t.minQty);
  const baseNet = matching ? matching.unitNetPrice : product.wholesaleNetPrice;
  return baseNet + Math.round(variantDelta / 1.23);
}

export function calculateEstimatedMarginPct(product: Product, netUnitPrice: number): number {
  const retailNet = product.suggestedRetailGross / 1.23;
  if (retailNet <= 0) return 0;
  return Math.round(((retailNet - netUnitPrice) / retailNet) * 100);
}
