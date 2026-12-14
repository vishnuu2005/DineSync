const test = require('node:test');
const assert = require('node:assert/strict');
const { adminOnly, chefOnly, waiterOnly, staffOnly } = require('../middleware/adminMiddleware');

const invokeGuard = (guard, role) => {
  let allowed = false;
  let statusCode = 200;
  const req = role ? { user: { role } } : {};
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json() {
      return this;
    },
  };
  guard(req, res, () => { allowed = true; });
  return { allowed, statusCode };
};

test('RBAC guards enforce role boundaries accurately', () => {
  assert.equal(invokeGuard(adminOnly, 'admin').allowed, true);
  assert.equal(invokeGuard(adminOnly, 'chef').statusCode, 403);
  assert.equal(invokeGuard(chefOnly, 'chef').allowed, true);
  assert.equal(invokeGuard(chefOnly, 'waiter').statusCode, 403);
  assert.equal(invokeGuard(waiterOnly, 'waiter').allowed, true);
  assert.equal(invokeGuard(staffOnly, 'customer').statusCode, 403);
  assert.equal(invokeGuard(staffOnly, 'admin').allowed, true);
});
