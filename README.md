# Sunhemp BD — শণ

Offline bilingual (English / বাংলা) guide to sunhemp / sunn hemp (শণ, শণপাট,
*Crotalaria juncea* L.) in Bangladesh — a legume grown as green manure before
rice and as a bast-fibre crop. Factory run #769 (2026-12-28, 10:00 slot).

**Live:** https://fahad3235.github.io/sunhemp-bd/ (once Pages is enabled)
**Repo:** https://github.com/fahad3235/sunhemp-bd

## Problem

Sunhemp is confused with true hemp and with dhaincha, its Bangladeshi
production figures in circulation date from 1989, and green-manure nitrogen
claims vary by trial. This app keeps every figure source-labelled and dated,
shows disagreements apart instead of averaging them, and never invents a
price, a feed ration, or a medical claim.

## Features

- **Guide** — 8 source-labelled facts: identity (legume, not Cannabis), the
  dated Bangladeshi fibre ranking (Alam et al. 1989 via BAU 2009: third fibre
  crop, >2,000 t from ~4,000 ha), nitrogen trials kept apart (84/98/101 kg
  shoot-N/ha at 40/50/60 days, 1993; 103 kg/ha in 55 days, 1995; extension
  75–80), TNAU seed rates and biomass, bast-fibre uses vs jute/hemp, soil and
  climate limits (pH 5–8.4, no waterlogging), plough-in timing, and seed
  safety (Mosjidis et al. 2012).
- **Uses** — 8 searchable/filterable cards (green manure, twine, canvas/nets,
  paper, forage, seed production, dhaincha and true-hemp look-alikes) with
  favourites, EN/বাংলা search.
- **Planner** — area in decimal/bigha/acre/hectare × purpose (green manure /
  fibre / seed): seed needed, green biomass (TNAU 13–15 t/ha), nitrogen band
  with urea-equivalent arithmetic (labelled, not a recommendation), historical
  fibre yield (~717 kg/ha), seed-yield band with sources kept apart, value at
  *your* price, and sowing-date windows (plough-in +45–80 d, forage cut
  +42–56 d, seed from +150 d). Validated inputs.
- **Safety** — 6-item persisted checklist (drainage, timing, seed out of
  diets, susceptible species, soil choice, labelled bands).
- **Log & data** — sow / plough-in / harvest-fibre / harvest-seed / sell log
  in localStorage (future dates rejected, totals by kind), JSON
  export/strict import, typed-DELETE erase.
- **Quiz** — 8 bilingual questions with explanations and persisted best score.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, 390 px
  mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. `js/core.js` holds the
data and pure logic (also loadable in Node for tests); `js/app.js` renders.

## Prerequisites / install / run

Any modern browser. Clone and open `index.html`, or serve the folder:

```bash
git clone https://github.com/fahad3235/sunhemp-bd.git
cd sunhemp-bd
python3 -m http.server 8000   # then http://localhost:8000
```

No environment variables, no API keys, no secrets.

## Testing

```bash
node tests/run-tests.js   # 48 unit tests
node tests/smoke.mjs      # 62 headless-Chromium checks @1280 + @390
```

Smoke tests need the Playwright-cached Chromium headless shell
(`~/.cache/ms-playwright/chromium_headless_shell-*`). Real results are in
`TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages from `main` root, or any static host.

## Limitations

- No current Bangladeshi area/production series was found; the 1989 figures
  are labelled dated, not current.
- Planner bands come from named trials/guidance in other soils and seasons;
  they are estimates for planning, not yield or nitrogen promises.
- Fibre yield uses a historical average (~640 lb/acre); modern Bangladeshi
  trial yields were not verified for this app.
- No live prices (value uses only a price you type), no pesticide dosages,
  no feed rations or medical advice. Seed-safety text summarises Mosjidis et
  al. (2012); consult local extension/veterinary guidance for livestock.

## Status

Built and tested locally (48/48 unit, 62/62 smoke). Publication status is
recorded in the factory ledger.
