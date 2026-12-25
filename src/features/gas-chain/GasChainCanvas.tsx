/**
 * src/features/gas-chain/GasChainCanvas.tsx
 * 实验一：气体制备/净化/尾气处理装置链工具 - 核心组装入口
 */

import { useState, useCallback, useMemo } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { buildGaokaoPlayback, useGaokaoTimeline } from '@/hooks'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { getModelQuizData } from '@/data/quiz'
import type { GasChainParams, GasChainSystemId } from './types'
import type { GasCategory } from './data/gasChainMatrixData'
import { GAS_PRESET_CONFIGS } from './data/gasChainMatrixData'
import { useGasChainChemistry } from './hooks/useGasChainChemistry'
import { GasChainLeftPanel } from './components/GasChainLeftPanel'
import { GasChainCenterView } from './components/GasChainCenterView'
import { GasChainRightPanel } from './components/GasChainRightPanel'

const GAS_CHAIN_MAX_TIME = 12

const GAS_CHAIN_STAGES: AnimationStage[] = [
  { time: 0, label: '发生制气', hint: '反应物在发生装置中生成气体与杂质' },
  { time: 3, label: '净化干燥', hint: '气体依次通过洗气瓶（长进短出）与干燥管（大进小出）' },
  { time: 6, label: '气体收集', hint: '按气体密度与水溶性进入对应收集装置' },
  { time: 9, label: '尾气处理', hint: '多余有毒/易溶气体进入尾气吸收或防倒吸装置' },
]

// 5 大经典体系默认预设表
const SYSTEM_PRESETS: Record<GasChainSystemId, Partial<GasChainParams>> = {
  'cl2-prep': GAS_PRESET_CONFIGS['Cl₂'],
  'nh3-prep': GAS_PRESET_CONFIGS['NH₃'],
  'so2-chain': GAS_PRESET_CONFIGS['SO₂'],
  'no-no2-chain': GAS_PRESET_CONFIGS['NO₂'],
  'c2h4-prep': GAS_PRESET_CONFIGS['C₂H₄'],
  custom: {
    systemId: 'custom',
    targetGas: 'Cl₂',
    generator: 'flask-heat',
    washingSteps: [
      { id: 's1', device: 'wash-bottle', reagent: 'sat-nacl', role: 'purify' },
      { id: 's2', device: 'acid-bottle', reagent: 'conc-h2so4', role: 'dry' },
    ],
    collection: 'upward-air',
    tailGas: 'naoh-absorber',
    temp: 85,
    heating: true,
  },
}

export function GasChainCanvas() {
  const modelId = 'model-gas-chain'
  const model = getGaokaoModel(modelId)
  const quizData = getModelQuizData(modelId)

  // 默认使用 Cl2 强氧化性制备体系，panelMode 默认为 chain
  const [params, setParams] = useState<GasChainParams>({
    viewMode: 0,
    panelMode: 'chain',
    systemId: 'cl2-prep',
    targetGas: 'Cl₂',
    generator: 'flask-heat',
    washingSteps: [
      { id: 's1', device: 'wash-bottle', reagent: 'sat-nacl', role: 'purify' },
      { id: 's2', device: 'acid-bottle', reagent: 'conc-h2so4', role: 'dry' },
    ],
    collection: 'upward-air',
    tailGas: 'naoh-absorber',
    flowRate: 50,
    temp: 90,
    heating: true,
  })

  const [categoryFilter, setCategoryFilter] = useState<GasCategory | 'all'>('all')

  const isMatrixMode = params.panelMode === 'matrix'
  const resetKey = [
    params.systemId,
    params.targetGas,
    params.generator,
    params.collection,
    params.tailGas,
    params.washingSteps.length,
  ].join('|')

  const timeline = useGaokaoTimeline({
    maxTime: GAS_CHAIN_MAX_TIME,
    active: params.viewMode === 0 && !isMatrixMode,
    loop: false,
    resetKey,
  })

  const progressText = useMemo(() => {
    const p = GAS_CHAIN_MAX_TIME > 0 ? timeline.animTime / GAS_CHAIN_MAX_TIME : 0
    if (p < 0.25) return '阶段 1/4 · 发生制气'
    if (p < 0.5) return '阶段 2/4 · 净化干燥'
    if (p < 0.75) return '阶段 3/4 · 气体收集'
    return '阶段 4/4 · 尾气处理'
  }, [timeline.animTime])

  const updateParam = useCallback((key: keyof GasChainParams, value: any) => {
    setParams((prev) => ({
      ...prev,
      viewMode: key === 'viewMode' ? value : 0,
      [key]: value,
    }))
  }, [])

  // 预设体系一键切换
  const handleSelectSystem = useCallback((sysId: GasChainSystemId) => {
    const preset = SYSTEM_PRESETS[sysId]
    if (preset) {
      setParams((prev) => ({
        ...prev,
        ...preset,
        viewMode: 0,
        funnelDepth: 'tangent',
        collectTubeMode: 'correct-short-in',
      }))
    }
  }, [])

  // 13 种核心气体一键精准加载并模拟
  const handleSelectGas = useCallback((targetGas: string) => {
    const config = GAS_PRESET_CONFIGS[targetGas]
    if (config) {
      setParams((prev) => ({
        ...prev,
        ...config,
        viewMode: 0,
        targetGas,
        panelMode: 'chain',
        funnelDepth: 'tangent',
        collectTubeMode: 'correct-short-in',
      }))
    } else {
      setParams((prev) => ({
        ...prev,
        viewMode: 0,
        targetGas,
        panelMode: 'chain',
        funnelDepth: 'tangent',
        collectTubeMode: 'correct-short-in',
      }))
    }
  }, [])

  const handleReset = useCallback(() => {
    handleSelectSystem('cl2-prep')
    timeline.resetAllPlayback()
  }, [handleSelectSystem, timeline])

  const chemistry = useGasChainChemistry(params)

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={params.viewMode}
      onViewModeChange={(m) => updateParam('viewMode', m)}
      quizData={quizData}
      playback={
        isMatrixMode
          ? 'none'
          : buildGaokaoPlayback(timeline, {
              controlsMode: 'timed',
              stages: GAS_CHAIN_STAGES,
              showStepButtons: true,
              progressText,
            })
      }
      left={
        <GasChainLeftPanel
          params={params}
          updateParam={updateParam}
          onReset={handleReset}
          onSelectSystem={handleSelectSystem}
          onSelectGas={handleSelectGas}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
        />
      }
      center={
        <GasChainCenterView
          params={params}
          chemistry={chemistry}
          onApplySystemPreset={handleSelectGas}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          animTime={timeline.animTime}
          maxTime={timeline.maxTime}
        />
      }
      right={
        <GasChainRightPanel
          params={params}
          chemistry={chemistry}
          model={model}
        />
      }
    />
  )
}
