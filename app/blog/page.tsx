import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/detail-page'
import { Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion'
import { BLOG_POSTS, formatPostDate } from '@/lib/blog'
import { BUSINESS, SITE_URL } from '@/lib/site'

const description =
  'Travel guides from Skyline Worldwide Chauffeured Transportation: choosing a DC airport, planning a Virginia wine tour, prom transportation and corporate car service in Washington DC.'

export const metadata: Metadata = {
  title: 'Blog: DC Travel & Chauffeur Guides | Skyline Worldwide Chauffeured Transportation',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    title: 'Blog | Skyline Worldwide Chauffeured Transportation',
    description,
    images: [{ url: '/heroes/capitol-panorama.webp' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  name: `${BUSINESS.name} Blog`,
  url: `${SITE_URL}/blog`,
  description,
  publisher: { '@id': `${SITE_URL}/#business` },
  blogPost: BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.published,
    dateModified: post.updated,
  })),
}

export default function BlogIndexPage() {
  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="legal-hero inner-hero blog-hero" id="top">
          <div
            className="inner-hero-image"
            style={{ backgroundImage: 'url(/heroes/capitol-panorama.webp)' }}
            role="img"
            aria-label="Washington DC skyline"
          />
          <div className="inner-hero-scrim" />
          <div className="inner-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <span className="crumb">
                <a href="/">Home</a>
              </span>
              <span className="crumb">
                <span aria-current="page">Blog</span>
              </span>
            </nav>
            <Reveal delay={0.05}>
              <p className="eyebrow light">The Skyline blog</p>
            </Reveal>
            <h1 className="legal-title">
              <WordReveal text="Guides for" delay={0.12} />{' '}
              <WordReveal text="the capital." italic delay={0.3} />
            </h1>
            <Reveal delay={0.4}>
              <p className="legal-lead">
                Practical advice on airports, wine country, prom night and business travel around Washington DC,
                Maryland and Virginia, from a chauffeur company that has driven the region since {BUSINESS.since}.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="legal-page section-pad blog-index">
          <Stagger className="blog-grid" gap={0.08}>
            {BLOG_POSTS.map((post) => (
              <StaggerItem className="blog-card" key={post.slug}>
                <a href={`/blog/${post.slug}`} className="blog-card-link">
                  <div className="blog-card-media" style={{ backgroundImage: `url(${post.heroImage})` }} aria-hidden="true" />
                  <div className="blog-card-body">
                    <p className="eyebrow">{post.category}</p>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <span className="blog-card-meta">
                      <time dateTime={post.published}>{formatPostDate(post.published)}</time> · {post.readMinutes} min read
                    </span>
                    <span className="text-link">
                      Read the guide <ArrowUpRight size={15} />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
