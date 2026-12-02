import React, { useEffect, useState } from 'react'
import { useAnimationFrame } from '@/utils/animation'
import type { IonItem, CoexistenceConflict, ReagentOption } from '../types'
import { computeStepChemistry } from './IonMatrixChemistry'
import { SingleTestBench } from './SingleTestBench'
import { CoexistenceBeakerScene } from './CoexistenceBeakerScene'

interface IonMatrixSceneProps {
  mode: 'single-test' | 'coexistence-check'
  selectedIon?: IonItem
  selectedReagent?: ReagentOption
  dropCount: number // 0: 初始, 1: 少量/第一步, 2: 过量/第二步
  coexistenceIons: IonItem[]
  conflicts: CoexistenceConflict[]
  font: (size: number) => number
  onDropReagent?: () => void
  onResetReaction?: () => void
}

export const IonMatrixScene: React.FC<IonMatrixSceneProps> = ({
  mode,
  selectedIon,
  selectedReagent,
  dropCount,
  coexistenceIons,
  conflicts,
  font,
  onDropReagent,
  onResetReaction,
}) => {
  const [animTime, setAnimTime] = useState(0)
  const [stepProgress, setStepProgress] = useState(1)

  const ionKey = selectedIon?.id || ''
  const reagentKey = selectedReagent?.id || ''

  const currentReagent = selectedReagent || selectedIon?.reagentOptions[0]
  const stepState =
    mode === 'single-test' && selectedIon
      ? computeStepChemistry(
          selectedIon.id,
          currentReagent?.id || '',
          dropCount,
          selectedIon.colorRgb
        )
      : null

  const needsAnimation =
    mode === 'single-test'
      ? stepProgress < 1 ||
        Boolean(stepState?.isFlameTest) ||
        (dropCount > 0 &&
          Boolean(stepState?.hasGas || stepState?.needsHeating || stepState?.brownMouthGas))
      : conflicts.some((c) => c.type === 'gas' || c.equation.includes('\\uparrow'))

  // 每次切换离子、试剂或推进滴加阶段时，重新触发平滑物理相变过渡 (0 -> 1)
  useEffect(() => {
    setStepProgress(dropCount === 0 ? 1 : 0)
  }, [ionKey, reagentKey, dropCount])

  useAnimationFrame(
    (deltaMs) => {
      const dt = Math.min(deltaMs, 50) / 1000
      setAnimTime((prev) => prev + dt)
      setStepProgress((prev) => (prev < 1 ? Math.min(1, prev + dt / 1.1) : 1))
    },
    { playing: needsAnimation }
  )

  if (mode === 'single-test') {
    if (!selectedIon) return null
    return (
      <SingleTestBench
        selectedIon={selectedIon}
        selectedReagent={selectedReagent}
        dropCount={dropCount}
        animTime={animTime}
        stepProgress={stepProgress}
        font={font}
        onDropReagent={onDropReagent}
        onResetReaction={onResetReaction}
      />
    )
  }

  return (
    <CoexistenceBeakerScene
      coexistenceIons={coexistenceIons}
      conflicts={conflicts}
      animTime={animTime}
      font={font}
    />
  )
}
