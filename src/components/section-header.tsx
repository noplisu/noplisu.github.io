import type { ReactNode } from 'react'

// Left-aligned section title with an optional one-line lede and a slot on the
// right (e.g. an RSS link), so sections do not all open with a centred block.
export default function SectionHeader({
  title,
  lede,
  aside,
}: {
  title: string
  lede?: string
  aside?: ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">{title}</h2>
        {lede && <p className="mt-3 text-lg text-muted leading-relaxed">{lede}</p>}
      </div>
      {aside}
    </div>
  )
}
