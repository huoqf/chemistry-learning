import React, { useState, useCallback, useMemo } from 'react'
import { ThreePanel, AnimationSvgCanvas } from '@/components/Layout'
import {
  GaokaoToolHeader,
  ScoringCardSection,
  GaokaoVariantQuiz,
  AnimationControls,
} from '@/components/UI'
import { useAnimationViewport } from '@/hooks'
import { useAnimationFrame } from '@/utils/animation'
import { CANVAS_PRESETS } from '@/theme'
import { getModelQuizData } from '@/data/quiz'
import { FlaskConical, Check } from 'lucide-react'
import { FUNCTIONAL_GROUPS, PRESET_MOLECULES } from './constants'
import type { QualitativeTestReagentId } from './types'
import { useOrganicQuantitative } from './hooks/useOrganicQuantitative'
import {
  QUALITATIVE_REAGENTS,
  evaluateQualitativeExperiment,
  getExperimentStepActions,
  pickRecommendedReagent,
} from './hooks/useOrganicExperimentSim'
import { OrganicLeftPanel } from './components/OrganicLeftPanel'
import { OrganicExperimentLabScene } from './components/OrganicExperimentLabScene'
import { OrganicQuantitativePanel } from './components/OrganicQuantitativePanel'
import { OrganicFullMatrixView } from './components/OrganicFullMatrixView'
import { OrganicRightPanel } from './components/OrganicRightPanel'

const MAX_ANIM_TIME = 6.0 // 单位：秒
const STAGE_ADD_END_TIME = 1.8 // 加料阶段终点（progress = 0.30）
const MAX_FRAME_DELTA_MS = 50 // 单帧步长上限，杜绝切换重渲染跳帧

export const OrganicFunctionalMatrixCanvas: React.FC = () => {
  const modelId = 'model-organic-matrix'
  const quizData = getModelQuizData(modelId)

  // 视角模式 (0: 矩阵探究 | 1: 规范踩分 | 2: 真题研析)
  const [viewMode, setViewMode] = useState<number>(0)

  // 左屏模式 ('preset': 典型分子 | 'custom': 自由组装 | 'matrix': 全景大表)
  const [panelMode, setPanelMode] = useState<'preset' | 'custom' | 'matrix'>('preset')

  // 状态：选中的官能团与各官能团数量（默认选中阿司匹林）
  const [selectedGroupId, setSelectedGroupId] = useState<string>('phenol-ester')
  const [groupCounts, setGroupCounts] = useState<Record<string, number>>({
    'benzene-ring': 1,
    'phenol-ester': 1,
    'carboxyl-cooh': 1,
  })

  // 中屏定性实验动画状态（严格 0.0s 手动初态 + 分步或全自动时间轴控制）
  const [activeReagent, setActiveReagent] = useState<QualitativeTestReagentId>('nahco3')
  const [animTime, setAnimTime] = useState<number>(0)
  const [animSpeed, setAnimSpeed] = useState<number>(1)
  const [isAnimating, setIsAnimating] = useState<boolean>(false)
  const [stopAtTime, setStopAtTime] = useState<number | null>(null)
  const animProgress = Math.max(0, Math.min(1, animTime / MAX_ANIM_TIME))

  useAnimationFrame(
    useCallback(
      (deltaMs: number) => {
        const clampedDeltaMs = Math.min(deltaMs, MAX_FRAME_DELTA_MS)
        const targetEnd = stopAtTime ?? MAX_ANIM_TIME
        setAnimTime((prev) => {
          const next = prev + (clampedDeltaMs / 1000) * animSpeed
          if (next >= targetEnd) {
            setIsAnimating(false)
            setStopAtTime(null)
            return targetEnd
          }
          return next
        })
      },
      [animSpeed, stopAtTime]
    ),
    { playing: isAnimating && viewMode === 0 && panelMode !== 'matrix' }
  )

  const resetAnimationToStart = useCallback(() => {
    setAnimTime(0)
    setIsAnimating(false)
    setStopAtTime(null)
  }, [])

  const handleRunStep1 = useCallback(() => {
    setAnimTime(0)
    setStopAtTime(STAGE_ADD_END_TIME)
    setIsAnimating(true)
  }, [])

  const handleRunStep2 = useCallback(() => {
    setStopAtTime(null)
    if (animTime < STAGE_ADD_END_TIME - 0.01 || animTime >= MAX_ANIM_TIME - 0.01) {
      setAnimTime(STAGE_ADD_END_TIME)
    }
    setIsAnimating(true)
  }, [animTime])

  const handlePlayPause = useCallback(() => {
    if (isAnimating) {
      setIsAnimating(false)
      return
    }
    setStopAtTime(null)
    if (animTime >= MAX_ANIM_TIME - 0.01) {
      setAnimTime(0)
    }
    setIsAnimating(true)
  }, [isAnimating, animTime])

  const handleResetAnimation = useCallback(() => {
    resetAnimationToStart()
  }, [resetAnimationToStart])

  const handleTimeChange = useCallback((t: number) => {
    setStopAtTime(null)
    setAnimTime(Math.max(0, Math.min(MAX_ANIM_TIME, t)))
  }, [])

  // 画布自适应（splitH 420×650 专用于定性实验台动画）
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitH,
  })

  // 识别当前匹配的母题预设
  const activePresetId = useMemo(() => {
    if (panelMode !== 'preset') return undefined
    for (const preset of PRESET_MOLECULES) {
      const presetEntries = Object.entries(preset.counts)
      const currentNonZero = Object.entries(groupCounts).filter(([, count]) => count > 0)
      if (presetEntries.length !== currentNonZero.length) continue

      const isMatch = presetEntries.every(
        ([id, count]) => (groupCounts[id] || 0) === count
      )
      if (isMatch) return preset.id
    }
    return undefined
  }, [groupCounts, panelMode])

  // 纯计算：定量消耗与实验现象仿真
  const consumption = useOrganicQuantitative(groupCounts, activePresetId)
  const simResult = useMemo(
    () => evaluateQualitativeExperiment(activeReagent, groupCounts, consumption, activePresetId),
    [activeReagent, groupCounts, consumption, activePresetId]
  )
  const stepActions = useMemo(() => getExperimentStepActions(simResult), [simResult])
  const activePreset = useMemo(() => {
    if (!activePresetId) return null
    return PRESET_MOLECULES.find((preset) => preset.id === activePresetId) ?? null
  }, [activePresetId])
  const selectedGroup = FUNCTIONAL_GROUPS.find((g) => g.id === selectedGroupId)

  const handlePanelModeChange = useCallback(
    (mode: 'preset' | 'custom' | 'matrix') => {
      setPanelMode(mode)
      resetAnimationToStart()
    },
    [resetAnimationToStart]
  )

  const handleChangeCount = useCallback((id: string, delta: number) => {
    setGroupCounts((prev) => {
      const current = prev[id] || 0
      const next = Math.max(0, current + delta)
      return { ...prev, [id]: next }
    })
    resetAnimationToStart()
  }, [resetAnimationToStart])

  const handleApplyPreset = useCallback(
    (presetCounts: Record<string, number>, focusGroupId?: string) => {
      setGroupCounts(presetCounts)
      if (focusGroupId) {
        setSelectedGroupId(focusGroupId)
      }
      const matched = PRESET_MOLECULES.find((p) => {
        const entries = Object.entries(p.counts)
        const nonZero = Object.entries(presetCounts).filter(([, c]) => c > 0)
        return (
          entries.length === nonZero.length &&
          entries.every(([k, v]) => (presetCounts[k] || 0) === v)
        )
      })
      const rec = pickRecommendedReagent(presetCounts, matched?.id, focusGroupId)
      setActiveReagent(rec)
      resetAnimationToStart()
    },
    [resetAnimationToStart]
  )

  const handleResetCounts = useCallback(() => {
    setGroupCounts({})
    resetAnimationToStart()
  }, [resetAnimationToStart])

  const handleAddGroupToCustom = useCallback(
    (id: string) => {
      const nextCounts = {
        ...groupCounts,
        [id]: (groupCounts[id] || 0) + 1,
      }
      setGroupCounts(nextCounts)
      setSelectedGroupId(id)
      setPanelMode('custom')
      setActiveReagent(pickRecommendedReagent(nextCounts, undefined, id))
      resetAnimationToStart()
    },
    [groupCounts, resetAnimationToStart]
  )

  const handleSelectReagent = useCallback(
    (reagent: QualitativeTestReagentId) => {
      setActiveReagent(reagent)
      resetAnimationToStart()
    },
    [resetAnimationToStart]
  )

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden select-none">
      {/* 1. 统一顶栏 */}
      <GaokaoToolHeader
        modelId={modelId}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* 2. 三栏工作区 */}
      <div className="flex-1 overflow-hidden">
        <ThreePanel
          left={
            <OrganicLeftPanel
              panelMode={panelMode}
              onPanelModeChange={handlePanelModeChange}
              selectedGroupId={selectedGroupId}
              groupCounts={groupCounts}
              onSelectGroup={setSelectedGroupId}
              onChangeCount={handleChangeCount}
              onApplyPreset={handleApplyPreset}
              onResetCounts={handleResetCounts}
            />
          }
          center={
            <div className="w-full h-full flex flex-col overflow-hidden">
              {viewMode === 0 && (
                panelMode === 'matrix' ? (
                  <OrganicFullMatrixView
                    selectedGroupId={selectedGroupId}
                    onSelectGroup={setSelectedGroupId}
                    onAddGroupToCustom={handleAddGroupToCustom}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col overflow-hidden">
                    {/* 定性鉴别实验台控制条 */}
                    <div className="px-3 py-1.5 border-b border-slate-200/80 flex items-center justify-between gap-2 flex-wrap shrink-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-slate-600 flex items-center gap-1 mr-1">
                          <FlaskConical className="w-3.5 h-3.5 text-indigo-600" />
                          定性实验台:
                        </span>
                        {QUALITATIVE_REAGENTS.map((item) => {
                          const isActive = activeReagent === item.id
                          return (
                            <button
                              key={item.id}
                              onClick={() => handleSelectReagent(item.id)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                              }`}
                            >
                              {item.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="flex-1 min-h-0 flex overflow-hidden">
                      <div className="w-[46%] min-w-[260px] h-full overflow-hidden">
                        <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
                          <OrganicExperimentLabScene
                            simResult={simResult}
                            progress={animProgress}
                            font={canvasSize.font}
                          />
                        </AnimationSvgCanvas>
                      </div>

                      <div className="flex-1 min-w-0 h-full overflow-hidden">
                        <OrganicQuantitativePanel
                          consumption={consumption}
                          groupCounts={groupCounts}
                          activePreset={activePreset}
                        />
                      </div>
                    </div>

                    {/* 精简分步手动实验操作条 + 通用时间轴控制 */}
                    <div className="px-3 pb-2 pt-1 space-y-1 shrink-0">
                      <div className="bg-white rounded-lg border border-neutral-200 px-2.5 py-1 flex items-center justify-between gap-2 flex-wrap shadow-2xs">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-bold text-slate-500">分步实验：</span>
                          <button
                            onClick={handleRunStep1}
                            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1 ${
                              animTime >= STAGE_ADD_END_TIME - 0.02
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 shadow-2xs'
                            }`}
                          >
                            {animTime >= STAGE_ADD_END_TIME - 0.02 && (
                              <Check className="w-3 h-3 text-emerald-600" />
                            )}
                            <span>{stepActions.step1Label}</span>
                          </button>

                          <button
                            onClick={handleRunStep2}
                            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1 ${
                              animTime >= MAX_ANIM_TIME - 0.02
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : animTime >= STAGE_ADD_END_TIME - 0.02
                                  ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 shadow-2xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                            }`}
                          >
                            {animTime >= MAX_ANIM_TIME - 0.02 && (
                              <Check className="w-3 h-3 text-emerald-600" />
                            )}
                            <span>{stepActions.step2Label}</span>
                          </button>
                        </div>

                        {animTime >= STAGE_ADD_END_TIME - 0.02 && animTime < MAX_ANIM_TIME - 0.02 && (
                          <span className="text-[11px] text-indigo-700 font-medium">
                            {stepActions.step1Hint}
                          </span>
                        )}
                      </div>

                      <AnimationControls
                        isPlaying={isAnimating}
                        speed={animSpeed}
                        time={animTime}
                        maxTime={MAX_ANIM_TIME}
                        onPlayPause={handlePlayPause}
                        onReset={handleResetAnimation}
                        onSpeedChange={setAnimSpeed}
                        onTimeChange={handleTimeChange}
                        controlsMode="timed"
                      />
                    </div>
                  </div>
                )
              )}

              {viewMode === 1 && quizData && (
                <div className="w-full max-w-4xl mx-auto py-4 overflow-y-auto">
                  <ScoringCardSection steps={quizData.scoringSteps} />
                </div>
              )}

              {viewMode === 2 && quizData && (
                <div className="w-full max-w-4xl mx-auto py-4 overflow-y-auto">
                  <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
                </div>
              )}
            </div>
          }
          right={
            <OrganicRightPanel
              panelMode={panelMode}
              activePresetId={activePresetId}
              groupCounts={groupCounts}
              selectedGroup={selectedGroup}
              consumption={consumption}
              onSelectGroup={setSelectedGroupId}
            />
          }
        />
      </div>
    </div>
  )
}
