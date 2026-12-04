import type { AnimationStage } from '@/components/UI'

export type FlashCardCategory =
  | 'all'
  | 'experiment-templates'
  | 'bleaching-redox'
  | 'passivation-acid'
  | 'equilibrium-electrochem'
  | 'structure-property'
  | 'inorganic-facts'
  | 'organic-experiment'

export type FlashCardSceneType =
  | 'bleach-heating'
  | 'bleach-mix'
  | 'so2-co2-compare'
  | 'passivation-heat'
  | 'cu-hno3-compare'
  | 'halogen-iron-valence'
  | 'na-water-cuso4'
  | 'na2o2-disproportionation'
  | 'colloid-prep-dialysis'
  | 'na-stp-state'
  | 'no2-compress'
  | 'inert-gas-equilibrium'
  | 'fe-kscn-equilibrium'
  | 'salt-evaporation'
  | 'electrochem-circuit'
  | 'ionization-energy'
  | 'hydrogen-bond-compare'
  | 'bond-crystal-trap'
  | 'complex-inner-outer'
  | 'haloalkane-test'
  | 'sugar-hydrolysis-test'
  | 'ethanol-temp-control'
  | 'alcohol-catalytic-ox'
  | 'benzene-toluene-kmno4'
  | 'ester-prep-trap'
  | 'precip-wash'
  | 'precip-wash-test'
  | 'wash-reagent-paper'
  | 'titration-endpoint'
  | 'airtight-heat'
  | 'airtight-liquid-level'
  | 'constant-pressure-funnel'
  | 'anti-siphon-funnel'
  | 'crystallization-choice'
  | 'separation-volumetric'
  | 'inert-gas-purge'

export interface FlashCard {
  id: string
  category: Exclude<FlashCardCategory, 'all'>
  categoryLabel: string
  title: string
  question: string
  optionA: string
  optionB: string
  correctOption: 'A' | 'B'
  explanation: string
  chemicalEquations: string[]
  templateSteps?: Array<{ step: number; title: string; desc: string }>
  warningTip: string
  examPoint: string
  relatedKnowledgeIds: string[]
  sceneType: FlashCardSceneType
  stages: AnimationStage[]
  maxTime?: number
}

export type FlashCardStudyMode = 'study' | 'quiz'

export interface FlashCardParams {
  viewMode: number // 0: 动画/现象场景, 1: 规范踩分, 2: 真题与变式演练
  studyMode: FlashCardStudyMode
  category: FlashCardCategory
  cardIndex: number
  isRevealed: boolean
  selectedOption: 'A' | 'B' | null
}
