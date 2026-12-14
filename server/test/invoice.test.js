const test = require('node:test');
const assert = require('node:assert/strict');
const { formatInvoiceNumber } = require('../utils/invoice');

test('formatInvoiceNumber pads sequence and formats UTC date', () => {
  const dt = new Date(Date.UTC(2026, 11, 14));
  assert.equal(formatInvoiceNumber(7, dt), 'INV-20261214-0007');
  assert.equal(formatInvoiceNumber(1234, dt), 'INV-20261214-1234');
  assert.throws(() => formatInvoiceNumber(0, dt), RangeError);
});
