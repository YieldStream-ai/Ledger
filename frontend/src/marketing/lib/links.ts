/**
 * True for routes handled by the marketing SPA's router. `/app` is a separate
 * Vite entry (app.html), so it needs a full page load.
 */
export function isSpaRoute(href: string) {
  if (!href.startsWith('/')) return false
  return !(href === '/app' || href.startsWith('/app/') || href.startsWith('/app?'))
}
