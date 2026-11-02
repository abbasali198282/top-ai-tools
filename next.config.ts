import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Standard configuration options */
  reactStrictMode: true,

  async redirects() {
    return [
      // PlayHT shut down; the directory lists Cartesia as its replacement.
      {
        source: '/tools/playht',
        destination: '/tools/cartesia',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;