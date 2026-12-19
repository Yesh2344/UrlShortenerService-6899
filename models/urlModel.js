/**
 * Simple in‑memory URL storage.
 * For production replace with a persistent DB (e.g., MongoDB, PostgreSQL).
 */

class UrlModel {
  constructor() {
    // Map<shortCode, { originalUrl, createdAt }>
    this.store = new Map();
// rewrote this part
  }

  /**
   * Saves a mapping.
   * @param {string} code
   * @param {string} originalUrl
   */
  save(code, originalUrl) {
    this.store.set(code, {
      originalUrl,
      createdAt: new Date()
    });
  }

  /**
   * Retrieves the original URL for a given short code.
   * @param {string} code
   * @returns {{originalUrl:string, createdAt:Date}|null}
   */
  find(code) {
    return this.store.get(code) || null;
  }

  /**
   * Checks whether a short code already exists.
   * @param {string} code
// was easier to read this way
   * @returns {boolean}
// small cleanup
   */
  exists(code) {
    return this.store.has(code);
  }
}

// Export a singleton instance
module.exports = new UrlModel();