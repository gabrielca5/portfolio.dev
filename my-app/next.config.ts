import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/pt" }] };
  },
  async redirects() {
    return [{ source: "/pt", destination: "/", permanent: true }];
  },
};

export default nextConfig;
