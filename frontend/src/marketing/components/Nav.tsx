import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { clsx } from 'clsx'
import { Container } from './ui/Container'
import { Button } from './ui/Button'
import { nav, hero } from '../content'

function linkClass(isActive: boolean) {
  return clsx(
    'text-sm transition-colors hover:text-[var(--text-primary)]',
    isActive ? 'font-medium text-[var(--text-primary)]' : 'text-[var(--text-secondary)]',
  )
}

/** Hash links ("/#pricing") are never "active" — only real routes are. */
function NavItem({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  if (href.includes('#')) {
    return (
      <Link to={href} className={linkClass(false)} onClick={onClick}>
        {label}
      </Link>
    )
  }
  return (
    <NavLink to={href} className={({ isActive }) => linkClass(isActive)} onClick={onClick}>
      {label}
    </NavLink>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(location.pathname + location.hash)
  if (lastPath !== location.pathname + location.hash) {
    setLastPath(location.pathname + location.hash)
    if (mobileOpen) setMobileOpen(false)
  }

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const solid = scrolled || mobileOpen || !isHome

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-150',
        solid ? 'border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md' : 'border-b border-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 rounded" aria-label="Ledger by YieldStream — home">
          <span className="text-base font-semibold tracking-tight text-[var(--text-primary)]">Ledger</span>
          <span className="text-xs text-[var(--text-tertiary)]">by YieldStream</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {nav.links.map((link) => (
              <li key={link.label}>
                <NavItem href={link.href} label={link.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button href={hero.secondaryCTA.href} variant="ghost" size="sm">
            {hero.secondaryCTA.label}
          </Button>
          <Button href={hero.primaryCTA.href} size="sm">
            {hero.primaryCTA.label}
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 flex h-10 w-10 items-center justify-center rounded md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-[var(--border)] bg-[var(--bg)] px-6 py-4 md:hidden">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {nav.links.map((link) => (
                <li key={link.label} className="py-2">
                  <NavItem href={link.href} label={link.label} onClick={() => setMobileOpen(false)} />
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border)] pt-4">
              <Button href={hero.primaryCTA.href}>{hero.primaryCTA.label}</Button>
              <Button href={hero.secondaryCTA.href} variant="secondary">
                {hero.secondaryCTA.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
