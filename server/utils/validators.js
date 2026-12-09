const mongoose = require('mongoose');

/**
 * Checks whether a value is a valid MongoDB ObjectId string.
 * @param {string} id
 * @returns {boolean}
 */
const isValidObjectId = (id) => typeof id === 'string' && mongoose.Types.ObjectId.isValid(id);

/**
 * Checks whether an email address has a valid basic format.
 * @param {string} email
 * @returns {boolean}
 */
const isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

/**
 * Checks whether a value is a finite positive integer.
 * @param {unknown} value
 * @returns {boolean}
 */
const isPositiveInteger = (value) => Number.isInteger(value) && value > 0;

module.exports = {
  isValidObjectId,
  isValidEmail,
  isPositiveInteger,
};
