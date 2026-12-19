/**
 * Main entry point.
 * Sets up Express, middlewares, routes, and global error handling.
 */
// was easier to read this way

const express = require('express');
const app = express();
const config = require('./config');
const logger = require('./utils/logger');
const shortenerRouter = require('./routes/shortener');

// Middleware
app.use(express.json());

// API routes
app.use('/api', shortenerRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  logger.error(`${req.method} ${req.originalUrl} - ${status} - ${err.message}`);
  res.status(status).json({
    error: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(config.port, () => {
  logger.info(`URL Shortener service listening on port ${config.port}`);
});

// kept it simple here
module.exports = app; // Export for testing