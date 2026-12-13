import React, { useMemo, useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import { useGaokaoTimeline } from '@/hooks'
import { getModelQuizData } from '@/data/quiz/index'
import { useAvogadroChemistry } from './hooks/useAvogadroChemistry'
import { AVOGADRO_MAX_TIME, getAvogadroPlaybackMeta } from './hooks/avogadroStages'
import { AvogadroLeftPanel } from './components/AvogadroLeftPanel'
import { AvogadroCenterView } from './components/AvogadroCenterView'
import { AvogadroRightPanel } from './components/AvogadroRightPanel'
import type { AvogadroParams } from './types'

const DEFAULT_PARAMS: AvogadroParams = {
  trapCategory: 'state-volume',
  stateItem: 'SO3',
  structureItem: 'P4',
  electrolyteItem: 'CH3COOH',
  redoxItem: 'Cl2-NaOH',
  amountValue: 22.4,
  amountUnit: 'L',
  temperatureCondition: 'standard',
  solutionVolume: 1.0,
  solutionConcentration: 0.1,
  matrixStepIndex: 0,
}

export const AvogadroConstantCanvas: React.FC = () => {
  const modelId = 'model-avogadro-constant'
  const quizData = getModelQuizData(modelId)

  // 视角 0: 图谱探究 | 视角 1: 规范踩分 | 视角 2: 变式演练
  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<AvogadroParams>(DEFAULT_PARAMS)

  const activeSubKey = useMemo(() => {
    switch (params.trapCategory) {
      case 'state-volume':
        return `${params.trapCategory}-${params.stateItem}-${params.temperatureCondition}`
      case 'structure-bonds':
        return `${params.trapCategory}-${params.structureItem}`
      case 'electrolyte-hydrolysis':
        return `${params.trapCategory}-${params.electrolyteItem}`
      case 'redox-electron':
        return `${params.trapCategory}-${params.redoxItem}`
      default:
        return `${params.trapCategory}-${params.matrixStepIndex}`
    }
  }, [params])

  const hasProcessTimeline = params.trapCategory !== '5-step-matrix'

  const timeline = useGaokaoTimeline({
    maxTime: AVOGADRO_MAX_TIME,
    loop: false,
    autoPlay: true,
    active: viewMode === 0 && hasProcessTimeline,
    resetKey: activeSubKey,
  })

  // 纯化学计算 Hook
  const chemistry = useAvogadroChemistry(params)

  const playbackMeta = useMemo(
    () => getAvogadroPlaybackMeta(params, chemistry, timeline.animTime),
    [params, chemistry, timeline.animTime],
  )

  const handleUpdateParams = (updated: Partial<AvogadroParams>) => {
    setParams((prev) => ({ ...prev, ...updated }))
  }

  const handleReset = () => {
    setParams(DEFAULT_PARAMS)
    timeline.resetAllPlayback()
  }

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      left={
        <AvogadroLeftPanel
          params={params}
          teachingPrompt={chemistry.teachingPrompt}
          onUpdateParams={handleUpdateParams}
          onReset={handleReset}
        />
      }
      center={
        <AvogadroCenterView
          params={params}
          chemistry={chemistry}
          animTime={timeline.animTime}
          currentStageIndex={playbackMeta.currentStageIndex}
          currentStageLabel={playbackMeta.currentStageLabel}
        />
      }
      right={
        <AvogadroRightPanel
          params={params}
          chemistry={chemistry}
        />
      }
      playback={
        playbackMeta.hasProcessTimeline
          ? {
              controlsMode: 'timed',
              isPlaying: timeline.isPlaying,
              speed: timeline.speed,
              time: timeline.animTime,
              maxTime: timeline.maxTime,
              stages: playbackMeta.stages,
              equilibriumReached: playbackMeta.equilibriumReached,
              showStepButtons: true,
              onReplay: timeline.restartFromZero,
              progressText: playbackMeta.progressText,
              onPlayPause: timeline.handlePlayPause,
              onReset: timeline.handleReset,
              onSpeedChange: timeline.setSpeed,
              onTimeChange: timeline.handleTimeChange,
            }
          : 'none'
      }
    />
  )
}
