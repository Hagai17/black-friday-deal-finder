// app.js — DealLedger wiring: reads the filter state from the controls
// (and from the URL hash, so a view can be linked or screenshotted),
// renders the matching deals, and keeps the counts honest.

import { DEALS } from "./data.js";
import { listCategories, listStores, filterDeals } from "./filters.js";
import { gridHtml } from "./render.js";

const els = {
  search: document.querySelector("#search-input"),
  category: document.querySelector("#category-select"),
  store: document.querySelector("#store-select"),
  discount: document.querySelector("#discount-select"),
  signal: document.querySelector("#signal-select"),
  sort: document.querySelector("#sort-select"),
  grid: document.querySelector("#deal-grid"),
  count: document.querySelector("#result-count"),
  clear: document.querySelector("#clear-filters"),
};

function fillSelect(select, values, allLabel) {
  const options = [`<option value="all">${allLabel}</option>`];
  for (const value of values) {
    options.push(`<option value="${value}">${value}</option>`);
  }
  select.innerHTML = options.join("");
}

function readState() {
  return {
    query: els.search.value.trim(),
    category: els.category.value,
    store: els.store.value,
    signal: els.signal.value,
    minDiscount: Number(els.discount.value) || 0,
    sort: els.sort.value,
  };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "all") params.set("cat", state.category);
  if (state.store !== "all") params.set("store", state.store);
  if (state.signal !== "all") params.set("signal", state.signal);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "best") params.set("sort", state.sort);
  const hash = params.toString();
  history.replaceState(null, "", hash ? `#${hash}` : location.pathname);
}

function applyHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  if (params.has("q")) els.search.value = params.get("q");
  if (params.has("cat")) els.category.value = params.get("cat");
  if (params.has("store")) els.store.value = params.get("store");
  if (params.has("signal")) els.signal.value = params.get("signal");
  if (params.has("min")) els.discount.value = params.get("min");
  if (params.has("sort")) els.sort.value = params.get("sort");
}

function render() {
  const state = readState();
  const shown = filterDeals(DEALS, state);
  els.grid.innerHTML = gridHtml(shown);
  els.count.textContent = `Showing ${shown.length} of ${DEALS.length} checked deals`;
  writeHash(state);
}

function resetFilters() {
  els.search.value = "";
  els.category.value = "all";
  els.store.value = "all";
  els.signal.value = "all";
  els.discount.value = "0";
  els.sort.value = "best";
  render();
}

function init() {
  fillSelect(els.category, listCategories(DEALS), "All categories");
  fillSelect(els.store, listStores(DEALS), "All stores");
  applyHash();
  render();
  for (const el of [els.search, els.category, els.store, els.discount, els.signal, els.sort]) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  }
  els.clear.addEventListener("click", resetFilters);
  // A pasted or shared link can change the hash after load; follow it.
  // (render() writes the hash back with replaceState, which does not fire
  // this event, so there is no loop.)
  window.addEventListener("hashchange", () => {
    applyHash();
    render();
  });
}

init();
