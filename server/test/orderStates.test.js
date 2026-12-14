const test = require('node:test');
const assert = require('node:assert/strict');
const { canTransitionOrderStatus } = require('../utils/orderStates');

test('canTransitionOrderStatus enforces kitchen and terminal state rules', () => {
  assert.equal(canTransitionOrderStatus('Confirmed', 'Accepted'), true);
  assert.equal(canTransitionOrderStatus('Preparing', 'Ready'), true);
  assert.equal(canTransitionOrderStatus('Pending_Payment', 'Ready'), false);
  assert.equal(canTransitionOrderStatus('Completed', 'Cancelled'), false);
});
