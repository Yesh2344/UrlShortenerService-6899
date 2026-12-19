/**
 * Express router handling URL shortening endpoints.
 */

const express = require('express');
const router = express.Router();
const { createShortUrl, getOriginalUrl } = require('../services/urlService');
const { isValidUrl, isValidCode } = require('../utils/validation');
const config = require('../config');
const logger = require('../utils/logger');

// POST /api/shorten - create a new short URL
router.post('/shorten', (req, res, next) => {
  try {
    const { url } = req.body;
    if (!isValidUrl(url)) {
      const err = new Error('Invalid URL format.');
      err.status = 400;
      throw err;
    }

    const { shortUrl } = createShortUrl(url, config.baseUrl);
    res.status(201).json({ shortUrl });
  } catch (err) {
    next(err);
  }
});

// GET /:code - redirect to original URL
router.get('/:code', (req, res, next) => {
  try {
    const { code } = req.params;
    if (!isValidCode(code)) {
      const err = new Error('Invalid short code format.');
      err.status = 400;
      throw err;
    }

    const originalUrl = getOriginalUrl(code);
    if (!originalUrl) {
      const err = new Error('Short URL not found.');
      err.status = 404;
      throw err;
    }

    logger.info(`Redirecting ${code} to ${originalUrl}`);
    res.redirect(originalUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;