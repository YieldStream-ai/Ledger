import { Check, X, Minus } from 'lucide-react'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { comparison } from '../content'

type Cell = boolean | 'partial'

function StatusCell({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[var(--success-wash)]">
        <Check size={14} strokeWidth={2.5} aria-hidden="true" className="text-[var(--accent-success)]" />
        <span className="sr-only">Yes</span>
      </span>
    )
  }
  if (value === 'partial') {
    return (
      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-sunken)]">
        <Minus size={14} strokeWidth={2.5} aria-hidden="true" className="text-[var(--text-tertiary)]" />
        <span className="sr-only">Partial</span>
      </span>
    )
  }
  return (
    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[var(--error-wash)]">
      <X size={14} strokeWidth={2.5} aria-hidden="true" className="text-[var(--accent-error)]" />
      <span className="sr-only">No</span>
    </span>
  )
}

export function ComparisonTable() {
  return (
    <section aria-labelledby="comparison-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader id="comparison-heading" eyebrow={comparison.eyebrow} heading={comparison.headline} />

        <div className="relative mt-12 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">Ledger compared with generic OCR and LLM-only extraction</caption>
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-sunken)]">
                {comparison.headers.map((header, i) => (
                  <th
                    key={header}
                    scope="col"
                    className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${
                      i === 0 ? 'text-left text-[var(--text-tertiary)]' : 'text-center'
                    } ${i === 1 ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'}`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.feature} className="border-b border-[var(--border)] last:border-b-0">
                  <th scope="row" className="px-6 py-4 text-left font-normal text-[var(--text-primary)]">
                    {row.feature}
                  </th>
                  <td className="px-6 py-4 text-center">
                    <StatusCell value={row.ledger} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusCell value={row.ocr} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusCell value={row.llm} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}
