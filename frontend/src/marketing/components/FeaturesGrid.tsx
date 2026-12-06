import { Layers, Scale, Target, ShieldAlert, ScanLine, Clock } from 'lucide-react'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { features } from '../content'

const iconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>> = {
  Layers,
  Scale,
  Target,
  ShieldAlert,
  ScanLine,
  Clock,
}

export function FeaturesGrid() {
  return (
    <section id="features" aria-labelledby="features-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader
          id="features-heading"
          eyebrow="Capabilities"
          heading="Built for the documents underwriters actually receive."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <li key={feature.title} className="bg-[var(--surface)] p-6 md:p-8">
                {Icon && <Icon size={22} strokeWidth={1.5} aria-hidden />}
                <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{feature.description}</p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
