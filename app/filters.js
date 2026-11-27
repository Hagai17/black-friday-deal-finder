// filters.js — pure search, filter and sort logic over the deal list.
// Kept free of DOM code so the rules are easy to read and test.

import { discountPercent, savingsAmount } from "./format.js";
import { dealScore } from "./scoring.js";

export function listCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function listStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function matchesSearch(deal, query) {
  if (!query) return true;
  const haystack = [
    deal.name, deal.store, deal.category,
    ...deal.alsoAt.map((a) => a.store),
  ].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
}

export function applyFilters(deals, state) {
  return deals.filter((deal) => {
    if (!matchesSearch(deal, state.query)) return false;
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.signal !== "all" && deal.signal !== state.signal) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    return true;
  });
}

const SORTERS = {
  "best": (a, b) => dealScore(b) - dealScore(a),
  "discount": (a, b) => discountPercent(b) - discountPercent(a),
  "savings": (a, b) => savingsAmount(b) - savingsAmount(a),
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
};

export function applySort(deals, sortKey) {
  const sorter = SORTERS[sortKey] || SORTERS.best;
  return [...deals].sort(sorter);
}

export function filterDeals(deals, state) {
  return applySort(applyFilters(deals, state), state.sort);
}
