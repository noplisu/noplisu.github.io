import type { Metadata } from 'next'

export const SITE_URL = 'https://noplisu.com'
export const SITE_TITLE = 'Grzegorz Lisowski | Senior Full-Stack & AI Engineer'
export const SITE_DESCRIPTION =
  'Senior Full-Stack & AI Engineer-TypeScript, NestJS, Rails, Python, Go. AI pipelines, RAG, e-invoicing, and legacy modernization. Open to remote roles.'
export const PROFILE_PHOTO = '/glisowski.jpg'
// 1200×630 share card, used wherever a page has no image of its own.
export const DEFAULT_IMAGE = '/og-image.jpg'
const DEFAULT_IMAGE_ALT = 'Grzegorz Lisowski, Senior Full-Stack & AI Engineer'
export const PERSON_ID = `${SITE_URL}/#person`

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString()

// Next.js replaces openGraph/twitter objects per page instead of merging them,
// so every page builds its own full set from this helper.
export function pageMetadata({
  path,
  title,
  description,
  image,
}: {
  path: string
  title: string
  description: string
  image?: string
}): Metadata {
  const images = image
    ? [image]
    : [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: DEFAULT_IMAGE_ALT }]

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: {
        'application/rss+xml': [{ url: '/rss.xml', title: 'Grzegorz Lisowski - Blog' }],
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Grzegorz Lisowski',
      locale: 'en_US',
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  }
}
