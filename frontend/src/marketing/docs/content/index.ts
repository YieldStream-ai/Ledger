import type { DocPage } from '../types'
import { introduction, quickstart, authentication } from './gettingStarted'
import {
  parsingBankStatements,
  asyncJobs,
  confidenceAndQuality,
  reviewQueue,
  enrichment,
  supportedDocuments,
} from './guides'

export const guideGroups: { title: string; pages: DocPage[] }[] = [
  { title: 'Getting started', pages: [introduction, quickstart, authentication] },
  {
    title: 'Guides',
    pages: [parsingBankStatements, asyncJobs, confidenceAndQuality, reviewQueue, enrichment, supportedDocuments],
  },
]

export const docPages: Record<string, DocPage> = Object.fromEntries(
  guideGroups.flatMap((g) => g.pages).map((p) => [p.slug, p]),
)
