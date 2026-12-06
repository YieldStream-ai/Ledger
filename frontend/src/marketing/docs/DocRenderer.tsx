import { CodeBlock } from '../components/ui/CodeBlock'
import { Callout } from '../components/ui/Callout'
import { RichText } from '../components/ui/RichText'
import type { Block } from './types'

export function DocRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'p':
            return (
              <p key={i}>
                <RichText text={block.text} />
              </p>
            )
          case 'h2':
            return (
              <h2 key={i} id={block.id} className="scroll-mt-24">
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} id={block.id} className="scroll-mt-24">
                {block.text}
              </h3>
            )
          case 'list': {
            const List = block.ordered ? 'ol' : 'ul'
            return (
              <List key={i}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </List>
            )
          }
          case 'code':
            return (
              <div key={i} className="my-6">
                {'tabs' in block ? (
                  <CodeBlock tabs={block.tabs} />
                ) : (
                  <CodeBlock code={block.code} language={block.language} title={block.title} />
                )}
              </div>
            )
          case 'callout':
            return (
              <Callout key={i} tone={block.tone} title={block.title}>
                <RichText text={block.text} />
              </Callout>
            )
          case 'table':
            return (
              <div key={i} className="relative my-6 overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)]" tabIndex={0}>
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--surface-sunken)]">
                    <tr>
                      {block.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-2.5 font-medium text-[var(--text-primary)]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-[var(--border)] align-top">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-2.5 text-[var(--text-secondary)]">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}
