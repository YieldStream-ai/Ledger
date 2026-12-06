import type { DocPage } from '../types'
import { API_HOST, templateCoverage } from '../../content'

export const parsingBankStatements: DocPage = {
  slug: 'parsing-bank-statements',
  title: 'Parsing bank statements',
  description: 'Request options, template matching and the response structure.',
  blocks: [
    { type: 'h2', id: 'two-endpoints', text: 'Two ways to send a document' },
    {
      type: 'table',
      head: ['Endpoint', 'Use when'],
      rows: [
        ['`POST /parse/upload`', 'You have the file. Send it as multipart form data in the `file` field.'],
        ['`POST /parse`', 'The file is hosted. Send a JSON body with `file_url`.'],
        ['`POST /jobs`', 'The file is large or scanned. See [Async jobs](/docs/async-jobs).'],
      ],
    },
    {
      type: 'code',
      language: 'bash',
      title: 'POST /parse',
      code: `curl -X POST ${API_HOST}/parse \\
  -H "Content-Type: application/json" \\
  -d '{
    "file_url": "https://files.example.com/statement.pdf",
    "file_name": "statement.pdf",
    "include_enrichment": true,
    "business_name": "Acme Logistics LLC",
    "industry": "trucking"
  }'`,
    },
    { type: 'h2', id: 'options', text: 'Request options' },
    {
      type: 'table',
      head: ['Option', 'Default', 'Description'],
      rows: [
        ['`document_type_hint`', '`null`', 'Skip classification when you already know the type.'],
        ['`cross_check_balances`', '`true`', 'Run balance reconciliation on bank statements.'],
        ['`include_enrichment`', '`false`', 'Compute risk indicators. Requires an LLM key on the server.'],
        ['`business_name`', '`null`', 'Context for enrichment.'],
        ['`industry`', '`null`', 'Context for enrichment.'],
      ],
    },
    { type: 'h2', id: 'templates', text: 'Template matching' },
    {
      type: 'p',
      text: 'Every bank template scores the statement, and the best match above its threshold is used. If none qualifies, the generic parser runs. The response records the decision in `template_match`, including `confidence`, `fallback_used` and runner-up `alternatives`.',
    },
    { type: 'h2', id: 'response', text: 'Response structure' },
    {
      type: 'p',
      text: 'Bank statement results are grouped into namespaces. Tax returns and MCA documents currently return their fields in `parsed_data`.',
    },
    {
      type: 'table',
      head: ['Namespace', 'Contents'],
      rows: [
        ['`document`', 'Type, page count, extraction method, template used'],
        ['`identity`', 'Account holder, last four digits of the account number, business name'],
        ['`period`', 'Statement start and end dates'],
        ['`cash_flow`', 'Balances, inflows/outflows, average daily balance, NSF counts, negative-balance days'],
        ['`revenue`', 'Deposits, trend, volatility, processor deposits, concentration'],
        ['`debt`', 'Active positions, debt service, stacking burden, DSCR'],
        ['`expenses`', 'Payroll, rent, utilities, insurance, subscriptions, tax payments'],
        ['`validation`', 'Balance reconciliation result and discrepancy'],
        ['`summary`', 'Narrative, key concerns and strengths (with enrichment)'],
        ['`confidence`', 'Overall and per-category confidence, `needs_human_review`'],
        ['`tier_logs`', 'Each extraction tier attempted, with timing and outcome'],
      ],
    },
    {
      type: 'p',
      text: 'See the full schema in the [API reference](/docs/api/parse).',
    },
  ],
}

export const asyncJobs: DocPage = {
  slug: 'async-jobs',
  title: 'Async jobs',
  description: 'Process large or scanned documents without request size and timeout limits.',
  blocks: [
    {
      type: 'p',
      text: '`POST /parse/upload` is synchronous, so it is bound by API Gateway’s ~30-second integration timeout and Lambda’s 6 MB request payload. Long scanned statements that need OCR can exceed both. Async jobs upload the file directly to S3 and process it in a queue-driven worker running the same pipeline.',
    },
    { type: 'h2', id: 'flow', text: 'Flow' },
    {
      type: 'list',
      ordered: true,
      items: [
        '`POST /jobs` with your parse options. The response includes a `job_id` and a presigned S3 `upload` form.',
        'Upload the PDF to `upload.url` as multipart form data: every key in `upload.fields` first, then the PDF as `file`.',
        'Poll `GET /jobs/{job_id}` until `status` is `COMPLETED` or `FAILED`. Completed jobs include the full parse response in `result`.',
      ],
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Create, upload, poll',
      code: `# 1. Create the job
JOB=$(curl -s -X POST ${API_HOST}/jobs \\
  -H 'Content-Type: application/json' \\
  -d '{"file_name": "statement.pdf", "include_enrichment": true}')

# 2. Upload to S3 — policy fields first, then the file
#    (build the -F flags from .upload.fields)

# 3. Poll
curl -s ${API_HOST}/jobs/$(echo $JOB | jq -r .job_id)`,
    },
    { type: 'h2', id: 'limits', text: 'Limits' },
    {
      type: 'table',
      head: ['Limit', 'Value'],
      rows: [
        ['File type', 'PDF only'],
        ['Maximum upload size', '20 MB by default (server setting `max_upload_mb`)'],
        ['Presigned upload expiry', '15 minutes'],
        ['Retries', 'A job that fails 3 times is moved to a dead-letter queue'],
      ],
    },
    { type: 'h2', id: 'statuses', text: 'Job statuses' },
    {
      type: 'table',
      head: ['Status', 'Meaning'],
      rows: [
        ['`PENDING_UPLOAD`', 'Job created; waiting for the file to arrive in S3.'],
        ['`PROCESSING`', 'A worker has claimed the job.'],
        ['`COMPLETED`', 'Finished. `result` contains the parse response.'],
        ['`FAILED`', 'Processing failed. `error` explains why.'],
      ],
    },
  ],
}

export const confidenceAndQuality: DocPage = {
  slug: 'confidence-and-quality',
  title: 'Confidence & quality gate',
  description: 'How Ledger rejects bad inputs and signals uncertain outputs.',
  blocks: [
    { type: 'h2', id: 'quality-gate', text: 'Quality gate' },
    {
      type: 'p',
      text: 'Before extraction, Ledger checks the document so unreadable inputs fail fast with a reason instead of producing bad data. Results appear in the `quality` block, including `rejection_reason` and a `recommendation`.',
    },
    {
      type: 'list',
      items: [
        'File size between 5 KB and 50 MB, and a minimum page dimension of 500 px.',
        'Per-page checks for sharpness (blur), contrast, estimated DPI, dark-pixel ratio and edge coverage (whether the page corners are present, to catch cropped photos).',
        'Documents are rejected when too many pages fail or the overall score is too low.',
      ],
    },
    { type: 'h2', id: 'confidence', text: 'Confidence' },
    {
      type: 'p',
      text: 'The `confidence` block reports `overall` confidence plus component scores (text quality, table extraction, template match) and per-category scores under `by_category`. When overall confidence is below **0.6**, `needs_human_review` is `true`.',
    },
    { type: 'h2', id: 'balance-check', text: 'Balance reconciliation' },
    {
      type: 'p',
      text: 'With `cross_check_balances` enabled (the default), Ledger checks that opening balance + credits − debits equals the closing balance. The `validation` block reports `balance_check` as `passed`, `failed` or `skipped`, along with the expected and actual ending balances and the discrepancy. Failed checks are added to the [review queue](/docs/review-queue).',
    },
  ],
}

export const reviewQueue: DocPage = {
  slug: 'review-queue',
  title: 'Human review queue',
  description: 'Statements that need a person’s attention.',
  blocks: [
    {
      type: 'p',
      text: 'When a bank statement fails balance reconciliation, Ledger adds it to the review queue with the file name, detected bank, expected and actual ending balances and the discrepancy.',
    },
    {
      type: 'table',
      head: ['Endpoint', 'Description'],
      rows: [
        ['`GET /review/queue`', 'List queued items.'],
        ['`DELETE /review/queue/{item_id}`', 'Remove one item after review.'],
        ['`DELETE /review/queue`', 'Clear the queue.'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Not durable yet',
      text: 'The queue is currently held in memory by each API instance. It is not shared between instances and does not survive restarts. For production, also act on `validation.balance_check` and `confidence.needs_human_review` in your own system.',
    },
  ],
}

export const enrichment: DocPage = {
  slug: 'enrichment',
  title: 'Enrichment metrics',
  description: 'Risk indicators computed when include_enrichment is true.',
  blocks: [
    {
      type: 'p',
      text: 'Set `include_enrichment=true` on `/parse`, `/parse/upload` or `/jobs` to compute 25+ financial indicators. You can also call `POST /v1/enrich` directly. Providing `business_name` and `industry` gives the model useful context.',
    },
    {
      type: 'table',
      head: ['Category', 'Metrics'],
      rows: [
        ['Revenue', 'Monthly average, trend direction, volatility, best and worst months'],
        ['Balance health', 'Average daily balance, lowest balance, ending balance, trend'],
        ['NSF / overdraft', 'Counts across 30-, 60- and 90-day windows, frequency patterns'],
        ['Debt burden', 'Active MCA positions, stacking burden, DSCR'],
        ['Risk flags', 'Lien detection, unusual transfers, anomaly detection'],
        ['Decision', '`needs_human_review` for low-confidence extractions'],
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      text: 'Enrichment uses a Google Gemini model, set by the server’s `GEMINI_MODEL` configuration, and is rate-limited on the server. Responses include token usage and an estimated cost in `metadata`.',
    },
  ],
}

export const supportedDocuments: DocPage = {
  slug: 'supported-documents',
  title: 'Supported documents',
  description: 'Banks, tax forms and MCA documents Ledger can parse.',
  blocks: [
    { type: 'h2', id: 'bank-statements', text: 'Bank statements' },
    {
      type: 'p',
      text: `Bank-specific templates exist for ${templateCoverage.banks.length} banks. Statements from any other bank are handled by the generic parser, and the response tells you which was used.`,
    },
    {
      type: 'table',
      head: ['Bank', 'Parser'],
      rows: [...templateCoverage.banks.map((b) => [b, 'Bank-specific template']), ['Any other bank', 'Generic parser']],
    },
    {
      type: 'callout',
      tone: 'note',
      text: 'You can also list templates at runtime with `GET /templates/bank`.',
    },
    { type: 'h2', id: 'tax-returns', text: 'Tax returns' },
    {
      type: 'table',
      head: ['Form', 'Entity type'],
      rows: [
        ['1120', 'C corporation'],
        ['1120S', 'S corporation'],
        ['1065', 'Partnership'],
        ['Schedule C', 'Sole proprietorship'],
        ['1040', 'Personal'],
      ],
    },
    { type: 'h2', id: 'mca-documents', text: 'MCA documents' },
    {
      type: 'list',
      items: [
        '**Applications**: business details, funding amount, owner information, existing debt positions.',
        '**Approval letters**: offer terms, factor rates, payment schedules, stipulations and expiration. Use `POST /extract-approval`.',
      ],
    },
  ],
}
