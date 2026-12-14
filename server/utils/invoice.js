/**
 * Formats a sequential GST invoice number as INV-YYYYMMDD-XXXX.
 * @param {number} sequence
 * @param {Date} [date]
 * @returns {string}
 */
const formatInvoiceNumber = (sequence, date = new Date()) => {
  const seqNum = Number(sequence);
  if (!Number.isInteger(seqNum) || seqNum <= 0) {
    throw new RangeError('Invoice sequence must be a positive integer.');
  }
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `INV-${yyyy}${mm}${dd}-${String(seqNum).padStart(4, '0')}`;
};

module.exports = { formatInvoiceNumber };
