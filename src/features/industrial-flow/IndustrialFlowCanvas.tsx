/**
 * src/features/industrial-flow/IndustrialFlowCanvas.tsx
 * 实验二：无机工艺流程与沉淀调 pH 工具 - 组装入口
 */

import { useState, useCallback, useEffect, useMemo } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { buildGaokaoPlayback, useGaokaoTimeline } from '@/hooks'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { getModelQuizData } from '@/data/quiz'
import { BookOpen } from 'lucide-react'
import type { IndustrialFlowParams } from './types'
import { useIndustrialFlowChemistry } from './hooks/useIndustrialFlowChemistry'
import { IndustrialFlowLeftPanel } from './components/IndustrialFlowLeftPanel'
import { IndustrialFlowCenterView } from './components/IndustrialFlowCenterView'
import { IndustrialFlowRightPanel } from './components/IndustrialFlowRightPanel'
import { IndustrialFlowGuideModal } from './components/IndustrialFlowGuideModal'

const FLOW_MAX_TIME = 16
const FLOW_STAGES: AnimationStage[] = [
  { time: 0, label: '工序① 浸出', hint: '破矿酸浸/碱浸，温度与粒度决定浸出率' },
  { time: 4, label: '工序② 氧化预处理', hint: '将难沉淀的 Fe²⁺ 氧化为低 pH 即可沉淀的 Fe³⁺' },
  { time: 8, label: '工序③ 调pH除杂', hint: '按 Ksp 与不增杂原则控制安全 pH 窗口分离杂质' },
  { time: 12, label: '工序④ 结晶提取', hint: '依据溶解度曲线选择冷却结晶或趁热过滤' },
]

export function IndustrialFlowCanvas() {
  const [isGuideOpen, setIsGuideOpen] = useState(false)

  const [params, setParams] = useState<IndustrialFlowParams>({
    viewMode: 0,
    systemId: 'fe-al-mn',
    activeStep: 3, // 默认聚焦核心工序 3 (调 pH 沉淀槽)
    pH: 5.2, // 默认处于安全区间 [4.7, 8.1]（上限 = Mn²⁺ 开始沉淀 pH 8.14 取一位小数）
    leachTemp: 60,
    crushSize: 'fine',
    oxidantAmount: 'sufficient',
    reagent: 'MnO',
    crystallizeMethod: 'evaporation',
    washSolvent: 'ethanol',
  })

  // 默认 initialTime=8 对应工序 3（调 pH 除杂），默认不自动播放以免抢走用户正在调节的工序；phaseRate 对齐原 2.4s 流速
  const timeline = useGaokaoTimeline({
    maxTime: FLOW_MAX_TIME,
    initialTime: 8,
    autoPlay: false,
    active: params.viewMode === 0,
    loop: false,
    phaseRate: 1 / 2.4,
  })

  // 仅在主动播放中随时间轴自动推进工序槽位
  const stepFromTime = Math.min(4, Math.max(1, Math.floor(timeline.animTime / 4) + 1))
  useEffect(() => {
    if (params.viewMode !== 0 || !timeline.isPlaying) return
    setParams((prev) => (prev.activeStep === stepFromTime ? prev : { ...prev, activeStep: stepFromTime }))
  }, [stepFromTime, params.viewMode, timeline.isPlaying])

  const handleTimeChangeWithStep = useCallback(
    (nextTime: number) => {
      timeline.handleTimeChange(nextTime)
      const nextStep = Math.min(4, Math.max(1, Math.floor(nextTime / 4) + 1))
      setParams((prev) => (prev.activeStep === nextStep ? prev : { ...prev, activeStep: nextStep }))
    },
    [timeline],
  )

  const updateParam = useCallback(
    (key: keyof IndustrialFlowParams, value: any) => {
      if (key === 'activeStep') {
        const nextStep = Math.min(4, Math.max(1, Number(value) || 1))
        if (timeline.isPlaying) timeline.handlePlayPause()
        timeline.handleTimeChange((nextStep - 1) * 4)
      } else if (key !== 'viewMode' && timeline.isPlaying) {
        // 调节 pH / 温度 / 试剂或切换工艺体系时暂停自动翻槽，同时保留当前工序便于横向对比
        timeline.handlePlayPause()
      }
      setParams((prev) => ({
        ...prev,
        viewMode: key === 'viewMode' ? value : 0,
        [key]: value,
      }))
    },
    [timeline],
  )

  const handleReset = useCallback(() => {
    if (timeline.isPlaying) timeline.handlePlayPause()
    setParams({
      viewMode: 0,
      systemId: 'fe-al-mn',
      activeStep: 3,
      pH: 5.2,
      leachTemp: 60,
      crushSize: 'fine',
      oxidantAmount: 'sufficient',
      reagent: 'MnO',
      crystallizeMethod: 'evaporation',
      washSolvent: 'ethanol',
    })
    timeline.handleTimeChange(8)
  }, [timeline])

  const progressText = useMemo(() => {
    const idx = Math.min(3, Math.max(0, Math.floor(timeline.animTime / 4)))
    return `阶段 ${idx + 1}/4 · ${FLOW_STAGES[idx].label}`
  }, [timeline.animTime])

  const chemistry = useIndustrialFlowChemistry(params)
  const model = getGaokaoModel('model-industrial-flow')
  const quizData = getModelQuizData('model-industrial-flow')

  return (
    <>
      <GaokaoModelShell
        modelId="model-industrial-flow"
        viewMode={params.viewMode}
        onViewModeChange={(m) => updateParam('viewMode', m)}
        quizData={quizData}
        headerExtraRight={
          <button
            onClick={() => setIsGuideOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-xs border border-indigo-400/30 active:scale-95 cursor-pointer"
            title="查看高考题型、解题思路与本工具用法"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-200" />
            解题指引与用法
          </button>
        }
        playback={{
          ...buildGaokaoPlayback(timeline, {
            controlsMode: 'timed',
            stages: FLOW_STAGES,
            showStepButtons: true,
            progressText,
            onReset: handleReset,
          }),
          onTimeChange: handleTimeChangeWithStep,
        }}
        left={
          <IndustrialFlowLeftPanel
            params={params}
            chemistry={chemistry}
            updateParam={updateParam}
            onReset={handleReset}
            onOpenGuide={() => setIsGuideOpen(true)}
          />
        }
        center={
          <IndustrialFlowCenterView
            params={params}
            chemistry={chemistry}
            updateParam={updateParam}
            flowPhase={timeline.tick}
          />
        }
        right={
          <IndustrialFlowRightPanel
            chemistry={chemistry}
            params={params}
            model={model}
          />
        }
      />

      {/* 高考题型剖析与解题用法指引弹窗 */}
      <IndustrialFlowGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </>
  )
}
