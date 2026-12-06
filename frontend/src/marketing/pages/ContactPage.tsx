import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { PlaceholderTag } from '../components/ui/Placeholder'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/**
 * Placeholder destination for every "Contact sales" CTA.
 * Replace with a form, scheduling link or sales email once decided.
 */
export default function ContactPage() {
  useDocumentTitle('Contact sales')
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center pt-28 pb-16">
      <PlaceholderTag>Contact method not yet configured</PlaceholderTag>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Talk to us about Ledger</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
        Volume pricing, custom bank templates, security reviews and integration support for lending teams.
      </p>
      <div className="mt-8 w-full max-w-xl rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-6 text-sm text-[var(--text-tertiary)]">
        Sales contact form, scheduling link or email goes here.
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/app">Try the demo</Button>
        <Button href="/docs" variant="secondary">
          Read the docs
        </Button>
      </div>
    </Container>
  )
}
