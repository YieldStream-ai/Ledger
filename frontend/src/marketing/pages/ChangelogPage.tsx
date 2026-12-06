import { Container } from '../components/ui/Container'
import { ChangelogEntry } from '../components/ChangelogEntry'
import { changelog } from '../changelog'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function ChangelogPage() {
  useDocumentTitle('Changelog')
  return (
    <Container className="pt-28 pb-20 md:pt-36">
      <div className="max-w-4xl">
        <header className="pb-10">
          <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
            Changelog
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
            What’s new in Ledger
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
            New features, improvements and fixes to the Ledger API, newest first.
          </p>
        </header>
        {changelog.map((entry) => (
          <ChangelogEntry key={entry.slug} entry={entry} />
        ))}
      </div>
    </Container>
  )
}
