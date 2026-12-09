const test = require('node:test');
const assert = require('node:assert/strict');
const asyncHandler = require('../utils/asyncHandler');

test('asyncHandler forwards rejected promise errors to next()', async () => {
  const expectedError = new Error('Database failure');
  let capturedError = null;
  const wrapped = asyncHandler(async () => {
    throw expectedError;
  });

  await wrapped({}, {}, (err) => {
    capturedError = err;
  });

  assert.equal(capturedError, expectedError);
});
