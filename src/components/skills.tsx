import skillCategories from '@/data/skill-categories'
import coreSkills from '@/data/core-skills'
import SectionHeader from '@/components/section-header'

export default function Skills() {
  const certificates = skillCategories
    .filter((category) => category.title === 'Certificates')
    .flatMap((category) => category.subcategories)
    .flatMap((subcategory) => subcategory.technologies)
    .filter((cert) => cert.featured)

  const toolkit = skillCategories.filter((category) => category.title !== 'Certificates')

  return (
    <section className="py-20 sm:py-24 border-t border-line" id="skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Technical expertise"
          lede="The stack I use to ship production systems day to day, then the wider toolkit."
        />

        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          {coreSkills.map((skill) => (
            <div key={skill.name}>
              <dt className="font-semibold text-ink">{skill.name}</dt>
              <dd className="mt-1 text-sm text-muted leading-relaxed">{skill.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-6">
              Broader toolkit
            </h3>
            {/* CSS columns let categories of uneven length flow without an orphan row. */}
            <div className="columns-1 sm:columns-2 xl:columns-3 gap-x-10">
              {toolkit.map((category) => (
                <div key={category.title} className="break-inside-avoid mb-10">
                  <h4 className="font-semibold text-ink mb-3">{category.title}</h4>
                  <dl className="space-y-2 text-sm">
                    {category.subcategories.map((subcategory) => (
                      <div key={subcategory.title}>
                        <dt className="text-muted">{subcategory.title}</dt>
                        <dd className="text-body">
                          {subcategory.technologies.map((tech) => tech.name).join(', ')}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          {certificates.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-6">
                Certifications
              </h3>
              <ul className="divide-y divide-line border-y border-line text-sm">
                {certificates.map((cert) => (
                  <li key={cert.name} className="py-3">
                    {cert.externalLink ? (
                      <a
                        href={cert.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body hover:text-ink transition-colors"
                      >
                        {cert.name} <span className="text-muted">↗</span>
                      </a>
                    ) : (
                      <span className="text-body">{cert.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
