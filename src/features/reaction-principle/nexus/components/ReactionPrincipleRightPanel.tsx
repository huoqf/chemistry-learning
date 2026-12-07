import React, { useMemo } from 'react'
import { ChemistryPanel } from '@/components/UI'
import { buildRightPanelData } from '../hooks/reactionPrinciplePanelData'
import type { ReactionPrincipleChemistryResult } from '../hooks/useReactionPrincipleChemistry'
import type { NexusParams } from '../types'

interface ReactionPrincipleRightPanelProps {
  params: NexusParams
  chemistry: ReactionPrincipleChemistryResult
}

export const ReactionPrincipleRightPanel: React.FC<ReactionPrincipleRightPanelProps> = ({
  params,
  chemistry,
}) => {
  const panelData = useMemo(
    () => buildRightPanelData(params, chemistry),
    [params, chemistry],
  )

  return (
    <div className="w-full p-2">
      <ChemistryPanel
        scrollable={false}
        title={`反应原理大题图谱：${chemistry.system.name}`}
        quantities={panelData.quantities}
        formulas={panelData.formulas}
        gaokaoPoints={panelData.gaokaoPoints}
        warnings={panelData.warnings}
      />
    </div>
  )
}
