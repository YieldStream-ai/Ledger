import { useEffect, useState } from 'react'
import { clsx } from 'clsx'

export interface TocItem {
  id: string
  text: string
  level: 2 | 3
}

/** "On this page" list with the section currently in view highlighted. */
export function DocsToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -65% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [items])

  if (items.length < 2) return null

  return (
    <nav aria-label="On this page" className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto xl:block">
      <h2 className="mb-3 font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
        On this page
      </h2>
      <ul className="flex flex-col gap-1.5 border-l border-[var(--border)]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              className={clsx(
                '-ml-px block border-l py-0.5 text-[13px] leading-snug transition-colors',
                item.level === 3 ? 'pl-6' : 'pl-3',
                active === item.id
                  ? 'border-[var(--accent)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-primary)]',
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
