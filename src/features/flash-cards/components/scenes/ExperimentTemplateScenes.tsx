import type { FlashCard } from '../../types'
import { AirtightAndGasTemplateScenes } from './AirtightAndGasTemplateScenes'
import { SeparationAndAnalysisTemplateScenes } from './SeparationAndAnalysisTemplateScenes'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const AIRTIGHT_AND_GAS_TYPES = new Set([
  'airtight-heat',
  'airtight-liquid-level',
  'constant-pressure-funnel',
  'anti-siphon-funnel',
  'inert-gas-purge',
])

export function ExperimentTemplateScenes({ card, time, isRevealed, font }: SceneProps) {
  if (AIRTIGHT_AND_GAS_TYPES.has(card.sceneType)) {
    return (
      <AirtightAndGasTemplateScenes
        card={card}
        time={time}
        isRevealed={isRevealed}
        font={font}
      />
    )
  }
  return (
    <SeparationAndAnalysisTemplateScenes
      card={card}
      time={time}
      isRevealed={isRevealed}
      font={font}
    />
  )
}
