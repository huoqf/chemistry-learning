import React, { useMemo } from 'react'
import { KatexFormula } from './KatexFormula'
import { tokenizeFormulaForFlexWrap } from '@/utils/chemicalEquationFormatter'

export interface AdaptiveFormulaProps {
  /** 要渲染的 LaTeX 数学或化学方程式 */
  formula: string
  /** 附加样式类 */
  className?: string
  /** 是否对包含分式/条件箭头的原子块自动使用 \displaystyle 保持标准清晰字号（默认 true） */
  displayFraction?: boolean
  /** 折行后各行的水平对齐方式（默认 'left'） */
  align?: 'left' | 'center'
}

const DISPLAY_STYLE_TRIGGER_RE = /\\(?:frac|dfrac|sum|int|xrightarrow|xrightleftharpoons|xlongequal|xRightarrow)/

/**
 * AdaptiveFormula — 自适应零滚动化学方程式与推导式渲染组件
 *
 * - 将公式按顶层逻辑锚点（`=`、`+`、反应箭头、`\quad`）切分为不可分割的 `whitespace-nowrap` 原子块；
 * - 借助浏览器原生 `flex-wrap` 自动在合适位置折行，既不缩小字体也不产生横向滚动条；
 * - 对分式与带条件箭头自动保留 `\displaystyle`，保证高中化学阅读清晰度。
 */
export const AdaptiveFormula: React.FC<AdaptiveFormulaProps> = ({
  formula,
  className = '',
  displayFraction = true,
  align = 'left',
}) => {
  const rows = useMemo(() => tokenizeFormulaForFlexWrap(formula), [formula])

  if (!formula || rows.length === 0) return null

  return (
    <div
      className={`katex-wrap w-full max-w-full min-w-0 select-text text-sm leading-relaxed flex flex-col gap-1 ${className}`}
    >
      {rows.map((row, rowIdx) => (
        <div
          key={`row-${rowIdx}`}
          className={`flex flex-wrap items-center gap-x-1 gap-y-1 min-w-0 max-w-full ${
            align === 'center' ? 'justify-center' : ''
          } ${row.indent ? 'pl-3' : ''}`}
        >
          {row.tokens.map((token, tokIdx) => {
            const needsDisplayStyle =
              displayFraction && DISPLAY_STYLE_TRIGGER_RE.test(token) && !token.startsWith('\\displaystyle')
            const renderedToken = needsDisplayStyle ? `\\displaystyle ${token}` : token

            return (
              <KatexFormula
                key={`tok-${rowIdx}-${tokIdx}`}
                formula={renderedToken}
                mode="inline"
                bare
                className="!mx-0 !my-0 whitespace-nowrap"
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
