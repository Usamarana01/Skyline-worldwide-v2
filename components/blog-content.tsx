import { Fragment, type ReactNode } from 'react'
import type { BlogBlock } from '@/lib/blog'

// Turns [label](/path) in post text into links. Everything else stays plain text.
export function richText(text: string): ReactNode {
  const parts: ReactNode[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const [, label, href] = match
    const external = href.startsWith('http')
    parts.push(
      <a key={`${href}-${match.index}`} href={href} {...(external ? { rel: 'noopener', target: '_blank' } : {})}>
        {label}
      </a>,
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)
}

export function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'p':
            return <p key={i}>{richText(block.text)}</p>
          case 'h2':
            return (
              <h2 key={i} id={block.id}>
                {block.text}
              </h2>
            )
          case 'h3':
            return <h3 key={i}>{block.text}</h3>
          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{richText(item)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {block.items.map((item) => (
                  <li key={item}>{richText(item)}</li>
                ))}
              </ol>
            )
          case 'table':
            return (
              <div className="blog-table-wrapper" key={i}>
                <table className="blog-table">
                  {block.caption && <caption>{block.caption}</caption>}
                  <thead>
                    <tr>
                      {block.head.map((cell, c) => (
                        <th key={c} scope="col">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={c}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'note':
            return (
              <aside className="blog-note" key={i}>
                <strong>{block.title}</strong>
                <p>{richText(block.text)}</p>
              </aside>
            )
        }
      })}
    </>
  )
}
