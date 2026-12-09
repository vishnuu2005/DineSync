const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidObjectId, isValidEmail, isPositiveInteger } = require('../utils/validators');

test('isValidObjectId validates 24-char hex ObjectIds', () => {
  assert.equal(isValidObjectId('507f1f77bcf86cd799439011'), true);
  assert.equal(isValidObjectId('invalid-id'), false);
  assert.equal(isValidObjectId(null), false);
});

test('isValidEmail validates basic email formats', () => {
  assert.equal(isValidEmail('chef@dinesync.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
});

test('isPositiveInteger validates positive integers only', () => {
  assert.equal(isPositiveInteger(1), true);
  assert.equal(isPositiveInteger(0), false);
  assert.equal(isPositiveInteger(-3), false);
  assert.equal(isPositiveInteger(1.5), false);
});
