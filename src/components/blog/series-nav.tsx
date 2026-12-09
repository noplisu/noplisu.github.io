import Link from 'next/link';
import type { SeriesContext } from '@/lib/markdown';

const cardClass =
  'flex-1 block rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hover:border-primary-400 dark:hover:border-red-500 transition-colors duration-300';
const labelClass = 'block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1';
const titleClass = 'block font-semibold text-gray-900 dark:text-gray-100';

// Previous/next links for an article in a series. The first part links back
// to the blog instead of a previous part; the last part points to the RSS feed.
export default function SeriesNav({ series }: { series: SeriesContext }) {
  const { title, part, total, prev, next } = series;

  return (
    <nav aria-label={`${title}, part ${part} of ${total}`} className="my-10">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 text-center">
        Part {part} of {total} in the series <span className="font-semibold">{title}</span>
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        {prev ? (
          <Link href={`/blog/${prev.slug}`} rel="prev" className={cardClass}>
            <span className={labelClass}>← Previous: part {part - 1}</span>
            <span className={titleClass}>{prev.title}</span>
          </Link>
        ) : (
          <Link href="/#blog" className={cardClass}>
            <span className={labelClass}>← Blog</span>
            <span className={titleClass}>All articles</span>
          </Link>
        )}
        {next ? (
          <Link href={`/blog/${next.slug}`} rel="next" className={`${cardClass} sm:text-right`}>
            <span className={labelClass}>Next: part {part + 1} →</span>
            <span className={titleClass}>{next.title}</span>
          </Link>
        ) : (
          <a href="/rss.xml" className={`${cardClass} sm:text-right`}>
            <span className={labelClass}>Latest part</span>
            <span className={titleClass}>Follow new articles via RSS</span>
          </a>
        )}
      </div>
    </nav>
  );
}
