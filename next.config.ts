import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media4.giphy.com",
      },
    ],
  },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
