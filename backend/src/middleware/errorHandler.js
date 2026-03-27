const logger = require('../utils/logger');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  logger.error('Unhandled error', err);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
