const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const generateToken = require('../utils/generateToken');

test('generateToken signs valid JWT and throws when JWT_SECRET is missing', () => {
  const prev = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;
  assert.throws(() => generateToken('user1', 'admin'), /JWT_SECRET/);

  process.env.JWT_SECRET = 'unit_test_secret';
  const token = generateToken('user1', 'chef');
  const decoded = jwt.verify(token, 'unit_test_secret');
  assert.equal(decoded.id, 'user1');
  assert.equal(decoded.role, 'chef');

  if (prev !== undefined) process.env.JWT_SECRET = prev;
  else delete process.env.JWT_SECRET;
});
