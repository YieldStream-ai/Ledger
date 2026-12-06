import { Container } from './ui/Container'
import { Button } from './ui/Button'
import { finalCTA } from '../content'

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-heading" className="bg-[var(--accent)] py-20 text-white md:py-28">
      <Container className="text-center">
        <h2 id="cta-heading" className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">
          {finalCTA.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-[#d1d5db]">{finalCTA.subheadline}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={finalCTA.primaryCTA.href} variant="inverse" size="lg">
            {finalCTA.primaryCTA.label}
          </Button>
          <Button
            href={finalCTA.secondaryCTA.href}
            variant="inverseOutline"
            size="lg"
          >
            {finalCTA.secondaryCTA.label}
          </Button>
          <Button href={finalCTA.tertiaryCTA.href} variant="inverseGhost" size="lg">
            {finalCTA.tertiaryCTA.label} <span aria-hidden="true">&rarr;</span>
          </Button>
        </div>
      </Container>
    </section>
  )
}
