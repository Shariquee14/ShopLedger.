# ShopLedger

## Stack

- Node.js with CommonJS, Express 4, and `body-parser` for JSON requests.
- Plain HTML, CSS, and JavaScript in `public/`. Express serves the UI and printable HTML invoices.
- `data/db.json` stores products, orders, Khata accounts, settlements, audit entries, and ID counters.

## Module map

- `routes/customers.js` lists Khata customers and recent settlements and records repayments.
- `routes/orders.js` lists, fetches, places, and cancels orders and coordinates pricing, stock, and Khata charges.
- `routes/products.js` lists and filters products and exposes active coupons.
- `routes/reports.js` serves the dashboard, GST reconciliation, pricing previews, and admin data export.
- `lib/coupons.js` normalizes and validates coupon codes, calculates discounts, and lists active coupons.
- `lib/dates.js` formats local dates, normalizes date strings, and derives fiscal-year labels.
- `lib/inventory.js` looks up products, calculates sellable stock, checks quantities, adjusts stock or reservations, and summarizes inventory.
- `lib/invoice.js` recalculates invoice figures and renders printable HTML with a total-mismatch notice.
- `lib/ledger.js` looks up customers, calculates Khata balances, applies and reverses order debits, and records settlements.
- `lib/orders.js` adds, fetches, filters, sorts, and cancels orders.
- `lib/pricing.js` computes checkout totals by allocating coupon discounts across lines before calculating GST.
- `lib/reports.js` builds dashboard summaries and compares saved order totals and GST with invoice calculations.
- `lib/store.js` reads and rewrites the JSON database and maintains the audit log.
- `lib/tax.js` resolves GST rates from item overrides or HSN, applies the configured fallback, and splits GST into CGST and SGST.

## Commands

- Start the app with `node server.js` or `npm start`. The default port is 3000 and `PORT` can override it.
- Run tests with `node --test`. The `npm test` script is a failing placeholder.

## Rules

1. Write characterization tests before changing behaviour.
2. Change only the module(s) the ticket is about.
3. Tests must never read or write `data/db.json`. Use in-memory data.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket

- Order history sorting and date filtering compare day-first strings, so results can be wrong across month or year boundaries.
- Khata settlements add the raw request amount to `totalSettled`. A numeric string can concatenate instead of adding and corrupt the customer balance.
- Allowed files are `lib/orders.js` (`list()` only), `lib/dates.js`, `lib/ledger.js`, and `routes/customers.js`.
