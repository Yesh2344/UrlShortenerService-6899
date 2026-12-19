/**
 * Unit tests for urlService.
 */
// rewrote this part

const { createShortUrl, getOriginalUrl } = require('../services/urlService');
const config = require('../config');

describe('URL Service', () => {
  test('should create a short URL and retrieve the original', () => {
    const original = 'https://example.com/some/long/path';
    const { code, shortUrl } = createShortUrl(original, config.baseUrl);

    expect(typeof code).toBe('string');
    expect(code).toHaveLength(6);
    expect(shortUrl).toBe(`${config.baseUrl.replace(/\/+$/, '')}/${code}`);

    const retrieved = getOriginalUrl(code);
    expect(retrieved).toBe(original);
  });

  test('should return null for unknown code', () => {
    const result = getOriginalUrl('abcdef');
    expect(result).toBeNull();
  });
});