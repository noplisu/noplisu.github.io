import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/lib/markdown'
import SectionHeader from '@/components/section-header'
import ArticleRow, { articleMeta } from '@/components/blog/article-row'

// Home-page teaser: the newest article large on the left, the next few as a
// list beside it. The full archive lives on /blog.
const LIST_COUNT = 2

export default function Blog({ articles }: { articles: Article[] }) {
  const [lead, ...others] = articles
  const rest = others.slice(0, LIST_COUNT)
  if (!lead) return null

  return (
    <section className="py-20 sm:py-24 border-t border-line bg-surface" id="blog">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Blog"
          lede="Case studies on search, RAG, and agent tooling, built from scratch with the code on GitHub."
          aside={
            <Link href="/blog" className="text-sm font-semibold text-ink hover:text-brand-text transition-colors">
              All {articles.length} articles →
            </Link>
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
              <p className="text-sm text-muted">{articleMeta(lead)}</p>
            </Link>
          </article>

          <ul className="divide-y divide-line border-y border-line self-start">
            {rest.map((article) => (
              <li key={article.slug}>
                <ArticleRow article={article} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
