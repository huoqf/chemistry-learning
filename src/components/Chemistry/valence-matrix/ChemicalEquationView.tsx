import React, { useMemo } from 'react'
import { ChemicalFormula } from '@/components/UI'

interface ChemicalEquationViewProps {
  equation: string
  className?: string
}

type EquationToken =
  | { id: string; kind: 'formula'; text: string }
  | { id: string; kind: 'operator'; text: string }
  | { id: string; kind: 'reaction'; symbol: string; condition?: string }

/**
 * 词法切分单条化学方程式：
 * - 优先识别 `=条件=`、`⇌条件⇌`、`⇌(条件)`，保留为单个整体反应连接符
 * - 仅在两侧或一侧存在空白（或明确箭头）时拆分 `+`/`=`/`-`/`→`/`⇌`，绝不切分 `CH₂=CH₂` 中的碳碳双键 `=`
 */
function tokenizeSingleEquation(singleEq: string, lineIndex: number): EquationToken[] {
  const tokens: EquationToken[] = []
  // 匹配顺序：
  // 1) 带前后空白的 =条件= 或 ⇌条件⇌ 或 ⇌(条件)（条件不含 +/空白，彻底防止 R-CH=CH₂ 左双键误配对）
  // 2) 独立反应运算符（两侧有空白的 + / ＋ / = / - / ➔ / → / ⇌，或任意 ➔ / → / ⇌）
  const pattern =
    /(\s+=([^=\s+]{1,24})=\s+|\s+⇌([^⇌\s+]{1,24})⇌\s+|\s*⇌\(([^)]+)\)\s*|\s+[+＋=➔→⇌-]\s+|(?:\s*)[➔→⇌](?:\s*))/g

  let lastIndex = 0
  let segIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(singleEq)) !== null) {
    if (match.index > lastIndex) {
      const formulaText = singleEq.slice(lastIndex, match.index).trim()
      if (formulaText) {
        tokens.push({ id: `${lineIndex}-f-${segIndex++}`, kind: 'formula', text: formulaText })
      }
    }

    const full = match[0]
    const eqCond = match[2]
    const revCond = match[3] || match[4]

    if (eqCond !== undefined) {
      const normalizedCond = eqCond.trim().replace(/△/g, 'Δ')
      tokens.push({
        id: `${lineIndex}-r-${segIndex++}`,
        kind: 'reaction',
        symbol: '=',
        condition: normalizedCond,
      })
    } else if (revCond !== undefined) {
      const normalizedCond = revCond.trim().replace(/△/g, 'Δ')
      tokens.push({
        id: `${lineIndex}-r-${segIndex++}`,
        kind: 'reaction',
        symbol: '⇌',
        condition: normalizedCond,
      })
    } else {
      const op = full.trim()
      if (op === '=' || op === '⇌' || op === '→' || op === '➔') {
        tokens.push({ id: `${lineIndex}-r-${segIndex++}`, kind: 'reaction', symbol: op })
      } else {
        tokens.push({ id: `${lineIndex}-op-${segIndex++}`, kind: 'operator', text: op })
      }
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < singleEq.length) {
    const tail = singleEq.slice(lastIndex).trim()
    if (tail) {
      tokens.push({ id: `${lineIndex}-f-${segIndex++}`, kind: 'formula', text: tail })
    }
  }

  return tokens
}

/**
 * ChemicalEquationView — 符合高中化学排版习惯的化学方程式自动换行组件
 *
 * 核心排版规则：
 * 1. 项内不可分割：每个微粒/物质（如 2Fe²⁺、Cr₂O₇²⁻、[Al(OH)₄]⁻、CH₂=CH₂）保持 inline-block whitespace-nowrap，绝对不在分子式或双键内部腰斩；
 * 2. 符号断行锚点：在反应连接符（+、=、➔、→、⇌ 等）处允许自然换行；
 * 3. 反应条件上方标注：=高温=、=Δ=、⇌V₂O₅/450℃⇌ 等规范排版为条件在反应号正上方，整体不可拆断；
 * 4. 多步方程式分行：以 `;` 分隔的多步反应逐行清晰展示。
 */
export const ChemicalEquationView: React.FC<ChemicalEquationViewProps> = ({
  equation,
  className = '',
}) => {
  const parsedLines = useMemo(() => {
    if (!equation) return []
    return equation
      .split(/\s*[;；]\s*/)
      .map(line => line.trim())
      .filter(Boolean)
      .map((line, idx) => ({
        id: `eq-line-${idx}`,
        tokens: tokenizeSingleEquation(line, idx),
      }))
  }, [equation])

  if (!equation || parsedLines.length === 0) return null

  return (
    <div className={`flex flex-col gap-1.5 text-sm text-slate-900 leading-normal select-text ${className}`}>
      {parsedLines.map(line => (
        <div key={line.id} className="flex flex-wrap items-center gap-x-1 gap-y-1">
          {line.tokens.map(seg => {
            if (seg.kind === 'operator') {
              return (
                <span
                  key={seg.id}
                  className="inline-block px-0.5 text-slate-500 font-bold shrink-0 text-sm"
                >
                  {seg.text}
                </span>
              )
            }
            if (seg.kind === 'reaction') {
              if (seg.condition) {
                return (
                  <span
                    key={seg.id}
                    className="inline-flex flex-col items-center justify-center px-1.5 whitespace-nowrap shrink-0 leading-none"
                  >
                    <span className="text-xs font-medium text-indigo-700 leading-tight">
                      <ChemicalFormula formula={seg.condition} />
                    </span>
                    <span className="text-sm font-bold text-slate-600 -mt-0.5 leading-none">
                      {seg.symbol === '=' ? '══' : seg.symbol}
                    </span>
                  </span>
                )
              }
              return (
                <span
                  key={seg.id}
                  className="inline-block px-0.5 text-slate-500 font-bold shrink-0 text-sm"
                >
                  {seg.symbol}
                </span>
              )
            }
            return (
              <span
                key={seg.id}
                className="inline-block whitespace-nowrap font-medium"
              >
                <ChemicalFormula formula={seg.text} />
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}
