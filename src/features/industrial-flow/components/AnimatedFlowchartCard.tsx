import React from 'react'
import { IndustrialFlowSvgFlowchart } from './IndustrialFlowSvgFlowchart'
import type { IndustrialFlowChemistry, IndustrialFlowSystemId } from '../types'

interface AnimatedFlowchartCardProps {
  systemId: IndustrialFlowSystemId
  activeStep: number
  focusTitle: string
  onSelectStep: (step: number) => void
  chemistry: IndustrialFlowChemistry
  pH: number
  flowPhase?: number
}

export const AnimatedFlowchartCard: React.FC<AnimatedFlowchartCardProps> = ({
  systemId,
  activeStep,
  onSelectStep,
  chemistry,
  pH,
  flowPhase = 0,
}) => {
  return (
    <div className="w-full h-[236px] bg-white rounded-xl border border-slate-200 shrink-0 shadow-xs overflow-hidden flex flex-col">
      <div className="flex-1 w-full min-h-0">
        <IndustrialFlowSvgFlowchart
          systemId={systemId}
          activeStep={activeStep}
          onSelectStep={onSelectStep}
          chemistry={chemistry}
          pH={pH}
          flowPhase={flowPhase}
        />
      </div>
    </div>
  )
}
