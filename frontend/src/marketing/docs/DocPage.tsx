import { useParams } from 'react-router'
import { docPages } from './content'
import { DocRenderer } from './DocRenderer'
import { DocsToc, type TocItem } from './DocsToc'
import { DocsPager } from './DocsPager'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import NotFoundPage from '../pages/NotFoundPage'

export default function DocPage() {
  const { slug = '' } = useParams()
  const page = docPages[slug]
  useDocumentTitle(page ? `${page.title} · Docs` : 'Page not found')

  if (!page) return <NotFoundPage />

  const toc: TocItem[] = page.blocks.flatMap((b) =>
    b.type === 'h2' || b.type === 'h3' ? [{ id: b.id, text: b.text, level: b.type === 'h2' ? 2 : 3 }] : [],
  )

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-12">
      <article className="prose-ledger max-w-3xl">
        <h1>{page.title}</h1>
        <p className="text-lg text-[var(--text-tertiary)]" style={{ marginTop: '0.75rem' }}>
          {page.description}
        </p>
        <DocRenderer blocks={page.blocks} />
        <DocsPager />
      </article>
      <DocsToc items={toc} />
    </div>
  )
}
