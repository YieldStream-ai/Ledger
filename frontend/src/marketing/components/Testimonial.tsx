import { Container } from './ui/Container'
import { PlaceholderTag } from './ui/Placeholder'
import { testimonial } from '../content'

/** Single customer quote — placeholder until a real, approved quote exists. */
export function Testimonial() {
  return (
    <section aria-label="Customer testimonial" className="border-t border-[var(--border)] py-20 md:py-24">
      <Container>
        <figure className="mx-auto max-w-3xl rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center md:p-12">
          <PlaceholderTag />
          <blockquote className="mt-5 text-[clamp(1.25rem,2.2vw,1.625rem)] font-medium leading-snug tracking-[-0.01em] text-[var(--text-tertiary)]">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm text-[var(--text-tertiary)]">
            <span className="font-medium text-[var(--text-secondary)]">{testimonial.name}</span> · {testimonial.role}
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
