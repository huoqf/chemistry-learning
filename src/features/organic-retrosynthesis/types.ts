export type RetrosynthesisModelId =
  | 'textbook-ester-route'
  | 'double-bond-protection'
  | 'phenol-protection-oxidation'
  | 'cyano-chain-extension'
  | 'carbon-carbon-builder'
  | 'diels-alder-acetal'

export type StepPhase =
  | 'retro-cut'
  | 'protect'
  | 'transform'
  | 'deprotect'
  | 'assemble'

export type StructureKey =
  | 'diethyl-oxalate'
  | 'oxalic-acid'
  | 'ethanol'
  | 'ethylene'
  | 'dibromoethane'
  | 'ethylene-glycol'
  | 'glyoxal'
  | 'butenediol'
  | 'chlorobutanediol'
  | 'chlorobutanedioic'
  | 'maleic-acid'
  | 'p-cresol'
  | 'acetic-anhydride'
  | 'p-cresyl-acetate'
  | 'p-acetoxybenzoic'
  | 'p-hydroxybenzoic'
  | 'succinic-acid'
  | 'succinonitrile'
  | 'chalcone'
  | 'benzaldehyde'
  | 'acetophenone'
  | 'aldol-intermediate'
  | 'butadiene'
  | 'methyl-oxobutenoate'
  | 'cyclohexene-formyl-ester'
  | 'acetal-protected-ester'
  | 'cyclohexene-formyl-alcohol'

export interface ReactionVisualSpecies {
  structureKey: StructureKey
  label: string
  formula: string
  coeff?: string
  isProtected?: boolean
  isTarget?: boolean
  highlightGroup?: string
}

export interface ReactionVisualSpec {
  arrowType: 'retro' | 'forward' | 'reversible'
  arrowTop: string
  arrowBottom: string
  /** 是否触发断键分离动画（逆推切断步） */
  showCleavage?: boolean
  /** 是否触发保护盾“上锁”动画（官能团保护步） */
  showShieldLock?: boolean
  /** 是否触发保护盾“解锁”动画（脱保护复原步） */
  showShieldUnlock?: boolean
  reactants: ReactionVisualSpecies[]
  products: ReactionVisualSpecies[]
}

export interface RouteChainNode {
  label: string
  formula: string
  reagentAbove?: string
  reagentBelow?: string
  stepIndex: number
  isProtected?: boolean
  isTarget?: boolean
}

export interface ModelFormulaItem {
  name: string
  latex: string
  condition?: string
  note?: string
  level?: 'core' | 'important' | 'derived' | 'supplementary'
}

export interface ModelGaokaoPoint {
  text: string
  importance: 'gaokao' | 'hard' | 'core' | 'basic' | 'extend'
}

export interface ModelWarningItem {
  text: string
  level: 'info' | 'warning' | 'danger'
}

export interface TeachingPromptData {
  condition: string
  questions: string[]
  observation: string
}

export interface RetrosynthesisStep {
  stepIndex: number
  stepPhase: StepPhase
  stageLabel: string
  title: string
  description: string
  reactants: Array<{ name: string; formula: string }>
  products: Array<{ name: string; formula: string }>
  reagents: string
  stepFormulaLatex: string
  protectionStatus: {
    isProtected: boolean
    protectedGroup?: string
    protectingAgent?: string
    deprotectingAgent?: string
    reason?: string
  }
  cutBond: {
    bondType: string
    positionDesc: string
    retroResult: string
  } | null
  atomEconomy: number | null
  atomEconomyLabel?: string
  atomEconomyNote?: string
  reactionVisual: ReactionVisualSpec
}

/**
 * 内容归属层级（三层判别）：
 * - `textbook`  教材主线：人教版选择性必修3 正文要求，必学必考
 * - `info-item` 信息题素材：教材未作正文要求，但高考常以“给出信息”方式考查
 * - `beyond`    超纲：大学有机合成表述，不作考点
 */
export type SyllabusTierLevel = 'textbook' | 'info-item' | 'beyond'

export interface SyllabusTier {
  level: SyllabusTierLevel
  techniques: string[]
  basis: string
}

export interface ProtectionCheatItem {
  targetGroup: string
  reagents: string
  protectedForm: string
  tolerance: string
  deprotection: string
  examTip: string
  syllabusTier: SyllabusTierLevel
}

export interface BenzeneDirectingRuleItem {
  route: string
  order: string
  reason: string
  syllabusTier: SyllabusTierLevel
}

export interface RetrosynthesisModelData {
  id: RetrosynthesisModelId
  shortName: string
  title: string
  subtitle: string
  targetMolecule: string
  targetFormula: string
  difficulty: '教材主线' | '高频综合' | '信息题迁移'
  syllabusTiers: SyllabusTier[]
  description: string
  coreStrategy: string
  steps: RetrosynthesisStep[]
  routeChain: RouteChainNode[]
  /** 是否采用乙烯双支线汇合树状总览布局（如乙二酸二乙酯） */
  convergentTree?: boolean
  extraFormulas: ModelFormulaItem[]
  gaokaoPoints: ModelGaokaoPoint[]
  warnings: ModelWarningItem[]
  mnemonic: string
  teachingPrompt: TeachingPromptData
  unprotectedCrashDemo: {
    warningTitle: string
    consequence: string
    solution: string
  }
}

export const STEP_PHASE_LABEL: Record<StepPhase, string> = {
  'retro-cut': '逆推切断',
  protect: '官能团保护',
  transform: '核心转化',
  deprotect: '脱保护复原',
  assemble: '正向组装',
}
