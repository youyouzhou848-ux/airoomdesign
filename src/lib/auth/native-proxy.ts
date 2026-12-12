/**
 * Native Node.js proxy setup without undici dependency
 * Uses built-in https module with proxy support
 */

const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;

if (PROXY_URL) {
  console.log('[Auth Proxy] Setting up native proxy support:', PROXY_URL);

  try {
    const { URL } = require('url');
    const proxyUrl = new URL(PROXY_URL);

    // Monkey-patch https.request to use proxy
    const https = require('https');
    const originalRequest = https.request;
    const http = require('http');

    https.request = function(options, callback) {
      if (options.protocol && options.protocol === 'https:') {
        // Use HTTP proxy for HTTPS requests
        const proxyOptions = {
          hostname: proxyUrl.hostname,
          port: proxyUrl.port || 8080,
          path: options.href || (`${options.protocol}//${options.hostname}${options.path || '/'}`),
          method: options.method,
          headers: {
            ...options.headers,
            // For HTTPS via HTTP proxy, we need to establish a tunnel
            // This is a simplified version - may not work for all cases
          },
        };

        console.log('[Auth Proxy] Routing through proxy:', options.hostname);

        // For Google OAuth, we'll create an HTTP tunnel
        if (options.hostname && options.hostname.includes('googleapis.com')) {
          return createTunnelRequest(options, proxyUrl, callback);
        }
      }

      return originalRequest.call(this, options, callback);
    };

    console.log('[Auth Proxy] ✅ Native proxy patch applied');
  } catch (err) {
    console.warn('[Auth Proxy] ⚠️  Proxy setup failed:', err.message);
  }
}

function createTunnelRequest(options, proxyUrl, callback) {
  const http = require('http');
  const https = require('https');

  // Create CONNECT request to establish tunnel
  const tunnelOptions = {
    hostname: proxyUrl.hostname,
    port: proxyUrl.port || 8080,
    method: 'CONNECT',
    path: `${options.hostname}:${options.port || 443}`,
    headers: options.headers || {},
  };

  console.log('[Auth Proxy] Creating tunnel to:', options.hostname);

  const tunnelReq = http.request(tunnelOptions);

  tunnelReq.on('connect', (res, socket) => {
    if (res.statusCode === 200) {
      console.log('[Auth Proxy] ✅ Tunnel established');

      // Create HTTPS request through the tunnel
      const tlsOptions = {
        ...options,
        socket: socket,
        servername: options.hostname,
      };

      const httpsReq = https.request(tlsOptions, callback);
      return httpsReq;
    } else {
      console.error('[Auth Proxy] ❌ Tunnel failed:', res.statusCode);
      // Fallback to direct request
      return https.request(options, callback);
    }
  });

  tunnelReq.on('error', (err) => {
    console.error('[Auth Proxy] ❌ Tunnel error:', err.message);
    // Fallback to direct request
    https.request(options, callback);
  });

  tunnelReq.end();

  // Return a dummy request (the real one is created in the connect handler)
  return {
    end: () => {},
    write: () => {},
    on: () => {},
  };
}

// Export nothing - this runs on import
export {};
