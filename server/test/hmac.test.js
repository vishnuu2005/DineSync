const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto');
const { verifyHmacSha256 } = require('../utils/hmac');

test('verifyHmacSha256 accepts valid signatures and rejects tampered ones', () => {
  const secret = 'test_secret_123';
  const payload = 'order_123|pay_456';
  const validSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');

  assert.equal(verifyHmacSha256(payload, validSig, secret), true);
  assert.equal(verifyHmacSha256(payload, 'deadbeef', secret), false);
  assert.equal(verifyHmacSha256(payload, validSig, 'wrong_secret'), false);
});
