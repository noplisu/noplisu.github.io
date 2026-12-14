import Image from 'next/image'
import { CV_PDF_PATH, profile } from '@/data/profile'

const stack = ['TypeScript', 'NestJS', 'React', 'Rails', 'Python', 'Go', 'RAG']

// Each figure is backed by the experience or project data on this page.
const stats = [
  { value: `${new Date().getFullYear() - 2013}+ years`, label: 'shipping production software' },
  { value: '10+', label: 'web, AR/VR, and back-office platforms delivered' },
  { value: '275★', label: 'GOBL, the open-source e-invoicing SDK I contribute to' },
  { value: '~45k', label: 'books searchable by meaning in Bookmantic' },
]

const socials = [
  { href: profile.github, label: 'GitHub' },
  { href: profile.linkedin, label: 'LinkedIn' },
  { href: 'https://fractalsoft.org/', label: 'Fractal Soft' },
]

export default function Hero() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted mb-5">
              {profile.title} · {profile.location}
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ink leading-[1.05] mb-8">
              {profile.name}
            </h1>
            <p className="text-lg sm:text-xl text-body leading-relaxed mb-6">
              I build scalable web apps, real-time AI pipelines, and international e-invoicing
              infrastructure. Open to remote full-stack and AI engineering roles.
            </p>
            <p className="text-sm text-muted mb-10">{stack.join(' · ')}</p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#contact-form"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-brand text-white font-semibold hover:bg-brand/90 transition-colors"
              >
                Get in touch
              </a>
              <a href={CV_PDF_PATH} download className="font-semibold text-ink hover:text-brand-text transition-colors">
                Download CV ↓
              </a>
              <a href="#projects" className="font-semibold text-ink hover:text-brand-text transition-colors">
                View work →
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-10 text-sm">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-ink transition-colors"
                  >
                    {social.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Image
            src="/glisowski.jpg"
            alt={`${profile.name}, ${profile.title}`}
            width={224}
            height={224}
            priority
            className="order-first lg:order-none w-24 h-24 lg:w-56 lg:h-56 rounded-2xl ring-1 ring-line"
          />
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 mt-16 pt-10 border-t border-line">
          {stats.map((stat) => (
            <li key={stat.value}>
              <p className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">{stat.value}</p>
              <p className="mt-1 text-sm text-muted leading-snug">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
