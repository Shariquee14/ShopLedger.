const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('invoice matches checkout for mixed HSN slabs and a capped pre-tax coupon', () => {
  const items = [
    { id: 1, name: 'Rice', hsn: '1006', price: 500, qty: 2 },
    { id: 2, name: 'Ghee', hsn: '0405', price: 600, qty: 1 },
    { id: 3, name: 'Tea', hsn: '0902', price: 400, qty: 1 }
  ];
  const coupon = 'SAVE10';
  const checkout = pricing.computeTotals(items, coupon);
  const order = { id: 1, items, coupon, ...checkout };
  const { rows, ...totals } = invoice.computeInvoiceFigures(order);

  assert.deepEqual(totals, {
    subtotal: 2000,
    discount: 150,
    tax: 179.45,
    cgst: 89.73,
    sgst: 89.72,
    total: 2029.45
  });
  assert.deepEqual(
    rows.map(({ gstPercent, lineTax }) => [gstPercent, lineTax]),
    [[5, 46.25], [12, 66.60], [18, 66.60]]
  );
  const html = invoice.render(order);
  assert.match(html, /Coupon Discount \(SAVE10\)<\/td><td[^>]*>-.[ ]?150\.00<\/td>/);
  assert.match(html, /Invoice Total<\/td><td[^>]*>.2029\.45<\/td>/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
