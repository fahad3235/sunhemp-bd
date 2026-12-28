# Test results — sunhemp-bd (run #769, 2026-12-28)

- `node tests/run-tests.js` — **48/48 unit tests passed** (exit 0).
  Covers: data shape/bilingual/sourced, planner arithmetic hand-checked
  (1 ha green → seed 25–35 kg, biomass 13–15 t, N 75–101 kg, urea 163.0–219.6 kg;
  33 decimal = 1 bigha; fibre 717 kg/ha, 2 ha fibre = 1,434 kg, value Tk 172,080 at Tk 120/kg;
  seed band 400–700 kg/ha), date windows (+45/+80, +42/+56, +150), log
  validation incl. future-date rejection, export/import roundtrip and
  rejection cases, EN/BN digit formatting.
- `node tests/smoke.mjs` — **62/62 headless-Chromium checks passed**
  @1280 and @390 (exit 0): title, 6 tabs, বাংলা visible, 8 fact cards, dated
  1989 figure present, no horizontal overflow (EN + বাংলা), uses filter/search/
  empty state, favourite persisted, planner outputs (25.0–35.0 seed, 75–101 N,
  163–220 urea, 2026-04-15→2026-05-20 window, fibre 717 / Tk 86,040 at
  Tk 120/kg for 1 ha), invalid plan rejected, safety checklist persisted,
  log add/future-reject, export tag, DELETE-gated erase, quiz flow,
  **0 network requests, 0 page errors**.
- Repair cycles: one pre-test syntax fix in quiz data (stray brace) before
  first test run; both suites green on first full run after that.
