import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ryleeandcru.jp',
        pathname: '/cdn/shop/files/**',
      },
    ],
  },
}

export default nextConfig
