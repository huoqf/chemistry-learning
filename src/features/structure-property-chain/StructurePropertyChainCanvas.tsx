import React, { useCallback, useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import { buildGaokaoPlayback, useGaokaoTimeline } from '@/hooks'
import { getModelQuizData } from '@/data/quiz'
import {
  getStructurePropertyTimelineConfig,
  useStructurePropertyChemistry,
} from './hooks/useStructurePropertyChemistry'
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
  const quizData = getModelQuizData(modelId)
  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<StructurePropertyParams>(DEFAULT_PARAMS)

  const timelineCfg = getStructurePropertyTimelineConfig(params.exploreMode)
  const resetKey = [
    params.exploreMode,
    params.crystalGroupId,
    params.hbondCaseId,
    params.coordComplexId,
    params.piParticleId,
    params.acidityGroupId,
  ].join('|')

  const timeline = useGaokaoTimeline({
    maxTime: timelineCfg.maxTime,
    active: viewMode === 0,
    loop: false,
    resetKey,
  })

  const chemistry = useStructurePropertyChemistry(params, timeline.animTime)

  const ensureExploreView = useCallback(() => {
    setViewMode((prev) => (prev === 0 ? prev : 0))
  }, [])

  const handleUpdateParams = useCallback(
    (updated: Partial<StructurePropertyParams>) => {
      ensureExploreView()
      setParams((prev) => ({ ...prev, ...updated }))
    },
    [ensureExploreView],
  )

  const handleReset = useCallback(() => {
    ensureExploreView()
    setParams(DEFAULT_PARAMS)
    timeline.resetAllPlayback()
  }, [ensureExploreView, timeline])

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      playback={buildGaokaoPlayback(timeline, {
        controlsMode: 'timed',
        stages: chemistry.stages,
        showStepButtons: true,
        progressText: chemistry.progressText,
      })}
      left={
        <StructurePropertyLeftPanel
          params={params}
          onUpdateParams={handleUpdateParams}
          onReset={handleReset}
        />
      }
      center={
        <StructurePropertyCenterView
          params={params}
          chemistry={chemistry}
          tick={timeline.tick}
        />
      }
      right={<StructurePropertyRightPanel chemistry={chemistry} />}
    />
  )
}
