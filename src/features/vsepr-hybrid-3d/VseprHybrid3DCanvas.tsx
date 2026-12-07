import React, { useCallback, useMemo, useState } from 'react'
import { ThreePanel } from '@/components/Layout'
import type { GaokaoPlaybackConfig } from '@/components/Layout/GaokaoModelShell'
import {
  GaokaoToolHeader,
  ScoringCardSection,
  GaokaoVariantQuiz,
} from '@/components/UI'
import { getModelQuizData } from '@/data/quiz'
import { useGaokaoTimeline } from '@/hooks/useGaokaoTimeline'
import type { DisplayMode } from './types'
import { VSEPR_MOLECULE_MAP } from './data/vseprData'
import { useVseprChemistry } from './hooks/useVseprChemistry'
import { VseprLeftPanel } from './components/VseprLeftPanel'
import { VseprCenterView } from './components/VseprCenterView'
import { VseprRightPanel } from './components/VseprRightPanel'

const REPULSION_MAX_TIME = 2.4

export const VseprHybrid3DCanvas: React.FC = () => {
  const modelId = 'model-vsepr-hybrid-3d'
  const quizData = getModelQuizData(modelId)

  const [viewMode, setViewMode] = useState<number>(0)
  const [selectedMoleculeId, setSelectedMoleculeId] = useState<string>('ch4')
  const [displayMode, setDisplayMode] = useState<DisplayMode>('ball_stick')
  const [showAngleAnnotation, setShowAngleAnnotation] = useState<boolean>(true)
  const [showSpaceFilling, setShowSpaceFilling] = useState<boolean>(false)

  const currentMolecule = VSEPR_MOLECULE_MAP[selectedMoleculeId] || VSEPR_MOLECULE_MAP.ch4
  const canAnimateCompression = Boolean(currentMolecule.idealAtomPositions)

  const timeline = useGaokaoTimeline({
    maxTime: REPULSION_MAX_TIME,
    initialTime: REPULSION_MAX_TIME,
    autoPlay: false,
    active: viewMode === 0 && displayMode === 'repulsion_demo' && canAnimateCompression,
  })

  const compressionProgress =
    displayMode === 'repulsion_demo' && canAnimateCompression
      ? Math.min(1, Math.max(0, timeline.animTime / timeline.maxTime))
      : 1

  const calcResult = useVseprChemistry(currentMolecule)

  const { restartFromZero, handleTimeChange } = timeline

  const syncRepulsionPlayback = useCallback(
    (molId: string, mode: DisplayMode) => {
      const mol = VSEPR_MOLECULE_MAP[molId]
      if (mode === 'repulsion_demo' && mol?.idealAtomPositions) {
        restartFromZero()
      } else {
        handleTimeChange(REPULSION_MAX_TIME)
      }
    },
    [restartFromZero, handleTimeChange],
  )

  const handleSelectMoleculeId = useCallback(
    (id: string) => {
      setSelectedMoleculeId(id)
      syncRepulsionPlayback(id, displayMode)
    },
    [displayMode, syncRepulsionPlayback],
  )

  const handleChangeDisplayMode = useCallback(
    (mode: DisplayMode) => {
      setDisplayMode(mode)
      syncRepulsionPlayback(selectedMoleculeId, mode)
    },
    [selectedMoleculeId, syncRepulsionPlayback],
  )

  const repulsionPlayback = useMemo<GaokaoPlaybackConfig | undefined>(() => {
    if (displayMode !== 'repulsion_demo' || !canAnimateCompression) return undefined
    const hasLonePairs = currentMolecule.lonePairs > 0
    return {
      controlsMode: 'timed',
      isPlaying: timeline.isPlaying,
      speed: timeline.speed,
      time: timeline.animTime,
      maxTime: timeline.maxTime,
      stages: [
        { label: '理想构型', time: 0 },
        { label: hasLonePairs ? '孤对挤压' : '键角畸变', time: 1.2 },
        { label: '实测构型', time: REPULSION_MAX_TIME },
      ],
      showStepButtons: false,
      onPlayPause: timeline.handlePlayPause,
      onReset: timeline.handleReset,
      onSpeedChange: timeline.setSpeed,
      onTimeChange: timeline.handleTimeChange,
    }
  }, [
    displayMode,
    canAnimateCompression,
    currentMolecule.lonePairs,
    timeline.isPlaying,
    timeline.speed,
    timeline.animTime,
    timeline.maxTime,
    timeline.handlePlayPause,
    timeline.handleReset,
    timeline.setSpeed,
    timeline.handleTimeChange,
  ])

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden select-none">
      <GaokaoToolHeader
        modelId={modelId}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      <div className="flex-1 overflow-hidden">
        <div className={viewMode === 0 ? 'w-full h-full' : 'hidden'}>
          <ThreePanel
            left={
              <VseprLeftPanel
                selectedMoleculeId={selectedMoleculeId}
                onSelectMoleculeId={handleSelectMoleculeId}
                displayMode={displayMode}
                onChangeDisplayMode={handleChangeDisplayMode}
                showAngleAnnotation={showAngleAnnotation}
                onToggleAngleAnnotation={setShowAngleAnnotation}
                showSpaceFilling={showSpaceFilling}
                onToggleSpaceFilling={setShowSpaceFilling}
              />
            }
            center={
              <VseprCenterView
                molecule={currentMolecule}
                displayMode={displayMode}
                showAngleAnnotation={showAngleAnnotation}
                showSpaceFilling={showSpaceFilling}
                compressionProgress={compressionProgress}
                repulsionPlayback={repulsionPlayback}
              />
            }
            right={<VseprRightPanel calcResult={calcResult} displayMode={displayMode} />}
          />
        </div>

        {viewMode === 1 && quizData && (
          <div className="w-full h-full bg-slate-50 overflow-y-auto py-6 px-4">
            <div className="max-w-4xl mx-auto">
              <ScoringCardSection steps={quizData.scoringSteps} />
            </div>
          </div>
        )}

        {viewMode === 2 && quizData && (
          <div className="w-full h-full bg-slate-50 overflow-y-auto py-6 px-4">
            <div className="max-w-4xl mx-auto">
              <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
