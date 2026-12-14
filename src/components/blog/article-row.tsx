import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/lib/markdown'

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

export const articleMeta = (article: Article) =>
  `${formatDate(article.publishedAt)} · ${article.readingTime} min read`

// One article in a list: thumbnail, title, date and reading time. Used on the
// home page and on /blog; `label` adds a line above the title (e.g. "Part 2").
export default function ArticleRow({
  article,
  label,
  excerpt = false,
}: {
  article: Article
  label?: string
  excerpt?: boolean
}) {
  return (
    <Link href={`/blog/${article.slug}`} className="group flex gap-4 sm:gap-5 py-5">
      {article.image && (
        <div className="relative w-24 h-16 sm:w-28 sm:h-[4.5rem] shrink-0 overflow-hidden rounded-lg ring-1 ring-line">
          <Image src={article.image} alt="" fill sizes="112px" className="object-cover" />
        </div>
      )}
      <div>
        {label && <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-1">{label}</p>}
        <h3 className="font-semibold text-ink group-hover:text-brand-text transition-colors mb-1">
          {article.title}
        </h3>
        {excerpt && <p className="text-body leading-relaxed mb-2">{article.excerpt}</p>}
        <p className="text-sm text-muted">{articleMeta(article)}</p>
      </div>
    </Link>
  )
}
