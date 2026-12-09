/**
 * Formats a numeric amount in Indian Rupees (INR).
 * @param {number} amount
 * @returns {string}
 */
export const formatINR = (amount) => {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

/**
 * Formats an ISO timestamp into a concise local time string.
 * @param {string|Date} timestamp
 * @returns {string}
 */
export const formatOrderTime = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};
