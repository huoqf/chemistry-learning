import type { FlashCard } from '../types'
import { InorganicScenes } from './scenes/InorganicScenes'
import { PrincipleStructureScenes } from './scenes/PrincipleStructureScenes'
import { StructureScenes } from './scenes/StructureScenes'
import { OrganicLabScenes } from './scenes/OrganicLabScenes'
import { ExperimentTemplateScenes } from './scenes/ExperimentTemplateScenes'

interface FlashCardSvgSceneProps {
  card: FlashCard
  time: number
  isRevealed?: boolean
  font?: (n: number) => number
}

const INORGANIC_TYPES = new Set([
  'bleach-heating',
  'bleach-mix',
  'so2-co2-compare',
  'passivation-heat',
  'cu-hno3-compare',
  'halogen-iron-valence',
  'na-water-cuso4',
  'na2o2-disproportionation',
  'colloid-prep-dialysis',
  'na-stp-state',
])

const PRINCIPLE_TYPES = new Set([
  'no2-compress',
  'fe-kscn-equilibrium',
  'inert-gas-equilibrium',
  'salt-evaporation',
  'electrochem-circuit',
])

const STRUCTURE_TYPES = new Set([
  'ionization-energy',
  'hydrogen-bond-compare',
  'bond-crystal-trap',
  'complex-inner-outer',
])

const ORGANIC_TYPES = new Set([
  'haloalkane-test',
  'sugar-hydrolysis-test',
  'ethanol-temp-control',
  'alcohol-catalytic-ox',
  'benzene-toluene-kmno4',
  'ester-prep-trap',
])

export function FlashCardSvgScene({
  card,
  time,
  isRevealed = false,
  font = (n: number) => n,
}: FlashCardSvgSceneProps) {
  if (INORGANIC_TYPES.has(card.sceneType)) {
    return <InorganicScenes card={card} time={time} isRevealed={isRevealed} font={font} />
  }
  if (PRINCIPLE_TYPES.has(card.sceneType)) {
    return <PrincipleStructureScenes card={card} time={time} isRevealed={isRevealed} font={font} />
  }
  if (STRUCTURE_TYPES.has(card.sceneType)) {
    return <StructureScenes card={card} time={time} isRevealed={isRevealed} font={font} />
  }
  if (ORGANIC_TYPES.has(card.sceneType)) {
    return <OrganicLabScenes card={card} time={time} isRevealed={isRevealed} font={font} />
  }
  return <ExperimentTemplateScenes card={card} time={time} isRevealed={isRevealed} font={font} />
}
