import { Container } from './ui/Container'
import { Button } from './ui/Button'
import { ParseCardStack } from './ParseCardStack'
import { hero } from '../content'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <Container>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-16">
          <div className="flex w-full min-w-0 max-w-2xl flex-1 flex-col justify-center lg:max-w-xl">
            <p className="mb-5 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
              {hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{hero.subheadline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primaryCTA.href} size="lg">
                {hero.primaryCTA.label}
              </Button>
              <Button href={hero.secondaryCTA.href} variant="secondary" size="lg">
                {hero.secondaryCTA.label}
              </Button>
            </div>

            <div className="mt-10 overflow-x-auto rounded-[var(--radius-md)] bg-[var(--code-bg)] p-4" tabIndex={0} aria-label="Example request">
              <pre className="font-[var(--font-mono)] text-[13px] leading-relaxed text-[var(--code-muted)]">
                <code>
                  <span aria-hidden="true" className="text-[var(--code-text)]">$ </span>
                  {hero.curlExample}
                </code>
              </pre>
            </div>
          </div>

          <div className="w-full max-w-md flex-shrink-0 self-stretch lg:w-[480px] lg:max-w-none xl:w-[540px]">
            <ParseCardStack />
          </div>
        </div>
      </Container>
    </section>
  )
}
