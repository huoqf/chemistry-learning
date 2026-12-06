/**
 * src/features/titration-balance/components/TitrationRightPanel.tsx
 * 滴定突跃与离子浓度排序解题工具 - 右屏展示 UI Component (规范 KaTeX 表达式渲染)
 */

import { Sparkles, Droplets } from 'lucide-react'
import type { TitrationChemistryResult } from '../types'
import type { GaokaoModelNode } from '@/data/gaokaoModels'
import {
  AdaptiveFormula,
  FormulaSection,
  KatexFormula,
  RelatedKnowledgeSection,
  WarningSection,
} from '@/components/UI'

export interface TitrationRightPanelProps {
  chemistry: TitrationChemistryResult
  model: GaokaoModelNode | undefined
}

export function TitrationRightPanel({ chemistry, model }: TitrationRightPanelProps) {
  return (
    <div className="flex flex-col gap-3 p-4 w-full bg-white font-sans text-slate-900 border-l border-slate-200">
      {/* 1. 实时离子浓度排序与微粒对比 */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col gap-2.5 shadow-2xs">
        <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          当前节点离子浓度大小排序 (高考核心)
        </h4>

        {/* 自适应折行渲染离子浓度排序，无水平溢出裁切 */}
        <div className="p-2.5 bg-indigo-50/80 border border-indigo-200 rounded-lg text-indigo-950 flex justify-center items-center">
          <AdaptiveFormula formula={chemistry.concOrderingLatex} align="center" />
        </div>

        <p className="text-[11px] text-slate-600 leading-relaxed bg-white p-2 rounded border border-slate-100">
          <strong className="text-slate-800">解题推导：</strong>
          {chemistry.orderingExplanation}
        </p>

        {/* 各微粒浓度柱状对比 */}
        <div className="flex flex-col gap-1.5 mt-1">
          <span className="text-[11px] font-bold text-slate-700">微粒定量数值对比 (mol/L)：</span>
          {chemistry.ionConcs.map((ion) => {
            const maxConc = Math.max(...chemistry.ionConcs.map((i) => i.conc), 1e-4)
            const percent = Math.min(100, Math.max(3, (ion.conc / maxConc) * 100))
            return (
              <div key={ion.name} className="flex items-center gap-2 text-xs">
                <span className="w-16 font-bold text-slate-700 shrink-0 text-right flex justify-end">
                  <KatexFormula formula={ion.labelLatex || ion.name} mode="inline" bare />
                </span>
                <div className="flex-1 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${percent}%`, backgroundColor: ion.color }}
                  />
                </div>
                <span className="w-16 font-mono text-[10px] text-slate-500 text-right shrink-0">
                  {ion.formatted}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. 三大守恒方程式实时手算代导 */}
      <FormulaSection
        title="三大守恒推导卡片"
        formulas={[
          {
            name: chemistry.chargeBalance.title,
            latex: chemistry.chargeBalance.equationLatex,
            note: chemistry.chargeBalance.explanation,
            level: 'core',
          },
          {
            name: chemistry.massBalance.title,
            latex: chemistry.massBalance.equationLatex,
            note: chemistry.massBalance.explanation,
            level: 'important',
          },
          {
            name: chemistry.protonBalance.title,
            latex: chemistry.protonBalance.equationLatex,
            note: chemistry.protonBalance.explanation,
            level: 'derived',
          },
        ]}
      />

      {/* 2.5 水的电离程度 (常温 25℃ 高考高频对比项) */}
      <div className="p-3 bg-sky-50/70 border border-sky-200 rounded-xl flex flex-col gap-1.5 text-xs text-sky-950 shadow-2xs">
        <div className="flex items-center justify-between">
          <h5 className="font-bold flex items-center gap-1 text-sky-900">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            水的电离程度 (25℃)
          </h5>
          <span className="font-mono font-bold text-sky-800 bg-white px-2 py-0.5 rounded border border-sky-200 text-[11px]">
            c<sub>水</sub>(H⁺) = {chemistry.cHWaterFormatted} mol/L
          </span>
        </div>
        <p className="leading-relaxed text-[11px] text-sky-900">{chemistry.waterIonizationNote}</p>
      </div>

      {/* 3. 指示剂选择与突跃评价 */}
      <WarningSection
        title="指示剂与突跃评估"
        warnings={[{ text: chemistry.indicatorTip, level: 'warning' }]}
      />

      {/* 4. 关联高考要点与教材节点 */}
      {model && (
        <RelatedKnowledgeSection
          knowledgeIds={model.relatedKnowledgeIds}
          title="关联高考教材知识节点"
        />
      )}
    </div>
  )
}
