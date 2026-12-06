/**
 * Helpers over the committed OpenAPI snapshot (openapi.json, regenerated with
 * `make openapi`). Only the subset of OpenAPI 3.1 that FastAPI emits is handled.
 */
import rawSpec from './openapi.json'

export interface Schema {
  $ref?: string
  type?: string | string[]
  title?: string
  description?: string
  format?: string
  default?: unknown
  enum?: unknown[]
  items?: Schema
  properties?: Record<string, Schema>
  required?: string[]
  anyOf?: Schema[]
  oneOf?: Schema[]
  allOf?: Schema[]
  additionalProperties?: boolean | Schema
  contentMediaType?: string
}

interface Parameter {
  name: string
  in: 'path' | 'query' | 'header' | 'cookie'
  required?: boolean
  schema?: Schema
  description?: string
}

export interface Operation {
  summary?: string
  description?: string
  operationId?: string
  parameters?: Parameter[]
  requestBody?: { required?: boolean; content: Record<string, { schema: Schema }> }
  responses: Record<string, { description?: string; content?: Record<string, { schema: Schema }> }>
}

interface Spec {
  info: { title: string; version: string; description?: string }
  paths: Record<string, Record<string, Operation>>
  components: { schemas: Record<string, Schema> }
}

export const spec = rawSpec as unknown as Spec

export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete'

export interface Endpoint {
  method: HttpMethod
  path: string
  op: Operation
  id: string
}

/**
 * Most FastAPI routers here are untagged, so reference pages are grouped by
 * path. Order defines sidebar order.
 */
export const apiGroups: { tag: string; title: string; description: string; match: (path: string) => boolean }[] = [
  { tag: 'parse', title: 'Parse', description: 'Synchronously parse a document from a URL or an upload.', match: (p) => p.startsWith('/parse') },
  { tag: 'jobs', title: 'Jobs', description: 'Asynchronous parsing for large files via presigned S3 uploads.', match: (p) => p.startsWith('/jobs') },
  { tag: 'classify', title: 'Classify', description: 'Identify a document’s type without parsing it.', match: (p) => p.startsWith('/classify') },
  { tag: 'approval', title: 'Approval letters', description: 'Extract MCA approval letter terms.', match: (p) => p.startsWith('/extract-approval') },
  { tag: 'enrich', title: 'Enrich', description: 'Compute financial indicators from already-extracted data.', match: (p) => p.startsWith('/v1/enrich') },
  { tag: 'review', title: 'Review queue', description: 'Statements that failed balance reconciliation.', match: (p) => p.startsWith('/review') },
  { tag: 'templates', title: 'Templates', description: 'Metadata for registered bank templates.', match: (p) => p.startsWith('/templates') },
  { tag: 'health', title: 'Health', description: 'Service and extractor availability.', match: (p) => p.startsWith('/health') },
]

const METHODS: HttpMethod[] = ['get', 'post', 'put', 'patch', 'delete']

export function endpointsFor(tag: string): Endpoint[] {
  const group = apiGroups.find((g) => g.tag === tag)
  if (!group) return []
  const out: Endpoint[] = []
  for (const [path, item] of Object.entries(spec.paths)) {
    if (!group.match(path)) continue
    for (const method of METHODS) {
      const op = item[method]
      if (op) out.push({ method, path, op, id: `${method}-${path}`.replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').toLowerCase() })
    }
  }
  return out
}

export function refName(ref: string) {
  return ref.split('/').pop() ?? ref
}

export function resolve(schema: Schema | undefined): Schema | undefined {
  if (!schema) return undefined
  if (schema.$ref) return spec.components.schemas[refName(schema.$ref)]
  return schema
}

/** Strip the `null` branch of pydantic's `X | None` → anyOf[X, null]. */
function unwrapNullable(schema: Schema): { schema: Schema; nullable: boolean } {
  const variants = schema.anyOf ?? schema.oneOf
  if (variants) {
    const nonNull = variants.filter((v) => v.type !== 'null')
    if (nonNull.length === 1 && nonNull.length < variants.length) return { schema: nonNull[0], nullable: true }
  }
  return { schema, nullable: false }
}

/** Human-readable type label, e.g. "string", "number | null", "CashFlow", "TierLog[]". */
export function typeLabel(input: Schema | undefined): string {
  if (!input) return 'any'
  const { schema, nullable } = unwrapNullable(input)
  const base = baseTypeLabel(schema)
  return nullable ? `${base} | null` : base
}

function baseTypeLabel(schema: Schema): string {
  if (schema.$ref) return refName(schema.$ref)
  const variants = schema.anyOf ?? schema.oneOf
  if (variants) return variants.map(typeLabel).join(' | ')
  if (schema.enum) return schema.enum.map((e) => JSON.stringify(e)).join(' | ')
  if (schema.type === 'array') return `${schema.items ? typeLabel(schema.items) : 'any'}[]`
  if (schema.format === 'binary' || schema.contentMediaType === 'application/octet-stream') return 'file'
  if (Array.isArray(schema.type)) return schema.type.join(' | ')
  if (schema.type === 'object' && !schema.properties) return 'object'
  return schema.type ?? 'object'
}

/** Names of component schemas referenced directly by a schema (one level). */
export function directRefs(schema: Schema | undefined): string[] {
  if (!schema) return []
  const refs = new Set<string>()
  const visit = (s: Schema | undefined, depth: number) => {
    if (!s || depth > 3) return
    if (s.$ref) {
      refs.add(refName(s.$ref))
      return
    }
    ;[...(s.anyOf ?? []), ...(s.oneOf ?? []), ...(s.allOf ?? [])].forEach((v) => visit(v, depth + 1))
    if (s.items) visit(s.items, depth + 1)
    if (s.properties) Object.values(s.properties).forEach((p) => visit(p, depth + 1))
    if (typeof s.additionalProperties === 'object') visit(s.additionalProperties, depth + 1)
  }
  visit(schema, 0)
  return [...refs]
}

export interface Field {
  name: string
  type: string
  required: boolean
  description?: string
  default?: unknown
}

export function fieldsOf(schema: Schema | undefined): Field[] {
  const s = resolve(schema)
  if (!s?.properties) return []
  const required = new Set(s.required ?? [])
  return Object.entries(s.properties).map(([name, prop]) => ({
    name,
    type: typeLabel(prop),
    required: required.has(name),
    description: prop.description,
    default: prop.default,
  }))
}

const PATH_EXAMPLES: Record<string, string> = { job_id: '<job_id>', item_id: '<item_id>' }

/** Build a minimal curl example from the operation's schema. */
export function curlExample(host: string, ep: Endpoint): string {
  const path = ep.path.replace(/\{(\w+)\}/g, (_, n: string) => PATH_EXAMPLES[n] ?? `<${n}>`)
  const lines = [`curl -X ${ep.method.toUpperCase()} ${host}${path}`]
  const content = ep.op.requestBody?.content
  if (content?.['multipart/form-data']) {
    for (const f of fieldsOf(content['multipart/form-data'].schema)) {
      if (f.type === 'file') lines.push(`-F ${f.name}=@document.pdf`)
      else if (f.required) lines.push(`-F ${f.name}=<${f.name}>`)
    }
  } else if (content?.['application/json']) {
    const fields = fieldsOf(content['application/json'].schema).filter((f) => f.required)
    const body = Object.fromEntries(fields.map((f) => [f.name, exampleValue(f)]))
    lines.push(`-H "Content-Type: application/json"`)
    lines.push(`-d '${JSON.stringify(body)}'`)
  }
  return lines.join(' \\\n  ')
}

function exampleValue(f: Field): unknown {
  if (f.name.includes('url')) return 'https://files.example.com/statement.pdf'
  if (f.name.includes('file_name')) return 'statement.pdf'
  if (f.type.startsWith('number') || f.type.startsWith('integer')) return 0
  if (f.type.startsWith('boolean')) return true
  if (f.type.endsWith('[]')) return []
  if (f.type.startsWith('string')) return `<${f.name}>`
  return {}
}
