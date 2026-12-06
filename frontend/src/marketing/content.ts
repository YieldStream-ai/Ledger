/**
 * Marketing copy — single source of truth for the homepage.
 *
 * Rule: every claim here must be backed by the code in `app/` or be marked
 * `placeholder: true` (rendered with a visible "Placeholder" label).
 * See docs/landing-page-plan.md → Open questions.
 */

/** Where "Contact sales" goes. Placeholder route until a real destination is chosen. */
export const CONTACT_SALES_HREF = '/contact'

/** Example API host used in code samples. Placeholder — confirm the production host. */
export const API_HOST = 'https://api.ledger.example.com'

export const nav = {
  links: [
    { label: 'Product', href: '/#features' },
    { label: 'Docs', href: '/docs' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Security', href: '/#security' },
    { label: 'Pricing', href: '/#pricing' },
  ],
}

export const hero = {
  eyebrow: 'Document intelligence for lenders',
  headline: 'Bank statements in. Underwriting decisions out.',
  subheadline:
    'Ledger extracts structured data from bank statements, tax returns and MCA documents, reconciles every balance, and computes 25+ risk indicators in a single API call.',
  primaryCTA: { label: 'Try the demo', href: '/app' },
  secondaryCTA: { label: 'Contact sales', href: CONTACT_SALES_HREF },
  curlExample: `curl -X POST ${API_HOST}/parse/upload \\\n  -F file=@statement.pdf \\\n  -F include_enrichment=true`,
}

export const logoStrip = {
  label: 'Trusted by underwriting teams at',
  slots: 6,
}

/** Mirrors app/parsers/bank/*.py — 13 bank-specific templates + generic fallback. */
export const templateCoverage = {
  banks: [
    'Chase',
    'Bank of America',
    'Wells Fargo',
    'Capital One',
    'US Bank',
    'PNC',
    'Truist',
    'TD Bank',
    'Citizens Bank',
    'Fifth Third Bank',
    'Regions',
    'BMO Harris',
    'Navy Federal Credit Union',
  ],
  headline: ['13 bank-specific templates.', 'A generic parser for the rest.'],
  cta: { label: 'See supported documents', href: '/docs/supported-documents' },
}

/** Mirrors the README pipeline and app/routes/parse.py::process_pdf. */
export const architecture = {
  eyebrow: 'How Ledger works',
  headline: 'A five-stage pipeline, traced end to end.',
  subheadline:
    'Every request runs the same deterministic pipeline. Each stage is timed and logged, so you can see exactly how a number was produced.',
  stages: [
    {
      name: 'Quality gate',
      detail: 'Blur, contrast, resolution and cropping checks reject unreadable documents before extraction.',
    },
    {
      name: 'Extraction',
      detail: 'Four tiers escalate automatically: pdfplumber → PyMuPDF → Tesseract OCR → LlamaParse.',
    },
    {
      name: 'Classification',
      detail: 'Keyword and structural rules first; an LLM is used only when confidence is below 0.5.',
    },
    {
      name: 'Parsing',
      detail: 'Bank-specific templates, tax forms (1120, 1120S, 1065, Schedule C, 1040) and MCA documents.',
    },
    {
      name: 'Enrichment',
      detail: 'Revenue trends, average daily balance, NSF windows, debt stacking and DSCR.',
    },
  ],
  output: 'ParseResponse',
}

export const features = [
  {
    icon: 'Layers',
    title: 'Bank-specific templates',
    description:
      'Templates for 13 major banks are scored against each statement. Anything else falls through to a generic parser, with the match recorded in the response.',
  },
  {
    icon: 'Scale',
    title: 'Balance reconciliation',
    description:
      'Every statement is cross-checked: opening balance + credits − debits = closing balance. Mismatches are flagged in the validation block.',
  },
  {
    icon: 'Target',
    title: 'Confidence scoring',
    description:
      'Responses include overall and per-category confidence. Low-confidence parses set needs_human_review so you can route them to a person.',
  },
  {
    icon: 'ShieldAlert',
    title: 'Risk enrichment',
    description:
      '25+ indicators including NSF counts across 30/60/90-day windows, MCA stacking burden, DSCR, revenue trend and volatility.',
  },
  {
    icon: 'ScanLine',
    title: 'Quality gate',
    description:
      'Blurry, low-contrast, low-resolution or badly cropped documents are rejected up front with a reason, so bad inputs never become bad data.',
  },
  {
    icon: 'Clock',
    title: 'Async jobs for large files',
    description:
      'Create a job, upload directly to S3 with a presigned URL, and poll for the result. Built for documents beyond API Gateway limits.',
  },
]

export const howItWorks = {
  eyebrow: 'Developer experience',
  headline: 'One API call. Structured ledger data.',
  tabs: [
    {
      label: 'cURL',
      language: 'bash',
      code: `curl -X POST ${API_HOST}/parse \\
  -H "Content-Type: application/json" \\
  -d '{
    "file_url": "https://files.example.com/statement.pdf",
    "file_name": "statement.pdf",
    "cross_check_balances": true,
    "include_enrichment": true
  }'`,
    },
    {
      label: 'Python',
      language: 'python',
      code: `import requests

resp = requests.post(
    "${API_HOST}/parse",
    json={
        "file_url": "https://files.example.com/statement.pdf",
        "file_name": "statement.pdf",
        "cross_check_balances": True,
        "include_enrichment": True,
    },
)

result = resp.json()
print(result["cash_flow"]["ending_balance"])
print(result["validation"]["balance_check"])   # "passed" | "failed" | "skipped"
print(result["confidence"]["needs_human_review"])`,
    },
    {
      label: 'Node',
      language: 'javascript',
      code: `const resp = await fetch('${API_HOST}/parse', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    file_url: 'https://files.example.com/statement.pdf',
    file_name: 'statement.pdf',
    cross_check_balances: true,
    include_enrichment: true,
  }),
});

const result = await resp.json();
console.log(result.cash_flow.ending_balance);
console.log(result.validation.balance_check);   // "passed" | "failed" | "skipped"
console.log(result.confidence.needs_human_review);`,
    },
  ],
  responseNote: 'Sample response — illustrative values.',
  responsePreview: `{
  "status": "succeeded",
  "document": {
    "type": "bank_statement",
    "page_count": 6,
    "extraction_method": "pdfplumber",
    "template_used": "chase"
  },
  "period": { "start": "2024-03-01", "end": "2024-03-31" },
  "identity": {
    "account_holder_name": "ACME LOGISTICS LLC",
    "account_number_last4": "4821"
  },
  "cash_flow": {
    "starting_balance": 12450.82,
    "ending_balance": 14892.37,
    "total_inflows": 8920.00,
    "total_outflows": 6478.45,
    "average_daily_balance": 13420.15,
    "nsf_count": 0
  },
  "validation": {
    "balance_check": "passed",
    "expected_ending": 14892.37,
    "actual_ending": 14892.37,
    "discrepancy": 0.00
  },
  "confidence": {
    "overall": 0.97,
    "needs_human_review": false
  }
}`,
  responseFull: `{
  "status": "succeeded",
  "error": null,
  "document": {
    "type": "bank_statement",
    "page_count": 6,
    "extraction_method": "pdfplumber",
    "template_used": "chase"
  },
  "identity": {
    "account_holder_name": "ACME LOGISTICS LLC",
    "account_number_last4": "4821",
    "business_name": "ACME LOGISTICS LLC",
    "consistency_check": "passed"
  },
  "period": { "start": "2024-03-01", "end": "2024-03-31" },
  "cash_flow": {
    "starting_balance": 12450.82,
    "ending_balance": 14892.37,
    "total_inflows": 8920.00,
    "total_outflows": 6478.45,
    "net_change": 2441.55,
    "min_balance": 9134.20,
    "average_daily_balance": 13420.15,
    "ending_balance_trend": "growing",
    "negative_balance_days": 0,
    "nsf_count": 0,
    "nsf_count_30d": 0,
    "nsf_count_60d": 0,
    "nsf_count_90d": 1
  },
  "revenue": {
    "gross_deposits": 8920.00,
    "deposit_count": 47,
    "trend": "growing",
    "volatility": 0.18
  },
  "debt": {
    "active_positions": [
      { "type": "term_loan", "lender_name": "Bluevine", "monthly_payment": 482.10 }
    ],
    "total_monthly_debt_service": 482.10,
    "stacking_burden_pct": 0.054,
    "dscr": 5.06
  },
  "validation": {
    "balance_check": "passed",
    "expected_ending": 14892.37,
    "actual_ending": 14892.37,
    "discrepancy": 0.00
  },
  "summary": {
    "narrative": "Healthy operating account with growing balance and no recent NSF activity.",
    "key_concerns": ["One NSF event 90+ days prior"],
    "strengths": ["DSCR > 5.0", "No stacking"]
  },
  "confidence": {
    "overall": 0.97,
    "by_category": { "cash_flow": 0.98, "revenue": 0.96, "debt": 0.95 },
    "needs_human_review": false
  },
  "processing_time_ms": 3247,
  "tier_logs": [
    { "tier": "pdfplumber", "success": true, "duration_ms": 812 }
  ],
  "quality": { "passed": true, "overall_score": 0.97 }
}`,
  callouts: [
    { field: 'template_used', label: 'Template matched' },
    { field: 'validation.balance_check', label: 'Balance reconciled' },
    { field: 'confidence', label: 'Confidence + review flag' },
    { field: 'tier_logs', label: 'Per-tier trace' },
  ],
  docsLink: { label: 'Read the API reference', href: '/docs/api/parse' },
}

export const metrics = {
  eyebrow: 'Trust layer',
  headline: 'Auditable by design.',
  /** No measured benchmark exists yet — every value is a labeled placeholder. */
  items: [
    { value: '—', label: 'Field extraction accuracy', placeholder: true },
    { value: '—', label: 'Median parse time (10 pages)', placeholder: true },
    { value: '13', label: 'Bank-specific templates', placeholder: false },
    { value: '25+', label: 'Risk indicators per statement', placeholder: false },
  ],
  description:
    'Every parse result includes its own trace: which extraction tier won and how long each took, which template matched, how confidence was computed, and whether the balance reconciled. No black-box outputs.',
}

export const security = {
  eyebrow: 'Security & compliance',
  headline: 'Built for teams that answer to auditors.',
  facts: [
    {
      title: 'Runs on AWS',
      body: 'Serverless on AWS Lambda behind API Gateway, with S3, SQS and DynamoDB for async jobs. Infrastructure is defined in Terraform.',
    },
    {
      title: 'Human-in-the-loop',
      body: 'Low-confidence parses are flagged needs_human_review, and statements that fail balance reconciliation are added to a review queue instead of passing silently.',
    },
    {
      title: 'Full extraction trace',
      body: 'Each response records tier attempts and timings, the template match and its alternatives, and quality-gate results.',
    },
  ],
  badges: [
    { label: 'SOC 2 Type II', note: 'Status to be confirmed' },
    { label: 'Data retention policy', note: 'To be published' },
    { label: 'Data processing agreement', note: 'To be published' },
  ],
}

export const comparison = {
  eyebrow: 'Why Ledger',
  headline: 'Built for finance, not generic OCR.',
  headers: ['Capability', 'Ledger', 'Generic OCR', 'LLM-only'],
  rows: [
    { feature: 'Bank-specific templates', ledger: true, ocr: false, llm: false },
    { feature: 'Balance reconciliation', ledger: true, ocr: false, llm: 'partial' },
    { feature: 'Confidence scoring + review routing', ledger: true, ocr: 'partial', llm: false },
    { feature: 'Underwriting risk indicators', ledger: true, ocr: false, llm: 'partial' },
    { feature: 'Pre-extraction quality gate', ledger: true, ocr: 'partial', llm: false },
    { feature: 'Per-stage audit trail', ledger: true, ocr: 'partial', llm: false },
  ] as { feature: string; ledger: boolean | 'partial'; ocr: boolean | 'partial'; llm: boolean | 'partial' }[],
}

export const useCases = {
  eyebrow: 'Who uses Ledger',
  headline: 'Built for the institutional middle office.',
  items: [
    {
      icon: 'BadgeDollarSign',
      title: 'MCA underwriters',
      description:
        'NSF detection, average daily balance, existing-position stacking and revenue consistency, computed from the statements you already collect.',
    },
    {
      icon: 'Building2',
      title: 'Lenders and banks',
      description:
        'Statement intake and verification for small-business credit. Check stated revenue against extracted deposits with confidence on every field.',
    },
    {
      icon: 'Calculator',
      title: 'Lending platforms',
      description:
        'Embed statement parsing in your own origination flow through a REST API, with async jobs for large files.',
    },
  ],
}

export const testimonial = {
  quote: 'Customer quote goes here — one or two sentences on the measurable outcome Ledger delivered.',
  name: 'Customer name',
  role: 'Title, Company',
}

export const pricing = {
  eyebrow: 'Pricing',
  headline: 'Pay per document. No platform fees.',
  subheadline: 'All plans include balance validation, confidence scoring and risk enrichment.',
  /** Tier prices are placeholders until pricing is confirmed. */
  placeholder: true,
  tiers: [
    {
      name: 'Developer',
      price: 'Free',
      priceDetail: '100 parses/month',
      features: ['100 parses per month', 'All bank templates', 'Balance validation', 'Confidence scoring', 'Community support'],
      cta: { label: 'Try the demo', href: '/app' },
      highlighted: false,
    },
    {
      name: 'Production',
      price: '$0.10',
      priceDetail: 'per parse',
      features: ['Volume discounts', 'Full enrichment', 'Async jobs for large files', 'Human review queue', 'Email support'],
      cta: { label: 'Try the demo', href: '/app' },
      highlighted: true,
    },
    {
      name: 'Institutional',
      price: 'Custom',
      priceDetail: 'annual contract',
      features: ['Uptime SLA (terms TBD)', 'Custom template development', 'Direct integration support', 'Security review support', 'Dedicated contact'],
      cta: { label: 'Contact sales', href: CONTACT_SALES_HREF },
      highlighted: false,
    },
  ],
}

/** Answers are restricted to facts verifiable in the repo. */
export const faq = {
  eyebrow: 'FAQ',
  headline: 'Common questions',
  items: [
    {
      q: 'Which documents does Ledger support?',
      a: 'Bank statements, business and personal tax returns (1120, 1120S, 1065, Schedule C, 1040), MCA applications and MCA approval letters. Documents are classified automatically.',
    },
    {
      q: 'What if my bank isn’t on the template list?',
      a: 'Statements from other banks go through the generic parser. The response tells you whether a template matched or the fallback was used, and the confidence reflects it.',
    },
    {
      q: 'How do I handle large files?',
      a: 'Use the async jobs API: POST /jobs returns a presigned S3 upload, a worker processes the file, and GET /jobs/{id} returns the result when it completes.',
    },
    {
      q: 'What happens when Ledger isn’t confident?',
      a: 'When overall confidence is low, the response sets needs_human_review. When a statement’s balances don’t reconcile, the validation block reports the discrepancy and the document is added to the review queue.',
    },
    {
      q: 'Is there an SDK?',
      a: 'Not yet. Ledger is a plain REST API with an OpenAPI schema, so any HTTP client works. See the API reference for request and response shapes.',
    },
  ],
}

export const finalCTA = {
  headline: 'Start parsing in five minutes.',
  subheadline: 'Upload a statement in the demo, or talk to us about volume.',
  primaryCTA: { label: 'Try the demo', href: '/app' },
  secondaryCTA: { label: 'Contact sales', href: CONTACT_SALES_HREF },
  tertiaryCTA: { label: 'Read the docs', href: '/docs' },
}

export const footer = {
  sections: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/#features' },
        { label: 'Security', href: '/#security' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'Changelog', href: '/changelog' },
        { label: 'Demo', href: '/app' },
      ],
    },
    {
      title: 'Developers',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Quickstart', href: '/docs/quickstart' },
        { label: 'API reference', href: '/docs/api/parse' },
        { label: 'Supported documents', href: '/docs/supported-documents' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'YieldStream', href: 'https://yieldstream.io' },
        { label: 'Contact sales', href: CONTACT_SALES_HREF },
      ],
    },
  ],
  copyright: '© 2026 YieldStream LLC. Ledger is a product of YieldStream LLC.',
}
