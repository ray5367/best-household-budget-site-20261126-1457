[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ray5367/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ray5367/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Dompet Rumah

Dompet Rumah is an Indonesian household budget tracker in IDR — a single-page
site that runs entirely offline in a desktop browser. It tracks monthly income
and expenses, per-category budgets, and savings goals, with realistic sample
data for June–November 2026 stored in localStorage.

- **Dashboard** — monthly income / expense / remaining / savings cards, a
  canvas donut of spending by category, and a 6-month income-vs-expense bar
  chart.
- **Transaksi** — full transaction CRUD (add, edit, delete) with type,
  category and search filters, newest first, with month navigation.
- **Anggaran** — per-category monthly budgets with progress bars (amber at
  80%, red when over) and inline-editable limits that save on change.
- **Tujuan Tabungan** — savings goals with progress, add-funds, delete, and a
  form to add new goals. A footer button resets everything to sample data.

## Run

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no libraries, no network requests — plain HTML, CSS and
vanilla JavaScript under `game/`. The entry is handed in by `main.ts`
(Node 22, standard library only), which writes `dossier.json` via
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Bounty

Built for the make.fun bounty
[best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

---

Built with [make.fun](https://make.fun/?ref=88g3yzab) — enter the bounty and build your own.
