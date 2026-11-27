// render.js — builds the HTML for one deal card and for the whole grid.

import { formatMoney, discountPercent, savingsAmount } from "./format.js";
import { dealScore, SIGNAL_LABELS } from "./scoring.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function alsoAtLine(deal) {
  if (!deal.alsoAt || deal.alsoAt.length === 0) return "";
  const parts = deal.alsoAt.map(
    (a) => `${escapeHtml(a.store)} ${formatMoney(a.price)}`,
  );
  return `<p class="also-at">Also: ${parts.join(" · ")}</p>`;
}

function noteLine(deal) {
  if (!deal.note) return "";
  return `<p class="deal-note">${escapeHtml(deal.note)}</p>`;
}

export function dealCardHtml(deal) {
  const pct = discountPercent(deal);
  const score = dealScore(deal);
  const readLine = deal.storeChecked
    ? `Price read at the store page · ${escapeHtml(deal.readAt)}`
    : `Price read in ${escapeHtml(deal.readAt)}`;
  return `
  <article class="deal-card" data-id="${escapeHtml(deal.id)}">
    <div class="card-top">
      <span class="category-tag">${escapeHtml(deal.category)}</span>
      <span class="signal-badge signal-${escapeHtml(deal.signal)}">${escapeHtml(SIGNAL_LABELS[deal.signal] || deal.signal)}</span>
    </div>
    <h3 class="deal-name">${escapeHtml(deal.name)}</h3>
    <p class="deal-store">at <strong>${escapeHtml(deal.store)}</strong></p>
    <div class="price-row">
      <span class="sale-price">${formatMoney(deal.price)}</span>
      <span class="usual-price">${formatMoney(deal.was)}</span>
      <span class="discount-pill">−${pct}%</span>
    </div>
    <p class="savings-line">You save ${formatMoney(savingsAmount(deal))} · Deal score <strong>${score}</strong>/100</p>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    ${alsoAtLine(deal)}
    ${noteLine(deal)}
    <p class="checked-line">Checked ${escapeHtml(deal.checked)} · ${readLine}</p>
    <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
  </article>`;
}

export function gridHtml(deals) {
  if (deals.length === 0) {
    return `<p class="empty-state">No deals match those filters. Loosen the discount floor or clear the search to see the full ledger.</p>`;
  }
  return deals.map(dealCardHtml).join("");
}
