import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/lib/blog'
import { PRIMARY_NAV, SITE_URL } from '@/lib/site'

// Every public page, built from the site navigation so new pages added to the menu
// are listed automatically. /book and /weddings are left out: they are aliases whose
// canonical URLs are /quote and /events/weddings.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(['/', '/quote'])
  for (const section of PRIMARY_NAV) {
    paths.add(section.href)
    for (const [, href] of section.children) paths.add(href)
  }
  // The blog is linked from the footer, not the menu, so it is added here.
  paths.add('/blog')
  for (const post of BLOG_POSTS) paths.add(`/blog/${post.slug}`)

  const priority = (path: string) =>
    path === '/' ? 1 : path === '/locations/washington-dc' ? 0.9 : path.split('/').length === 2 ? 0.8 : 0.7

  const updated = new Map(BLOG_POSTS.map((post) => [`/blog/${post.slug}`, post.updated]))

  return [...paths].map((path) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    ...(updated.has(path) ? { lastModified: updated.get(path) } : {}),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: priority(path),
  }))
}
