import React, { useMemo, useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { getModelQuizData } from '@/data/quiz/index'
import { useGaokaoTimeline } from '@/hooks/useGaokaoTimeline'
import { REACTION_SYSTEMS } from './data/reactionSystems'
import { useReactionPrincipleChemistry } from './hooks/useReactionPrincipleChemistry'
import {
  ReactionPrincipleLeftPanel,
  type PerturbPresetId,
} from './components/ReactionPrincipleLeftPanel'
import { ReactionPrincipleCenterView } from './components/ReactionPrincipleCenterView'
import { ReactionPrincipleRightPanel } from './components/ReactionPrincipleRightPanel'
import type { NexusParams } from './types'

const LE_CHATELIER_STAGES: AnimationStage[] = [
  { label: '原平衡态', time: 0, hint: '0~4 s 处于初始平衡' },
  { label: 't₁ 改变条件', time: 4, hint: '4 s 施加突变扰动' },
  { label: '新平衡态', time: 10, hint: '正逆速率重新相等' },
]

const KINETICS_STAGES: AnimationStage[] = [
  { label: '反应起始', time: 0, hint: '正反应速率最大' },
  { label: '先拐达平', time: 4, hint: '较高条件率先达平衡' },
  { label: '双双平衡', time: 10, hint: '对比平衡平台高低' },
]

export const ReactionPrincipleNexusCanvas: React.FC = () => {
  const modelId = 'model-reaction-principle-nexus'
  const quizData = getModelQuizData(modelId)

  const [viewMode, setViewMode] = useState<number>(0)

  const [params, setParams] = useState<NexusParams>({
    chartTab: 'energy-profile',
    reactionId: 'no2-n2o4',
    catalyst: 'none',
    temperature: 298,
    pressure: 100,
    addedReactant: 0,
    inertGasMode: 'none',
    kineticsCompareMode: 'temp',
    feedRatio: 1.0,
    vesselMode: 'constant-v',
  })

  const isTimedTab =
    params.chartTab === 'energy-profile' ||
    params.chartTab === 'le-chatelier' ||
    params.chartTab === 'kinetics-curves'

  const timeline = useGaokaoTimeline({
    maxTime: 10,
    active: viewMode === 0 && isTimedTab,
    loop: false,
    autoPlay: true,
    phaseRate: 0.24,
  })

  const chemistry = useReactionPrincipleChemistry(params)

  const energyStages = useMemo<AnimationStage[]>(() => {
    if (params.catalyst === 'catalyst-b') {
      return [
        { label: '反应物', time: 0, hint: '始态反应物' },
        {
          label: chemistry.rdsIndex === 1 ? 'TS1 (决速步)' : 'TS1',
          time: 2.5,
          hint: '第 1 步过渡态',
        },
        { label: '中间体', time: 5, hint: '活性中间体' },
        {
          label: chemistry.rdsIndex === 2 ? 'TS2 (决速步)' : 'TS2',
          time: 7.5,
          hint: '第 2 步过渡态',
        },
        { label: '生成产物', time: 10, hint: '终态产物' },
      ]
    }
    return [
      { label: '反应物', time: 0, hint: '始态反应物' },
      { label: '过渡态 TS', time: 5, hint: '活化分子越过能垒' },
      { label: '生成产物', time: 10, hint: '终态产物' },
    ]
  }, [params.catalyst, chemistry.rdsIndex])

  const handleUpdateParams = (updated: Partial<NexusParams>) => {
    if (viewMode !== 0) {
      setViewMode(0)
    }

    if (updated.reactionId && updated.reactionId !== params.reactionId) {
      const nextSys = REACTION_SYSTEMS[updated.reactionId] || REACTION_SYSTEMS['no2-n2o4']
      const defaultFeed = nextSys.feedConfig
        ? Math.round((nextSys.feedConfig.stoichB / nextSys.feedConfig.stoichA) * 100) / 100
        : 1.0
      setParams((prev) => ({
        ...prev,
        ...updated,
        temperature: nextSys.defaultTemp,
        pressure: nextSys.defaultPressure,
        addedReactant: 0,
        feedRatio: defaultFeed,
      }))
      if (isTimedTab) timeline.restartFromZero()
      return
    }

    if (updated.chartTab && updated.chartTab !== params.chartTab) {
      const sys = REACTION_SYSTEMS[params.reactionId] || REACTION_SYSTEMS['no2-n2o4']
      const [tMin, tMax] =
        updated.chartTab === 'spontaneity' ? [200, 1200] : sys.tempRange
      const clampedT = Math.min(tMax, Math.max(tMin, params.temperature))
      setParams((prev) => ({ ...prev, ...updated, temperature: clampedT }))
      if (
        updated.chartTab === 'energy-profile' ||
        updated.chartTab === 'le-chatelier' ||
        updated.chartTab === 'kinetics-curves'
      ) {
        timeline.restartFromZero()
      }
      return
    }

    setParams((prev) => ({ ...prev, ...updated }))

    const isDiscreteSwitch =
      updated.inertGasMode !== undefined ||
      updated.catalyst !== undefined ||
      updated.kineticsCompareMode !== undefined

    if (isTimedTab && isDiscreteSwitch) {
      timeline.restartFromZero()
    } else if (
      params.chartTab === 'le-chatelier' &&
      timeline.animTime < 4.5 &&
      (updated.addedReactant !== undefined ||
        updated.temperature !== undefined ||
        updated.pressure !== undefined)
    ) {
      timeline.handleTimeChange(10)
    }
  }

  const handleApplyPresetPerturb = (preset: PerturbPresetId) => {
    if (viewMode !== 0) {
      setViewMode(0)
    }
    const sys = REACTION_SYSTEMS[params.reactionId] || REACTION_SYSTEMS['no2-n2o4']
    const baseState: NexusParams = {
      ...params,
      catalyst: 'none',
      temperature: sys.defaultTemp,
      pressure: sys.defaultPressure,
      addedReactant: 0,
      inertGasMode: 'none',
    }
    if (preset === 'heat') {
      baseState.temperature = Math.min(sys.tempRange[1], sys.defaultTemp + 100)
    } else if (preset === 'pressurize') {
      baseState.pressure = Math.min(500, Math.round(sys.defaultPressure * 2.5))
    } else if (preset === 'add-reactant') {
      baseState.addedReactant = 1.0
    } else if (preset === 'catalyst') {
      baseState.catalyst = 'catalyst-a'
    } else if (preset === 'inert-p') {
      baseState.inertGasMode = 'constant-p'
    }
    setParams(baseState)
    timeline.restartFromZero()
  }

  const handleReset = () => {
    if (viewMode !== 0) {
      setViewMode(0)
    }
    const sys = chemistry.system
    const defaultFeed = sys.feedConfig
      ? Math.round((sys.feedConfig.stoichB / sys.feedConfig.stoichA) * 100) / 100
      : 1.0
    setParams({
      chartTab: params.chartTab,
      reactionId: params.reactionId,
      catalyst: 'none',
      temperature: sys.defaultTemp,
      pressure: sys.defaultPressure,
      addedReactant: 0,
      inertGasMode: 'none',
      kineticsCompareMode: 'temp',
      feedRatio: defaultFeed,
      vesselMode: 'constant-v',
    })
    timeline.resetAllPlayback()
  }

  const controlsMode = isTimedTab ? 'timed' : 'param'
  const stages =
    params.chartTab === 'energy-profile'
      ? energyStages
      : params.chartTab === 'le-chatelier'
      ? LE_CHATELIER_STAGES
      : params.chartTab === 'kinetics-curves'
      ? KINETICS_STAGES
      : undefined

  const energyProgress = timeline.maxTime > 0 ? timeline.animTime / timeline.maxTime : 0

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      left={
        <ReactionPrincipleLeftPanel
          params={params}
          onUpdateParams={handleUpdateParams}
          onApplyPresetPerturb={handleApplyPresetPerturb}
          onReset={handleReset}
        />
      }
      center={
        <ReactionPrincipleCenterView
          params={params}
          chemistry={chemistry}
          animTime={timeline.animTime}
          energyProgress={energyProgress}
        />
      }
      right={<ReactionPrincipleRightPanel params={params} chemistry={chemistry} />}
      playback={{
        controlsMode,
        isPlaying: timeline.isPlaying,
        speed: timeline.speed,
        time: timeline.animTime,
        maxTime: timeline.maxTime,
        stages,
        equilibriumReached:
          (params.chartTab === 'le-chatelier' || params.chartTab === 'kinetics-curves') &&
          timeline.animTime >= timeline.maxTime - 0.05,
        onPlayPause: timeline.handlePlayPause,
        onReset: timeline.handleReset,
        onSpeedChange: timeline.setSpeed,
        onTimeChange: timeline.handleTimeChange,
      }}
    />
  )
}
