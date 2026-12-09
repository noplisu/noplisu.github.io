import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllArticles, getSeriesContext } from '@/lib/markdown';
import SeriesNav from '@/components/blog/series-nav';
import profile from '@/data/profile';
import Link from 'next/link';
import hljs from 'highlight.js';
import Navbar from '@/components/navbar';
import JsonLd from '@/components/json-ld';
import { absoluteUrl, pageMetadata, PERSON_ID, SITE_URL } from '@/lib/site';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  const base = pageMetadata({
    path: `/blog/${article.slug}`,
    title: article.title,
    description: article.description,
    image: article.image,
  });

  return {
    ...base,
    title: `${article.title} | Grzegorz Lisowski`,
    authors: [{ name: article.author }],
    keywords: article.tags,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [article.author],
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const series = getSeriesContext(article);
  // Series parts point to the next part; standalone articles to the newest other article.
  const readNext = series
    ? series.next
    : getAllArticles().find((a) => a.slug !== article.slug) ?? null;

  const url = absoluteUrl(`/blog/${article.slug}`);
  const updatedAt = article.updatedAt ?? article.publishedAt;
  const wasUpdated = updatedAt.slice(0, 10) !== article.publishedAt.slice(0, 10);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: article.title,
    description: article.description,
    image: article.image ? absoluteUrl(article.image) : undefined,
    datePublished: article.publishedAt,
    dateModified: updatedAt,
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: article.author,
      url: SITE_URL,
    },
    publisher: { '@id': PERSON_ID },
    keywords: article.tags.join(', '),
    articleSection: article.category,
    inLanguage: 'en',
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const markdownToHtml = (markdown: string) => {
    try {
      const p = 'mb-4 text-gray-700 dark:text-gray-300 leading-relaxed';
      const li = 'mb-2 text-gray-700 dark:text-gray-300';
      let html = markdown.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

      // Park fenced code before heading/list regexes so `#` comments stay comments.
      const fenceBlocks: { lang: string; code: string }[] = [];
      html = html.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_match, lang, code) => {
        fenceBlocks.push({ lang: lang || '', code });
        return `<!--FENCE_BLOCK_${fenceBlocks.length - 1}-->`;
      });

      const renderFence = (lang: string, code: string) => {
        const preClass =
          'not-prose bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto my-6';
        try {
          let cleanCode = code.replace(/^\n+/, '').replace(/\n+$/, '');
          cleanCode = cleanCode.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
          cleanCode = cleanCode.replace(/\n\s*\n\s*\n+/g, '\n\n');
          cleanCode = cleanCode.split('\n').map((line: string) => line.trimEnd()).join('\n');
          const highlighted =
            lang && hljs.getLanguage(lang)
              ? hljs.highlight(cleanCode, { language: lang }).value
              : hljs.highlightAuto(cleanCode).value;
          const langClass = lang ? ` language-${lang}` : '';
          return `<pre class="${preClass}"><code class="text-sm hljs${langClass}" data-highlighted="yes">${highlighted}</code></pre>`;
        } catch (error) {
          console.error('Highlighting error:', error);
          let fallbackCode = code.replace(/^\n+/, '').replace(/\n+$/, '');
          fallbackCode = fallbackCode.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
          fallbackCode = fallbackCode.replace(/\n\s*\n\s*\n+/g, '\n\n');
          fallbackCode = fallbackCode
            .split('\n')
            .map((line: string) => line.replace(/\s+$/, ''))
            .join('\n');
          const escaped = fallbackCode
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
          return `<pre class="${preClass}"><code class="text-sm">${escaped}</code></pre>`;
        }
      };

      html = html
        .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 mt-8">$1</h1>')
        .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">$1</h2>')
        .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 mt-6">$1</h3>')
        .replace(/^#### (.*$)/gim, '<h4 class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 mt-4">$1</h4>')
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_match, alt, src) => {
          const imageSrc = src.startsWith('/') ? src : `/${src}`;
          return `<div class="my-8 text-center">
            <img src="${imageSrc}" alt="${alt || 'Article Image'}" class="max-w-full h-auto rounded-lg shadow-soft mx-auto" />
          </div>`;
        })
        .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm font-mono text-gray-800 dark:text-gray-200">$1</code>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary-600 dark:text-red-500 hover:text-primary-700 dark:hover:text-red-600 underline" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/^---$/gim, '<hr class="my-8 border-gray-300 dark:border-gray-700" />');

      // GFM tables (after inline formatting so cells keep code/bold/links)
      html = html.replace(
        /(?:^|\n)(\|[^\n]+\|\r?\n\|[\s:|,-]+\|\r?\n(?:\|[^\n]+\|\r?\n?)*)/g,
        (block) => {
          const rows = block.trim().split('\n').filter((row) => row.trim());
          if (rows.length < 2) return block;

          const parseRow = (row: string) =>
            row
              .replace(/^\|/, '')
              .replace(/\|$/, '')
              .split('|')
              .map((cell) => cell.trim());

          const isSeparator = (row: string) =>
            /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(row.trim());

          if (!isSeparator(rows[1])) return block;

          const headers = parseRow(rows[0]);
          const body = rows.slice(2).filter((row) => !isSeparator(row)).map(parseRow);
          const th = headers
            .map(
              (h) =>
                `<th class="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-600">${h}</th>`
            )
            .join('');
          const tr = body
            .map(
              (cells) =>
                `<tr class="border-b border-gray-100 dark:border-gray-700 last:border-0">${cells
                  .map(
                    (c) =>
                      `<td class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 align-top">${c}</td>`
                  )
                  .join('')}</tr>`
            )
            .join('');

          return `\n<div class="my-6 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"><table class="w-full min-w-[28rem] border-collapse bg-white dark:bg-gray-900/40"><thead class="bg-gray-50 dark:bg-gray-800/80"><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>\n`;
        }
      );

      html = html
        .replace(/^\- (.*$)/gim, `<li data-list="ul" class="${li}">$1</li>`)
        .replace(/^(\d+)\. (.*$)/gim, `<li data-list="ol" class="${li}">$2</li>`)
        .replace(/(?:<li data-list="ol"[^>]*>[\s\S]*?<\/li>\n*)+/g, (block) =>
          `<ol class="list-decimal pl-6 my-4 space-y-1">${block.replace(/\sdata-list="ol"/g, '')}</ol>`
        )
        .replace(/(?:<li data-list="ul"[^>]*>[\s\S]*?<\/li>\n*)+/g, (block) =>
          `<ul class="list-disc pl-6 my-4 space-y-1">${block.replace(/\sdata-list="ul"/g, '')}</ul>`
        );

      html = html.replace(/<!--FENCE_BLOCK_(\d+)-->/g, (_m, index) => {
        const fence = fenceBlocks[Number(index)];
        return renderFence(fence.lang, fence.code);
      });

      // Protect <pre> / table blocks: paragraph wrapping collapses blank lines and breaks layout.
      const protectedBlocks: string[] = [];
      html = html.replace(/<(pre|div)[\s\S]*?<\/\1>/g, (block) => {
        // Only park code fences and table wrappers, not every div (images etc. are fine as HTML).
        if (!block.startsWith('<pre') && !block.includes('<table')) return block;
        protectedBlocks.push(block);
        return `<!--PROTECTED_BLOCK_${protectedBlocks.length - 1}-->`;
      });

      html = html
        .replace(/\n\n/g, `</p><p class="${p}">`)
        .replace(/^(?!<(?:h[1-6]|p|li|pre|code|hr|div|ol|ul|table)\b|<!--PROTECTED_BLOCK_)(.*)$/gim, (_m, line) =>
          line.trim() === '' ? '' : `<p class="${p}">${line}</p>`
        );

      html = html.replace(/<!--PROTECTED_BLOCK_(\d+)-->/g, (_m, index) => protectedBlocks[Number(index)]);
      // Paragraph wrapping can leave block elements nested in <p>; unwrap them.
      html = html.replace(/<p[^>]*>\s*(<(?:pre|div)[\s\S]*?<\/(?:pre|div)>)\s*<\/p>/g, '$1');

      return html;
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return markdown;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 dark:from-gray-900 to-white dark:to-gray-800">
      <JsonLd data={structuredData} />
      <Navbar />

      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <Link
          href="/#blog"
          className="inline-flex items-center text-primary-600 dark:text-red-500 hover:text-primary-700 dark:hover:text-red-600 font-medium transition-colors duration-300 mb-8"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          Back to Blog
        </Link>
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-red-900/30 text-primary-800 dark:text-red-300 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-primary-600 dark:bg-red-600 rounded-full mr-2"></span>
            {article.category.replace('-', ' ').toUpperCase()}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6 leading-tight">
            {article.title}
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            {article.description}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary dark:bg-gradient-primary-dark rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">GL</span>
              </div>
              <span className="font-medium">By {article.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              {wasUpdated && (
                <span>
                  {' '}· Updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
                </span>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>{article.readingTime} min read</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {article.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 dark:bg-red-900/30 text-primary-800 dark:text-red-300 text-sm rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {series && <SeriesNav series={series} />}

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft dark:shadow-hard p-8 lg:p-12 border border-gray-100 dark:border-gray-700">
          <div
            className="markdown-content prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-headings:font-bold prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-a:text-primary-600 dark:prose-a:text-red-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 dark:prose-strong:text-gray-100 prose-code:text-gray-800 dark:prose-code:text-gray-200 prose-code:bg-gray-100 dark:prose-code:bg-gray-700 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 dark:prose-pre:bg-gray-950 prose-pre:text-gray-100 dark:prose-pre:text-gray-200 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-hr:border-gray-300 dark:prose-hr:border-gray-700"
            dangerouslySetInnerHTML={{
              __html: markdownToHtml(article.content)
            }}
          />
        </article>

        {series && <SeriesNav series={series} />}

        {/* Author Bio: points to the code and the next article */}
        <div className="mt-16 bg-gradient-to-r from-primary-50 dark:from-gray-800 to-blue-50 dark:to-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="w-16 h-16 shrink-0 bg-gradient-primary dark:bg-gradient-primary-dark rounded-full flex items-center justify-center shadow-soft dark:shadow-glow-red">
              <span className="text-white font-bold text-xl">GL</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">{article.author}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{profile.title}</p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                {article.repo && (
                  <li>
                    <span className="font-semibold">Code: </span>
                    <a
                      href={article.repo}
                      className="text-primary-600 dark:text-red-500 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {article.repo.replace(/^https:\/\//, '')}
                    </a>
                  </li>
                )}
                {readNext && (
                  <li>
                    <span className="font-semibold">Read next: </span>
                    <Link href={`/blog/${readNext.slug}`} className="text-primary-600 dark:text-red-500 hover:underline">
                      {readNext.title}
                    </Link>
                  </li>
                )}
                <li>
                  <span className="font-semibold">Subscribe: </span>
                  <a href="/rss.xml" className="text-primary-600 dark:text-red-500 hover:underline">
                    RSS feed with new articles
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/#blog"
            className="inline-flex items-center px-8 py-4 bg-gradient-primary dark:bg-gradient-primary-dark text-white font-semibold rounded-full shadow-soft dark:shadow-glow-red hover:shadow-glow dark:hover:shadow-glow-red-dark transform hover:-translate-y-1 transition-all duration-300"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Back to All Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
