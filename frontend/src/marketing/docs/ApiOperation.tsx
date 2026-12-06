import { clsx } from 'clsx'
import { CodeBlock } from '../components/ui/CodeBlock'
import { API_HOST } from '../content'
import { curlExample, directRefs, fieldsOf, resolve, typeLabel, type Endpoint, type Field, type HttpMethod } from './openapi'

const methodTone: Record<HttpMethod, string> = {
  get: 'bg-[var(--success-wash)] text-[var(--accent-success)]',
  post: 'bg-[rgba(37,99,235,0.08)] text-[#1d4ed8]',
  put: 'bg-[rgba(138,101,8,0.08)] text-[var(--accent-warning)]',
  patch: 'bg-[rgba(138,101,8,0.08)] text-[var(--accent-warning)]',
  delete: 'bg-[var(--error-wash)] text-[var(--accent-error)]',
}

export function MethodBadge({ method }: { method: HttpMethod }) {
  return (
    <span className={clsx('rounded-[var(--radius-sm)] px-1.5 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold uppercase', methodTone[method])}>
      {method}
    </span>
  )
}

function FieldTable({ fields, caption }: { fields: Field[]; caption: string }) {
  if (!fields.length) return null
  return (
    <div className="relative my-4 overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)]" tabIndex={0}>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-[var(--surface-sunken)]">
          <tr>
            <th scope="col" className="px-4 py-2 font-medium text-[var(--text-primary)]">Field</th>
            <th scope="col" className="px-4 py-2 font-medium text-[var(--text-primary)]">Type</th>
            <th scope="col" className="px-4 py-2 font-medium text-[var(--text-primary)]">Default</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((f) => (
            <tr key={f.name} className="border-t border-[var(--border)] align-top">
              <td className="px-4 py-2 font-[var(--font-mono)] text-[13px] text-[var(--text-primary)]">
                {f.name}
                {f.required && <span className="ml-1.5 font-sans text-[11px] font-medium text-[var(--accent-error)]">required</span>}
                {f.description && <p className="mt-1 font-sans text-xs text-[var(--text-tertiary)]">{f.description}</p>}
              </td>
              <td className="px-4 py-2 font-[var(--font-mono)] text-[13px] text-[var(--text-secondary)]">{f.type}</td>
              <td className="px-4 py-2 font-[var(--font-mono)] text-[13px] text-[var(--text-tertiary)]">
                {f.default === undefined ? '—' : JSON.stringify(f.default)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Expandable definitions for component schemas a response references. */
function SchemaDetails({ names }: { names: string[] }) {
  if (!names.length) return null
  return (
    <div className="mt-3 flex flex-col gap-2">
      {names.map((name) => {
        const fields = fieldsOf({ $ref: `#/components/schemas/${name}` })
        if (!fields.length) return null
        return (
          <details key={name} className="group rounded-[var(--radius-md)] border border-[var(--border)]">
            <summary className="cursor-pointer px-4 py-2 font-[var(--font-mono)] text-[13px] text-[var(--text-primary)]">
              {name}
              <span className="ml-2 font-sans text-xs text-[var(--text-tertiary)]">{fields.length} fields</span>
            </summary>
            <div className="border-t border-[var(--border)] px-2">
              <FieldTable fields={fields} caption={`${name} fields`} />
            </div>
          </details>
        )
      })}
    </div>
  )
}

export function ApiOperation({ endpoint }: { endpoint: Endpoint }) {
  const { method, path, op, id } = endpoint
  const bodyEntry = op.requestBody ? Object.entries(op.requestBody.content)[0] : undefined
  const bodyFields = bodyEntry ? fieldsOf(bodyEntry[1].schema) : []
  const params = op.parameters ?? []
  const ok = Object.entries(op.responses).find(([code]) => code.startsWith('2'))
  const okSchema = ok?.[1].content?.['application/json']?.schema
  const okResolved = resolve(okSchema)
  const okFields = fieldsOf(okSchema)
  const nested = okResolved ? directRefs(okResolved) : []

  return (
    <section aria-labelledby={id} className="border-t border-[var(--border)] py-10 first:border-t-0 first:pt-0">
      <h2 id={id} className="scroll-mt-24 text-xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
        {op.summary ?? `${method.toUpperCase()} ${path}`}
      </h2>
      <p className="mt-3 flex flex-wrap items-center gap-2">
        <MethodBadge method={method} />
        <code className="font-[var(--font-mono)] text-sm text-[var(--text-primary)]">{path}</code>
      </p>
      {op.description && <p className="mt-3 whitespace-pre-line text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">{op.description}</p>}

      <div className="mt-6 grid gap-6 2xl:grid-cols-2">
        <div className="min-w-0">
          {params.length > 0 && (
            <>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Parameters</h3>
              <FieldTable
                caption="Parameters"
                fields={params.map((p) => ({
                  name: `${p.name} (${p.in})`,
                  type: typeLabel(p.schema),
                  required: !!p.required,
                  description: p.description,
                }))}
              />
            </>
          )}
          {bodyEntry && (
            <>
              <h3 className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                Request body <span className="font-[var(--font-mono)] text-xs font-normal text-[var(--text-tertiary)]">{bodyEntry[0]}</span>
              </h3>
              <FieldTable fields={bodyFields} caption="Request body fields" />
            </>
          )}
          {ok && (
            <>
              <h3 className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                Response <span className="font-[var(--font-mono)] text-xs font-normal text-[var(--text-tertiary)]">{ok[0]} · {typeLabel(okSchema)}</span>
              </h3>
              {okFields.length > 0 ? (
                <FieldTable fields={okFields} caption="Response fields" />
              ) : (
                <p className="mt-2 text-sm text-[var(--text-tertiary)]">{ok[1].description}</p>
              )}
              <SchemaDetails names={nested} />
            </>
          )}
        </div>
        <div className="min-w-0 2xl:sticky 2xl:top-24 2xl:self-start">
          <CodeBlock code={curlExample(API_HOST, endpoint)} language="bash" title="Example request" />
        </div>
      </div>
    </section>
  )
}
