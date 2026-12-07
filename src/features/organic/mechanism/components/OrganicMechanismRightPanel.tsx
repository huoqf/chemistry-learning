import React from 'react'
import { GitCompare } from 'lucide-react'
import {
  Card,
  ChemistryPanel,
  GaokaoSection,
  RelatedKnowledgeSection,
} from '@/components/UI'
import type {
  ChemistryQuantity,
  Formula,
  GaokaoPoint,
  WarningItem,
} from '@/components/UI'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { CONTRAST_MATRICES, GAOKAO_ADVANCED_TIPS } from '../constants'

export interface OrganicMechanismRightPanelProps {
  mechanism: number
  quantities: ChemistryQuantity[]
  formulas: Formula[]
  warnings: WarningItem[]
  gaokaoPoints: GaokaoPoint[]
  mnemonic?: string
}

export const OrganicMechanismRightPanel: React.FC<OrganicMechanismRightPanelProps> = ({
  mechanism,
  quantities,
  formulas,
  warnings,
  gaokaoPoints,
  mnemonic,
}) => {
  const model = getGaokaoModel('model-organic-mechanism')

  const advancedPoints: GaokaoPoint[] = GAOKAO_ADVANCED_TIPS.flatMap((tip) =>
    tip.points.map((pt, idx) => ({
      text: idx === 0 ? `${tip.title.startsWith('【') ? tip.title : `【${tip.title}】`} — ${pt}` : pt,
      importance: idx === 0 ? ('gaokao' as const) : ('core' as const),
    }))
  )

  return (
    <div className="flex flex-col gap-3 p-3 w-full">
      {/* 规范 ChemistryPanel：集成化学量看板、随 stage 联动的动态公式、考点与警示 */}
      <ChemistryPanel
        quantities={quantities}
        formulas={formulas}
        warnings={warnings}
        gaokaoPoints={gaokaoPoints}
        mnemonic={mnemonic}
        scrollable={false}
      />

      {/* 当前反应专属易混对比对照 */}
      <Card className="p-3.5 bg-white border-neutral-200/80 flex flex-col gap-2.5 shadow-2xs">
        <h4 className="font-bold text-neutral-800 text-sm flex items-center gap-1.5 pb-1.5 border-b border-neutral-100">
          <GitCompare className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>当前机理易混对比</span>
        </h4>
        <div className="flex flex-col gap-2.5">
          {CONTRAST_MATRICES.filter((matrix) => matrix.mechanism === mechanism).map((matrix, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-emerald-50/40 border border-emerald-100/90 flex flex-col gap-1.5"
            >
              <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                {matrix.title}
              </span>
              <div className="text-xs text-neutral-800 flex flex-col gap-1 font-sans">
                <div className="p-1.5 rounded bg-white/80 border border-emerald-100/60 text-emerald-900 leading-relaxed break-words">
                  {matrix.reactionA}
                </div>
                <div className="p-1.5 rounded bg-white/80 border border-teal-100/60 text-teal-900 leading-relaxed break-words">
                  {matrix.reactionB}
                </div>
              </div>
              <div className="text-xs text-emerald-900 font-medium bg-emerald-100/80 px-2 py-1 rounded-md leading-relaxed break-words">
                <span className="font-semibold text-emerald-950">速记口诀：</span>
                {matrix.memoryTip}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 新高考提分通法 */}
      <GaokaoSection title="新高考压轴题型破译通法" points={advancedPoints} />

      {/* 关联教材知识节点 */}
      {model && (
        <RelatedKnowledgeSection
          knowledgeIds={model.relatedKnowledgeIds}
          title={`关联教材知识节点 (${model.relatedKnowledgeIds.length})`}
        />
      )}
    </div>
  )
}
