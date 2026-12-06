import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { MetricCard } from './ui/MetricCard'
import { metrics } from '../content'

export function AccuracyMetrics() {
  return (
    <section aria-labelledby="metrics-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader id="metrics-heading" eyebrow={metrics.eyebrow} heading={metrics.headline} />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.items.map((item) => (
            <li key={item.label}>
              <MetricCard value={item.value} label={item.label} placeholder={item.placeholder} />
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">{metrics.description}</p>
      </Container>
    </section>
  )
}
