#!/usr/bin/env node

/**
 * Quick test for undici availability
 */

console.log('Testing undici...\n');

async function testUndici() {
  try {
    console.log('1. Trying to import undici...');
    const undici = await import('undici');
    console.log('   ✓ undici imported successfully');

    console.log('\n2. Checking ProxyAgent...');
    if (undici.ProxyAgent) {
      console.log('   ✓ ProxyAgent is available');
    } else {
      console.log('   ✗ ProxyAgent NOT found');
      return false;
    }

    console.log('\n3. Testing proxy agent creation...');
    const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || 'http://127.0.0.1:8890';
    const proxyAgent = new undici.ProxyAgent(PROXY_URL);
    console.log('   ✓ Proxy agent created:', PROXY_URL);

    console.log('\n4. Testing Google OAuth API with proxy...');
    try {
      const response = await undici.request('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=authorization_code&code=test&client_id=test',
        dispatcher: proxyAgent,
        headersTimeout: 10000,
        bodyTimeout: 10000,
      });
      console.log('   ✓ Google API reachable! Status:', response.statusCode);
      return true;
    } catch (err) {
      console.log('   ✗ Request failed:', err.message);
      if (err.cause) console.log('   Cause:', err.cause.message || err.cause);
      return false;
    }
  } catch (err) {
    console.log('\n✗ undici test failed:', err.message);
    console.log('\nTrying to install undici...');
    return false;
  }
}

testUndici().then(success => {
  if (success) {
    console.log('\n✅ All tests passed! undici is working correctly.');
    console.log('Google OAuth should work with proxy.\n');
  } else {
    console.log('\n❌ Tests failed. Please check:');
    console.log('1. Is undici installed? Run: pnpm install undici');
    console.log('2. Is Clash running on port 8890?');
    console.log('3. Is HTTP_PROXY/HTTPS_PROXY set?\n');
  }
  process.exit(success ? 0 : 1);
});
