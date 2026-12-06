import { clsx } from 'clsx'

const tones = {
  neutral: 'border-[var(--border)] bg-[var(--surface-sunken)] text-[var(--text-secondary)]',
  success: 'border-transparent bg-[var(--success-wash)] text-[var(--accent-success)]',
  warning: 'border-transparent bg-[rgba(138,101,8,0.08)] text-[var(--accent-warning)]',
  error: 'border-transparent bg-[var(--error-wash)] text-[var(--accent-error)]',
  dark: 'border-transparent bg-[var(--accent)] text-white',
}

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode
  tone?: keyof typeof tones
  className?: string
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-[var(--font-mono)] text-[11px] font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
