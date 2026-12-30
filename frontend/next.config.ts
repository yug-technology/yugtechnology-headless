import type { NextConfig } from 'next';

const wpUrl = process.env.NEXT_PUBLIC_WP_API_URL ?? '';
let wpHostname = '';
try {
  if (wpUrl) {
    wpHostname = new URL(wpUrl).hostname;
  }
} catch {
  wpHostname = '';
}

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**.yugtechs.com' },
      { protocol: 'https', hostname: 'secure.gravatar.com' },
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'http', hostname: '127.0.0.1' },
      ...(wpHostname
        ? [
            { protocol: 'https' as const, hostname: wpHostname },
            { protocol: 'http' as const, hostname: wpHostname },
          ]
        : []),
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
