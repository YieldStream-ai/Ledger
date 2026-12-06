/**
 * Curated, user-facing changelog. Newest first.
 * Seeded from git history (Apr–Nov 2026); add an entry per release.
 */
export type ChangeTag = 'New' | 'Improved' | 'Fixed' | 'Breaking'

export interface ChangelogEntry {
  date: string // ISO yyyy-mm-dd
  slug: string
  title: string
  tags: ChangeTag[]
  summary: string
  items: string[]
}

export const changelog: ChangelogEntry[] = [
  {
    date: '2026-11-05',
    slug: 'async-jobs',
    title: 'Async jobs for large documents',
    tags: ['New'],
    summary:
      'Large PDFs no longer need to fit through a single synchronous request. Create a job, upload straight to S3, and poll for the result.',
    items: [
      'New `POST /jobs` returns a job id and a presigned S3 upload form.',
      'New `GET /jobs/{job_id}` reports status and includes the full parse result once `COMPLETED`.',
      'Jobs are processed by a queue-backed worker with a dead-letter queue for failed attempts.',
    ],
  },
  {
    date: '2026-11-05',
    slug: 'configurable-llm-model',
    title: 'Configurable LLM model',
    tags: ['Fixed', 'Improved'],
    summary:
      'Classification fallback and enrichment no longer depend on a retired model. The model is now set through configuration.',
    items: [
      'Replaced the retired `gemini-2.0-flash-lite` model.',
      'Added the `GEMINI_MODEL` setting to choose the model without a code change.',
    ],
  },
  {
    date: '2026-11-05',
    slug: 'renamed-to-ledger',
    title: 'Qualify is now Ledger',
    tags: ['Improved'],
    summary: 'The product has been renamed from Qualify to Ledger across the API, demo app and documentation.',
    items: [],
  },
  {
    date: '2026-07-17',
    slug: 'quality-gate-small-files',
    title: 'Quality gate accepts smaller files',
    tags: ['Fixed'],
    summary: 'Small but valid text PDFs were being rejected by the minimum file-size check.',
    items: ['Lowered the quality gate’s minimum file size from 30 KB to 5 KB.'],
  },
  {
    date: '2026-04-30',
    slug: 'underwriter-response-model',
    title: 'Underwriter-focused response model',
    tags: ['New', 'Breaking'],
    summary:
      'Bank statement results are now grouped into namespaces that match how underwriters read a file, instead of one flat `parsed_data` object.',
    items: [
      'New top-level namespaces: `document`, `identity`, `period`, `cash_flow`, `revenue`, `debt`, `expenses`, `validation`, `summary` and `confidence`.',
      'Per-category confidence under `confidence.by_category`.',
      'Breaking: bank statement fields moved out of `parsed_data`, which is now `null` for bank statements. Tax returns and MCA documents still use `parsed_data`.',
    ],
  },
  {
    date: '2026-04-26',
    slug: 'template-registry-and-demo',
    title: 'Template registry and demo app',
    tags: ['New'],
    summary: 'Browse the bank templates Ledger knows about and try parsing in the browser.',
    items: [
      'New `GET /templates/bank` returns metadata for every registered bank template.',
      'The demo app shows a parse summary, extracted tables, raw text and per-tier extraction logs.',
    ],
  },
  {
    date: '2026-04-09',
    slug: 'initial-release',
    title: 'Initial release',
    tags: ['New'],
    summary: 'The first version of the Ledger document intelligence API.',
    items: [
      '`POST /parse` and `POST /parse/upload` for bank statements, tax returns and MCA documents.',
      'Quality gate that rejects blurry, low-contrast or low-resolution documents before extraction.',
      'Four-tier extraction cascade: pdfplumber, PyMuPDF, Tesseract OCR and LlamaParse.',
      'Bank-specific templates with a generic fallback parser.',
      'Financial enrichment with NSF windows, average daily balance, debt stacking and DSCR.',
      '`POST /classify`, `POST /extract-approval` and `POST /v1/enrich` endpoints.',
    ],
  },
]
