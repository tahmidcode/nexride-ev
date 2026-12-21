/** @type {import('next').NextConfig} */
const apiUrl = (process.env.API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    // Proxy PHP API calls made from the browser (or client components) to the
    // PHP server. Set API_URL in production if PHP lives on another origin.
    return [
      {
        source: '/api/:path*',
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
