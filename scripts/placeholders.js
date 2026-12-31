import { toCamelCase } from './aem.js';

/**
 * Fetches placeholders from /placeholders.json (or /<prefix>/placeholders.json)
 * and caches the promise so multiple blocks share a single network request.
 * @param {string} [prefix] Optional language/region path prefix (e.g. 'en')
 * @returns {Promise<object>} Map of camelCased placeholder keys to text values
 */
// eslint-disable-next-line import/prefer-default-export
export async function fetchPlaceholders(prefix = 'default') {
  window.placeholders = window.placeholders || {};
  if (!window.placeholders[prefix]) {
    window.placeholders[prefix] = new Promise((resolve) => {
      fetch(`${prefix === 'default' ? '' : prefix}/placeholders.json`)
        .then((resp) => (resp.ok ? resp.json() : {}))
        .then((json) => {
          const placeholders = {};
          (json.data || [])
            .filter((item) => item.Key)
            .forEach((item) => {
              placeholders[toCamelCase(item.Key)] = item.Text;
            });
          window.placeholders[prefix] = placeholders;
          resolve(placeholders);
        })
        .catch(() => {
          window.placeholders[prefix] = {};
          resolve({});
        });
    });
  }
  return window.placeholders[prefix];
}
