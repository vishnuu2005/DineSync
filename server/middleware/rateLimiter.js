/**
 * Creates a lightweight sliding-window in-memory rate limiter middleware.
 * @param {{ windowMs?: number, max?: number, message?: string }} options
 */
const createRateLimiter = ({
  windowMs = 60 * 1000,
  max = 60,
  message = 'Too many requests. Please try again shortly.',
} = {}) => {
  const hits = new Map();

  return (req, res, next) => {
    const key = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;
    const timestamps = (hits.get(key) || []).filter((ts) => ts > cutoff);

    if (timestamps.length >= max) {
      return res.status(429).json({ message });
    }

    timestamps.push(now);
    hits.set(key, timestamps);
    return next();
  };
};

module.exports = createRateLimiter;
