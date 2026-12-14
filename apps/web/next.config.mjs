/** @type {import('next').NextConfig} */
// Frontend proxies /api/* to the backend. In dev this is localhost:8000;
// in production (Vercel), set NEXT_PUBLIC_API_BASE_URL to your Fly.io
// backend URL — e.g. https://echostand-api.fly.dev — and Vercel will
// substitute it at build time.
// API_PROXY_TARGET: dev-only, proxy /api to a remote backend server-side (no CORS needed).
const apiBase =
  process.env.API_PROXY_TARGET || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${apiBase}/:path*`,
      },
    ];
  },
};

export default nextConfig;
