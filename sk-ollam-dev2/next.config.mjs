/** @type {import('next').NextConfig} */
const next = require('next/config').default;

const config = {
  // Required for Supabase and other third-party services
  async headers() {
    return {
      '/api/:path*': {
        'cache-control': 'no-cache',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Allow-Origin': process.env.NEXT_PUBLIC_ALLOWED_ORIGINS || '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      }
    }
  },
  // Enable experimental features
  experimental: {
    reactStrictMode: true,
  },
};

module.exports = next(config);