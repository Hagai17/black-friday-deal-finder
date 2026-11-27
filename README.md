[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=badge&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Hagai17/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=badge&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Hagai17/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=badge&utm_campaign=black-friday-deal-finder-01)

# DealLedger — Black Friday deals, read at the store and stamped

DealLedger is a hand-checked ledger of real Black Friday and Cyber Monday 2026
deals. Every one of its 37 deals was found and read on **Friday 27 November
2026** (WIB, UTC+7): the product, its store, a link to the product at that
store, the sale price, the usual price, the discount computed from those two
prices, the time the price was read, and an honest signal — *new low*,
*strong price*, *routine sale*, or *inflated claim* — with the evidence for
that call written on the card.

## How the deals were checked

Prices were read in The Verge's Black Friday deals roundup (updated
26 November 2026), which names the store and the price for each deal. Cards
marked “Price read at the store page” were also opened on the store's own
product page the same evening — Best Buy, the PlayStation Store, Target and
Amazon among them — and matched there. Each card also lists the same product's
price at other stores when the roundup listed one, plus any promo code or
condition a price depends on (for example the Eufy and SwitchBot codes). No
deal is listed that no store or deals source showed.

## The site

A static site under `app/` — no build step, no framework, nothing loaded from
another origin. It works on desktop and on a phone, fully offline from its own
files:

- `app/index.html` — page structure, controls and the “How we check” notes
- `app/data.js` — the 37 checked deals as data
- `app/filters.js` — search, category / store / signal / minimum-discount
  filters and sorting (pure functions, no DOM)
- `app/scoring.js` — the 0–100 deal score behind “Best first” sorting
- `app/render.js` — deal card rendering
- `app/format.js` — money formatting; discounts are always derived from the
  two prices on the card
- `app/app.js` — wiring, including filter state in the URL hash so a view can
  be linked (for example `#min=40&sort=discount`)

Search and every filter work live, and the result count always says how many
of the 37 deals are showing.

## Run it locally

```sh
node serve.ts            # then open http://localhost:8080
```

Any static file server with `app/` at its root works just as well.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts`, which is the kit's copy, unchanged:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`screenshots/` holds real renders of the site taken by its maker — desktop,
a filtered desktop view, the “How we check” section, and a phone view
(`shots.json` lists them).

## License

MIT — see `LICENSE`.
