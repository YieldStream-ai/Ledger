import { useId, useRef, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { clsx } from 'clsx'
import { highlight } from '../../lib/highlight'

export interface CodeTab {
  label: string
  language: string
  code: string
}

interface CodeBlockProps {
  tabs?: CodeTab[]
  code?: string
  language?: string
  /** Shown in the header when there are no tabs (e.g. "Request", a filename). */
  title?: string
  className?: string
}

export function CodeBlock({ tabs, code, language, title, className }: CodeBlockProps) {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  const activeCode = tabs ? tabs[activeTab].code : code || ''
  const activeLang = tabs ? tabs[activeTab].language : language || ''
  const hasTabs = !!tabs && tabs.length > 1

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable (e.g. insecure context) — fail quietly */
    }
  }

  // WAI-ARIA tabs pattern: arrow keys move between tabs, Home/End jump.
  const onTabKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (!tabs) return
    const last = tabs.length - 1
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActiveTab(next)
    tabRefs.current[next]?.focus()
  }

  const copyButton = (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-auto flex items-center gap-1 rounded px-2 py-1 text-xs text-[var(--code-muted)] transition-colors hover:text-white"
      aria-label={copied ? 'Copied to clipboard' : 'Copy code'}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )

  const headerLabel = tabs && tabs.length === 1 ? tabs[0].label : title

  return (
    <div className={clsx('overflow-hidden rounded-[var(--radius-md)] bg-[var(--code-bg)]', className)}>
      <div className="flex min-h-10 items-center border-b border-[var(--code-border)] px-3">
        {hasTabs ? (
          <div role="tablist" aria-label="Code language" className="flex items-center">
            {tabs!.map((tab, i) => (
              <button
                key={tab.label}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={i === activeTab}
                aria-controls={`${baseId}-panel`}
                tabIndex={i === activeTab ? 0 : -1}
                onClick={() => setActiveTab(i)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={clsx(
                  '-mb-px border-b px-3 py-2.5 text-xs font-medium transition-colors',
                  i === activeTab
                    ? 'border-white/70 text-white'
                    : 'border-transparent text-[var(--code-muted)] hover:text-white',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          headerLabel && (
            <span className="px-1 font-[var(--font-mono)] text-xs text-[var(--code-muted)]">{headerLabel}</span>
          )
        )}
        {copyButton}
      </div>

      <div
        id={`${baseId}-panel`}
        role={hasTabs ? 'tabpanel' : undefined}
        aria-labelledby={hasTabs ? `${baseId}-tab-${activeTab}` : undefined}
        tabIndex={0}
        className="overflow-x-auto p-4"
      >
        <pre className="font-[var(--font-mono)] text-[13px] leading-relaxed">
          <code className={clsx('block', `language-${activeLang}`)}>{highlight(activeCode, activeLang)}</code>
        </pre>
      </div>
    </div>
  )
}
