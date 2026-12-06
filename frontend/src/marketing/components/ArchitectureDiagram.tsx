import { ArrowRight, ArrowDown } from 'lucide-react'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { architecture } from '../content'

/**
 * Pipeline diagram built from HTML (an ordered list), so it is readable by
 * screen readers and reflows on small screens instead of being an image.
 */
export function ArchitectureDiagram() {
  return (
    <section id="architecture" aria-labelledby="architecture-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          id="architecture-heading"
          eyebrow={architecture.eyebrow}
          heading={architecture.headline}
          subheading={architecture.subheadline}
        />

        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-sunken)] p-4 md:p-6">
          <div className="mb-4 flex items-center gap-2 font-[var(--font-mono)] text-xs text-[var(--text-tertiary)]">
            <span className="rounded-[var(--radius-sm)] bg-[var(--surface)] px-2 py-1 text-[var(--text-primary)] ring-1 ring-[var(--border)]">
              POST /parse
            </span>
            <span>or</span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--surface)] px-2 py-1 text-[var(--text-primary)] ring-1 ring-[var(--border)]">
              POST /jobs
            </span>
          </div>

          <ol className="grid gap-2 lg:grid-cols-5 lg:gap-0">
            {architecture.stages.map((stage, i) => (
              <li key={stage.name} className="flex flex-col lg:flex-row lg:items-stretch">
                <div className="flex-1 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="font-[var(--font-mono)] text-[11px] text-[var(--text-tertiary)]">
                    <span className="sr-only">Stage </span>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 text-[0.9375rem] font-semibold text-[var(--text-primary)]">{stage.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{stage.detail}</p>
                </div>
                {i < architecture.stages.length - 1 && (
                  <div aria-hidden="true" className="flex items-center justify-center py-1 text-[var(--text-tertiary)] lg:px-1.5 lg:py-0">
                    <ArrowDown size={16} className="lg:hidden" />
                    <ArrowRight size={16} className="hidden lg:block" />
                  </div>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-4 flex items-center justify-end gap-2 font-[var(--font-mono)] text-xs text-[var(--text-tertiary)]">
            <span aria-hidden="true">→</span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-2 py-1 text-white">{architecture.output}</span>
            <span>with tier_logs, confidence, validation</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
