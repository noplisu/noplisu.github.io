import experience from '@/data/experience'
import SectionHeader from '@/components/section-header'

export default function Experience() {
  return (
    <section className="py-20 sm:py-24 border-t border-line bg-surface" id="experience">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Experience"
          lede="Legacy modernization, AI pipelines, and multi-country e-invoicing."
        />

        <ol className="relative border-l border-line ml-1.5 max-w-4xl">
          {experience.map((role) => (
            <li key={role.id} className="relative pl-8 sm:pl-10 pb-4">
              <span
                className="absolute -left-[5px] top-2.5 h-2.5 w-2.5 rounded-full bg-brand"
                aria-hidden
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-ink">{role.role}</h3>
                  <p className="text-lg text-body">
                    {role.link ? (
                      <a
                        href={role.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-text transition-colors"
                      >
                        {role.company}
                      </a>
                    ) : (
                      role.company
                    )}
                  </p>
                </div>
                <p className="text-sm text-muted sm:text-right shrink-0">
                  {role.period}
                  <br className="hidden sm:block" />
                  <span className="sm:hidden"> · </span>
                  {role.location}
                </p>
              </div>

              <p className="text-body leading-relaxed mb-6 max-w-3xl">{role.summary}</p>

              <ul className="space-y-3 mb-6 max-w-3xl">
                {role.highlights.map((item) => {
                  // Highlights read "Label: detail"; the bold label makes the list scannable.
                  const split = item.indexOf(': ')
                  const label = split > 0 ? item.slice(0, split) : null
                  const detail = split > 0 ? item.slice(split + 2) : item
                  return (
                    <li key={item} className="flex gap-3 text-body leading-relaxed">
                      <span className="text-muted select-none" aria-hidden>
                        —
                      </span>
                      <span>
                        {label && <strong className="font-semibold text-ink">{label}: </strong>}
                        {detail}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <p className="text-sm text-muted">{role.technologies.join(' · ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
