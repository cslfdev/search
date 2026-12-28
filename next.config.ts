import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
    minimumCacheTTL: 60 * 60 * 24,
    maximumResponseBody: 15_000_000,
    maximumDiskCacheSize: 500_000_000,
  },
};

export default nextConfig;
