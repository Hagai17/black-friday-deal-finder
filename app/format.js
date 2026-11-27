// format.js — money and discount formatting for DealLedger cards.

export function formatMoney(amount) {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

// The discount is always derived from the two listed prices, never stored,
// so the percentage on a card can never disagree with its prices.
export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingsAmount(deal) {
  return Math.max(0, deal.was - deal.price);
}
