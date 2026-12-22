import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Crawling is open everywhere. Hosts other than the production domain (vercel.app
// previews, localhost) are kept out of Google's index by the X-Robots-Tag header set
// in next.config.mjs, which crawlers can only see if they are allowed to fetch pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
