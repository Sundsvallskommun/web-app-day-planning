/* eslint-disable @typescript-eslint/no-require-imports */
const envalid = require('envalid');

envalid.cleanEnv(process.env, {
  NEXT_PUBLIC_APP_NAME: envalid.str(),
  NEXT_PUBLIC_API_URL: envalid.str(),
});

module.exports = {
  output: 'standalone',
  images: {
    // Nothing here uses next/image, so the image optimizer (/_next/image) stays off to keep that
    // attack surface closed; it has had several RCE/SSRF advisories (patched in Next >=16.4.5).
    // sharp is therefore not a dependency and not copied into the image; restore both (and remove
    // this line) before using next/image.
    unoptimized: true,
    remotePatterns: process.env.DOMAIN_NAME ? [{ protocol: 'https', hostname: process.env.DOMAIN_NAME }] : [],
    formats: ['image/avif', 'image/webp'],
  },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  experimental: {
    optimizePackageImports: ['@sk-web-gui/core', '@sk-web-gui/react', 'lodash', 'dayjs'],
  },
  turbopack: {
    root: __dirname,
  },
  async rewrites() {
    return [{ source: '/napi/:path*', destination: '/api/:path*' }];
  },
};
