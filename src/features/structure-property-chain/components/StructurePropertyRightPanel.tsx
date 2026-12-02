import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ChemistryPanel } from '@/components/UI'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { getKnowledgeNode } from '@/data/knowledgeTree'
import { BookOpen, ArrowRight } from 'lucide-react'
import { useStructurePropertyChemistry } from '../hooks/useStructurePropertyChemistry'

interface StructurePropertyRightPanelProps {
  chemistry: ReturnType<typeof useStructurePropertyChemistry>
}

export const StructurePropertyRightPanel: React.FC<StructurePropertyRightPanelProps> = ({
  chemistry,
}) => {
  const navigate = useNavigate()
  const model = getGaokaoModel('model-structure-property-chain')

  return (
    <div className="flex flex-col gap-3 p-3 w-full">
      <ChemistryPanel
        quantities={chemistry.quantities}
        formulas={chemistry.formulas}
        gaokaoPoints={chemistry.gaokaoPoints}
        warnings={chemistry.warnings}
        scrollable={false}
      />

      {model && (
        <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col gap-2 shadow-2xs">
          <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            关联教材知识节点 ({model.relatedKnowledgeIds.length})
          </h4>
          <div className="flex flex-col gap-1.5">
            {model.relatedKnowledgeIds.map((kid) => {
              const knode = getKnowledgeNode(kid)
              return (
                <button
                  key={kid}
                  type="button"
                  onClick={() => navigate(`/knowledge/${kid}`)}
                  className="p-2 rounded bg-indigo-50/50 hover:bg-indigo-100/70 border border-indigo-100 text-xs flex items-center justify-between text-indigo-900 transition-colors"
                >
                  <span className="font-medium">{knode ? knode.title : kid}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
