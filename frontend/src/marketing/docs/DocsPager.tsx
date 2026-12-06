import { Link, useLocation } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { docsOrder } from './nav'

export function DocsPager() {
  const { pathname } = useLocation()
  const i = docsOrder.findIndex((d) => d.href === pathname)
  if (i === -1) return null
  const prev = docsOrder[i - 1]
  const next = docsOrder[i + 1]

  return (
    <nav aria-label="Previous and next pages" className="mt-16 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
      {prev ? (
        <Link to={prev.href} className="group rounded-[var(--radius-md)] border border-[var(--border)] p-4 transition-colors hover:border-[var(--border-strong)]">
          <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
            <ArrowLeft size={12} aria-hidden="true" /> Previous
          </span>
          <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          to={next.href}
          className="group rounded-[var(--radius-md)] border border-[var(--border)] p-4 text-right transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="flex items-center justify-end gap-1 text-xs text-[var(--text-tertiary)]">
            Next <ArrowRight size={12} aria-hidden="true" />
          </span>
          <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
