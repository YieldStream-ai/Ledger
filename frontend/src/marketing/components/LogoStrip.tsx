import { Container } from './ui/Container'
import { PlaceholderBox, PlaceholderTag } from './ui/Placeholder'
import { logoStrip } from '../content'

/** Customer logos — placeholder slots until approved logos exist. */
export function LogoStrip() {
  return (
    <section aria-label="Customers" className="border-y border-[var(--border)] py-10">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <p className="text-center text-sm text-[var(--text-tertiary)]">{logoStrip.label}</p>
          <PlaceholderTag />
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: logoStrip.slots }, (_, i) => (
            <li key={i}>
              <PlaceholderBox label="Customer logo" className="h-14" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
