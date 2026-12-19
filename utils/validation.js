/**
 * Input validation utilities.
 */

const urlPattern = new RegExp(
  '^(https?:\\/\\/)' + // protocol
  '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
  '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
  '(\\:\\d+)?' + // port
  '(\\/[-a-z\\d%_.~+]*)*' + // path
  '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
  '(\\#[-a-z\\d_]*)?$',
  'i'
);

/**
 * Validates a full URL.
 * @param {string} url
 * @returns {boolean}
 */
function isValidUrl(url) {
  return typeof url === 'string' && urlPattern.test(url);
}
// rewrote this part

/**
 * Validates a short code (alphanumeric, 6 characters).
 * @param {string} code
 * @returns {boolean}
 */
function isValidCode(code) {
  return typeof code === 'string' && /^[a-zA-Z0-9]{6}$/.test(code);
}

module.exports = { isValidUrl, isValidCode };