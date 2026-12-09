import React, { useMemo, useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { getModelQuizData } from '@/data/quiz/index'
import { useGaokaoTimeline } from '@/hooks/useGaokaoTimeline'
import { useHessLawChemistry, HESS_PRESETS } from './hooks/useHessLawChemistry'
import { HessLawLeftPanel } from './components/HessLawLeftPanel'
import { HessLawCenterView } from './components/HessLawCenterView'
import { HessLawRightPanel } from './components/HessLawRightPanel'
import type { HessLawParams } from './types'

const DEFAULT_PARAMS: HessLawParams = {
  mode: 'hess-overlay',
  hessGroupIndex: 0,
  k1: HESS_PRESETS[0].equations[0]?.defaultK ?? 1,
  k2: HESS_PRESETS[0].equations[1]?.defaultK ?? -0.5,
  k3: HESS_PRESETS[0].equations[2]?.defaultK ?? 0,
  bondMoleculeIndex: 0,
  bondSolveMode: 0,
  thermoPresetIndex: 0,
  neutralizationCaseIndex: 0,
  energyProfileIndex: 0,
  hasCatalyst: 1,
}

export const HessLawCanvas: React.FC = () => {
  const modelId = 'model-hess-law'
  const quizData = getModelQuizData(modelId)

  // 视角 0: 图谱探究 | 视角 1: 规范踩分 | 视角 2: 变式演练
  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<HessLawParams>(DEFAULT_PARAMS)

  // 燃烧热标准写法判别（index 2）为交互式规则核验，使用 param 模式避免空跑进度条
  const isStaticDiagnostic =
    params.mode === 'thermo-compare' && params.thermoPresetIndex === 2

  const maxTime = useMemo(() => {
    if (params.mode === 'hess-overlay') return 6
    if (params.mode === 'bond-energy') return 8
    if (params.mode === 'thermo-compare') {
      return params.thermoPresetIndex === 3 ? 8 : 6
    }
    return 8
  }, [params.mode, params.thermoPresetIndex])

  // 契约化重播键：任一模式或专题切换都由 useGaokaoTimeline 自动从 0 重播
  const sceneResetKey = [
    params.mode,
    params.hessGroupIndex,
    params.bondMoleculeIndex,
    params.bondSolveMode,
    params.thermoPresetIndex,
    params.neutralizationCaseIndex,
    params.energyProfileIndex,
    params.hasCatalyst,
  ].join('|')

  const timeline = useGaokaoTimeline({
    maxTime,
    active: viewMode === 0 && !isStaticDiagnostic,
    loop: false,
    autoPlay: !isStaticDiagnostic,
    phaseRate: 0.25,
    resetKey: sceneResetKey,
  })

  const chemistry = useHessLawChemistry(params)

  const stages = useMemo<AnimationStage[]>(() => {
    if (params.mode === 'hess-overlay') {
      return [
        { label: '原方程式', time: 0, hint: '查看已知热化学方程式' },
        { label: '乘倍反向', time: 2, hint: '展开缩放与反向变号' },
        { label: '消去中间体', time: 4, hint: '配对划去两侧中间物种' },
        { label: '合算闭环', time: 6, hint: '得出净反应并闭合循环' },
      ]
    }
    if (params.mode === 'bond-energy') {
      return [
        { label: '反应物态', time: 0, hint: '化学键未断裂' },
        { label: '断键原子化', time: 3.6, hint: '吸收 Q吸 升至气态原子' },
        { label: '成键定态', time: 6.8, hint: '释放 Q放 落至生成物' },
        { label: '锁定 ΔH', time: 8, hint: 'ΔH = Q吸 - Q放' },
      ]
    }
    if (params.mode === 'thermo-compare') {
      if (params.thermoPresetIndex === 3) {
        return [
          { label: '加液准备', time: 0, hint: '酸液待混合' },
          { label: '混合搅拌', time: 2, hint: '快速均匀搅拌' },
          { label: '测得温升', time: 6.5, hint: '温度计攀升与柱图展开' },
          { label: '偏差定标', time: 8, hint: '对比 -57.3 kJ/mol 基准' },
        ]
      }
      if (params.thermoPresetIndex === 1) {
        return [
          { label: '燃烧基准', time: 0, hint: '同素异形体对比' },
          { label: '共终态比较', time: 3.5, hint: '对比燃烧放热差' },
          { label: '稳定性结论', time: 6, hint: '能量越低越稳定' },
        ]
      }
      return [
        { label: '初始对照', time: 0, hint: '设定相同始态' },
        { label: '第一阶段', time: 2.8, hint: '生成气态水 / CO' },
        { label: '续放热比较', time: 6, hint: '放热越多 ΔH 越小' },
      ]
    }
    const isStep1Rds = chemistry.energyProfile.rdsStepIndex === 1
    return [
      { label: '反应物', time: 0, hint: '始态反应物' },
      {
        label: isStep1Rds ? '决速步 TS1' : '翻越 TS1',
        time: 2.6,
        hint: '第一步过渡态与中间体',
      },
      {
        label: isStep1Rds ? '翻越 TS2' : '决速步 TS2',
        time: 5.8,
        hint: '对比决速步能垒',
      },
      { label: '生成产物', time: 8, hint: '验证 ΔH₁ + ΔH₂ = ΔH总' },
    ]
  }, [params.mode, params.thermoPresetIndex, chemistry.energyProfile.rdsStepIndex])

  const handleUpdateParams = (updated: Partial<HessLawParams>) => {
    if (viewMode !== 0) {
      setViewMode(0)
    }
    setParams((prev) => ({ ...prev, ...updated }))

    const shouldRestart =
      updated.mode !== undefined ||
      updated.hessGroupIndex !== undefined ||
      updated.bondMoleculeIndex !== undefined ||
      updated.bondSolveMode !== undefined ||
      updated.thermoPresetIndex !== undefined ||
      updated.neutralizationCaseIndex !== undefined ||
      updated.energyProfileIndex !== undefined ||
      updated.hasCatalyst !== undefined

    const isCoeffAdjust =
      updated.k1 !== undefined || updated.k2 !== undefined || updated.k3 !== undefined

    if (shouldRestart) {
      timeline.restartFromZero()
    } else if (isCoeffAdjust) {
      timeline.handleTimeChange(maxTime)
    }
  }

  const handleReset = () => {
    if (viewMode !== 0) {
      setViewMode(0)
    }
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
        <HessLawLeftPanel
          params={params}
          onUpdateParams={handleUpdateParams}
          onReplay={timeline.restartFromZero}
          onReset={handleReset}
        />
      }
      center={
        <HessLawCenterView
          params={params}
          chemistry={chemistry}
          animTime={timeline.animTime}
          maxTime={timeline.maxTime}
        />
      }
      right={<HessLawRightPanel params={params} chemistry={chemistry} />}
      playback={{
        controlsMode: isStaticDiagnostic ? 'param' : 'timed',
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

export default HessLawCanvas
