import { useState, useCallback, useMemo } from 'react'
import { useGaokaoTimeline } from '@/hooks'
import type { AnimationStage } from '@/components/UI'
import type {
  RetrosynthesisModelId,
  RetrosynthesisModelData,
  RetrosynthesisStep,
} from '../types'
import {
  RETRO_MODELS_DATA,
  GAOKAO_PROTECTION_CHEAT_SHEET,
  BENZENE_DIRECTING_RULES,
} from '../data/retrosynthesisData'

const SECONDS_PER_STEP = 4

export function useOrganicRetrosynthesisChemistry(active = true) {
  const [modelId, setModelId] = useState<RetrosynthesisModelId>('textbook-ester-route')
  const [showCrashContrast, setShowCrashContrast] = useState<boolean>(false)
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false)
  const [quizMaskMode, setQuizMaskModeRaw] = useState<boolean>(false)
  const [revealedIndices, setRevealedIndices] = useState<number[]>([])

  const currentModel: RetrosynthesisModelData = useMemo(() => {
    return RETRO_MODELS_DATA[modelId] || RETRO_MODELS_DATA['textbook-ester-route']
  }, [modelId])

  const totalSteps = currentModel.steps.length
  const maxTime = totalSteps * SECONDS_PER_STEP

  const timeline = useGaokaoTimeline({
    maxTime,
    initialTime: 0,
    autoPlay: true,
    active,
    loop: false,
    phaseRate: 0.45,
    resetKey: modelId,
  })

  const currentStepIndex = Math.min(
    totalSteps - 1,
    Math.floor(timeline.animTime / SECONDS_PER_STEP),
  )

  const stepProgress = Math.min(
    1,
    Math.max(0, (timeline.animTime - currentStepIndex * SECONDS_PER_STEP) / SECONDS_PER_STEP),
  )

  const currentStep: RetrosynthesisStep = useMemo(() => {
    return currentModel.steps[currentStepIndex] || currentModel.steps[0]
  }, [currentModel, currentStepIndex])

  const stages: AnimationStage[] = useMemo(
    () =>
      currentModel.steps.map((st, idx) => ({
        time: idx * SECONDS_PER_STEP,
        label: st.stageLabel,
      })),
    [currentModel],
  )

  const selectModel = useCallback((id: RetrosynthesisModelId) => {
    setModelId(id)
    setShowCrashContrast(false)
    setShowCheatSheet(false)
    setRevealedIndices([])
  }, [])

  const setQuizMaskMode = useCallback((val: boolean) => {
    setQuizMaskModeRaw(val)
    setRevealedIndices([])
    if (val) setShowCheatSheet(false)
  }, [])

  const toggleCrashContrast = useCallback(
    (next?: boolean) => {
      const target = typeof next === 'boolean' ? next : !showCrashContrast
      setShowCrashContrast(target)
      if (target) setShowCheatSheet(false)
    },
    [showCrashContrast],
  )

  const toggleCheatSheet = useCallback(
    (next?: boolean) => {
      const target = typeof next === 'boolean' ? next : !showCheatSheet
      setShowCheatSheet(target)
      if (target) setShowCrashContrast(false)
    },
    [showCheatSheet],
  )

  const toggleQuizMaskMode = useCallback(
    (next?: boolean) => {
      const target = typeof next === 'boolean' ? next : !quizMaskMode
      setQuizMaskModeRaw(target)
      setRevealedIndices([])
      if (target) setShowCheatSheet(false)
    },
    [quizMaskMode],
  )

  const toggleRevealIndex = useCallback((idx: number) => {
    setRevealedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    )
  }, [])

  const revealAllMask = useCallback(() => {
    setRevealedIndices(currentModel.routeChain.map((_, i) => i))
  }, [currentModel])

  const jumpToStep = useCallback(
    (idx: number) => {
      const clamped = Math.min(totalSteps - 1, Math.max(0, idx))
      timeline.handleTimeChange(clamped * SECONDS_PER_STEP + 0.01)
      if (!timeline.isPlaying) {
        timeline.handlePlayPause()
      }
    },
    [totalSteps, timeline],
  )

  const handleReset = useCallback(() => {
    timeline.handleReset()
    setShowCrashContrast(false)
  }, [timeline])

  const resetAll = useCallback(() => {
    setShowCrashContrast(false)
    setShowCheatSheet(false)
    setQuizMaskModeRaw(false)
    setRevealedIndices([])
    timeline.resetAllPlayback()
  }, [timeline])

  return {
    modelId,
    selectModel,
    currentModel,
    currentStepIndex,
    currentStep,
    totalSteps,
    stepProgress,
    stages,
    timeline,
    jumpToStep,
    handleReset,
    resetAll,
    showCrashContrast,
    setShowCrashContrast,
    toggleCrashContrast,
    showCheatSheet,
    setShowCheatSheet,
    toggleCheatSheet,
    quizMaskMode,
    setQuizMaskMode,
    toggleQuizMaskMode,
    revealedIndices,
    toggleRevealIndex,
    revealAllMask,
    cheatSheet: GAOKAO_PROTECTION_CHEAT_SHEET,
    benzeneDirectingRules: BENZENE_DIRECTING_RULES,
  }
}
