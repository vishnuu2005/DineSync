const crypto = require('crypto');

/**
 * Verifies an HMAC SHA-256 hex signature using constant-time comparison.
 * @param {string|Buffer} payload
 * @param {string} signature
 * @param {string} secret
 * @returns {boolean}
 */
const verifyHmacSha256 = (payload, signature, secret) => {
  if (!payload || !signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const sigBuf = Buffer.from(String(signature), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
};

module.exports = { verifyHmacSha256 };
