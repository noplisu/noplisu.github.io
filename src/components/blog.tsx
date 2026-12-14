import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/lib/markdown'
import SectionHeader from '@/components/section-header'

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

const meta = (article: Article) =>
  `${formatDate(article.publishedAt)} · ${article.readingTime} min read`

// Newest article large on the left, the rest as a list beside it: no grid to
// leave orphans, whatever the number of articles.
export default function Blog({ articles }: { articles: Article[] }) {
  const [lead, ...rest] = articles
  if (!lead) return null

  return (
    <section className="py-20 sm:py-24 border-t border-line" id="blog">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Blog"
          lede="Case studies on search, RAG, and agent tooling, built from scratch with the code on GitHub."
          aside={
            <a href="/rss.xml" className="text-sm font-semibold text-muted hover:text-ink transition-colors">
              RSS feed ↗
            </a>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <article>
            <Link href={`/blog/${lead.slug}`} className="group block">
              {lead.image && (
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl ring-1 ring-line mb-6">
                  <Image
                    src={lead.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <p className="text-sm text-muted mb-2">
                Latest{lead.series ? ` · ${lead.series}, part ${lead.seriesPart}` : ''}
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ink group-hover:text-brand-text transition-colors mb-3">
                {lead.title}
              </h3>
              <p className="text-body leading-relaxed mb-4">{lead.excerpt}</p>
              <p className="text-sm text-muted">{meta(lead)}</p>
            </Link>
          </article>

          <ul className="divide-y divide-line border-y border-line self-start">
            {rest.map((article) => (
              <li key={article.slug}>
                <Link href={`/blog/${article.slug}`} className="group flex gap-4 py-5">
                  {article.image && (
                    <div className="relative w-24 h-16 sm:w-28 sm:h-[4.5rem] shrink-0 overflow-hidden rounded-lg ring-1 ring-line">
                      <Image src={article.image} alt="" fill sizes="112px" className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-ink group-hover:text-brand-text transition-colors mb-1">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted">{meta(article)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
