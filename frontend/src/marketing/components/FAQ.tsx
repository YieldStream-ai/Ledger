import { Plus } from 'lucide-react'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { faq } from '../content'

/** Native <details> — keyboard and screen-reader accessible without JS. */
export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <SectionHeader id="faq-heading" eyebrow={faq.eyebrow} heading={faq.headline} />
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faq.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-[var(--text-primary)] [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--text-tertiary)] transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="pb-5 pr-8 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
