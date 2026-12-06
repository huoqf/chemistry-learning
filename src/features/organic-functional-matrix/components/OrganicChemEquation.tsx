import React from 'react'
import { AdaptiveFormula } from '@/components/UI'
import { parseEquationSteps, formatChemLatexToUpright } from '../utils/equationFormat'

interface OrganicChemEquationProps {
  equation?: string
  className?: string
  /** 是否突出显示核心重点方程式 */
  highlight?: boolean
  /** 反应类型或标题标签（如：完全碱性水解、特征氧化显色） */
  label?: string
}

/**
 * 有机化学方程式自适应排版组件
 * - 复用 AdaptiveFormula 原生 flex-wrap 自动折行与标准字号，绝不缩小截断或引入滚动条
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
    <div className={`w-full max-w-full space-y-1.5 select-text ${className}`}>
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

          {/* 渲染区域：复用 AdaptiveFormula 标准字号自适应换行，零截断零滚动条 */}
          <div className="min-w-0 max-w-full py-0.5">
            <AdaptiveFormula formula={formatChemLatexToUpright(step.cleanFormula)} />
          </div>
        </div>
      ))}
    </div>
  )
}
