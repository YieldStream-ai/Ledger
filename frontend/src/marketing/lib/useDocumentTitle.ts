import { useEffect } from 'react'

const SUFFIX = 'Ledger — Document Intelligence API by YieldStream'

/** Sets document.title per route; pass undefined for the default home title. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Ledger` : SUFFIX
  }, [title])
}
