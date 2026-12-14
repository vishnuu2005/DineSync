const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidObjectId } = require('../utils/validators');

const isValidRating = (rating) => {
  const num = Number(rating);
  return Number.isFinite(num) && num >= 1 && num <= 5;
};

test('feedback rating boundaries allow 1..5 and reject out-of-range values', () => {
  assert.equal(isValidRating(1), true);
  assert.equal(isValidRating(5), true);
  assert.equal(isValidRating(0), false);
  assert.equal(isValidRating(6), false);
  assert.equal(isValidRating('abc'), false);
  assert.equal(isValidObjectId('507f1f77bcf86cd799439011'), true);
});
