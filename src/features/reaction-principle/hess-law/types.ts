export type HessTabMode = 'hess-overlay' | 'bond-energy' | 'thermo-compare' | 'energy-profile'

export interface ThermochemicalEquation {
  id: string
  label: string
  equation: string
  reactantsText: string
  productsText: string
  deltaH: number // kJ/mol
  defaultK: number // 叠加默认系数 (1, -1, 0.5, -0.5, 2, 0 等)
}

export interface HessCyclePathStep {
  label: string
  deltaH: number
}

export interface HessCycleSteps {
  startLabel: string
  intermediateLabel: string
  endLabel: string
  directDeltaH: number
  pathSteps: HessCyclePathStep[]
}

export interface HessGroupPreset {
  id: string
  title: string
  targetFormula: string
  targetDeltaH: number
  equations: ThermochemicalEquation[]
  explanation: string
  cycleSteps: HessCycleSteps
}

export interface BondItem {
  name: string
  bondEnergy: number // kJ/mol
  count: number
}

export type BondTopologyType =
  | 'diatomic'
  | 'nh3'
  | 'no'
  | 'silicon-network'
  | 'p4-tetrahedron'
  | 'diamond-network'
  | 'methane'

export interface UnknownBondTarget {
  side: 'reactant' | 'product'
  index: number
  promptLabel: string
}

export interface MoleculeBondPreset {
  id: string
  name: string
  formula: string
  equation: string
  topologyType: BondTopologyType
  reactantBonds: BondItem[]
  productBonds: BondItem[]
  calculatedDeltaH: number
  phaseNote?: string
  canvasPhaseNote?: string
  trapWarning?: string
  unknownBondTarget?: UnknownBondTarget
}

export interface ThermoCompareItem {
  label: string
  equation: string
  deltaH: number
  stateNote: string
  isStandard?: boolean
  errorReason?: string
  energyLevel?: number // 相对能级（用于绘制定性阶梯）
}

export interface ThermoComparePreset {
  id: string
  title: string
  category: 'phase' | 'allotrope' | 'combustion' | 'neutralization'
  summaryFormula: string
  conclusion: string
  items: ThermoCompareItem[]
  isIndicative?: boolean
}

export interface NeutralizationCase {
  id: string
  title: string
  reagents: string
  equation: string
  deltaH: number
  tempRiseIndicative: number // 示意温升 (°C)
  deviationReason: string
  isBenchmark: boolean
  isIndicative?: boolean
}

export interface EnergyProfileState {
  reactantEnergy: number // kJ/mol
  productEnergy: number // kJ/mol
  uncatalyzedEa: number // kJ/mol
  catalyzedEaStep1: number // kJ/mol
  catalyzedEaStep2: number // kJ/mol
  intermediateEnergy: number // kJ/mol
}

export interface EnergyProfilePreset extends EnergyProfileState {
  id: string
  title: string
  reactionType: 'exothermic' | 'endothermic'
  equation: string
}

export interface HessTeachingGuide {
  condition: string
  coreQuestion: string
  observationGuide: string
}

export interface HessLawParams {
  mode: HessTabMode
  // 盖斯定律叠加模式
  hessGroupIndex: number
  k1: number
  k2: number
  k3: number
  // 键能计算模式
  bondMoleculeIndex: number
  bondSolveMode: number // 0: 正向求 ΔH, 1: 已知 ΔH 反求未知键能
  // 热化学规范与比较模式
  thermoPresetIndex: number
  neutralizationCaseIndex: number
  // 反应高程模式
  energyProfileIndex: number
  hasCatalyst: number // 1: 有催化剂, 0: 无
  temperature?: number // K（保留可选字段以兼容历史调用）
}
