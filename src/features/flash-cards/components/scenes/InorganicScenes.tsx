import { InorganicGasRedoxScenes } from './InorganicGasRedoxScenes'
import { InorganicMetalColloidScenes } from './InorganicMetalColloidScenes'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const GAS_REDOX_TYPES = new Set([
  'bleach-heating',
  'bleach-mix',
  'so2-co2-compare',
  'passivation-heat',
  'cu-hno3-compare',
])

export function InorganicScenes({ card, time, isRevealed, font }: SceneProps) {
  if (GAS_REDOX_TYPES.has(card.sceneType)) {
    return <InorganicGasRedoxScenes card={card} time={time} isRevealed={isRevealed} font={font} />
  }
  return <InorganicMetalColloidScenes card={card} time={time} isRevealed={isRevealed} font={font} />
}
