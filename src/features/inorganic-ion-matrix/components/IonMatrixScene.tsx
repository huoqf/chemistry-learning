import React from 'react'
import type { IonItem, CoexistenceConflict, ReagentOption } from '../types'
import { SingleTestBench } from './SingleTestBench'
import { CoexistenceBeakerScene } from './CoexistenceBeakerScene'

interface IonMatrixSceneProps {
  mode: 'single-test' | 'coexistence-check'
  selectedIon?: IonItem
  selectedReagent?: ReagentOption
  dropCount: number // 0: 初始, 1: 少量/第一步, 2: 过量/第二步
  coexistenceIons: IonItem[]
  conflicts: CoexistenceConflict[]
  animTime?: number
  stepProgress?: number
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
  animTime = 0,
  stepProgress = 1,
  font,
  onDropReagent,
  onResetReaction,
}) => {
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
