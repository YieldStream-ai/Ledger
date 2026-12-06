import type { DocPage } from '../types'
import { API_HOST } from '../../content'

export const introduction: DocPage = {
  slug: 'introduction',
  title: 'Introduction',
  description: 'What Ledger does and how the docs are organized.',
  blocks: [
    {
      type: 'p',
      text: 'Ledger is a document intelligence API for small-business underwriting. Send a bank statement, tax return or MCA document and get back structured data, balance reconciliation, confidence scores and risk indicators in a single response.',
    },
    { type: 'h2', id: 'how-it-works', text: 'How it works' },
    {
      type: 'p',
      text: 'Every document runs through the same pipeline. Each stage is recorded in the response, so you can trace how any value was produced.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Quality gate**: rejects blurry, low-contrast, low-resolution or badly cropped documents before extraction.',
        '**Extraction**: four tiers escalate automatically: pdfplumber, PyMuPDF, Tesseract OCR and LlamaParse.',
        '**Classification**: identifies the document type with rules first and an LLM fallback.',
        '**Parsing**: bank-specific templates, tax form parsers and MCA document parsers.',
        '**Enrichment** (optional): revenue, balance health, NSF windows, debt stacking and DSCR.',
      ],
    },
    { type: 'h2', id: 'where-to-start', text: 'Where to start' },
    {
      type: 'list',
      items: [
        '[Quickstart](/docs/quickstart): send your first document in a few minutes.',
        '[Parsing bank statements](/docs/parsing-bank-statements): request options and response structure.',
        '[Async jobs](/docs/async-jobs): process large or scanned files without request limits.',
        '[API reference](/docs/api/parse): every endpoint, generated from the OpenAPI schema.',
      ],
    },
  ],
}

export const quickstart: DocPage = {
  slug: 'quickstart',
  title: 'Quickstart',
  description: 'Parse your first bank statement.',
  blocks: [
    {
      type: 'callout',
      tone: 'placeholder',
      title: 'API host',
      text: `Examples use \`${API_HOST}\` as a placeholder host. Replace it with your deployment URL, or with \`http://localhost:8100\` when running locally.`,
    },
    { type: 'h2', id: 'try-the-demo', text: '1. Try the demo' },
    {
      type: 'p',
      text: 'The quickest way to see Ledger’s output is the [demo app](/app). Drop in a PDF and inspect the summary, extracted tables, raw text and per-tier extraction logs.',
    },
    { type: 'h2', id: 'send-a-request', text: '2. Send a request' },
    {
      type: 'p',
      text: 'Upload a PDF with `POST /parse/upload` as multipart form data. Set `include_enrichment=true` to compute risk indicators.',
    },
    {
      type: 'code',
      tabs: [
        {
          label: 'cURL',
          language: 'bash',
          code: `curl -X POST ${API_HOST}/parse/upload \\
  -F file=@statement.pdf \\
  -F include_enrichment=true`,
        },
        {
          label: 'Python',
          language: 'python',
          code: `import requests

with open("statement.pdf", "rb") as f:
    resp = requests.post(
        "${API_HOST}/parse/upload",
        files={"file": f},
        data={"include_enrichment": "true"},
    )

result = resp.json()
print(result["status"], result["document"]["template_used"])`,
        },
        {
          label: 'Node',
          language: 'javascript',
          code: `import { readFile } from 'node:fs/promises';

const form = new FormData();
form.append('file', new Blob([await readFile('statement.pdf')]), 'statement.pdf');
form.append('include_enrichment', 'true');

const resp = await fetch('${API_HOST}/parse/upload', { method: 'POST', body: form });
const result = await resp.json();
console.log(result.status, result.document?.template_used);`,
        },
      ],
    },
    {
      type: 'p',
      text: 'If the file is already hosted, send its URL to `POST /parse` as JSON instead. See [Parsing bank statements](/docs/parsing-bank-statements).',
    },
    { type: 'h2', id: 'read-the-response', text: '3. Read the response' },
    {
      type: 'table',
      head: ['Field', 'What to check'],
      rows: [
        ['`status`', '`succeeded` or `error`. On error, `error` explains why (for example, a quality-gate rejection).'],
        ['`document.template_used`', 'Which bank template matched, or the generic parser.'],
        ['`validation.balance_check`', '`passed`, `failed` or `skipped`. Failed means opening + credits − debits ≠ closing.'],
        ['`confidence.needs_human_review`', '`true` when overall confidence is below 0.6.'],
        ['`cash_flow`, `revenue`, `debt`', 'Underwriting metrics. Present for bank statements.'],
      ],
    },
    { type: 'h2', id: 'run-locally', text: 'Running the API locally' },
    {
      type: 'p',
      text: 'From the repository root, install the Python dependencies and start the server on port 8100:',
    },
    { type: 'code', language: 'bash', title: 'Terminal', code: 'make dev   # uvicorn app.main:app --port 8100 --reload' },
    {
      type: 'p',
      text: 'Enrichment and LLM classification fallback need `GOOGLE_AI_API_KEY`. `LLAMA_CLOUD_API_KEY` is optional and enables the LlamaParse tier.',
    },
  ],
}

export const authentication: DocPage = {
  slug: 'authentication',
  title: 'Authentication',
  description: 'How requests are authenticated.',
  blocks: [
    {
      type: 'callout',
      tone: 'placeholder',
      title: 'Placeholder page',
      text: 'The current API does not authenticate requests. This page will document credentials once an authentication scheme is chosen.',
    },
    {
      type: 'callout',
      tone: 'warning',
      text: 'Don’t expose a Ledger deployment to the public internet without access controls in front of it. Uploaded documents contain sensitive financial data.',
    },
  ],
}
