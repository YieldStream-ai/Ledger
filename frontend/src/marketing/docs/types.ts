import type { CodeTab } from '../components/ui/CodeBlock'

/** Docs content model — rendered by DocRenderer. Strings support RichText syntax. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string; id: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'code'; tabs: CodeTab[] }
  | { type: 'code'; code: string; language: string; title?: string }
  | { type: 'callout'; tone: 'note' | 'warning' | 'placeholder'; title?: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }

export interface DocPage {
  slug: string
  title: string
  description: string
  blocks: Block[]
}

export interface NavItem {
  title: string
  href: string
}

export interface NavGroup {
  title: string
  items: NavItem[]
}
