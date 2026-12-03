import React from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { parseEquationSteps, prepareEquationLatex } from '../utils/equationFormat'

interface OrganicChemEquationProps {
  equation?: string
  className?: string
  /** 是否突出显示核心重点方程式 */
  highlight?: boolean
  /** 反应类型或标题标签（如：完全碱性水解、特征氧化显色） */
  label?: string
}

/**
 * 单个方程式 KaTeX 节点（采用 displayMode: false 配合 aligned，100% 杜绝水平滚动条）
 */
const SingleStepKatex: React.FC<{ formula: string }> = ({ formula }) => {
  const containerRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el || !formula) return

    const latex = prepareEquationLatex(formula)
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
      className="inline-block align-middle select-text text-xs sm:text-[13px] leading-relaxed max-w-full"
    />
  )
}

/**
 * 有机化学方程式自适应排版组件
 */
export const OrganicChemEquation: React.FC<OrganicChemEquationProps> = ({
  equation,
  className = '',
  highlight = false,
  label,
}) => {
  if (!equation) return null

  const steps = parseEquationSteps(equation)

  return (
    <div className={`w-full max-w-full space-y-1.5 overflow-hidden select-text ${className}`}>
      {steps.map((step, idx) => (
        <div
          key={idx}
          className={`flex flex-col gap-1 p-2 rounded-lg border transition-colors ${
            highlight
              ? 'bg-indigo-50/70 border-indigo-200/80 text-indigo-950'
              : 'bg-white border-slate-200/80 text-slate-900 shadow-2xs'
          }`}
        >
          {/* 标签栏（分步序号/名称/现象Badge） */}
          <div className="flex items-center justify-between gap-1.5 flex-wrap">
            <div className="flex items-center gap-1.5">
              {steps.length > 1 && (
                <span className="text-xs font-bold text-indigo-600">
                  {idx === 0 ? '①' : idx === 1 ? '②' : `(${idx + 1})`}
                </span>
              )}
              {label && (
                <span className="text-[11px] font-semibold text-slate-500">
                  {label}
                </span>
              )}
            </div>

            {step.phenomenonBadge && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                {step.phenomenonBadge}
              </span>
            )}
          </div>

          {/* 渲染区域：无水平滚动条，自动科学换行 */}
          <div className="overflow-hidden max-w-full break-words py-0.5">
            <SingleStepKatex formula={step.cleanFormula} />
          </div>
        </div>
      ))}
    </div>
  )
}
