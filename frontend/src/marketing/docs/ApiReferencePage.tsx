import { useParams } from 'react-router'
import { apiGroups, endpointsFor, spec } from './openapi'
import { ApiOperation } from './ApiOperation'
import { DocsToc } from './DocsToc'
import { DocsPager } from './DocsPager'
import { Callout } from '../components/ui/Callout'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { API_HOST } from '../content'
import NotFoundPage from '../pages/NotFoundPage'

export default function ApiReferencePage() {
  const { tag = '' } = useParams()
  const group = apiGroups.find((g) => g.tag === tag)
  useDocumentTitle(group ? `${group.title} · API reference` : 'Page not found')

  if (!group) return <NotFoundPage />
  const endpoints = endpointsFor(group.tag)

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-12">
      <div className="min-w-0">
        <header className="mb-10">
          <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
            API reference · v{spec.info.version}
          </p>
          <h1 className="mt-2 text-[clamp(1.875rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {group.title}
          </h1>
          <p className="mt-3 text-lg text-[var(--text-tertiary)]">{group.description}</p>
          <Callout tone="placeholder" title="Generated reference">
            Generated from the API’s OpenAPI schema (run <code className="font-[var(--font-mono)] text-[0.85em]">make openapi</code> to
            refresh). Examples use the placeholder host <code className="font-[var(--font-mono)] text-[0.85em]">{API_HOST}</code>.
          </Callout>
        </header>
        {endpoints.map((ep) => (
          <ApiOperation key={ep.id} endpoint={ep} />
        ))}
        <DocsPager />
      </div>
      <DocsToc items={endpoints.map((ep) => ({ id: ep.id, text: ep.op.summary ?? ep.path, level: 2 }))} />
    </div>
  )
}
