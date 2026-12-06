import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center pt-24 pb-16">
      <p className="font-[var(--font-mono)] text-sm text-[var(--text-tertiary)]">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Page not found</h1>
      <p className="mt-4 max-w-md text-[var(--text-secondary)]">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/docs" variant="secondary">
          Browse the docs
        </Button>
      </div>
    </Container>
  )
}
