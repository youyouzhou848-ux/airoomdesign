/**
 * Custom fetch with proxy support for Better Auth
 * This intercepts all fetch calls and routes them through the proxy
 */

const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;

let proxyAgent = null;
let isPatched = false;

// Initialize undici proxy agent
async function initializeProxy() {
  if (isPatched || !PROXY_URL) return;

  try {
    const undici = await import('undici');
    proxyAgent = new undici.ProxyAgent(PROXY_URL);
    console.log('[Auth Proxy] ✅ Proxy agent configured:', PROXY_URL);
  } catch (err) {
    console.warn('[Auth Proxy] ⚠️  Could not configure proxy:', err.message);
    console.log('[Auth Proxy] ℹ️  Better Auth OAuth may not work without proxy');
  }
}

/**
 * Custom fetch implementation that uses undici with proxy
 */
async function customFetch(url, options = {}) {
  // If proxy is configured and URL is external, use undici with proxy
  if (proxyAgent && typeof url === 'string' && url.startsWith('https://')) {
    try {
      const undici = await import('undici');

      // Convert fetch options to undici options
      const headers = new Headers();
      if (options.headers) {
        if (options.headers instanceof Headers) {
          options.headers.forEach((value, key) => headers.set(key, value));
        } else if (Array.isArray(options.headers)) {
          options.headers.forEach(([key, value]) => headers.set(key, value));
        } else {
          Object.entries(options.headers).forEach(([key, value]) =>
            headers.set(key, value)
          );
        }
      }

      // Add body content-type if needed
      if (options.body && typeof options.body === 'string') {
        if (!headers.has('content-type')) {
          headers.set('content-type', 'application/x-www-form-urlencoded');
        }
      }

      console.log('[Auth Proxy] Fetching via proxy:', url);

      // Make request with proxy
      const response = await undici.request(url, {
        method: options.method || 'GET',
        headers,
        body: options.body,
        dispatcher: proxyAgent,
        headersTimeout: 15000,
        bodyTimeout: 15000,
      });

      // Read response body
      const responseBody = await response.body.text();

      console.log('[Auth Proxy] Response status:', response.statusCode);

      // Convert undici response to fetch-like Response
      return new Response(responseBody, {
        status: response.statusCode,
        statusText: response.statusMessage || '',
        headers: Object.fromEntries(response.headers.entries()),
      });
    } catch (error) {
      console.error('[Auth Proxy] ❌ Request failed:', error.message);
      // Fallback to regular fetch
      console.log('[Auth Proxy] Falling back to default fetch');
      return fetch(url, options);
    }
  }

  // Default to regular fetch
  return fetch(url, options);
}

/**
 * Patch Better Auth to use custom fetch
 */
async function patchBetterAuthWithProxy() {
  if (isPatched) return;

  if (!PROXY_URL) {
    console.log('[Auth Proxy] No proxy configured (HTTP_PROXY/HTTPS_PROXY not set)');
    console.log('[Auth Proxy] Google OAuth may not work in China without proxy');
    return;
  }

  console.log('[Auth Proxy] Patching Better Auth with proxy support...');
  console.log('[Auth Proxy] Proxy URL:', PROXY_URL);

  // Initialize proxy agent
  await initializeProxy();

  // Store original fetch
  const originalFetch = globalThis.fetch;

  // Replace global fetch with our custom implementation
  globalThis.fetch = customFetch;

  isPatched = true;
  console.log('[Auth Proxy] ✅ Global fetch patched with proxy support');
}

// Auto-execute on import
patchBetterAuthWithProxy().catch((err) => {
  console.error('[Auth Proxy] Failed to patch fetch:', err);
});

export { customFetch, patchBetterAuthWithProxy };
