const { toPaise, toRupees } = require('./currency');

/**
 * Computes authoritative order totals in integer paise and rupees.
 * @param {Array<{ price: number, quantity: number }>} items
 * @param {number} taxRatePercent
 */
const calculateOrderTotals = (items = [], taxRatePercent = 5) => {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Order must contain at least one item.');
  }
  const subtotalPaise = items.reduce((sum, item) => {
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      throw new RangeError('Item quantity must be a positive integer.');
    }
    return sum + toPaise(item.price) * qty;
  }, 0);

  const taxPaise = Math.round((subtotalPaise * Number(taxRatePercent)) / 100);
  const totalPaise = subtotalPaise + taxPaise;

  return {
    subtotalPaise,
    taxPaise,
    totalPaise,
    subtotal: toRupees(subtotalPaise),
    taxAmount: toRupees(taxPaise),
    totalAmount: toRupees(totalPaise),
  };
};

module.exports = { calculateOrderTotals };
