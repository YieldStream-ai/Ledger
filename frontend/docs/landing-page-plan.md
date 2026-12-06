# Ledger marketing site — enterprise-grade landing, docs & changelog

## Context

Ledger (YieldStream) is a FastAPI document-intelligence API for MCA / SMB underwriting. It handles a quality gate, then 4-tier PDF extraction, then classification, then bank/tax/MCA parsers (13 bank-specific templates + a generic fallback), then an enrichment engine (README: 25+ risk indicators). There's also an async S3/SQS jobs path. The buyers are MCA funders, lenders and fintech platforms, and the evaluators are underwriting ops and engineering.

Frontend (`frontend/`): React 19, TypeScript 6, Vite 8, Tailwind 4, lucide-react, clsx. **No router.** Two Vite entries: `index.html` → `src/marketing/main.tsx` (landing page), and `app.html` → `src/main.tsx` (the demo app at `/app`, rewritten by `appFallback()` in `vite.config.ts`). Marketing copy lives in `src/marketing/content.ts`, and its components in `src/marketing/components/` (+ `ui/`). The app already uses the DS2 tokens from `design-system.md` (`src/index.css`, `--ds-*`). Marketing uses a separate ad-hoc zinc palette (`src/marketing/index.css`). There's no CLAUDE.md and no prior memory. No frontend hosting is defined in `infra/` (only the API Lambda).

Problems:
- "Docs", "Changelog", "Blog" and many footer links 404.
- The current copy states things the repo doesn't back up:
  - Metrics: 99.2% accuracy, per-bank accuracy, <12s, "4,200+ institutions".
  - Claims: "SOC 2 compliance docs", "Guaranteed SLA", a live "All systems operational" badge.
  - Products and endpoints that don't exist: `npm install @yieldstream/ledger`, `/v1/parse`.
  - A wrong bank list. It shows Citi, KeyBank, Huntington and M&T, which have no parsers, and leaves out BMO Harris, Citizens and NFCU.

Decisions confirmed with the user:
- Fix the facts and replace unbacked claims with **clearly labeled placeholders**.
- **react-router** for the marketing SPA, with lazy-loaded routes. `/app` stays untouched.
- **Docs** come from typed TS content modules, and the **API reference** is generated from FastAPI's OpenAPI schema.
- **Changelog** is a curated file, seeded once from git history.

Step 0 of implementation writes this plan, with the research, to `frontend/docs/landing-page-plan.md`.

---

## Step 1 — Competitor research (summary)

Sources: fetched homepages of Ocrolus, Heron Data, Inscribe, Stripe, Linear, Vercel, Ramp and Supabase; docs at docs.stripe.com, supabase.com/docs and docs.ocrolus.com; changelogs at linear.app, vercel.com and supabase.com. The fetches were text-only, so visual-style notes come from general familiarity, not this fetch.

| Company | Homepage order | Enterprise signals | Docs / changelog | Visual |
|---|---|---|---|---|
| **Ocrolus** (direct) | Mega-nav → hero "Automate financial decisions…" → logo strip (8) → platform → stats → API & dashboard → 6 testimonials w/ case studies → footer | "Schedule demo" in nav; logos; case studies; separate security.ocrolus.com; no status link | docs.ocrolus.com: left sidebar grouped Guides / API reference / Recipes / Release notes | Light, corporate |
| **Heron Data** (direct) | Hero "Underwriting automation for SMB finance" + "Book a demo" → "Trusted by 200+" logos → testimonial → stats → interactive flow → integrations grid → capabilities → testimonial grid → closing CTA | SOC 2 Type II + GDPR badges in footer; /security, /subprocessors, /disclosure; ~20 logos | No public docs/changelog | Light |
| **Inscribe** (adjacent) | Banner → hero + Book Demo → logo strip (12) → problem stats → testimonial → platform → use cases → customer stories → integrations → **security block (SOC 2, ISO 27001/42001, RBAC)** → CTA → FAQ → footer | Trust center, status.inscribe.ai, subprocessors | docs.inscribe.ai API reference | Light |
| **Stripe** | Hero → logo marquee → product bento → stats → enterprise accordion (metrics) → startups → testimonials → developer section → news → CTA | "Contact sales" in nav, hero, closing CTA, footer; status.stripe.com in footer | Docs: browse-by-product, quickstarts, language-tabbed samples | Light, gradient accents, dense |
| **Linear** | Hero → logos → 3 principles → feature blocks w/ UI mockups → **changelog teaser** → quotes → CTA (Get started / Contact sales) | Customer stories; Contact sales | Changelog: single column, date dividers, H2 per release, "Fixes" bullets by category, paginated | Dark, Inter, very tight typography |
| **Vercel** | Lead → how it works → products by group → customers → plans → FAQ | Compliance doc (SOC 2, ISO, HIPAA); SSO / audit logs listed | Changelog: date header, title, one paragraph, author, "Learn more" | Black/white, Geist |
| **Ramp** | Hero + email capture → logos → product cards → quiz → video → testimonials → grid → CTA | trust.ramp.com; "See a demo" | — | Light, bold, one accent |
| **Supabase** | Hero → products → APIs → differentiators (SOC 2 Type 2) → agent setup | SOC 2 stated in copy | Docs: top tabs + left sidebar + ⌘K search, install block with tabs. Changelog: title + `date · category · tags` | Dark, green accent |

**Patterns that keep coming up**
1. Hero: a one-line outcome headline, two CTAs (self-serve + demo/sales), and a product visual.
2. A customer logo strip directly under the hero, almost every time.
3. Proof backed by numbers: stats blocks and testimonials with named companies and metrics.
4. A dedicated security block or trust center with compliance badges, plus links to subprocessors, disclosure and status.
5. "Book a demo" / "Contact sales" in the nav and again in the closing CTA.
6. Closing CTA, then FAQ, then a dense multi-column footer with a status link.
7. Docs use a left grouped sidebar, a right on-page TOC, and language-tabbed code with copy buttons. Changelogs are a single-column, newest-first timeline with dated entries and category tags.

**What fits Ledger**
- Do now: dual CTA (Try demo + Contact sales), logo strip (placeholder), an **architecture/pipeline diagram** (Ledger's real differentiator, which the README already documents), a security section (facts + placeholder badges), FAQ, docs and changelog.
- Defer until real data exists: stats blocks, case studies, status page, trust center. Use labeled placeholders only.
- Theme: light, matching `design-system.md` (Mercury-style financial calm). Code blocks stay dark. That matches Stripe, Ramp and the direct competitors.

---

## Step 2 — The plan

### 1. Homepage

Order (★ = new):

1. **Nav**: Product, Docs, Changelog, Pricing, Security (anchor). Right side: `Contact sales` (ghost) + `Try the demo` (primary). Mobile: an accessible disclosure menu.
2. **Hero**
   - Eyebrow: "Document intelligence for lenders"
   - H1: **"Bank statements in. Underwriting decisions out."**
   - Sub: "Ledger extracts structured data from bank statements, tax returns and MCA documents, reconciles every balance, and computes 25+ risk indicators in a single API call."
   - CTAs: Try the demo / Contact sales
   - Visual: the real `curl` for `POST /parse/upload` + the existing `ParseCardStack`
3. ★ **Customer logo strip**: 6 dashed-border slots labeled "Customer logo — placeholder"
4. **Template coverage**: the marquee with the corrected 13 banks + "Generic parser for other institutions" (no "4,200+")
5. ★ **How Ledger works**: an accessible HTML/CSS architecture diagram of the 5 stages from the README (Quality gate → Extraction tiers → Classification → Parsers → Enrichment), with a one-line explanation per stage
6. **Capabilities** (FeaturesGrid): each feature checked against code before shipping. Unverified features are removed or flagged in Open questions.
7. **Developer experience** (HowItWorks): request tabs use the real endpoints (`/parse/upload`, `/parse`, `/jobs`). The response matches the `ParseResponse` shape.
8. **Auditable by design** (AccuracyMetrics): metric cards show `[Placeholder]` values with a visible "Placeholder — replace with measured data" note. The copy about the validation trace stays, because it's true: tier_logs, confidence and template match.
9. ★ **Security & compliance**
   - Facts: runs on AWS (Lambda, S3, SQS, DynamoDB), quality gate rejects bad inputs, field-level confidence + human-review queue, full extraction trace.
   - Badge slots: "SOC 2 Type II — placeholder", "Data retention policy — placeholder", "DPA — placeholder"
10. **Comparison table** (unchanged)
11. **Use cases** (copy unchanged)
12. ★ **Testimonial**: one labeled placeholder card
13. **Pricing**: tiers kept. "Guaranteed SLA" and "SOC 2 compliance docs" become placeholder-labeled. Institutional CTA → Contact sales (`mailto:` placeholder).
14. ★ **FAQ** (`<details>`), answered only from code facts:
    - What documents are supported?
    - My bank isn't listed?
    - Large files / async jobs?
    - How is low confidence handled?
    - Is there an SDK? ("Not yet — use the REST API")
15. **Final CTA**: replaces the fake `npm install` with the real curl line
16. **Footer**
    - Columns: Product, Developers, Company, Legal.
    - Only links that resolve are kept. Legal links are listed in Open questions.
    - "All systems operational" is replaced by a plain "Status" link only if a status page exists; otherwise it's removed.

### 2. Docs (`/docs/*`)

- **Layout** (`DocsLayout`): shared site Nav. A sticky left sidebar (`<nav aria-label="Docs">`), collapsing to a disclosure button under `lg`. Main content `max-w-3xl` with prose styles. A right "On this page" TOC at `xl`, built from h2/h3 ids. Prev/next links at the bottom.
- **Sidebar**
  - *Getting started*: Introduction, Quickstart, Authentication (placeholder: the API currently has no auth layer)
  - *Guides*: Parsing bank statements, Async jobs (large files), Confidence & quality gate, Human review queue, Enrichment metrics, Supported documents
  - *API reference*: generated, one page per OpenAPI tag (parse, jobs, classify, approval, enrich, review, templates, health)
- **Content source**
  - Guides: `src/marketing/docs/content/*.ts`, typed `DocPage { slug, title, group, blocks: Block[] }`. Block types are `p | h2 | h3 | code (tabs) | callout | table | list`, rendered by one `DocRenderer`. No dependency needed.
  - The content is rewritten from README sections. The "Supported documents" list is generated by hand from `app/parsers/bank/*`.
  - API reference: `make openapi` runs `python -c "from app.main import app; import json; print(json.dumps(app.openapi(), indent=2))" > frontend/src/marketing/docs/openapi.json`, which is committed.
  - `ApiReferencePage` renders method badge, path, summary, parameters/body table (resolving `$ref`s), response schema, and a curl example.

### 3. Changelog (`/changelog`)

- `src/marketing/changelog.ts`: `{ date, title, slug, tags: ('New'|'Improved'|'Fixed'|'Breaking')[], summary, items: string[] }[]`. Seeded from `git log` (43 commits) into about 6–8 user-facing entries: initial API, risk enrichment, new response model, bank templates, async S3 ingestion, configurable Gemini model, rename to Ledger.
- Layout: single column, newest first. The date sits in a left gutter on `md+` and inline on mobile. Each entry is an `<article>` with an H2 and an anchor permalink (`#slug`), tag pills, a summary and bullets. No pagination until there are more than 20 entries. RSS is an open question.

### 4. Design system (align marketing to `design-system.md`)

- **Tokens**: `src/marketing/index.css` maps the existing `--bg/--text-*/--border` names onto DS values (canvas `lch(98.94% .5 282)`, ink `#111827 / #374151 / #6B7280`, accent `#1f2937`, status `#2F7D4F / #B8860B / #A8321E`, LCH borders). Components keep working, and the palette matches `/app`.
- **Contrast**: body/secondary text must be ≥ 4.5:1. `#9CA3AF` (quaternary) is used only on non-text decoration. Marketing currently uses `#71717A` on code backgrounds; I'll check that and raise it if needed.
- **Type scale**: Inter with `cv11, ss01, ss03`, tabular numbers on metrics. JetBrains Mono for code and eyebrows.

  | Role | Size | Line height / tracking / weight |
  |---|---|---|
  | display | clamp(2.5rem, 5.5vw, 4.5rem) | 1.05 / -0.03em / 700 |
  | h2 | clamp(1.75rem, 3.5vw, 2.5rem) | 1.15 / -0.02em / 600 |
  | h3 | 1.25rem | 600 |
  | body-lg | 1.125rem | — |
  | body | 1rem | — |
  | small | .875rem | — |
  | eyebrow | .75rem | mono, uppercase, .1em tracking |
- **Spacing**: 4px grid. Section `py-20 md:py-28`. Container stays `max-w-[1440px]`. Docs prose `max-w-3xl`.
- **Radius**: cards 6px (`--ds-radius-2xl`), buttons 4px, matching DS restraint.
- **Components**
  - Add `ui/Placeholder`, `ui/Badge`, `ui/Callout`, `ui/Prose`, `LogoStrip`, `ArchitectureDiagram`, `SecuritySection`, `Testimonial`, `FAQ`, docs (`DocsLayout`, `DocsSidebar`, `DocsToc`, `DocRenderer`, `ApiOperation`), changelog (`ChangelogEntry`).
  - Change `Button`: it gets an internal-link variant via router `Link`, `focus-visible` ring, and `type="button"`. `CodeBlock`: ARIA tablist/tab roles and arrow-key navigation, plus raised muted-text contrast. `Nav`: `aria-expanded`/`aria-controls`, Escape to close, router links.
- **Accessibility, site-wide**: a skip link, landmarks (`header`, `main`, `nav`, `footer`), one h1 per page, global `:focus-visible` styles, `prefers-reduced-motion` stopping the marquee and smooth scroll, and per-route `document.title`.

### 5. Routing & file structure

```
frontend/
  index.html                          (marketing SPA entry, unchanged)
  vite.config.ts                      (+ preview-server /app rewrite; dev SPA fallback already default)
  docs/landing-page-plan.md           (this plan)
  src/marketing/
    main.tsx                          (BrowserRouter + <AppRoutes/>)
    routes.tsx                        (lazy routes: /, /docs, /docs/:slug, /docs/api/:tag, /changelog, *)
    layouts/SiteLayout.tsx            (skip link, Nav, <Outlet/>, Footer, scroll + hash handling, title)
    pages/HomePage.tsx                (replaces LandingPage.tsx)
    pages/ChangelogPage.tsx
    pages/NotFoundPage.tsx
    docs/DocsLayout.tsx, DocsSidebar.tsx, DocsToc.tsx, DocRenderer.tsx
    docs/DocPage.tsx, ApiReferencePage.tsx, ApiOperation.tsx, openapi.ts (types + $ref resolver)
    docs/nav.ts, docs/content/*.ts, docs/openapi.json
    changelog.ts
    components/…                      (new homepage sections + ui/*)
Makefile                              (+ `openapi` target)
```

- New dependency: `react-router` (approved).
- `/app` keeps its own entry and the `appFallback` rewrite.
- Hash links (`#pricing`) become `/#pricing` so they work from docs pages. `SiteLayout` scrolls to the hash after navigation.

### 6. Implementation order (each step builds and lints clean)

| # | Step | Files |
|---|---|---|
| 0 | Write plan doc | `frontend/docs/landing-page-plan.md` |
| 1 | **Fact fixes + placeholders** | `content.ts`, `TemplateCoverage.tsx`, `Footer.tsx`, `FinalCTA.tsx`, `Hero.tsx`, `AccuracyMetrics.tsx`, `Pricing.tsx`, new `ui/Placeholder.tsx` |
| 2 | **Design tokens + a11y base** | `marketing/index.css`, `ui/Button.tsx`, `ui/SectionHeader.tsx`, `ui/MetricCard.tsx`, `ui/CodeBlock.tsx`, `Nav.tsx`, `TemplateCoverage.tsx` (reduced motion) |
| 3 | **Router** | `package.json`, `main.tsx`, `routes.tsx`, `layouts/SiteLayout.tsx`, `pages/HomePage.tsx` (from `LandingPage.tsx`), `pages/NotFoundPage.tsx`, `Nav.tsx`, `Footer.tsx`, `ui/Button.tsx`, `vite.config.ts` |
| 4 | **New homepage sections + order** | `LogoStrip.tsx`, `ArchitectureDiagram.tsx`, `SecuritySection.tsx`, `Testimonial.tsx`, `FAQ.tsx`, `ui/Badge.tsx`, `HomePage.tsx`, `content.ts`, `Hero.tsx`, `FeaturesGrid.tsx` |
| 5 | **Changelog** | `changelog.ts`, `pages/ChangelogPage.tsx`, `components/ChangelogEntry.tsx`, `routes.tsx` |
| 6 | **Docs shell + guides** | `docs/DocsLayout.tsx`, `DocsSidebar.tsx`, `DocsToc.tsx`, `DocRenderer.tsx`, `DocPage.tsx`, `nav.ts`, `content/*.ts`, `ui/Callout.tsx`, `routes.tsx` |
| 7 | **API reference** | `Makefile`, `docs/openapi.json`, `docs/openapi.ts`, `ApiReferencePage.tsx`, `ApiOperation.tsx`, `docs/nav.ts` |
| 8 | **QA pass** | fixes only |

### 7. Open questions for you

1. **Customer logos and testimonials.** Are there real, approved ones to show? Until then the placeholder slots stay.
2. **Compliance.** What is the actual status of SOC 2, a DPA, data retention and encryption at rest? Do you have a subprocessor list?
3. **Metrics.** Is there a measured accuracy or latency benchmark (dataset, date) to replace the placeholders?
4. **Pricing.** Are Free/100 parses, $0.10 per parse and the Institutional tier real offers? Is there an SLA figure?
5. **Contact sales.** Which destination: an email, a Calendly link or a form?
6. **Domain and auth.** Is `api.ledger.yieldstream.io` the real host? Is API-key auth planned? The current API has none, so the docs' Authentication page is a placeholder.
7. **Status page.** Is there an existing one, or should the link be removed?
8. **Legal pages** (Terms, Privacy, Security, DPA). Do these exist anywhere?
9. **Hosting.** Where will the marketing site be deployed? Deep links like `/docs/*` need an SPA rewrite to `index.html`, and `/app/*` to `app.html`.
10. **Blog and About.** Remove them from nav and footer for now? The plan removes them.
11. **Changelog RSS.** Wanted?

---

## Verification

- `npm run build` (tsc + vite) and `npm run lint` pass after every step.
- `npm run dev`, then visit `/`, `/#pricing`, `/docs`, `/docs/quickstart`, `/docs/api/parse`, `/changelog`, an unknown route (should show a 404 page), and `/app`, which must be unchanged. Refreshing on deep links must work, and the same in `npm run preview`.
- Keyboard: Tab through the skip link, nav, mobile menu (Esc closes), code tabs (arrow keys), FAQ, docs sidebar. Focus must stay visible.
- Contrast: check the token pairs (ink on canvas, muted text on code bg) for ≥ 4.5:1 with a quick script.
- Responsive: check layouts at 375, 768, 1280 and 1440, using the browser tool for screenshots if available.
- Grep check: no remaining `99.2`, `4,200`, `npm install @yieldstream`, `/v1/parse`, `Citi`, `All systems operational` outside placeholder-labeled spots.

---

## Implementation status (2026-12-05)

Steps 0–8 are implemented. `npm run build` and `npm run lint` are clean.

**Verified:**
- Every route returns the correct entry in both `vite` and `vite preview`, including deep-link refreshes. `/app/*` still serves `app.html`.
- Headless Chrome renders `/`, `/docs/*`, `/docs/api/*`, `/changelog`, `/contact` and the 404 page. Each has one `h1` and a correct `document.title`.
- No horizontal overflow at 375 px or 1440 px.
- Keyboard:
  - Skip link moves focus to `<main>`.
  - Tab order is logical.
  - Code tabs respond to Arrow and Home/End keys.
  - The mobile menu opens with Enter and closes with Escape, returning focus to the toggle.
- Contrast: every text token pair is ≥ 4.5:1, and the focus ring is ≥ 3:1.

**Corrections found while checking copy against the code:**
- PII redaction ("Privacy Shield") and multi-file stitching are not implemented. They were removed from features, the comparison table and pricing.
- The review queue is fed only by **failed balance reconciliation**. Low confidence (< 0.6) only sets `needs_human_review`. The queue is **in-memory per API instance**, so it isn't durable on Lambda.
- The quality gate has no explicit skew check. It measures sharpness, contrast, DPI, dark-pixel ratio and corner coverage. The README says "skew".
- The real template IDs are `chase`, `bofa`, `wells_fargo`, and so on, not `chase_checking_v3`.
- `index.html` `og:description` claimed "99.2% accuracy". This has been fixed.
- The local `node_modules/lucide-react` was missing its `.d.ts`, so `tsc` failed even on untouched app files. It has been reinstalled from the lockfile.

**Additional open questions:**
12. Social links to `github.com/yieldstream` and `x.com/yieldstream` were removed because they're unverified (the repo org is `YieldStream-ai`). Should they come back?
13. FastAPI serves Swagger at `/docs`. If the API and the marketing site ever share an origin, one of them needs a different path.
14. Should the review queue be made durable (for example in DynamoDB) before it's marketed as a feature?
