import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/detail-page'
import { BlogBody } from '@/components/blog-content'
import { Reveal, WordReveal } from '@/components/motion'
import { ROUTE_IMAGES } from '@/lib/scenes'
import { BLOG_POSTS, formatPostDate, getPost } from '@/lib/blog'
import { BUSINESS, SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const title = `${post.metaTitle} | Skyline Worldwide Chauffeured Transportation`
  return {
    title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.metaTitle,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [{ url: post.heroImage, alt: post.heroAlt }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const url = `${SITE_URL}/blog/${post.slug}`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${post.heroImage}`,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: url,
      keywords: post.keywords.join(', '),
      author: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  const toc = post.body.filter((b) => b.type === 'h2' && b.id) as { type: 'h2'; text: string; id: string }[]
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug)

  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="legal-hero inner-hero blog-hero" id="top">
          <div
            className="inner-hero-image"
            style={{ backgroundImage: `url(${post.heroImage})` }}
            role="img"
            aria-label={post.heroAlt}
          />
          <div className="inner-hero-scrim" />
          <div className="inner-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <span className="crumb">
                <a href="/">Home</a>
                <ChevronRight size={12} aria-hidden="true" />
              </span>
              <span className="crumb">
                <a href="/blog">Blog</a>
                <ChevronRight size={12} aria-hidden="true" />
              </span>
              <span className="crumb">
                <span aria-current="page">{post.category}</span>
              </span>
            </nav>
            <Reveal delay={0.05}>
              <p className="eyebrow light">{post.category}</p>
            </Reveal>
            <h1 className="legal-title blog-title">
              <WordReveal text={post.title} delay={0.12} />
            </h1>
            <Reveal delay={0.4}>
              <p className="legal-lead">{post.excerpt}</p>
              <p className="blog-meta">
                <time dateTime={post.published}>{formatPostDate(post.published)}</time> · {post.readMinutes} min read · By{' '}
                {BUSINESS.name}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="legal-page section-pad blog-article-section">
          <article className="blog-article">
            {toc.length > 2 && (
              <nav className="blog-toc" aria-label="In this guide">
                <p className="eyebrow">In this guide</p>
                <ol>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="blog-prose">
              <BlogBody blocks={post.body} />

              <h2 id="faq">Frequently asked questions</h2>
              <dl className="blog-faq">
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
              </dl>

              <div className="blog-cta">
                <p className="eyebrow">Available 24/7</p>
                <p className="blog-cta-title">Ready to book your ride?</p>
                <div className="closing-actions">
                  <a className="nav-button" href="/quote">
                    Get a Quote <ArrowUpRight size={16} />
                  </a>
                  <a className="outline-button" href={BUSINESS.phonePrimaryHref}>
                    Call {BUSINESS.phonePrimary}
                  </a>
                </div>
              </div>

              {post.sources.length > 0 && (
                <div className="blog-sources">
                  <p className="eyebrow">Sources</p>
                  <ul>
                    {post.sources.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} {...(s.href.startsWith('http') ? { rel: 'noopener nofollow', target: '_blank' } : {})}>
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="blog-updated">Last updated {formatPostDate(post.updated)}.</p>
                </div>
              )}
            </div>
          </article>
        </section>

        <section className="related-section section-pad">
          <p className="eyebrow">Related services</p>
          <div className="related-grid">
            {post.related.map((r) => (
              <a className="related-card" href={r.href} key={r.href}>
                <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${ROUTE_IMAGES[r.href] ?? post.heroImage})` }} />
                <p className="eyebrow">{r.eyebrow}</p>
                <span>{r.label}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
          <p className="eyebrow blog-more-heading">More from the blog</p>
          <div className="related-grid">
            {others.map((p) => (
              <a className="related-card" href={`/blog/${p.slug}`} key={p.slug}>
                <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${p.heroImage})` }} />
                <p className="eyebrow">{p.category}</p>
                <span>{p.title}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
