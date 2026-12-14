const ALLOWED_TRANSITIONS = {
  Pending_Payment: ['Confirmed', 'Cancelled'],
  Confirmed: ['Accepted', 'Cancelled'],
  Accepted: ['Preparing', 'Cancelled'],
  Preparing: ['Ready'],
  Ready: ['Served'],
  Served: ['Completed'],
  Completed: [],
  Cancelled: [],
};

const canTransitionOrderStatus = (fromStatus, toStatus) => {
  const allowed = ALLOWED_TRANSITIONS[fromStatus];
  return Array.isArray(allowed) && allowed.includes(toStatus);
};

module.exports = { ALLOWED_TRANSITIONS, canTransitionOrderStatus };
