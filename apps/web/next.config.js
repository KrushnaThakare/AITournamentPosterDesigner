/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@studio/shared'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: 'localhost', port: '4000' },
      { protocol: 'http', hostname: '127.0.0.1', port: '4000' },
    ],
  },
};

module.exports = nextConfig;
