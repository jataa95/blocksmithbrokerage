import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images exactly as stored in /public (already resized and WebP-encoded)
  // instead of going through Vercel's image optimiser.
  images: { unoptimized: true },
  cacheComponents: true,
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
