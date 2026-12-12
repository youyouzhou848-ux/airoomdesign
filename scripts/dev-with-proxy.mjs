#!/usr/bin/env node

/**
 * VideoFly Dev Server with Proxy Support
 * This script starts Next.js with proxy configuration for Google OAuth
 */

const { spawn } = require('child_process');
const net = require('net');

// Proxy configuration
const PROXY_PORT = 8890;
const PROXY_URL = `http://127.0.0.1:${PROXY_PORT}`;

// Set environment variables for this process and child processes
process.env.HTTP_PROXY = PROXY_URL;
process.env.HTTPS_PROXY = PROXY_URL;

console.log('\n🚀 Starting VideoFly with Google OAuth proxy support...');
console.log(`📡 Proxy: ${PROXY_URL}`);
console.log('');

// Function to check if proxy is reachable
function checkProxy() {
  return new Promise((resolve) => {
    const socket = net.createConnection({
      host: '127.0.0.1',
      port: PROXY_PORT,
      timeout: 2000,
    });

    socket.on('connect', () => {
      console.log('✅ Proxy is reachable\n');
      socket.destroy();
      resolve(true);
    });

    socket.on('timeout', () => {
      console.log('❌ ERROR: Proxy is NOT reachable');
      console.log('   Please check:');
      console.log('   1. Is Clash/Proxy running?');
      console.log(`   2. Is the HTTP proxy port set to ${PROXY_PORT}?`);
      console.log('');
      socket.destroy();
      resolve(false);
    });

    socket.on('error', () => {
      console.log('❌ ERROR: Proxy is NOT reachable');
      console.log('   Please check:');
      console.log('   1. Is Clash/Proxy running?');
      console.log(`   2. Is the HTTP proxy port set to ${PROXY_PORT}?`);
      console.log('');
      resolve(false);
    });
  });
}

// Start Next.js dev server
async function startDev() {
  const proxyOk = await checkProxy();

  if (!proxyOk) {
    process.exit(1);
  }

  console.log('✨ Starting Next.js dev server...\n');

  // Spawn Next.js with proxy environment variables
  const next = spawn('pnpm', ['dev'], {
    stdio: 'inherit',
    env: {
      ...process.env,
      HTTP_PROXY: PROXY_URL,
      HTTPS_PROXY: PROXY_URL,
    },
  });

  next.on('error', (err) => {
    console.error('Failed to start Next.js:', err);
    process.exit(1);
  });

  next.on('exit', (code) => {
    process.exit(code || 0);
  });
}

startDev();
