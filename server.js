/**
 * Custom Next.js server with proxy support
 * Run this instead of 'next dev' to use proxy for Google OAuth
 */

// Set proxy environment variables
const PROXY_URL = 'http://127.0.0.1:8890';
process.env.HTTP_PROXY = PROXY_URL;
process.env.HTTPS_PROXY = PROXY_URL;

console.log('🚀 Starting VideoFly with proxy support...');
console.log(`📡 Proxy: ${PROXY_URL}`);
console.log('');

// Configure undici proxy
async function setupProxy() {
  try {
    // Try to load undici from node_modules
    const undici = await import('undici');

    if (undici && undici.ProxyAgent) {
      const proxyAgent = new undici.ProxyAgent(PROXY_URL);
      undici.setGlobalDispatcher(proxyAgent);
      console.log('✅ Undici proxy configured successfully');
      return true;
    }
  } catch (error) {
    console.log('⚠️  Could not configure undici proxy:', error.message);
    console.log('   Will use system proxy settings via HTTP_PROXY/HTTPS_PROXY');
    return false;
  }
}

// Start Next.js dev server
async function startServer() {
  await setupProxy();

  const { createNextServer } = await import('next');
  const { default: next } = await import('next/dist/server/next');

  const dev = process.env.NODE_ENV !== 'production';
  const hostname = 'localhost';
  const port = parseInt(process.env.PORT || '3000', 10);

  const app = next({ dev, hostname, port });
  const handle = app.getRequestHandler();

  await app.prepare();
  console.log(`✅ Next.js ready on http://${hostname}:${port}`);

  require('http').createServer(async (req, res) => {
    try {
      await handle(req, res);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  })
    .listen(port, () => {
      console.log('');
      console.log('➜  Local:   '.cyan + `http://${hostname}:${port}/`.underline.cyan);
      console.log('➜  Network: '.cyan + `http://${192.168.3.40}:${port}/`.underline.cyan);
      console.log('');
      console.log('✨ Ready for Google OAuth login!');
    });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
