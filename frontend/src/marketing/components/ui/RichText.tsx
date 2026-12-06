import { Fragment } from 'react'
import { SmartLink } from './SmartLink'

/**
 * Minimal inline formatting for content strings, so content files stay plain
 * TypeScript without a markdown dependency:
 *   `code`          → <code>
 *   [label](href)   → link (client-side for internal routes)
 *   **bold**        → <strong>
 */
const TOKEN = /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
          return (
            <code
              key={i}
              className="rounded-[var(--radius-sm)] bg-[var(--surface-sunken)] px-[0.35em] py-[0.1em] font-[var(--font-mono)] text-[0.85em] text-[var(--text-primary)]"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          return (
            <SmartLink
              key={i}
              href={link[2]}
              className="font-medium text-[var(--text-primary)] underline underline-offset-[3px] hover:decoration-2"
            >
              {link[1]}
            </SmartLink>
          )
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-[var(--text-primary)]">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}
