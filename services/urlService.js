/**
 * Business logic for URL shortening.
 */

const { nanoid } = require('nanoid');
const urlModel = require('../models/urlModel');
const logger = require('../utils/logger');

/**
 * Generates a unique short code.
 * Uses nanoid with a custom alphabet for 6‑character codes.
 * @returns {string}
 */
function generateUniqueCode() {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let code;
  do {
    code = nanoid.customAlphabet(alphabet, 6)();
  } while (urlModel.exists(code));
  return code;
}

/**
 * Creates a short URL entry.
 * @param {string} originalUrl - The URL to shorten.
 * @returns {{code:string, shortUrl:string}}
 */
function createShortUrl(originalUrl, baseUrl) {
  const code = generateUniqueCode();
  urlModel.save(code, originalUrl);
  logger.info(`Created short URL: ${code} -> ${originalUrl}`);
  return {
    code,
    shortUrl: `${baseUrl.replace(/\/+$/, '')}/${code}`
  };
}

/**
 * Retrieves the original URL for a given short code.
 * @param {string} code
 * @returns {string|null}
 */
function getOriginalUrl(code) {
  const record = urlModel.find(code);
  if (!record) {
    logger.warn(`Lookup failed for unknown code: ${code}`);
    return null;
  }
  return record.originalUrl;
}

module.exports = { createShortUrl, getOriginalUrl };