import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";
import { PRETZEL_VISIBLE } from "./lib/config";
import { pretzelRedirects } from "./lib/pretzel-paths";

// Shared across Vercel and Docker standalone runtimes.
// Note: `script-src 'unsafe-inline'` is retained so marketing pages remain statically prerendered
// (nonce-based CSP requires dynamic middleware per request) while allowing Next.js hydration and
// ThemeScript. All external origins are explicitly allowlisted.
const CONTENT_SECURITY_POLICY =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline' https://*.logr-in.com https://va.vercel-scripts.com https://www.googletagmanager.com https://connect.facebook.net; " +
  "connect-src 'self' https://*.logr-in.com https://vitals.vercel-insights.com https://*.ingest.de.sentry.io https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://connect.facebook.net https://www.facebook.com; " +
  "img-src 'self' data: https://*.google-analytics.com https://www.facebook.com; " +
  "style-src 'self' 'unsafe-inline'; " +
  "font-src 'self'; " +
  "object-src 'none'; " +
  "base-uri 'self'; " +
  "form-action 'self'; " +
  "frame-ancestors 'none'";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: SECURITY_HEADERS,
      },
      // The served <html> says lang="en" until LocaleScript runs, so the language is stated here too.
      {
        source: '/he/:path*',
        headers: [{ key: 'Content-Language', value: 'he' }],
      },
      {
        source: '/fonts/:file*.woff2',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.mykka.ai' }],
        destination: 'https://mykka.ai/:path*',
        permanent: true,
      },
      // Nora's weekly dashboard links are short (mykka.ai/nora/d/<code>); the dashboard itself runs on nora.mykka.ai.
      {
        source: '/nora/d/:code([A-Za-z0-9]{10})',
        destination: 'https://nora.mykka.ai/d/:code',
        permanent: false,
      },
      ...pretzelRedirects(),
    ];
  },
  async rewrites() {
    // public/llms.txt describes Pretzel; serve the Nora-only text while Pretzel is hidden.
    return {
      beforeFiles: PRETZEL_VISIBLE ? [] : [{ source: '/llms.txt', destination: '/llms-nora.txt' }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default withSentryConfig(nextConfig, {
  org: "ciyoai",
  project: "mykka-web",
  // Source maps: upload during build for readable stack traces, then delete
  // from the client bundle so they aren't served publicly.
  widenClientFileUpload: true,
  // Skip source-map upload locally (no SENTRY_AUTH_TOKEN in dev).
  silent: !process.env.CI,
});
