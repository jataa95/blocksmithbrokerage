import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images exactly as stored in /public (already resized and WebP-encoded)
  // instead of going through Vercel's image optimiser.
  images: { unoptimized: true },
  cacheComponents: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    // One address for search engines: the bare domain goes to www.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "blocsmithbrokerage.com" }],
        destination: "https://www.blocsmithbrokerage.com/:path*",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
