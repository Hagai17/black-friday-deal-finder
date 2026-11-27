// scoring.js — a simple, explainable deal score from 0 to 100.
// It blends the size of the cut, the honest signal, and the dollars saved,
// so "Best first" sorting floats genuine bargains above inflated headlines.

import { discountPercent, savingsAmount } from "./format.js";

const SIGNAL_POINTS = {
  "new-low": 26,
  "strong": 18,
  "routine": 6,
  "inflated": -6,
};

export function dealScore(deal) {
  const fromDiscount = discountPercent(deal) * 0.55;
  const fromSignal = SIGNAL_POINTS[deal.signal] ?? 0;
  const fromSavings = Math.min(savingsAmount(deal), 200) / 12;
  const raw = fromDiscount + fromSignal + fromSavings;
  return Math.max(1, Math.min(99, Math.round(raw)));
}

export const SIGNAL_LABELS = {
  "new-low": "New low",
  "strong": "Strong price",
  "routine": "Routine sale",
  "inflated": "Inflated claim",
};
