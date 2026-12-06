import { Cloud, UserCheck, ListTree, ShieldCheck } from 'lucide-react'
import { Container } from './ui/Container'
import { SectionHeader } from './ui/SectionHeader'
import { PlaceholderTag } from './ui/Placeholder'
import { security } from '../content'

const icons = [Cloud, UserCheck, ListTree]

export function SecuritySection() {
  return (
    <section id="security" aria-labelledby="security-heading" className="border-t border-[var(--border)] py-20 md:py-28">
      <Container>
        <SectionHeader id="security-heading" eyebrow={security.eyebrow} heading={security.headline} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ul className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {security.facts.map((fact, i) => {
              const Icon = icons[i]
              return (
                <li key={fact.title}>
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" className="text-[var(--text-primary)]" />
                  <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{fact.body}</p>
                </li>
              )
            })}
          </ul>

          <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Compliance</h3>
              <PlaceholderTag />
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              {security.badges.map((b) => (
                <li
                  key={b.label}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-2.5"
                >
                  <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-[var(--text-tertiary)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{b.label}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{b.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
