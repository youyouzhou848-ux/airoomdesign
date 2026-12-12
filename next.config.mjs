// @ts-check
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Configure global proxy for server-side fetch requests (for Google OAuth in China)
const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
if (PROXY_URL) {
  try {
    console.log(`[Next.js] Configuring proxy: ${PROXY_URL}`);

    // Method 1: Try to import undici from node_modules
    import('undici')
      .then((undici) => {
        const proxyAgent = new undici.ProxyAgent(PROXY_URL);
        undici.setGlobalDispatcher(proxyAgent);
        console.log('[Next.js] ✅ Proxy configured successfully');
      })
      .catch((err) => {
        console.warn('[Next.js] ⚠️  Could not configure undici proxy:', err.message);
        console.log('[Next.js] ℹ️  Using system proxy settings via HTTP_PROXY/HTTPS_PROXY');
      });
  } catch (error) {
    console.warn('[Next.js] Proxy configuration warning:', error.message);
  }
}

if (!process.env.SKIP_ENV_VALIDATION) {
  await import("./src/env.mjs");
  await import("./src/lib/auth/env.mjs");
}

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "www.twillot.com" },
      { protocol: "https", hostname: "cdnv2.ruguoapp.com" },
      { protocol: "https", hostname: "www.setupyourpay.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  /** We already do linting and typechecking as separate tasks in CI */
  typescript: { ignoreBuildErrors: true },
  output: "standalone",
};

// Compose plugins
export default withNextIntl(config);
