const jwt = require('jsonwebtoken');

/**
 * Generates a signed 30-day JWT for an authenticated user.
 * @param {string} id - MongoDB user ObjectId
 * @param {string} role - User role (admin | chef | waiter | customer)
 * @returns {string} Signed JWT token
 */
const generateToken = (id, role) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not configured.');
  }
  return jwt.sign({ id, role }, secret, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
