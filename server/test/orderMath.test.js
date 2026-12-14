const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateOrderTotals } = require('../utils/orderMath');

test('calculateOrderTotals computes exact paise and 5% GST', () => {
  const result = calculateOrderTotals(
    [
      { price: 150, quantity: 2 },
      { price: 99.5, quantity: 1 },
    ],
    5
  );
  assert.equal(result.subtotalPaise, 39950);
  assert.equal(result.taxPaise, 1998);
  assert.equal(result.totalPaise, 41948);
  assert.equal(result.totalAmount, 419.48);
});

test('calculateOrderTotals rejects empty items or invalid quantities', () => {
  assert.throws(() => calculateOrderTotals([], 5));
  assert.throws(() => calculateOrderTotals([{ price: 100, quantity: 0 }], 5), RangeError);
});
