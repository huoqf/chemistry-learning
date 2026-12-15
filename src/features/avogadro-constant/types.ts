export type TrapCategory =
  | 'state-volume'
  | 'structure-bonds'
  | 'electrolyte-hydrolysis'
  | 'redox-electron'
  | '5-step-matrix'

export type StateTrapItem =
  | 'SO3'
  | 'CCl4'
  | 'H2O'
  | 'CH3OH'
  | 'HF'
  | 'Cl2'
  | 'O2'
  | 'He'
  | 'neopentane'
  | 'O2-O3-mix'
  | 'CO-N2-mix'

export type StructureTrapItem =
  | 'P4'
  | 'diamond'
  | 'graphite'
  | 'SiO2'
  | 'Na2O2'
  | 'D2O'
  | 'T2O'
  | 'S8'
  | 'ice'
  | 'NH4Cl'
  | 'benzene'
  | 'ethylene'
  | 'Cu-NH3-4'
  | 'OH-radical'

export type ElectrolyteTrapItem =
  | 'CH3COOH'
  | 'FeCl3'
  | 'Na2CO3'
  | 'NH4Cl'
  | 'NaHSO4-molten'
  | 'pureH2O'
  | 'missing-volume'
  | 'solvent-oxygen'

export type RedoxTrapItem =
  | 'Cl2-NaOH'
  | 'Na2O2-H2O'
  | 'NO2-H2O'
  | 'Cu-S'
  | 'SO2-O2-reversible'
  | 'NO2-N2O4-reversible'
  | 'Fe-HNO3'
  | 'Cl2-H2O'
  | 'MnO2-concHCl'
  | 'Fe-passivation'
  | 'CH4-Cl2-sub'
  | 'electrolysis-Cu'

export interface AvogadroParams {
  trapCategory: TrapCategory
  /** 标况/混合气物料选择 */
  stateItem: StateTrapItem
  /** 结构化学与微粒键数物料选择 */
  structureItem: StructureTrapItem
  /** 电解质/水解/溶剂物料选择 */
  electrolyteItem: ElectrolyteTrapItem
  /** 氧化还原/可逆/条件限制反应选择 */
  redoxItem: RedoxTrapItem
  /** 输入数值（摩尔数/体积/质量） */
  amountValue: number
  amountUnit: 'mol' | 'L' | 'g'
  /** 环境条件: standard 0℃ 101kPa, ambient 25℃ 101kPa */
  temperatureCondition: 'standard' | 'ambient'
  /** 溶液体积 (L) */
  solutionVolume: number
  /** 溶液浓度 (mol/L) */
  solutionConcentration: number
  /** 五步排查矩阵当前步骤 */
  matrixStepIndex: number
}

export interface ParticleStatItem {
  label: string
  theoreticalMoles: number
  actualMoles: number
  unit: string
  isTrap: boolean
  trapExplanation?: string
  /**
   * actualMoles 是否为教学示意量（如胶粒聚集度、可逆反应限度、微弱水解程度等）。
   * UI 以 "≈" 前缀 + "(示意量)" 标注呈现，不得伪装成精确计算结果。
   */
  isIndicative?: boolean
  /**
   * 是否因缺少关键条件（如缺溶液体积）而无法定值。
   */
  isIndeterminate?: boolean
}

export interface TeachingPrompt {
  condition: string
  question: string
  observation: string
}

export interface AvogadroResult {
  title: string
  subtitle: string
  isStateGas: boolean
  physicalState: '固态' | '液态' | '气态' | '溶液' | '熔融态' | '固/液态' | '混合气态' | '基团'
  vmValue: number // L/mol
  particleStats: ParticleStatItem[]
  trapType: string
  trapBadge: string
  trapLevel: 'high' | 'medium' | 'low'
  keyPointAnalysis: string[]
  substanceWarnings: { text: string; level: 'danger' | 'warning' | 'info' }[]
  formulaLatex: string
  correctAnswerSummary: string
  teachingPrompt?: TeachingPrompt
  stepByStepMatrix: {
    stepName: string
    checkTarget: string
    pass: boolean
    finding: string
  }[]
}
