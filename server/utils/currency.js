/**
 * Converts rupees (INR) to integer paise without floating-point drift.
 * @param {number} rupees
 * @returns {number}
 */
const toPaise = (rupees) => {
  const num = Number(rupees);
  if (!Number.isFinite(num) || num < 0) {
    throw new RangeError('Amount must be a non-negative finite number');
  }
  return Math.round(num * 100);
};

/**
 * Converts integer paise to rupees (INR).
 * @param {number} paise
 * @returns {number}
 */
const toRupees = (paise) => {
  const num = Number(paise);
  if (!Number.isFinite(num) || num < 0) {
    throw new RangeError('Paise must be a non-negative finite number');
  }
  return Number((num / 100).toFixed(2));
};

module.exports = {
  toPaise,
  toRupees,
};
