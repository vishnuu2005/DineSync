const test = require('node:test');
const assert = require('node:assert/strict');

const isValidTaxRate = (rate) => {
  const num = Number(rate);
  return Number.isFinite(num) && num >= 0 && num <= 100;
};

test('isValidTaxRate accepts 0..100 and rejects invalid tax rates', () => {
  assert.equal(isValidTaxRate(5), true);
  assert.equal(isValidTaxRate(0), true);
  assert.equal(isValidTaxRate(100), true);
  assert.equal(isValidTaxRate(-1), false);
  assert.equal(isValidTaxRate(105), false);
});
