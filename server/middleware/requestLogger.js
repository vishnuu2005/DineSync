const crypto = require('crypto');

/**
 * Attaches a unique X-Request-Id header and logs API request duration on finish.
 */
const requestLogger = (req, res, next) => {
  const requestId = req.headers['x-request-id'] || crypto.randomUUID();
  const start = Date.now();
  req.id = requestId;
  res.setHeader('X-Request-Id', requestId);

  res.on('finish', () => {
    if (process.env.NODE_ENV !== 'test') {
      const durationMs = Date.now() - start;
      console.log(`[${requestId}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`);
    }
  });

  next();
};

module.exports = requestLogger;
