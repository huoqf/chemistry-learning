/**
 * @file src/features/gaokaoFinale/shared/FinaleChemText.tsx
 * @description 离线 KaTeX 混排渲染（行间/行内公式 + 粗体 + 行内代码），适配浅色学术主题。
 */

import { Fragment } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface FinaleChemTextProps {
  readonly text: string
  readonly className?: string
  readonly inline?: boolean
}

type Token =
  | { kind: 'display'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'text'; value: string }

const TOKEN_PATTERN =
  /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$|\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g

const INLINE_TOKEN_PATTERN = /(\$(?!\$)[^$\n]+?\$|`[^`\n]+?`)/g

function tokenize(raw: string): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0

  for (const match of raw.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      tokens.push({ kind: 'text', value: raw.slice(lastIndex, start) })
    }
    const segment = match[0]
    if (segment.startsWith('$$') && segment.endsWith('$$')) {
      tokens.push({ kind: 'display', value: segment.slice(2, -2) })
    } else if (segment.startsWith('$') && segment.endsWith('$')) {
      tokens.push({ kind: 'inline', value: segment.slice(1, -1) })
    } else if (segment.startsWith('**') && segment.endsWith('**')) {
      tokens.push({ kind: 'bold', value: segment.slice(2, -2) })
    } else if (segment.startsWith('`') && segment.endsWith('`')) {
      tokens.push({ kind: 'code', value: segment.slice(1, -1) })
    } else {
      tokens.push({ kind: 'text', value: segment })
    }
    lastIndex = start + segment.length
  }

  if (lastIndex < raw.length) {
    tokens.push({ kind: 'text', value: raw.slice(lastIndex) })
  }
  return tokens
}

function renderKatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    })
  } catch {
    return expr
  }
}

function renderInlineContent(raw: string) {
  const parts: Array<
    { kind: 'inline'; value: string } | { kind: 'code'; value: string } | { kind: 'text'; value: string }
  > = []
  let lastIndex = 0

  for (const match of raw.matchAll(INLINE_TOKEN_PATTERN)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      parts.push({ kind: 'text', value: raw.slice(lastIndex, start) })
    }
    const segment = match[0]
    if (segment.startsWith('$') && segment.endsWith('$')) {
      parts.push({ kind: 'inline', value: segment.slice(1, -1) })
    } else if (segment.startsWith('`') && segment.endsWith('`')) {
      parts.push({ kind: 'code', value: segment.slice(1, -1) })
    } else {
      parts.push({ kind: 'text', value: segment })
    }
    lastIndex = start + segment.length
  }

  if (lastIndex < raw.length) {
    parts.push({ kind: 'text', value: raw.slice(lastIndex) })
  }

  return parts.map((part, idx) => {
    if (part.kind === 'inline') {
      return (
        <span
          key={idx}
          className="inline-block align-baseline mx-[2px]"
          dangerouslySetInnerHTML={{
            __html: renderKatex(part.value, false),
          }}
        />
      )
    }
    if (part.kind === 'code') {
      return (
        <code
          key={idx}
          className="rounded bg-neutral-100 px-1.5 py-0.5 text-[0.9em] text-indigo-700 border border-neutral-200"
        >
          {part.value}
        </code>
      )
    }
    return <Fragment key={idx}>{part.value}</Fragment>
  })
}

function renderTokens(tokens: readonly Token[]) {
  return tokens.map((tok, tokIdx) => {
    if (tok.kind === 'display') {
      return (
        <span
          key={tokIdx}
          className="block my-3 overflow-x-auto"
          dangerouslySetInnerHTML={{
            __html: renderKatex(tok.value, true),
          }}
        />
      )
    }
    if (tok.kind === 'inline') {
      return (
        <span
          key={tokIdx}
          className="inline-block align-baseline mx-[2px]"
          dangerouslySetInnerHTML={{
            __html: renderKatex(tok.value, false),
          }}
        />
      )
    }
    if (tok.kind === 'bold') {
      return (
        <strong key={tokIdx} className="font-semibold text-neutral-900">
          {renderInlineContent(tok.value)}
        </strong>
      )
    }
    if (tok.kind === 'code') {
      return (
        <code
          key={tokIdx}
          className="rounded bg-neutral-100 px-1.5 py-0.5 text-[0.9em] text-indigo-700 border border-neutral-200"
        >
          {tok.value}
        </code>
      )
    }
    return <Fragment key={tokIdx}>{tok.value}</Fragment>
  })
}

const TABLE_SEP_PATTERN = /^\|\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|$/

type Block =
  | { kind: 'spacer' }
  | { kind: 'paragraph'; line: string }
  | { kind: 'table'; headers: readonly string[]; rows: readonly (readonly string[])[] }

function splitTableCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim())
}

function parseBlocks(text: string): Block[] {
  const lines = text.split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (
      i + 1 < lines.length &&
      trimmed.startsWith('|') &&
      trimmed.endsWith('|') &&
      TABLE_SEP_PATTERN.test(lines[i + 1].trim())
    ) {
      const headers = splitTableCells(trimmed)
      i += 2
      const rows: string[][] = []
      while (i < lines.length) {
        const rowTrimmed = lines[i].trim()
        if (!rowTrimmed.startsWith('|') || !rowTrimmed.endsWith('|')) break
        rows.push(splitTableCells(rowTrimmed))
        i += 1
      }
      blocks.push({ kind: 'table', headers, rows })
      continue
    }

    if (trimmed === '') {
      blocks.push({ kind: 'spacer' })
    } else {
      blocks.push({ kind: 'paragraph', line })
    }
    i += 1
  }

  return blocks
}

export function FinaleChemText({
  text,
  className,
  inline = false,
}: FinaleChemTextProps) {
  if (inline) {
    return <span className={className}>{renderTokens(tokenize(text))}</span>
  }

  const blocks = parseBlocks(text)

  return (
    <div className={className}>
      {blocks.map((block, blockIdx) => {
        if (block.kind === 'spacer') {
          return <div key={blockIdx} className="h-2" />
        }
        if (block.kind === 'table') {
          return (
            <div key={blockIdx} className="my-3 overflow-x-auto">
              <table className="w-full border-collapse rounded-lg border border-neutral-300 text-left text-[length:var(--finale-body-size)]">
                <thead className="bg-neutral-100/90 font-semibold text-neutral-800">
                  <tr>
                    {block.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="border border-neutral-300 px-3 py-2 align-middle whitespace-nowrap"
                      >
                        {renderTokens(tokenize(header))}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 bg-white">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="border border-neutral-200 px-3 py-2 align-top leading-relaxed"
                        >
                          {renderTokens(tokenize(cell))}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        return (
          <p key={blockIdx} className="leading-relaxed">
            {renderTokens(tokenize(block.line))}
          </p>
        )
      })}
    </div>
  )
}
