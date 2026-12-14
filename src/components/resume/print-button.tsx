'use client'

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-line text-ink font-semibold hover:border-muted transition-colors print:hidden"
    >
      Print page
    </button>
  )
}
