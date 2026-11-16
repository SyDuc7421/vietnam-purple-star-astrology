import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Route cũ trước decision 012; Next giữ nguyên query khi chuyển
  async redirects() {
    return [
      { source: "/la-so", destination: "/chart", permanent: true },
      { source: "/da-luu", destination: "/saved", permanent: true },
    ];
  },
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
