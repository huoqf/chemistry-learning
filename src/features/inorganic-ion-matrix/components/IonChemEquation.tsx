import React from 'react'
import { AdaptiveFormula } from '@/components/UI'
import { parseEquationSteps, toChemistryUprightLatex } from '../utils/equationLatex'

interface IonChemEquationProps {
  equation?: string
  className?: string
  /** 是否突出显示（如重要必背方程式背景加深） */
  highlight?: boolean
  /** 紧凑模式（用于矩阵底栏单行/紧凑展示） */
  compact?: boolean
}

/**
 * 高中化学方程式自适应渲染组件
 * - 规范正体渲染化学式元素符号（\mathrm{}）
 * - 分步展示（①、②）与现象注释 Badge 分离
 * - 复用 AdaptiveFormula 原生 flex-wrap 自动折行，绝不静默截断或出现滚动条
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
      className={`w-full max-w-full ${compact ? 'space-y-1' : 'space-y-1.5'} select-text ${className}`}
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
              <div className="min-w-0 flex-1 max-w-full break-words">
                {step.isPlainDescription ? (
                  <span className="text-xs font-semibold text-slate-800 leading-relaxed">
                    {step.cleanFormula}
                  </span>
                ) : (
                  <AdaptiveFormula
                    formula={toChemistryUprightLatex(step.cleanFormula)}
                    className={compact ? 'text-xs' : 'text-sm'}
                  />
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
