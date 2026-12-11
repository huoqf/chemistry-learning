import React, { useState } from 'react'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import { useGaokaoTimeline } from '@/hooks'
import { getModelQuizData } from '@/data/quiz/index'
import { GAOKAO_INFERENCE_CASES, PERIODIC_ELEMENTS } from './data/periodicData'
import {
  PERIODIC_ANIM_MAX_TIME,
  useElementPeriodicChemistry,
} from './hooks/useElementPeriodicChemistry'
import { ElementPeriodicLeftPanel } from './components/ElementPeriodicLeftPanel'
import { ElementPeriodicCenterView } from './components/ElementPeriodicCenterView'
import { ElementPeriodicRightPanel } from './components/ElementPeriodicRightPanel'
import type { ElementPeriodicParams, RadiusGroupId } from './types'

const DEFAULT_PARAMS: ElementPeriodicParams = {
  exploreMode: 'orbital-config',
  selectedAtomicNumber: 6, // 6号碳元素默认
  stateType: 'ground',
  selectedIonCharge: null,
  periodFilter: 2,
  trendMetric: 'ionization',
  isoGroupFilter: '10e',
  inferenceId: 'case-short-period',
}

const PERIOD_DEFAULT_Z: Record<2 | 3 | 4, number> = {
  2: 7,  // N
  3: 15, // P
  4: 33, // As
}

const RADIUS_GROUP_DEFAULT_PARTICLE: Record<
  RadiusGroupId,
  { z: number; stateType: 'ground' | 'ion'; charge: number | null }
> = {
  '10e': { z: 8, stateType: 'ion', charge: -2 },
  '18e': { z: 17, stateType: 'ion', charge: -1 },
  'same-elem': { z: 26, stateType: 'ion', charge: 3 },
  'period-3': { z: 11, stateType: 'ground', charge: null },
}

function getMatchingPeriodFilter(z: number): (2 | 3 | 4) | null {
  if (z >= 3 && z <= 10) return 2
  if (z >= 11 && z <= 18) return 3
  if (z >= 30 && z <= 36) return 4
  return null
}

function isZInPeriodFilter(z: number, periodFilter: 2 | 3 | 4): boolean {
  if (periodFilter === 4) return z >= 30 && z <= 36
  return PERIODIC_ELEMENTS[z]?.period === periodFilter
}

export const ElementPeriodicPropertyCanvas: React.FC = () => {
  const modelId = 'model-element-periodic-property'
  const quizData = getModelQuizData(modelId)

  const [viewMode, setViewMode] = useState<number>(0)
  const [params, setParams] = useState<ElementPeriodicParams>(DEFAULT_PARAMS)

  const hasProcessTimeline =
    params.exploreMode === 'orbital-config' || params.exploreMode === 'step-ion-energy'

  const timeline = useGaokaoTimeline({
    maxTime: PERIODIC_ANIM_MAX_TIME,
    initialTime: PERIODIC_ANIM_MAX_TIME,
    autoPlay: false,
    active: viewMode === 0 && hasProcessTimeline,
  })

  const chemistry = useElementPeriodicChemistry(params, timeline.animTime)

  const handleUpdateParams = (updated: Partial<ElementPeriodicParams>) => {
    setParams((prev) => {
      const next = { ...prev, ...updated }

      if (
        updated.selectedAtomicNumber !== undefined &&
        updated.selectedAtomicNumber !== prev.selectedAtomicNumber &&
        updated.selectedIonCharge === undefined
      ) {
        next.selectedIonCharge = null
      }

      if (updated.exploreMode !== undefined && updated.exploreMode !== prev.exploreMode) {
        if (updated.exploreMode === 'ion-energy') {
          next.stateType = 'ground'
          next.selectedIonCharge = null
          const matchedPeriod = getMatchingPeriodFilter(next.selectedAtomicNumber)
          if (matchedPeriod !== null) {
            next.periodFilter = matchedPeriod
          } else if (!isZInPeriodFilter(next.selectedAtomicNumber, next.periodFilter)) {
            next.selectedAtomicNumber = PERIOD_DEFAULT_Z[next.periodFilter]
          }
        } else if (updated.exploreMode === 'step-ion-energy') {
          next.stateType = 'ground'
          next.selectedIonCharge = null
        } else if (updated.exploreMode === 'radius-matrix') {
          const rep = RADIUS_GROUP_DEFAULT_PARTICLE[next.isoGroupFilter]
          next.selectedAtomicNumber = rep.z
          next.stateType = rep.stateType
          next.selectedIonCharge = rep.charge
        } else if (updated.exploreMode === 'inference-nexus') {
          next.stateType = 'ground'
          next.selectedIonCharge = null
          const activeCase =
            GAOKAO_INFERENCE_CASES.find((c) => c.id === next.inferenceId) || GAOKAO_INFERENCE_CASES[0]
          const inCase = activeCase.elements.some((el) => el.atomicNumber === next.selectedAtomicNumber)
          if (!inCase && activeCase.elements[0]) {
            next.selectedAtomicNumber = activeCase.elements[0].atomicNumber
          }
        }
      }

      if (
        updated.periodFilter !== undefined &&
        updated.periodFilter !== prev.periodFilter &&
        next.exploreMode === 'ion-energy'
      ) {
        next.selectedAtomicNumber = PERIOD_DEFAULT_Z[updated.periodFilter]
        next.stateType = 'ground'
        next.selectedIonCharge = null
      }

      if (
        updated.isoGroupFilter !== undefined &&
        updated.isoGroupFilter !== prev.isoGroupFilter &&
        next.exploreMode === 'radius-matrix'
      ) {
        const rep = RADIUS_GROUP_DEFAULT_PARTICLE[updated.isoGroupFilter]
        next.selectedAtomicNumber = rep.z
        next.stateType = rep.stateType
        next.selectedIonCharge = rep.charge
      }

      if (
        updated.inferenceId !== undefined &&
        updated.inferenceId !== prev.inferenceId &&
        next.exploreMode === 'inference-nexus'
      ) {
        const activeCase =
          GAOKAO_INFERENCE_CASES.find((c) => c.id === updated.inferenceId) || GAOKAO_INFERENCE_CASES[0]
        if (activeCase.elements[0]) {
          next.selectedAtomicNumber = activeCase.elements[0].atomicNumber
        }
        next.stateType = 'ground'
        next.selectedIonCharge = null
      }

      return next
    })

    // 切换元素/构型/过程模式时暂停并呈现完整终态（随时可点播放或重播反复演示过程）
    if (
      updated.exploreMode !== undefined ||
      updated.selectedAtomicNumber !== undefined ||
      updated.stateType !== undefined ||
      updated.selectedIonCharge !== undefined
    ) {
      timeline.handleReset()
      timeline.handleTimeChange(PERIODIC_ANIM_MAX_TIME)
    }
  }

  const handleReset = () => {
    setParams(DEFAULT_PARAMS)
    timeline.handleReset()
    timeline.handleTimeChange(PERIODIC_ANIM_MAX_TIME)
  }

  return (
    <GaokaoModelShell
      modelId={modelId}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      playback={
        hasProcessTimeline
          ? {
              controlsMode: 'timed',
              isPlaying: timeline.isPlaying,
              speed: timeline.speed,
              time: timeline.animTime,
              maxTime: timeline.maxTime,
              stages: chemistry.animationStages,
              showStepButtons: true,
              onReplay: timeline.restartFromZero,
              progressText: chemistry.playbackProgressText,
              onPlayPause: timeline.handlePlayPause,
              onReset: timeline.handleReset,
              onSpeedChange: timeline.setSpeed,
              onTimeChange: timeline.handleTimeChange,
            }
          : 'none'
      }
      left={
        <ElementPeriodicLeftPanel
          params={params}
          onUpdateParams={handleUpdateParams}
          onReset={handleReset}
        />
      }
      center={
        <ElementPeriodicCenterView
          params={params}
          chemistry={chemistry}
          onSelectAtomicNumber={(z) => handleUpdateParams({ selectedAtomicNumber: z })}
          onSelectParticle={(z, charge) =>
            handleUpdateParams({
              selectedAtomicNumber: z,
              stateType: charge === 0 ? 'ground' : 'ion',
              selectedIonCharge: charge === 0 ? null : charge,
            })
          }
        />
      }
      right={<ElementPeriodicRightPanel params={params} chemistry={chemistry} />}
    />
  )
}
