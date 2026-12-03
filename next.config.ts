import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    // Pin the Turbopack workspace root to this project so it doesn't
    // misdetect a parent folder via lockfile scanning (causes
    // "Next.js package not found" resolver panics).
    root: __dirname,
  },
};

export default nextConfig;
