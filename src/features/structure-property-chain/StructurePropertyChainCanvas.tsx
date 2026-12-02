import React, { useState } from 'react'
import { ThreePanel } from '@/components/Layout'
import { GaokaoToolHeader } from '@/components/UI'
import { getModelQuizData } from '@/data/quiz'
import { useStructurePropertyChemistry } from './hooks/useStructurePropertyChemistry'
import { StructurePropertyLeftPanel } from './components/StructurePropertyLeftPanel'
import { StructurePropertyCenterView } from './components/StructurePropertyCenterView'
import { StructurePropertyRightPanel } from './components/StructurePropertyRightPanel'
import type { StructurePropertyParams } from './types'

const DEFAULT_PARAMS: StructurePropertyParams = {
  exploreMode: 'crystal-mp',
  crystalGroupId: 'covalent-crystals',
  hbondCaseId: 'hydroxybenzaldehyde',
  coordComplexId: 'cu-nh3',
  piParticleId: 'co3_2minus',
  acidityGroupId: 'inductive-acetic',
}

export const StructurePropertyChainCanvas: React.FC = () => {
  const modelId = 'model-structure-property-chain'
  const quizData = getModelQuizData(modelId) || null
  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<StructurePropertyParams>(DEFAULT_PARAMS)

  const chemistry = useStructurePropertyChemistry(params)

  const handleUpdateParams = (updated: Partial<StructurePropertyParams>) => {
    setParams((prev) => ({ ...prev, ...updated }))
  }

  const handleReset = () => {
    setParams(DEFAULT_PARAMS)
  }

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden select-none">
      <GaokaoToolHeader modelId={modelId} viewMode={viewMode} onViewModeChange={setViewMode} />

      <div className="flex-1 overflow-hidden">
        <ThreePanel
          left={
            <StructurePropertyLeftPanel
              params={params}
              onUpdateParams={handleUpdateParams}
              onReset={handleReset}
            />
          }
          center={
            <StructurePropertyCenterView
              viewMode={viewMode}
              params={params}
              chemistry={chemistry}
              quizData={quizData}
            />
          }
          right={<StructurePropertyRightPanel chemistry={chemistry} />}
        />
      </div>
    </div>
  )
}
