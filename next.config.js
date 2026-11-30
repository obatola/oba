// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const { withSentryConfig } = require('@sentry/nextjs');

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        // Adds 1536 between Next's default 1200 and 1920 so ~725px-wide project
        // screenshots on 2x screens don't download the 1920 version
        deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920, 2048, 3840],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
                    { key: "X-Frame-Options", value: "DENY" },
                    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                ],
            },
        ];
    },
};

module.exports = nextConfig;

module.exports = withSentryConfig(
  module.exports,
  { silent: true },
  // tunnelRoute proxies Sentry events through this site so ad blockers don't drop them
  { hideSourceMaps: true, tunnelRoute: "/monitoring" },
);
