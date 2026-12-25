import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import type { AnimationStage } from '@/components/UI'
import { buildGaokaoPlayback, useAnimationViewport, useGaokaoTimeline } from '@/hooks'
import { CANVAS_PRESETS } from '@/theme'
import { getModelQuizData } from '@/data/quiz'
import { ION_DATA } from './constants'
import type { InquiryMode } from './types'
import { useIonCoexistence } from './hooks/useIonCoexistence'
import { IonLeftPanel } from './components/IonLeftPanel'
import { IonMatrixScene } from './components/IonMatrixScene'
import { IonRightPanel } from './components/IonRightPanel'
import { IonCoexistenceMatrixView } from './components/IonCoexistenceMatrixView'
import { IonMechanismGridView } from './components/IonMechanismGridView'

const ION_MAX_TIME = 9

const SINGLE_TEST_STAGES: AnimationStage[] = [
  { time: 0, label: '初始待测样', hint: '观察待测溶液本色与试剂准备状态' },
  { time: 3, label: '滴加少量试剂', hint: '观察第一阶段沉淀/显色/气体特征现象' },
  { time: 6, label: '继续滴加过量', hint: '观察过量溶解、氧化变色或加热反应' },
]

const COEXISTENCE_STAGES: AnimationStage[] = [
  { time: 0, label: '离子混合', hint: '将选定阴阳离子放入同一烧杯溶液' },
  { time: 3, label: '冲突判定', hint: '逐对排查沉淀、气体、氧化还原、双水解与络合' },
  { time: 6, label: '现象呈现', hint: '观察特征沉淀颜色或逸出气体结果' },
]

export const IonMatrixCanvas: React.FC = () => {
  const modelId = 'model-ion-matrix'
  const quizData = getModelQuizData(modelId)

  // 视角模式 (0: 矩阵探究 | 1: 规范踩分 | 2: 变式演练)
  const [viewMode, setViewMode] = useState<number>(0)

  // 探究状态：支持 4 档模式 (single-test | coexistence-check | mechanism-grid | coexistence-matrix)
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('single-test')
  const [selectedIonId, setSelectedIonId] = useState<string>('Fe3+')
  const [selectedReagentId, setSelectedReagentId] = useState<string>('fe3-kscn')
  const [coexistenceSelectedIons, setCoexistenceSelectedIons] = useState<string[]>([
    'Fe3+',
    'I-',
    'Cl-',
  ])
  const [selectedMatrixPair, setSelectedMatrixPair] = useState<{
    cationId: string
    anionId: string
  }>({
    cationId: 'Al3+',
    anionId: 'HCO3-',
  })

  const isStaticView = inquiryMode === 'mechanism-grid' || inquiryMode === 'coexistence-matrix'
  const resetKey = `${inquiryMode}|${selectedIonId}|${selectedReagentId}`

  // 统一时间轴（single-test / coexistence-check 初始停在 t=0，点击滴管或播放键推进）
  const timeline = useGaokaoTimeline({
    maxTime: ION_MAX_TIME,
    initialTime: 0,
    autoPlay: false,
    active: viewMode === 0 && !isStaticView,
    loop: false,
    resetKey,
  })

  const stopAtTimeRef = useRef<number | null>(null)

  const dropCount = timeline.animTime < 2.95 ? 0 : timeline.animTime < 5.95 ? 1 : 2
  const stageStart = dropCount === 1 ? 3 : dropCount === 2 ? 6 : 0
  // 静止停稳态至少完整呈现 (stepProgress = 1)，避免卡在半成品；播放中按 1.2s 平滑演进
  const stepProgress =
    dropCount === 0
      ? 1
      : !timeline.isPlaying
      ? 1
      : Math.min(1, Math.max(0.15, (timeline.animTime - stageStart) / 1.2))

  // 单步滴管自动停表（仅在点击滴管触发单阶段播放时生效）
  useEffect(() => {
    if (!timeline.isPlaying || stopAtTimeRef.current === null) return
    if (timeline.animTime >= stopAtTimeRef.current) {
      timeline.handleTimeChange(stopAtTimeRef.current)
      stopAtTimeRef.current = null
      timeline.handlePlayPause()
    }
  }, [timeline])

  const activeStages = inquiryMode === 'coexistence-check' ? COEXISTENCE_STAGES : SINGLE_TEST_STAGES
  const progressText = useMemo(() => {
    const idx = dropCount
    return `阶段 ${idx + 1}/3 · ${activeStages[idx].label}`
  }, [dropCount, activeStages])

  // 画布自适应（直接解构 vp.designFont，彻底消除双重缩水）
  const { containerRef, vp, font } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })

  // 纯计算：共存冲突检测
  const coexistenceResult = useIonCoexistence(coexistenceSelectedIons)
  const selectedIon = ION_DATA.find((i) => i.id === selectedIonId)
  const selectedReagent =
    selectedIon?.reagentOptions.find((r) => r.id === selectedReagentId) ||
    selectedIon?.reagentOptions[0]

  const ensureExploreView = useCallback(() => {
    setViewMode((prev) => (prev === 0 ? prev : 0))
  }, [])

  const handleSelectMode = useCallback(
    (mode: InquiryMode) => {
      ensureExploreView()
      stopAtTimeRef.current = null
      setInquiryMode(mode)
      if (mode === 'coexistence-check') {
        timeline.restartFromZero()
      }
    },
    [ensureExploreView, timeline],
  )

  const handleSelectIon = useCallback(
    (id: string) => {
      ensureExploreView()
      setSelectedIonId(id)
      const targetIon = ION_DATA.find((i) => i.id === id)
      if (targetIon && targetIon.reagentOptions.length > 0) {
        setSelectedReagentId(targetIon.reagentOptions[0].id)
      }
      timeline.handleReset()
    },
    [ensureExploreView, timeline],
  )

  const handleSelectReagent = useCallback(
    (reagentId: string) => {
      ensureExploreView()
      setSelectedReagentId(reagentId)
      timeline.handleReset()
    },
    [ensureExploreView, timeline],
  )

  const handleToggleCoexistenceIon = useCallback(
    (id: string) => {
      ensureExploreView()
      setCoexistenceSelectedIons((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      )
    },
    [ensureExploreView],
  )

  const handleResetCoexistence = useCallback(() => {
    ensureExploreView()
    setCoexistenceSelectedIons([])
    timeline.handleReset()
  }, [ensureExploreView, timeline])

  const handleDropReagent = useCallback(() => {
    ensureExploreView()
    if (dropCount === 0) {
      timeline.handleTimeChange(3.0)
      stopAtTimeRef.current = 5.6
      if (!timeline.isPlaying) timeline.handlePlayPause()
    } else if (dropCount === 1) {
      timeline.handleTimeChange(6.0)
      stopAtTimeRef.current = 8.8
      if (!timeline.isPlaying) timeline.handlePlayPause()
    } else {
      stopAtTimeRef.current = null
      timeline.handleReset()
    }
  }, [ensureExploreView, dropCount, timeline])

  const handleResetReaction = useCallback(() => {
    stopAtTimeRef.current = null
    timeline.handleReset()
  }, [timeline])

  const handleSelectMatrixPair = useCallback(
    (cationId: string, anionId: string) => {
      ensureExploreView()
      setSelectedMatrixPair({ cationId, anionId })
    },
    [ensureExploreView],
  )

  const handleNavigateToBeaker = useCallback(
    (cationId: string, anionId: string) => {
      ensureExploreView()
      if (inquiryMode === 'mechanism-grid') {
        if (cationId === 'H+' && anionId === 'I-') {
          setCoexistenceSelectedIons(['H+', 'NO3-', 'I-'])
          setInquiryMode('coexistence-check')
          return
        }
        if (cationId === 'Fe2+' && anionId === 'NO3-') {
          setCoexistenceSelectedIons(['Fe2+', 'NO3-', 'H+'])
          setInquiryMode('coexistence-check')
          return
        }
        if (cationId === 'Fe2+' && anionId === 'Cr2O72-') {
          setCoexistenceSelectedIons(['Fe2+', 'Cr2O72-', 'H+'])
          setInquiryMode('coexistence-check')
          return
        }
      }
      setCoexistenceSelectedIons([cationId, anionId])
      setInquiryMode('coexistence-check')
    },
    [ensureExploreView, inquiryMode],
  )

  const handleLoadPresetPair = useCallback(
    (cationId: string, anionId: string) => {
      ensureExploreView()
      setSelectedMatrixPair({ cationId, anionId })
    },
    [ensureExploreView],
  )

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      playback={
        isStaticView
          ? 'none'
          : {
              ...buildGaokaoPlayback(timeline, {
                controlsMode: 'timed',
                stages: activeStages,
                showStepButtons: true,
                progressText,
                onReset: handleResetReaction,
              }),
              onPlayPause: () => {
                // 用户手动点底栏播放键时解除单步停表，允许完整播放全部阶段
                stopAtTimeRef.current = null
                timeline.handlePlayPause()
              },
              onTimeChange: (nextTime: number) => {
                stopAtTimeRef.current = null
                timeline.handleTimeChange(nextTime)
              },
            }
      }
      left={
        <IonLeftPanel
          inquiryMode={inquiryMode}
          selectedIonId={selectedIonId}
          selectedReagentId={selectedReagentId}
          coexistenceSelectedIons={coexistenceSelectedIons}
          dropCount={dropCount}
          selectedMatrixPair={selectedMatrixPair}
          onSelectMode={handleSelectMode}
          onSelectIon={handleSelectIon}
          onSelectReagent={handleSelectReagent}
          onToggleCoexistenceIon={handleToggleCoexistenceIon}
          onDropReagent={handleDropReagent}
          onResetReaction={handleResetReaction}
          onResetCoexistence={handleResetCoexistence}
          onLoadPresetPair={handleLoadPresetPair}
        />
      }
      center={
        <div className="w-full h-full flex flex-col overflow-hidden">
          {inquiryMode === 'mechanism-grid' ? (
            <IonMechanismGridView
              selectedPair={selectedMatrixPair}
              onSelectPair={handleSelectMatrixPair}
              onNavigateToBeaker={handleNavigateToBeaker}
            />
          ) : inquiryMode === 'coexistence-matrix' ? (
            <IonCoexistenceMatrixView
              selectedPair={selectedMatrixPair}
              onSelectPair={handleSelectMatrixPair}
              onNavigateToBeaker={handleNavigateToBeaker}
            />
          ) : (
            <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
              <IonMatrixScene
                mode={inquiryMode}
                selectedIon={selectedIon}
                selectedReagent={selectedReagent}
                dropCount={dropCount}
                coexistenceIons={coexistenceResult.selectedIonObjects}
                conflicts={coexistenceResult.conflicts}
                animTime={timeline.animTime}
                stepProgress={stepProgress}
                font={font}
                onDropReagent={handleDropReagent}
                onResetReaction={handleResetReaction}
              />
            </AnimationSvgCanvas>
          )}
        </div>
      }
      right={
        <IonRightPanel
          inquiryMode={inquiryMode}
          selectedIon={selectedIon}
          selectedReagent={selectedReagent}
          dropCount={dropCount}
          conflicts={coexistenceResult.conflicts}
          coexistenceIons={coexistenceResult.selectedIonObjects}
          selectedPair={selectedMatrixPair}
          onNavigateToBeaker={handleNavigateToBeaker}
        />
      }
    />
  )
}
