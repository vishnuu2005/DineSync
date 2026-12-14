const test = require('node:test');
const assert = require('node:assert/strict');
const createRateLimiter = require('../middleware/rateLimiter');

test('createRateLimiter allows requests under limit and blocks excess with 429', () => {
  const limiter = createRateLimiter({ windowMs: 1000, max: 2 });
  let nextCount = 0;
  let statusCode = 200;
  let body = null;

  const req = { ip: '127.0.0.1', headers: {} };
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(payload) {
      body = payload;
      return this;
    },
  };

  limiter(req, res, () => { nextCount += 1; });
  limiter(req, res, () => { nextCount += 1; });
  limiter(req, res, () => { nextCount += 1; });

  assert.equal(nextCount, 2);
  assert.equal(statusCode, 429);
  assert.ok(body && body.message);
});
