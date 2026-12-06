import { Check } from 'lucide-react'
import { clsx } from 'clsx'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { Button } from './ui/Button'
import { PlaceholderTag } from './ui/Placeholder'
import { pricing } from '../content'

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader
          id="pricing-heading"
          eyebrow={pricing.eyebrow}
          heading={pricing.headline}
          subheading={pricing.subheadline}
          aside={pricing.placeholder ? <PlaceholderTag>Pricing not final</PlaceholderTag> : undefined}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <li
              key={tier.name}
              className={clsx(
                'flex flex-col rounded-[var(--radius-lg)] border bg-[var(--surface)] p-6',
                tier.highlighted ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]' : 'border-[var(--border)]',
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-[var(--text-secondary)]">{tier.name}</h3>
                {tier.highlighted && (
                  <span className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-1.5 py-0.5 text-[11px] font-medium text-white">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="tabular font-[var(--font-mono)] text-3xl font-semibold text-[var(--text-primary)]">{tier.price}</span>
                <span className="text-sm text-[var(--text-tertiary)]">{tier.priceDetail}</span>
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <Check size={16} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--accent-success)]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                href={tier.cta.href}
                variant={tier.highlighted ? 'primary' : 'secondary'}
                className="mt-6 w-full"
              >
                {tier.cta.label}
              </Button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
