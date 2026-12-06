import React from 'react'
import { ChemistryPanel, RelatedKnowledgeSection } from '@/components/UI'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { useStructurePropertyChemistry } from '../hooks/useStructurePropertyChemistry'

interface StructurePropertyRightPanelProps {
  chemistry: ReturnType<typeof useStructurePropertyChemistry>
}

export const StructurePropertyRightPanel: React.FC<StructurePropertyRightPanelProps> = ({
  chemistry,
}) => {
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
        <RelatedKnowledgeSection
          knowledgeIds={model.relatedKnowledgeIds}
          title={`关联教材知识节点 (${model.relatedKnowledgeIds.length})`}
        />
      )}
    </div>
  )
}
