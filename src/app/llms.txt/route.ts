import { getAllArticles } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'
import profile, { CV_PDF_PATH } from '@/data/profile'

export const dynamic = 'force-static'

export function GET() {
  const articles = getAllArticles()
    .map(
      (article) =>
        `- [${article.title}](${absoluteUrl(`/blog/${article.slug}`)}): ${article.description}`
    )
    .join('\n')

  const body = `# ${profile.name}

> ${profile.summary} Based in ${profile.location}, open to remote roles.

## Profile

- [Portfolio](${absoluteUrl('/')}): Experience, projects, skills and contact
- [Blog](${absoluteUrl('/blog')}): All articles, with the RAG series in reading order
- [CV](${absoluteUrl('/resume')}): Full résumé as a web page
- [CV (PDF)](${absoluteUrl(CV_PDF_PATH)}): Downloadable résumé
- [GitHub](${profile.github}): Open-source code, including the projects described in the articles
- [LinkedIn](${profile.linkedin}): Professional profile

## Articles

${articles}

## Optional

- [RSS feed](${absoluteUrl('/rss.xml')}): All articles with publication dates
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
