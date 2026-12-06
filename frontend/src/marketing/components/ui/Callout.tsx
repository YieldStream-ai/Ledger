import { Info, TriangleAlert, Construction } from 'lucide-react'
import { clsx } from 'clsx'

const tones = {
  note: { icon: Info, label: 'Note', cls: 'border-[var(--border)] bg-[var(--surface-sunken)]', iconCls: 'text-[var(--text-secondary)]' },
  warning: { icon: TriangleAlert, label: 'Warning', cls: 'border-[rgba(138,101,8,0.3)] bg-[rgba(138,101,8,0.06)]', iconCls: 'text-[var(--accent-warning)]' },
  placeholder: { icon: Construction, label: 'Placeholder', cls: 'border-dashed border-[var(--accent-warning)] bg-[var(--surface)]', iconCls: 'text-[var(--accent-warning)]' },
}

export function Callout({
  tone = 'note',
  title,
  children,
}: {
  tone?: keyof typeof tones
  title?: string
  children: React.ReactNode
}) {
  const t = tones[tone]
  const Icon = t.icon
  return (
    <aside
      aria-label={title ?? t.label}
      className={clsx('my-6 flex gap-3 rounded-[var(--radius-md)] border px-4 py-3.5 text-[0.9375rem] leading-relaxed', t.cls)}
    >
      <Icon size={18} aria-hidden="true" className={clsx('mt-0.5 shrink-0', t.iconCls)} />
      <div className="min-w-0 text-[var(--text-secondary)]">
        {title && <p className="mb-1 font-semibold text-[var(--text-primary)]">{title}</p>}
        {children}
      </div>
    </aside>
  )
}
