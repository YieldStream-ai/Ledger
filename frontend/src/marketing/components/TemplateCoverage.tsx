import { useState } from 'react'
import { Landmark, Pause, Play } from 'lucide-react'
import { clsx } from 'clsx'
import { SmartLink } from './ui/SmartLink'
import { templateCoverage } from '../content'

const banks = templateCoverage.banks

export function TemplateCoverage() {
  const [paused, setPaused] = useState(false)
  const playState = paused ? '[animation-play-state:paused]' : 'group-hover:[animation-play-state:paused]'

  return (
    <section id="templates" aria-labelledby="templates-heading" className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-16">
        <div className="flex flex-col overflow-hidden md:h-[180px] md:flex-row md:items-center">
          <div
            className="relative z-10 w-full shrink-0 bg-[var(--surface)] px-8 py-6 md:w-[380px] md:[clip-path:polygon(0_0,calc(100%-80px)_0,100%_100%,0_100%)]"
          >
            <div className="flex items-center gap-2">
              <Landmark size={14} aria-hidden="true" className="text-[var(--text-tertiary)]" />
              <span className="font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text-tertiary)]">
                Bank templates
              </span>
            </div>
            <h2 id="templates-heading" className="mt-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">
              {templateCoverage.headline[0]}
              <br />
              {templateCoverage.headline[1]}
            </h2>
            <SmartLink
              href={templateCoverage.cta.href}
              className="mt-3 inline-block text-xs text-[var(--text-secondary)] underline underline-offset-2 transition-colors hover:text-[var(--text-primary)]"
            >
              {templateCoverage.cta.label} <span aria-hidden="true">&rarr;</span>
            </SmartLink>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="order-last mt-2 inline-flex items-center gap-1 self-end rounded px-2 py-1 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] motion-reduce:hidden md:mt-0 md:ml-2"
          >
            {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            {paused ? 'Play' : 'Pause'}
            <span className="sr-only"> bank logo animation</span>
          </button>

          {/* Screen readers get a plain list; the marquee is decorative. */}
          <ul className="sr-only">
            {banks.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div aria-hidden="true" className="relative mt-4 flex-1 overflow-hidden md:-ml-4 md:mt-0">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-32 bg-gradient-to-r from-[var(--bg)] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-32 bg-gradient-to-r from-transparent to-[var(--bg)]" />

            <div className="group">
              <div className={clsx('flex w-max gap-4 animate-[marquee-right_50s_linear_infinite]', playState)}>
                {[...banks, ...banks].map((bank, i) => (
                  <BankChip key={`r1-${i}`} name={bank} />
                ))}
              </div>
            </div>
            <div className="group mt-4">
              <div className={clsx('flex w-max gap-4 animate-[marquee-left_50s_linear_infinite]', playState)}>
                {[...banks].reverse().concat([...banks].reverse()).map((bank, i) => (
                  <BankChip key={`r2-${i}`} name={bank} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BankChip({ name }: { name: string }) {
  return (
    <div className="flex flex-shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5">
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface-sunken)] font-[var(--font-mono)] text-[9px] font-semibold text-[var(--text-secondary)]">
        {name.slice(0, 2).toUpperCase()}
      </div>
      <span className="whitespace-nowrap text-xs font-medium text-[var(--text-primary)]">{name}</span>
    </div>
  )
}
