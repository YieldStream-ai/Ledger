import { useId, useState } from 'react'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { CodeBlock } from './ui/CodeBlock'
import { SmartLink } from './ui/SmartLink'
import { highlightJson } from '../lib/highlight'
import { howItWorks } from '../content'

export function HowItWorks() {
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()
  const responseSrc = expanded ? howItWorks.responseFull : howItWorks.responsePreview

  return (
    <section aria-labelledby="dx-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader id="dx-heading" eyebrow={howItWorks.eyebrow} heading={howItWorks.headline} />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col">
            <h3 className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
              Request
            </h3>
            <CodeBlock tabs={howItWorks.tabs} />
          </div>

          <div className="flex min-w-0 flex-col">
            <h3 className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
              Response
            </h3>
            <div className="overflow-hidden rounded-[var(--radius-md)] bg-[var(--code-bg)]">
              <p className="border-b border-[var(--code-border)] px-4 py-2.5 font-[var(--font-mono)] text-xs text-[var(--code-muted)]">
                {howItWorks.responseNote}
              </p>
              <div
                id={panelId}
                tabIndex={0}
                aria-label="Sample JSON response"
                className={clsx(
                  'overflow-y-auto p-4 transition-[max-height] duration-300 ease-out',
                  expanded ? 'max-h-[60vh]' : 'max-h-[44vh]',
                )}
              >
                <pre className="font-[var(--font-mono)] text-[13px] leading-relaxed">
                  <code className="block">{highlightJson(responseSrc)}</code>
                </pre>
              </div>

              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-2 border-t border-[var(--code-border)] px-4 py-2.5 text-xs font-medium text-[var(--code-muted)] transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span>{expanded ? 'Show preview' : 'Show full response'}</span>
                <ChevronDown size={14} aria-hidden="true" className={clsx('transition-transform', expanded && 'rotate-180')} />
              </button>

              <ul className="flex flex-wrap gap-2 border-t border-[var(--code-border)] px-4 py-3">
                {howItWorks.callouts.map((callout) => (
                  <li
                    key={callout.field}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--code-border)] px-2 py-1 text-xs text-[var(--code-muted)]"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                    {callout.label}
                  </li>
                ))}
              </ul>
            </div>

            <SmartLink
              href={howItWorks.docsLink.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {howItWorks.docsLink.label}
              <ArrowRight size={14} aria-hidden="true" />
            </SmartLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
