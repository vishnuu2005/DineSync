const test = require('node:test');
const assert = require('node:assert/strict');
const { toPaise, toRupees } = require('../utils/currency');

test('toPaise converts rupees to integer paise cleanly', () => {
  assert.equal(toPaise(19.99), 1999);
  assert.equal(toPaise(0), 0);
  assert.throws(() => toPaise(-5), RangeError);
});

test('toRupees converts paise to two-decimal rupees', () => {
  assert.equal(toRupees(1999), 19.99);
  assert.equal(toRupees(500), 5);
  assert.throws(() => toRupees(-1), RangeError);
});
