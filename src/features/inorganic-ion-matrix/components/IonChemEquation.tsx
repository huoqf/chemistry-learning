import React from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { parseEquationSteps, formatLatexForWrap } from '../utils/equationLatex'

interface IonChemEquationProps {
  equation?: string
  className?: string
  /** 是否突出显示（如重要必背方程式背景加深） */
  highlight?: boolean
  /** 紧凑模式（用于矩阵底栏单行/紧凑展示） */
  compact?: boolean
}

/**
 * 单个方程式 KaTeX 渲染节点
 */
const SingleStepKatex: React.FC<{ formula: string; compact?: boolean }> = ({
  formula,
  compact = false,
}) => {
  const containerRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el || !formula) return

    const latex = formatLatexForWrap(formula)
    try {
      katex.render(latex, el, {
        throwOnError: false,
        displayMode: false,
      })
    } catch {
      el.textContent = formula
    }
  }, [formula])

  return (
    <span
      ref={containerRef}
      className={`inline-block align-middle select-text leading-normal max-w-full ${
        compact ? 'text-xs' : 'text-sm'
      }`}
    />
  )
}

/**
 * 高中化学方程式自适应渲染组件
 * - 规范正体渲染化学式元素符号（\mathrm{}）
 * - 分步展示（①、②）与现象注释 Badge 分离
 * - 自动在反应符号处等号对齐折行，绝不暴露原始 LaTeX 源码
 */
export const IonChemEquation: React.FC<IonChemEquationProps> = ({
  equation,
  className = '',
  highlight = false,
  compact = false,
}) => {
  if (!equation) return null

  const steps = parseEquationSteps(equation)

  return (
    <div
      className={`w-full max-w-full ${compact ? 'space-y-1' : 'space-y-1.5'} overflow-hidden select-text ${className}`}
    >
      {steps.map((step, idx) => (
        <div
          key={idx}
          className={`flex flex-col gap-1 ${compact ? 'px-2 py-1' : 'p-2'} rounded-lg border transition-colors ${
            highlight
              ? 'bg-indigo-50/80 border-indigo-200/90 text-indigo-950'
              : 'bg-white border-slate-200/90 text-slate-900 shadow-2xs'
          }`}
        >
          <div className="flex items-start justify-between gap-1.5 flex-wrap">
            <div className="flex items-start gap-1 flex-1 min-w-0">
              {steps.length > 1 && (
                <span className="text-xs font-bold text-blue-700 mt-0.5 shrink-0">
                  {idx === 0 ? '①' : idx === 1 ? '②' : `(${idx + 1})`}
                </span>
              )}
              <div className="overflow-hidden max-w-full break-words">
                {step.isPlainDescription ? (
                  <span className="text-xs font-semibold text-slate-800 leading-relaxed">
                    {step.cleanFormula}
                  </span>
                ) : (
                  <SingleStepKatex formula={step.cleanFormula} compact={compact} />
                )}
              </div>
            </div>

            {step.noteBadge && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200 shrink-0 self-start">
                {step.noteBadge}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
