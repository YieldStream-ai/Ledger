import { Container } from './ui/Container'
import { SmartLink } from './ui/SmartLink'
import { footer } from '../content'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="text-base font-semibold text-[var(--text-primary)]">Ledger</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--text-tertiary)]">
              Document intelligence for small-business underwriting.
            </p>
          </div>
          {footer.sections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                {section.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-[var(--border)] pt-8">
          <p className="text-xs text-[var(--text-tertiary)]">{footer.copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
