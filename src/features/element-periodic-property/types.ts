export type PeriodicExploreMode =
  | 'orbital-config'    // 维度 1: 电子排布与轨道表示
  | 'ion-energy'        // 维度 2: 第一电离能反常与电负性递变
  | 'step-ion-energy'   // 维度 2B: 逐级电离能突跃
  | 'radius-matrix'     // 维度 3: 微粒半径多维比较
  | 'inference-nexus'   // 维度 4: 高考位-构-性推断链

export type StateType = 'ground' | 'excited' | 'ion'

export type TrendMetric = 'ionization' | 'electronegativity'

export type RadiusGroupId = '10e' | '18e' | 'same-elem' | 'period-3'

export interface ElementIonPreset {
  charge: number
  symbol: string
  name: string
  note?: string
}

export interface ElementInfo {
  z: number                    // 原子序数 (1~36)
  symbol: string               // 元素符号
  name: string                 // 中文名称
  period: number               // 周期
  group: string                // 族 (如 IA, IIA, IIIA~VIIA, 0, IB, IIB, IIIB~VIIB, VIII)
  block: 's' | 'p' | 'd' | 'ds' // 区
  outerConfig: string          // 价电子排布式
  fullConfig: string           // 完整电子排布式
  shortConfig: string          // 简化排布式
  electronLayers: number[]     // 各层电子数 (如 [2, 8, 5])
  unpairedElectrons: number    // 基态未成对电子数
  maxOxidation: number         // 最高正化合价
  minOxidation?: number        // 最低负化合价
  electronegativity: number | null // 鲍林电负性（0 族不标定，为 null）
  firstIonization: number      // 第一电离能 (kJ/mol)
  stepIonization: number[]     // I₁, I₂, I₃, I₄... 逐级电离能 (kJ/mol)
  atomicRadius: number | null  // 原子半径 (pm，0 族不与共价/金属半径混比，为 null)
  vanDerWaalsRadius?: number   // 稀有气体范德华半径 (pm)
  commonIons?: ElementIonPreset[] // 高考常见简单离子预设
  isHundSpecial?: boolean      // 是否洪特规则特例 (Cr, Cu 等)
  specialNote?: string         // 特别提示说明
}

export interface ElementPeriodicParams {
  exploreMode: PeriodicExploreMode
  selectedAtomicNumber: number  // 当前选择的元素 atomic number (1~36)
  stateType: StateType          // 基态 / 激发态 / 常见离子
  selectedIonCharge: number | null // 离子态下选中的离子电荷
  periodFilter: 2 | 3 | 4       // 电离能/电负性对比周期 (2, 3 或 4)
  trendMetric: TrendMetric      // 周期趋势指标：第一电离能或电负性
  isoGroupFilter: RadiusGroupId // 微粒半径对比组
  inferenceId: string           // 推断矩阵当前例题 ID
}

export interface OrbitalElectron {
  n: number     // 主量子数
  l: 's' | 'p' | 'd' // 能级符号
  label: string // 轨道名称 如 1s, 2s, 2px, 2py, 2pz, 3d1~5
  electrons: ('up' | 'down')[] // 包含的电子及自旋
  isFull: boolean
  isHalf: boolean
}

export interface OrbitalSubshellGroup {
  n: number
  l: 's' | 'p' | 'd'
  subshellLabel: string // 如 1s, 2p, 3d, 4s
  boxes: OrbitalElectron[]
  isValence: boolean
}

export interface RadiusParticle {
  symbol: string
  name: string
  charge: number
  z: number
  radius: number // pm
  electronCount: number
  shellCount: number
  configStr: string
}

/** 兼容旧引用别名：核外电子排布相同的简单离子 / 微粒 */
export type IsoElectronParticle = RadiusParticle

export interface RadiusCompareGroup {
  id: RadiusGroupId
  title: string
  subtitle: string
  ruleSummary: string
  formulaLatex: string
  particles: RadiusParticle[]
}

export interface InferenceStep {
  elementCode: string     // 字母代号 (如 X, Y, Z, W)
  realSymbol: string      // 真实元素 (如 O, F, Na, Al)
  atomicNumber: number    // 原子序数 (用于点击联动切换左侧原子)
  clues: string[]         // 题干关键线索
  derivation: string      // 推演步骤
  keyPoint: string        // 考点突破
}

export interface GaokaoInferenceCase {
  id: string
  title: string
  source: string
  elements: InferenceStep[]
  coreQuestion: string
  analysis: string
  bondGuide?: string[]    // 结构式成键数速查提示
}
