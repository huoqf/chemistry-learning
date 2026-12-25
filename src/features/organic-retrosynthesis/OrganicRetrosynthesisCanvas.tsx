import { useState, useCallback } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import { buildGaokaoPlayback } from '@/hooks'
import { getModelQuizData } from '@/data/quiz'
import { useOrganicRetrosynthesisChemistry } from './hooks/useOrganicRetrosynthesisChemistry'
import { OrganicRetrosynthesisLeftPanel } from './components/OrganicRetrosynthesisLeftPanel'
import { OrganicRetrosynthesisCenterView } from './components/OrganicRetrosynthesisCenterView'
import { OrganicRetrosynthesisRightPanel } from './components/OrganicRetrosynthesisRightPanel'
import type { RetrosynthesisModelId } from './types'

export function OrganicRetrosynthesisCanvas() {
  const [viewMode, setViewMode] = useState<number>(0)

  const {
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
    toggleCrashContrast,
    showCheatSheet,
    toggleCheatSheet,
    quizMaskMode,
    toggleQuizMaskMode,
    revealedIndices,
    toggleRevealIndex,
    revealAllMask,
    cheatSheet,
    benzeneDirectingRules,
  } = useOrganicRetrosynthesisChemistry(viewMode === 0)

  const ensureExploreView = useCallback(() => {
    setViewMode((prev) => (prev === 0 ? prev : 0))
  }, [])

  const handleSelectModel = useCallback(
    (id: RetrosynthesisModelId) => {
      ensureExploreView()
      selectModel(id)
    },
    [ensureExploreView, selectModel],
  )

  const handleToggleCrashContrast = useCallback(
    (next?: boolean) => {
      ensureExploreView()
      toggleCrashContrast(next)
    },
    [ensureExploreView, toggleCrashContrast],
  )

  const handleToggleCheatSheet = useCallback(
    (next?: boolean) => {
      ensureExploreView()
      toggleCheatSheet(next)
    },
    [ensureExploreView, toggleCheatSheet],
  )

  const handleToggleQuizMaskMode = useCallback(
    (next?: boolean) => {
      ensureExploreView()
      toggleQuizMaskMode(next)
    },
    [ensureExploreView, toggleQuizMaskMode],
  )

  const handleResetAll = useCallback(() => {
    ensureExploreView()
    resetAll()
  }, [ensureExploreView, resetAll])

  const quizData = getModelQuizData('model-organic-retrosynthesis')

  return (
    <GaokaoModelShell
      modelId="model-organic-retrosynthesis"
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      playback={buildGaokaoPlayback(timeline, {
        stages,
        progressText: `第 ${currentStepIndex + 1} / ${totalSteps} 步 · ${currentStep.stageLabel}`,
        onReset: handleReset,
      })}
      left={
        <OrganicRetrosynthesisLeftPanel
          modelId={modelId}
          onSelectModel={handleSelectModel}
          currentModel={currentModel}
          showCrashContrast={showCrashContrast}
          onToggleCrashContrast={handleToggleCrashContrast}
          showCheatSheet={showCheatSheet}
          onToggleCheatSheet={handleToggleCheatSheet}
          quizMaskMode={quizMaskMode}
          onToggleQuizMaskMode={handleToggleQuizMaskMode}
          onResetAll={handleResetAll}
        />
      }
      center={
        <OrganicRetrosynthesisCenterView
          currentModel={currentModel}
          currentStep={currentStep}
          currentStepIndex={currentStepIndex}
          stepProgress={stepProgress}
          tick={timeline.tick}
          onJumpToStep={jumpToStep}
          showCrashContrast={showCrashContrast}
          onToggleCrashContrast={() => toggleCrashContrast()}
          showCheatSheet={showCheatSheet}
          onToggleCheatSheet={() => toggleCheatSheet()}
          quizMaskMode={quizMaskMode}
          revealedIndices={revealedIndices}
          onToggleRevealIndex={toggleRevealIndex}
          onRevealAllMask={revealAllMask}
          cheatSheet={cheatSheet}
          benzeneDirectingRules={benzeneDirectingRules}
        />
      }
      right={
        <OrganicRetrosynthesisRightPanel
          currentModel={currentModel}
          currentStep={currentStep}
        />
      }
    />
  )
}
