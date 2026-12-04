import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/privacy/index.html",
        destination: "/privacy",
        permanent: false,
      },
      {
        source: "/terms/index.html",
        destination: "/terms",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
