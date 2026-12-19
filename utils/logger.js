/**
 * Winston logger configuration.
 * Logs to console and to a rotating file.
 */

const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, errors, colorize } = format;
const config = require('../config');
const path = require('path');
const fs = require('fs');

// Ensure log directory exists
const logDir = path.dirname(config.log.file);
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const logger = createLogger({
  level: config.log.level,
  format: combine(
    timestamp(),
    errors({ stack: true }),
    logFormat
  ),
  transports: [
    new transports.Console({
      format: combine(colorize(), logFormat)
    }),
    new transports.File({ filename: config.log.file })
  ],
  exitOnError: false
});

module.exports = logger;