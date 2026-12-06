import { clsx } from 'clsx'

interface SectionHeaderProps {
  eyebrow?: string
  heading: string
  subheading?: string
  align?: 'left' | 'center'
  id?: string
  aside?: React.ReactNode
}

export function SectionHeader({ eyebrow, heading, subheading, align = 'left', id, aside }: SectionHeaderProps) {
  return (
    <div className={clsx(align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <p className="mb-4 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
          {eyebrow}
        </p>
      )}
      <div className={clsx('flex flex-wrap items-center gap-3', align === 'center' && 'justify-center')}>
        <h2
          id={id}
          className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]"
        >
          {heading}
        </h2>
        {aside}
      </div>
      {subheading && (
        <p
          className={clsx(
            'mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]',
            align === 'center' && 'mx-auto',
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  )
}
