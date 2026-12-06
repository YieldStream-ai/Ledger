import type { NavGroup } from './types'
import { guideGroups } from './content'
import { apiGroups } from './openapi'

export const docsNav: NavGroup[] = [
  ...guideGroups.map((g) => ({
    title: g.title,
    items: g.pages.map((p) => ({ title: p.title, href: `/docs/${p.slug}` })),
  })),
  {
    title: 'API reference',
    items: apiGroups.map((g) => ({ title: g.title, href: `/docs/api/${g.tag}` })),
  },
]

/** Flat order used for previous/next links. */
export const docsOrder = docsNav.flatMap((g) => g.items)
