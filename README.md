# Edu Finance Dashboard (Transaction overview, Nov 2026)

React 18 + Vite 6 + Tailwind 3 dashboard over two static mock endpoints. All data are anonymized fixtures.

## Setup
```
cd STARTER
npm install
npm run dev          # local dev
npm run build        # outputs dist/
npm run preview      # serve dist/
```
Deploy: Vercel/Netlify, build `npm run build`, output `dist`, project root `STARTER` if the repo root is higher.

## Structure
```
src/
  App.jsx                         page composition, load/error/empty states, active-section state (URL hash)
  components/
    Sidebar.jsx    224px (>=1280) / 76px (768-1279) / hidden (<768)
    Header.jsx     workspace title + fixed period; on mobile brand, period and section nav
    NavLinks.jsx   Overview / Transactions anchors (#overview, #transactions), aria-current
    SummaryCard.jsx   label + value
    RegionRevenue.jsx paid revenue per region, bars (aria-hidden) + textual INR amounts
    Filters.jsx    search, region, status, sort, Reset (all labelled)
    TransactionTable.jsx  semantic table (md+, scrolls in its own container) / cards (<768)
    StatusBadge.jsx  text status with >=4.5:1 colours
  hooks/useTransactionDashboard.js   fetching + filter state + derived rows/summary
  utils/transactions.js  pure filter / sort / summarize functions
  utils/format.js        INR + period formatting
  services/api.js        unchanged starter fetch helpers
```
Props are typed with `prop-types`.

## Hook: `useTransactionDashboard()`
Fetches both endpoints with `Promise.all`; exposes `status` (`loading|ready|error`), `metadata`, `rows` (filtered + sorted), `summary`, `filters`, `setFilter(name, value)`, `resetFilters()`, `retry()`. Cancels stale responses on unmount/retry.

## API mapping
| Endpoint | Used for |
|---|---|
| `GET /api/transactions.json` `{currency, transactions[]}` | table rows, summary cards, region totals |
| `GET /api/metadata.json` `{period, regions, products, statuses}` | header period (shortened to "Nov 2026"), region/status filter options, region bar order |

Records are never mutated; sorting works on a copy. Table columns: id→ID, date→Date, customer→Account, product, region, amount (₹, en-US grouping as in the design), status.

## Filtering / sorting logic
- Search: case-insensitive substring of ID or account. Region and status are exact. All three combine with AND. Reset restores defaults.
- Summary cards and region bars are computed from the filtered rows: Paid revenue = sum of Paid amounts, Paid/Pending orders = counts of those statuses, Transactions = all filtered rows. Regions with no paid rows show ₹0.
- Sort: date or amount, either direction (dropdown, and the Date/Amount column headers toggle). Default is date descending. Ties always break on ID descending (numeric part).

## Accessibility
Skip link, labelled controls, visible 3px focus ring, `aria-sort` on sortable headers, `aria-current` in nav, `role=status` result count / empty state, `role=alert` fetch error with Retry. Table container is keyboard-focusable for scrolling. Contrast ratios measured in TEST_LOG.csv.

## Screenshots
![1440px](https://drive.google.com/drive/folders/1qSG2fgQX0nVLycUXFIKspK-2uXMPpsPN)
![1024px](https://drive.google.com/drive/folders/1qSG2fgQX0nVLycUXFIKspK-2uXMPpsPN)
![768px](https://drive.google.com/drive/folders/1qSG2fgQX0nVLycUXFIKspK-2uXMPpsPN)
![375px](https://drive.google.com/drive/folders/1qSG2fgQX0nVLycUXFIKspK-2uXMPpsPN)

## Links
- Live preview (Vercel): <https://edu-finance-dashboard.vercel.app/>
- Repository: <https://github.com/Sahaj379/Edu-Finance-Dashboard.git>

## Verification
`TEST_LOG.csv` records the checks that were run (data totals, filtering, sorting, layout at 1440/1024/768/375px, accessibility, error handling, production build and preview, deployment) and their results.