import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Nav } from '../components/Nav'
import { Footer } from '../components/Footer'

/**
 * Shell for every marketing route: skip link, nav, main landmark, footer.
 * Handles scroll position and focus on client-side navigation.
 */
export function SiteLayout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (hash) {
      // Target may be inside a lazily loaded route — retry for a few frames.
      let tries = 0
      let frame = 0
      const tryScroll = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView()
        else if (tries++ < 30) frame = requestAnimationFrame(tryScroll)
      }
      tryScroll()
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  // Move focus to <main> on route change so screen readers announce the new page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (!hash) mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
