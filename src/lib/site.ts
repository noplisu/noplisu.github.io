import type { Metadata } from 'next'

export const SITE_URL = 'https://noplisu.com'
export const SITE_TITLE = 'Grzegorz Lisowski | Senior Full-Stack & AI Engineer'
export const SITE_DESCRIPTION =
  'Senior Full-Stack & AI Engineer—TypeScript, NestJS, Rails, Python, Go. AI pipelines, RAG, e-invoicing, and legacy modernization. Open to remote roles.'
export const DEFAULT_IMAGE = '/glisowski.jpg'

// Next.js replaces openGraph/twitter objects per page instead of merging them,
// so every page builds its own full set from this helper.
export function pageMetadata({
  path,
  title,
  description,
  image = DEFAULT_IMAGE,
}: {
  path: string
  title: string
  description: string
  image?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Grzegorz Lisowski',
      locale: 'en_US',
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: [image],
    },
  }
}
