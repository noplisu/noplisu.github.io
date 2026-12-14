import type { Metadata } from 'next'
import JsonLd from '@/components/json-ld'
import profile from '@/data/profile'
import {
  absoluteUrl,
  pageMetadata,
  PERSON_ID,
  PROFILE_PHOTO,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site'
import Hero from '@/components/hero'
import Navbar from '@/components/navbar'
import Experience from '@/components/experience'
import Projects from '@/components/projects'
import Skills from '@/components/skills'
import Blog from '@/components/blog-server'
import ContactForm from '@/components/contact-form'

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
})

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: profile.name,
      jobTitle: profile.title,
      description: profile.summary,
      url: SITE_URL,
      image: absoluteUrl(PROFILE_PHOTO),
      sameAs: [profile.github, profile.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Zabrze',
        addressCountry: 'PL',
      },
      knowsAbout: [
        'TypeScript',
        'NestJS',
        'Ruby on Rails',
        'Python',
        'Go',
        'Retrieval-augmented generation',
        'Semantic search',
        'Legacy modernization',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.name,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
  ],
}

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Navbar />
      <Hero />
      <Projects />
      <Blog />
      <Experience />
      <Skills />
      <ContactForm />
    </>
  )
}
