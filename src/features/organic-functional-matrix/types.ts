export interface ReagentConsumption {
  reagentName: string
  reagentFormula: string
  ratio: number // 1 mol 该官能团消耗试剂的 mol 数
  condition: string // 反应条件
  reactionType: string // 取代 / 加成 / 中和 / 氧化 / 还原 / 水解
  phenomenon: string // 实验现象
}

export interface FunctionalGroupItem {
  id: string
  name: string
  formula: string
  structureSvg: string // 结构示意
  category: 'hydrocarbon-derivative' | 'oxygen-containing' | 'nitrogen-containing'
  testReagents: string[] // 特征鉴别试剂
  testPhenomenon: string // 特征检验现象
  testEquation: string // 典型代表反应方程式
  consumptions: {
    Na: number // 1 mol 消耗 Na 的 mol 数
    NaOH: number // 1 mol 消耗 NaOH 的 mol 数
    NaHCO3: number // 1 mol 消耗 NaHCO3 的 mol 数
    Na2CO3: number // 1 mol 消耗 Na2CO3 的 mol 数 (反应产生 CO2 或转化为 HCO3-)
    Br2: number // 1 mol 消耗 Br2 的 mol 数 (加成或取代)
    H2: number // 1 mol 消耗 H2 的 mol 数 (加氢还原)
  }
  qualitativeFeatures?: {
    hasSilverMirrorOrCuOH2: boolean // 是否能发生银镜反应或与新制 Cu(OH)2 共热生成 Cu2O
    silverOrFehling?: string // 银镜或新制氢氧化铜反应 (如 "生成 2 mol Ag / 1 mol Cu₂O" 或 "不反应")
    br2Medium?: string // 溴反应介质与类型 (区分溴水与 Br₂/CCl₄)
    specialTest?: string // 专属定性检验 (如卤代烃 AgNO₃ 沉淀、肽键双缩脲反应)
    kmno4?: string // 高锰酸钾反应特征 (如 "紫红色褪色" 或 "不反应")
    gasOutput?: string // 反应产生气体 (如 "0.5 H₂" 或 "1 CO₂" 或 "无")
    reactionTypes?: string[] // 主要反应类型 (如 ["加成", "加氢还原", "氧化"])
  }
  gaokaoNamingNote?: string // 新教材 2019 选必三答题规范名称提醒
  syllabusTier?: '【教材主线】' | '【信息题素材】'
  spectroscopy?: {
    ir: string // 红外光谱特征吸收峰（键振动波数区间）
    hnmr: string // 1H-NMR 核磁共振氢谱特征（等效氢与化学位移参考）
  }
  notes: string // 高考易错注意事项
}

export interface BiomoleculeTestItem {
  id: string
  name: string
  category: 'sugar' | 'protein' | 'lipid'
  representatives: string
  testReagents: string[]
  phenomenon: string
  keyOperation: string
  equation?: string
  examTraps: string
}

export type QualitativeTestReagentId =
  | 'na'
  | 'nahco3'
  | 'fecl3'
  | 'br2-water'
  | 'silver-mirror'
  | 'cuoh2'

export interface ProtectionGroupItem {
  id: string
  name: string
  targetGroup: string // 保护对象，如 "酚羟基 (-OH)"
  protectionReagent: string // 保护试剂，如 "BnBr / K2CO3"
  protectionEquation: string // 引入保护基反应方程式
  deprotectionCondition: string // 脱保护条件，如 "H2 / Pd-C 催化氢解"
  deprotectionEquation: string // 脱除反应方程式
  examSignificance: string // 高考合成大题中的核心考法与意义
}

export interface PolymerizationMatrixItem {
  id: string
  polymerName: string // 高分子名称，如 "聚对苯二甲酸乙二醇酯 (PET)"
  category: 'condensation' | 'addition' // 缩聚 / 加聚
  monomers: {
    name: string
    formula: string
    groups: string[]
  }[]
  reactionEquation: string
  smallMoleculeOutput: string // 脱去小分子规律 (如 "(2n-1) mol H2O")
  examPoints: string // 高考易错点与端基分析
}

export interface MoleculeBuilderState {
  groups: Record<string, number> // 官能团 ID -> 数量
}

export interface ReagentBreakdownItem {
  groupId: string
  groupName: string
  groupFormula: string
  count: number
  molPerGroup: number
  totalMol: number
  reason: string
}

export interface TotalConsumptionResult {
  Na: number
  NaOH: number
  NaHCO3: number
  Na2CO3: number
  Br2: number
  H2: number
  gasH2: number // 产生的 H2 摩尔数
  gasCO2: number // 产生的 CO2 摩尔数
  precipitateAg: number // 银镜产生的 Ag 摩尔数
  precipitateCu2O: number // 砖红沉淀 Cu2O 摩尔数
  breakdowns: {
    Na: ReagentBreakdownItem[]
    NaOH: ReagentBreakdownItem[]
    NaHCO3: ReagentBreakdownItem[]
    Na2CO3: ReagentBreakdownItem[]
    Br2: ReagentBreakdownItem[]
    H2: ReagentBreakdownItem[]
  }
}

export interface GaokaoClueItem {
  id: string
  clueText: string
  deductionTarget: string
  matchedGroupId: string
  principle: string
}

export interface PresetMoleculeDetail {
  id: string
  title: string
  chemicalName: string
  subtitle: string
  structureFormula: string
  counts: Record<string, number>
  focusGroupId: string
  isComparisonPair?: boolean
  examAnalysis: string
  breakdownSummary: string
  keyEquations: string[]
  equationLabels: string[]
  teachingPrompt: {
    condition: string
    questions: string[]
    observation: string
  }
  examTraps: string
}
