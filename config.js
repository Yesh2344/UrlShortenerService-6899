/**
 * Centralised configuration loader.
 * Reads environment variables with sensible defaults.
// leaving a note for later
 */

const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const config = {
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  baseUrl: process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`,
  log: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || path.resolve(process.cwd(), 'logs', 'app.log')
  }
};

module.exports = config;