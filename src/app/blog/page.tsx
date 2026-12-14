import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import JsonLd from '@/components/json-ld'
import ArticleRow from '@/components/blog/article-row'
import { getAllArticles, type Article } from '@/lib/markdown'
import { absoluteUrl, pageMetadata, PERSON_ID, SITE_URL } from '@/lib/site'

const TITLE = 'Blog | Grzegorz Lisowski'
const DESCRIPTION =
  'Case studies on semantic search, RAG, coding agents, and legacy Rails modernization, built from scratch with the code on GitHub.'

export const metadata: Metadata = pageMetadata({
  path: '/blog',
  title: TITLE,
  description: DESCRIPTION,
})

// Articles that share a `series` are shown together in part order; the rest
// follow, newest first.
function groupArticles(articles: Article[]) {
  const series = new Map<string, Article[]>()
  const standalone: Article[] = []

  for (const article of articles) {
    if (!article.series) {
      standalone.push(article)
      continue
    }
    series.set(article.series, [...(series.get(article.series) ?? []), article])
  }

  return {
    series: Array.from(series.entries()).map(([title, parts]) => ({
      title,
      parts: parts.sort((a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0)),
    })),
    standalone,
  }
}

export default function BlogPage() {
  const articles = getAllArticles()
  const { series, standalone } = groupArticles(articles)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    url: absoluteUrl('/blog'),
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
    blogPost: articles.map((article) => ({
      '@type': 'BlogPosting',
      headline: article.title,
      url: absoluteUrl(`/blog/${article.slug}`),
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
    })),
  }

  return (
    <div className="min-h-screen">
      <JsonLd data={structuredData} />
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <Link href="/" className="text-sm font-medium text-muted hover:text-ink transition-colors">
          ← Home
        </Link>

        <header className="mt-10 mb-14">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-4">Blog</h1>
          <p className="text-xl text-body leading-relaxed mb-4">{DESCRIPTION}</p>
          <a href="/rss.xml" className="text-sm font-semibold text-muted hover:text-ink transition-colors">
            Subscribe via RSS ↗
          </a>
        </header>

        {series.map(({ title, parts }) => (
          <section key={title} className="mb-14" aria-labelledby={`series-${parts[0].slug}`}>
            <p className="text-sm font-medium text-muted mb-2">Series · {parts.length} parts</p>
            <h2 id={`series-${parts[0].slug}`} className="text-2xl font-bold tracking-tight text-ink mb-4">
              {title}
            </h2>
            <ol className="divide-y divide-line border-y border-line">
              {parts.map((article, index) => (
                <li key={article.slug}>
                  <ArticleRow article={article} label={`Part ${index + 1}`} excerpt />
                </li>
              ))}
            </ol>
          </section>
        ))}

        {standalone.length > 0 && (
          <section aria-labelledby="other-articles">
            <h2 id="other-articles" className="text-2xl font-bold tracking-tight text-ink mb-4">
              {series.length > 0 ? 'Other articles' : 'Articles'}
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {standalone.map((article) => (
                <li key={article.slug}>
                  <ArticleRow article={article} excerpt />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  )
}
