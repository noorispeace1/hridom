export function formatBDT(amount: number): string {
  return `৳ ${amount.toLocaleString("en-US")}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
