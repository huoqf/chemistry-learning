/**
 * src/features/electrochemical-twin/ElectrochemicalTwinCanvas.tsx
 * 母题二：原电池 vs 电解池双对比解题工具 - 统一入口容器
 */

import { useCallback, useMemo, useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { getModelQuizData } from '@/data/quiz'
import { useGaokaoTimeline } from '@/hooks'
import { ElectrochemicalTwinLeftPanel } from './components/ElectrochemicalTwinLeftPanel'
import { ElectrochemicalTwinCenterView } from './components/ElectrochemicalTwinCenterView'
import { ElectrochemicalTwinRightPanel } from './components/ElectrochemicalTwinRightPanel'
import { useElectrochemicalTwin } from './hooks/useElectrochemicalTwin'
import type { ElectrochemicalParams } from './types'

const MAX_ANIM_TIME = 20
const TIME_SCALE_SEC = 500
const INITIAL_ANIM_TIME = 0

const DEFAULT_PARAMS: ElectrochemicalParams = {
  mode: 0,
  batteryState: 0,
  membraneType: 1,
  currentAmp: 5.0,
  timeSec: INITIAL_ANIM_TIME * TIME_SCALE_SEC,
  electrolyteConc: 0.2,
  showElectrons: 1,
  showIons: 1,
  showMembraneFlow: 1,
  classicSubtype: 0,
  batteryType: 0,
  fuelType: 0,
  fuelMedium: 0,
  corrosionSubtype: 0,
}

export function ElectrochemicalTwinCanvas() {
  const modelId = 'model-electrochemical-twin'
  const quizData = getModelQuizData(modelId)

  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<ElectrochemicalParams>(DEFAULT_PARAMS)

  const speedFactor = useMemo(
    () => 0.6 + Math.min(params.currentAmp, 10) * 0.1,
    [params.currentAmp],
  )

  const timeline = useGaokaoTimeline({
    maxTime: MAX_ANIM_TIME,
    initialTime: INITIAL_ANIM_TIME,
    autoPlay: true,
    active: viewMode === 0,
    phaseRate: 0.35 * speedFactor,
  })

  const { restartFromZero, resetAllPlayback } = timeline

  const effectiveParams = useMemo<ElectrochemicalParams>(
    () => ({
      ...params,
      timeSec: Math.round(timeline.animTime * TIME_SCALE_SEC),
    }),
    [params, timeline.animTime],
  )

  const { cellDetails, quantResult } = useElectrochemicalTwin(effectiveParams)

  const handleParamChange = useCallback(<K extends keyof ElectrochemicalParams>(
    key: K,
    value: ElectrochemicalParams[K],
  ) => {
    setParams((prev) => ({ ...prev, [key]: value }))
    if (
      key === 'mode' ||
      key === 'classicSubtype' ||
      key === 'batteryType' ||
      key === 'batteryState' ||
      key === 'membraneType' ||
      key === 'fuelType' ||
      key === 'fuelMedium' ||
      key === 'corrosionSubtype'
    ) {
      restartFromZero()
    }
  }, [restartFromZero])

  const handleResetAll = useCallback(() => {
    setParams(DEFAULT_PARAMS)
    resetAllPlayback()
  }, [resetAllPlayback])

  const stages = useMemo<AnimationStage[]>(() => {
    if (params.mode === 1) {
      return [
        { label: '初始状态', time: 0, hint: '对照放/充电接线差异' },
        { label: '质子迁移', time: 10, hint: '放电 H⁺ 往正，充电往阴' },
        { label: '深度转化', time: 18, hint: '观察极板与价态演变' },
      ]
    }
    if (params.mode === 2) {
      return [
        { label: '通电启膜', time: 0, hint: '直流电场建立，离子迁移' },
        { label: '选择穿膜', time: 10, hint: '观察交换膜阻隔与穿膜' },
        { label: '产物富集', time: 18, hint: '核对各室酸碱富集差异' },
      ]
    }
    if (params.mode === 3) {
      const tDepleteRaw =
        (2 * params.electrolyteConc * 96485) /
        (Math.max(0.5, params.currentAmp) * TIME_SCALE_SEC)
      if (tDepleteRaw >= MAX_ANIM_TIME - 0.5) {
        return [
          { label: '析 Cu 初期', time: 0, hint: 'Cu²⁺ 优先放电析铜，溶液蓝色渐浅' },
          { label: '持续析 Cu', time: 10, hint: '当前 I 或 c₀ 下 20s 内未耗尽，复原加 CuO' },
          { label: '未达耗尽态', time: 19, hint: '调大电流 I 或调小 c₀ 可观察 Cu²⁺ 耗尽拐点' },
        ]
      }
      const tDeplete = +Math.max(1.5, tDepleteRaw).toFixed(1)
      return [
        {
          label: '析 Cu 阶段',
          time: Math.max(0.5, +(tDeplete * 0.5).toFixed(1)),
          hint: 'Cu²⁺ 优先放电析铜，复原加 CuO',
        },
        {
          label: 'Cu²⁺ 耗尽拐点',
          time: tDeplete,
          hint: '达 n(e⁻)=2c₀ 临界点，净酸锁定',
        },
        {
          label: '电解水析 H₂',
          time: Math.min(MAX_ANIM_TIME, +(tDeplete + (MAX_ANIM_TIME - tDeplete) * 0.6).toFixed(1)),
          hint: '阴极转析 H₂，复原改加 Cu(OH)₂',
        },
      ]
    }
    if (params.mode === 4) {
      return [
        { label: '通气建极', time: 0, hint: '燃料入负极，O₂ 入正极' },
        { label: '介质传导', time: 10, hint: '酸性阳离子往正，其余往负' },
        { label: '稳态供电', time: 18, hint: '核对耗气量与介质守恒' },
      ]
    }
    if (params.mode === 5) {
      return [
        { label: '微电池建立', time: 0, hint: '识别钢铁与电极极性角色' },
        { label: '腐蚀/防护中', time: 10, hint: '观察电子去向与界面反应' },
        { label: '宏观现象', time: 18, hint: '析氢冒泡、吸氧生锈、阴极受护' },
      ]
    }
    return [
      { label: '通电初始', time: 0, hint: '观察电子与离子启始流向' },
      { label: '稳态迁移', time: 8, hint: '盐桥离子出管口平衡电荷' },
      { label: '显著消长', time: 18, hint: '对比电极溶解与铜层增厚' },
    ]
  }, [params.mode, params.electrolyteConc, params.currentAmp])

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      left={
        <ElectrochemicalTwinLeftPanel
          params={effectiveParams}
          onChange={handleParamChange}
          onReset={handleResetAll}
        />
      }
      center={
        <ElectrochemicalTwinCenterView
          params={effectiveParams}
          quantResult={quantResult}
          tick={timeline.tick}
          isPlaying={timeline.isPlaying}
        />
      }
      right={
        <ElectrochemicalTwinRightPanel
          params={effectiveParams}
          cellDetails={cellDetails}
          quantResult={quantResult}
        />
      }
      playback={{
        controlsMode: 'timed',
        isPlaying: timeline.isPlaying,
        speed: timeline.speed,
        time: timeline.animTime,
        maxTime: timeline.maxTime,
        stages,
        onPlayPause: timeline.handlePlayPause,
        onReset: timeline.handleReset,
        onSpeedChange: timeline.setSpeed,
        onTimeChange: timeline.handleTimeChange,
      }}
    />
  )
}
