import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'
import { docsNav, docsOrder } from './nav'

export function DocsSidebar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const current = docsOrder.find((i) => i.href === pathname)

  // Collapse the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    if (open) setOpen(false)
  }

  return (
    <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-r lg:border-[var(--border)] lg:py-12 lg:pr-6">
      <button
        type="button"
        className="mt-4 flex w-full items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] lg:hidden"
        aria-expanded={open}
        aria-controls="docs-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span>
          <span className="text-[var(--text-tertiary)]">Docs: </span>
          {current?.title ?? 'Menu'}
        </span>
        <ChevronDown size={16} aria-hidden="true" className={clsx('transition-transform', open && 'rotate-180')} />
      </button>

      <nav id="docs-nav" aria-label="Documentation" className={clsx('mt-3 lg:mt-0 lg:block', open ? 'block' : 'hidden')}>
        {docsNav.map((group) => (
          <div key={group.title} className="mb-7">
            <h2 className="mb-2 px-2 font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
              {group.title}
            </h2>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      clsx(
                        'block rounded-[var(--radius-sm)] px-2 py-1.5 text-sm transition-colors',
                        isActive
                          ? 'bg-[var(--accent-wash)] font-medium text-[var(--text-primary)] shadow-[inset_2px_0_0_var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--accent-wash)] hover:text-[var(--text-primary)]',
                      )
                    }
                  >
                    {item.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
