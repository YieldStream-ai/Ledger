import { PlaceholderTag } from './Placeholder'

interface MetricCardProps {
  value: string
  label: string
  placeholder?: boolean
}

export function MetricCard({ value, label, placeholder }: MetricCardProps) {
  return (
    <div className="flex flex-col items-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
      <p className="tabular font-[var(--font-mono)] text-3xl font-semibold text-[var(--text-primary)]">
        {value}
        {placeholder && <span className="sr-only"> (not yet measured)</span>}
      </p>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{label}</p>
      {placeholder && <PlaceholderTag className="mt-3">Awaiting benchmark</PlaceholderTag>}
    </div>
  )
}
