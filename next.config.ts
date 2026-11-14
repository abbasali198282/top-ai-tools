import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Standard configuration options */
  reactStrictMode: true,

  async redirects() {
    return [
      // One canonical host: the bare domain 301s to www so Google
      // does not split ranking signals between two copies of the site.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'topai-tools.org' }],
        destination: 'https://www.topai-tools.org/:path*',
        permanent: true,
      },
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