import { OLD_SITE_REDIRECTS } from './lib/old-site-redirects.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return Object.entries(OLD_SITE_REDIRECTS).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
  async headers() {
    return [
      {
        // Keep every host except the production domain (vercel.app addresses, previews,
        // localhost) out of search results, so Google never indexes a duplicate copy of the site.
        source: '/:path*',
        missing: [{ type: 'host', value: '(www\\.)?skylineworldwidetrans\\.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
}

export default nextConfig
