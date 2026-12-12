/**
 * Test script to diagnose proxy and Google OAuth connectivity
 */

// Set proxy directly for testing
const PROXY_URL = 'http://127.0.0.1:8890';
process.env.HTTP_PROXY = PROXY_URL;
process.env.HTTPS_PROXY = PROXY_URL;

console.log('=== Proxy and Google OAuth Diagnostic Tool ===\n');

// 1. Check environment variables
console.log('1. Environment Variables:');
console.log('   HTTP_PROXY:', process.env.HTTP_PROXY || 'NOT SET');
console.log('   HTTPS_PROXY:', process.env.HTTPS_PROXY || 'NOT SET');
console.log('');

// 2. Test Node.js version
console.log('2. Node.js Version:', process.version);
console.log('');

// 3. Test if undici is available
async function testUndici() {
  console.log('3. Testing undici module...');
  try {
    // Try different import methods
    let undici;
    try {
      undici = await import('undici');
    } catch {
      try {
        undici = await import('node:undici');
      } catch {
        undici = globalThis.undici;
      }
    }

    if (!undici) {
      throw new Error('undici not found');
    }

    console.log('   ✓ undici is available');

    if (PROXY_URL) {
      console.log('   ✓ Setting proxy:', PROXY_URL);
      const proxyAgent = new undici.ProxyAgent(PROXY_URL);
      undici.setGlobalDispatcher(proxyAgent);
      console.log('   ✓ Global dispatcher set');
    }
    return { success: true, undici };
  } catch (error) {
    console.log('   ✗ undici failed:', error.message);
    console.log('   Trying fallback method...');

    // Fallback: use undici from node_modules
    try {
      const { createRequire } = await import('module');
      const require = createRequire(import.meta.url);
      const undici = require('undici');
      console.log('   ✓ undici loaded via require');

      if (PROXY_URL) {
        console.log('   ✓ Setting proxy:', PROXY_URL);
        const proxyAgent = new undici.ProxyAgent(PROXY_URL);
        undici.setGlobalDispatcher(proxyAgent);
        console.log('   ✓ Global dispatcher set');
      }
      return { success: true, undici };
    } catch (e) {
      console.log('   ✗ All methods failed:', e.message);
      return { success: false, undici: null };
    }
  }
}

// 4. Test proxy connection
async function testProxyConnection() {
  console.log('\n4. Testing Proxy Connection...');

  try {
    const url = new URL(PROXY_URL);
    const net = await import('net');

    return new Promise((resolve) => {
      const socket = net.createConnection({
        host: url.hostname,
        port: url.port || 80,
        timeout: 5000,
      });

      socket.on('connect', () => {
        console.log('   ✓ Proxy is reachable:', PROXY_URL);
        socket.destroy();
        resolve(true);
      });

      socket.on('timeout', () => {
        console.log('   ✗ Proxy connection timeout');
        socket.destroy();
        resolve(false);
      });

      socket.on('error', (err) => {
        console.log('   ✗ Proxy connection failed:', err.message);
        resolve(false);
      });
    });
  } catch (error) {
    console.log('   ✗ Proxy test error:', error.message);
    return false;
  }
}

// 5. Test Google OAuth API with undici
async function testGoogleOAuthAPI(undici) {
  console.log('\n5. Testing Google OAuth API (Token Endpoint) via Proxy...');

  try {
    const tokenEndpoint = 'https://oauth2.googleapis.com/token';
    console.log('   Testing endpoint:', tokenEndpoint);

    const dispatcher = new undici.ProxyAgent(PROXY_URL);

    const response = await undici.request(tokenEndpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=authorization_code&code=test_code&client_id=test',
      dispatcher,
      headersTimeout: 10000,
      bodyTimeout: 10000,
    });

    console.log('   ✓ Google API is reachable (status:', response.statusCode, ')');
    console.log('   ✓ Proxy is working correctly!');
    return true;
  } catch (error) {
    console.log('   ✗ Google OAuth API test failed:', error.message);
    if (error.cause) {
      console.log('   Cause:', error.cause.message || error.cause.code || error.cause);
    }
    return false;
  }
}

// Run all tests
async function runDiagnostics() {
  const { success, undici } = await testUndici();

  if (!success) {
    console.log('\n⚠ Cannot proceed without undici');
    console.log('Node.js 18+ should have undici built-in');
    return;
  }

  const proxyOk = await testProxyConnection();

  if (!proxyOk) {
    console.log('\n⚠ Proxy is not reachable. Please check:');
    console.log('  1. Is Clash/Proxy running?');
    console.log('  2. Is the port 8890 correct?');
    console.log('  3. Check Clash settings for HTTP proxy port');
    return;
  }

  await testGoogleOAuthAPI(undici);

  console.log('\n=== Diagnostic Complete ===');
  console.log('\nIf all tests passed, Google OAuth should work.');
  console.log('If tests failed, check:');
  console.log('1. Clash is running and port 8890 is correct');
  console.log('2. Proxy allows localhost connections');
  console.log('3. Try "Global" mode instead of "Rule" mode in Clash');
}

runDiagnostics().catch(console.error);
