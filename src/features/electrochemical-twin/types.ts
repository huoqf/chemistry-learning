/**
 * src/features/electrochemical-twin/types.ts
 * 原电池 vs 电解池双对比解题工具 - 类型定义
 */

export type MembraneType = 'none' | 'cation' | 'anion' | 'bpm'
export type CellType = 'galvanic' | 'electrolytic'

export interface ElectrochemicalParams {
  /**
   * 0: 经典原电池 vs 电解池对比
   * 1: 二次蓄电池充放电 (放电=原电池, 充电=电解池)
   * 2: 膜穿透与多室电解 (多孔隔膜/阳膜/阴膜/双极膜BPM)
   * 3: 串联电解池与电子守恒定量计算
   * 4: 燃料电池四介质对比 (酸/碱/熔融碳酸盐/固体氧化物)
   * 5: 金属电化学腐蚀与防护双池对比
   */
  mode: number
  /**
   * 0: 放电模式 (原电池, 自发, 化学能->电能)
   * 1: 充电模式 (电解池, 强迫, 电能->化学能)
   */
  batteryState: number
  /**
   * 0: 多孔隔膜
   * 1: 阳离子交换膜 (仅允许 H+, Na+, Li+, Zn2+ 通过)
   * 2: 阴离子交换膜 (仅允许 Cl-, SO4 2-, OH- 通过)
   * 3: 双极膜 BPM (催化 H2O 解离产生 H+ 和 OH-)
   */
  membraneType: number
  /** 电流强度 (A) */
  currentAmp: number
  /** 反应持续时间 (s) */
  timeSec: number
  /** 电解质初始浓度 (mol/L) */
  electrolyteConc: number
  /** 是否显示电子导线流动 */
  showElectrons: number
  /** 是否显示溶液离子定向漂移 */
  showIons: number
  /** 是否高亮显示膜穿透细节 */
  showMembraneFlow: number
  /** 模式 0 子模式: 0 = Zn-Cu盐桥 vs C-Cu电解, 1 = Mg-Al-NaOH反转 vs 粗铜精炼 */
  classicSubtype?: number
  /** 模式 1 子模式: 0 = 全钒液流电池, 1 = 铅蓄电池 */
  batteryType?: number
  /** 模式 4 燃料类型: 0 = H2, 1 = CH4 */
  fuelType?: number
  /** 模式 4 介质类型: 0 = 酸性(H+), 1 = 碱性(OH-), 2 = 熔融碳酸盐(CO3 2-), 3 = 固体氧化物(O 2-) */
  fuelMedium?: number
  /** 模式 5 子模式: 0 = 析氢腐蚀 vs 吸氧腐蚀, 1 = 牺牲阳极法 vs 外加电流法 */
  corrosionSubtype?: number
}

export interface ElectrodeReaction {
  name: string // 如 "负极(氧化)" / "阳极(氧化)"
  poleType: 'anode' | 'cathode' | 'positive' | 'negative'
  reactionFormula: string // KaTeX 公式
  electronChange: string // 得失电子数
  phenomenon: string // 实验现象
}

export interface CellDetails {
  title: string
  subtitle: string
  cellType: CellType
  leftElectrode: ElectrodeReaction
  rightElectrode: ElectrodeReaction
  overallReaction: string
  energyConversion: string
  electrolyteInfo: string
  membraneFunction: string
  secondaryTitle?: string
  secondaryLeftElectrode?: ElectrodeReaction
  secondaryRightElectrode?: ElectrodeReaction
  secondaryOverallReaction?: string
  secondaryEnergyConversion?: string
}

export interface QuantResult {
  molesElectron: number // 转移电子摩尔数 mol
  molesProductLeft: number // 左极产物摩尔数 mol
  molesProductRight: number // 右极产物摩尔数 mol
  massChangeLeft: number // 左极质量变化 g
  massChangeRight: number // 右极质量变化 g
  gasVolumeLeft?: number // 左极气体标准状况体积 L
  gasVolumeRight: number // 右极气体标准状况体积 L
  molesMembraneIon?: number // 穿膜微粒物质的量 mol
  netAcidMoles?: number // 电解产生的净酸量 n(H+) (mol)
  deltaPH: number // pH 变化推算
  solutionPHApprox?: number // 忽略 Cu2+ 水解的溶液近似 pH
  restorationReagent?: string // 电解后复原所加试剂
  seriesCl2Volume?: number // 串联 B 池阳极 Cl2 标况体积 L
  seriesH2Volume?: number // 串联 B 池阴极 H2 标况体积 L
  fuelVolume?: number // 燃料电池消耗燃料标况体积 L
  oxygenVolume?: number // 消耗 O2 标况体积 L
}
