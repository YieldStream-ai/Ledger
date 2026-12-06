import { clsx } from 'clsx'

/**
 * Visible marker for content that is not yet backed by real data
 * (customer logos, compliance status, metrics, pricing). Never remove the
 * label without replacing the content with something verifiable.
 */
export function PlaceholderTag({ className, children = 'Placeholder' }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border border-dashed border-[var(--accent-warning)] px-2 py-0.5',
        'font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--accent-warning)]',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function PlaceholderBox({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={clsx(
        'flex items-center justify-center rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] px-4 py-3',
        'text-center text-xs text-[var(--text-tertiary)]',
        className,
      )}
    >
      <span>
        {label}
        <span className="sr-only"> (placeholder)</span>
      </span>
    </div>
  )
}
