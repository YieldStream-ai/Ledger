import { Link as LinkIcon } from 'lucide-react'
import { Badge } from './ui/Badge'
import { RichText } from './ui/RichText'
import type { ChangelogEntry as Entry, ChangeTag } from '../changelog'

const tagTone: Record<ChangeTag, 'success' | 'neutral' | 'warning' | 'error'> = {
  New: 'success',
  Improved: 'neutral',
  Fixed: 'warning',
  Breaking: 'error',
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function ChangelogEntry({ entry }: { entry: Entry }) {
  const headingId = `${entry.slug}-title`
  return (
    <article
      id={entry.slug}
      aria-labelledby={headingId}
      className="grid gap-3 border-t border-[var(--border)] py-10 md:grid-cols-[180px_1fr] md:gap-10"
    >
      <time dateTime={entry.date} className="tabular text-sm text-[var(--text-tertiary)] md:pt-1.5">
        {formatDate(entry.date)}
      </time>
      <div className="min-w-0">
        <div className="flex flex-wrap gap-1.5">
          {entry.tags.map((t) => (
            <Badge key={t} tone={tagTone[t]}>
              {t}
            </Badge>
          ))}
        </div>
        <h2 id={headingId} className="group mt-3 text-xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
          <a href={`#${entry.slug}`} className="inline-flex items-center gap-2 hover:underline hover:underline-offset-4">
            {entry.title}
            <LinkIcon
              size={14}
              aria-hidden="true"
              className="text-[var(--text-tertiary)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            />
          </a>
        </h2>
        <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
          <RichText text={entry.summary} />
        </p>
        {entry.items.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] marker:text-[var(--text-tertiary)]">
            {entry.items.map((item) => (
              <li key={item}>
                <RichText text={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
