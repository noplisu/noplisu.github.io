import Image from 'next/image'
import projects, { type Project } from '@/data/projects'
import SectionHeader from '@/components/section-header'

const categoryLabel: Record<Project['category'], string> = {
  'open-source': 'Open source',
  'ar-vr': 'AR / VR',
  'full-stack': 'Full-stack',
  business: 'Business',
  mobile: 'Mobile',
  game: 'Game',
}

const statusLabel: Record<Project['status'], string> = {
  completed: 'Shipped',
  'in-progress': 'Active',
  maintenance: 'Maintained',
  archived: 'Archived',
}

const meta = (project: Project) =>
  `${categoryLabel[project.category]} · ${statusLabel[project.status]}`

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.links.live && { href: project.links.live, label: 'Live site' },
    project.links.github && { href: project.links.github, label: 'Code' },
    project.links.appStore && { href: project.links.appStore, label: 'App Store' },
    project.links.playStore && { href: project.links.playStore, label: 'Google Play' },
  ].filter(Boolean) as { href: string; label: string }[]

  if (links.length === 0) return null

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-text hover:underline"
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const lead = featured.find((p) => p.preview)
  const rest = featured.filter((p) => p !== lead)
  const other = projects.filter((p) => !p.featured)

  return (
    <section className="py-20 sm:py-24 border-t border-line" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Selected work"
          lede="Production platforms, open-source compliance tooling, and AI products."
        />

        {lead && (
          <article className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center mb-20">
            <a
              href={lead.links.live ?? lead.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl ring-1 ring-line"
            >
              <Image
                src={lead.preview!}
                alt={`${lead.title} home page`}
                width={1600}
                height={1000}
                className="w-full h-auto"
              />
            </a>
            <div>
              <p className="text-sm text-muted mb-2">{meta(lead)}</p>
              <h3 className="text-3xl font-semibold text-ink mb-3">{lead.title}</h3>
              <p className="text-lg text-body mb-4">{lead.description}</p>
              <p className="text-body/80 leading-relaxed mb-5">{lead.longDescription}</p>
              <p className="text-sm text-muted mb-6">{lead.technologies.join(' · ')}</p>
              <ProjectLinks project={lead} />
            </div>
          </article>
        )}

        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {rest.map((project) => (
            <article key={project.id} className="border-t border-line pt-6">
              <p className="text-sm text-muted mb-2">{meta(project)}</p>
              <h3 className="text-2xl font-semibold text-ink mb-2">{project.title}</h3>
              <p className="text-body mb-3">{project.description}</p>
              {project.impact && (
                <p className="text-body/80 leading-relaxed mb-4">{project.impact}</p>
              )}
              <p className="text-sm text-muted mb-5">{project.technologies.join(' · ')}</p>
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>

        {other.length > 0 && (
          <div className="mt-20">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
              Other projects
            </h3>
            <ul className="divide-y divide-line border-y border-line">
              {other.map((project) => {
                const href = project.links.live ?? project.links.github
                return (
                  <li
                    key={project.id}
                    className="grid gap-1 sm:grid-cols-[14rem_1fr_auto] sm:gap-6 py-4 sm:items-baseline"
                  >
                    <span className="font-semibold text-ink">{project.title}</span>
                    <span className="text-body">{project.description}</span>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-ink transition-colors"
                      >
                        {statusLabel[project.status]} ↗
                      </a>
                    ) : (
                      <span className="text-sm text-muted">{statusLabel[project.status]}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <p className="mt-12 text-lg text-body">
          Want to see more or discuss a role?{' '}
          <a href="#contact-form" className="font-semibold text-brand-text hover:underline">
            Get in touch →
          </a>
        </p>
      </div>
    </section>
  )
}
