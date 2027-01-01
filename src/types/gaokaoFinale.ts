/**
 * @file src/types/gaokaoFinale.ts
 * @description 新高考化学真题双向拆解（模式 A）与苏格拉底教练（模式 B）类型定义。
 */

export type Subject = 'chemistry'

/** 按湖北考生选卷策略纳入的省份（第一梯队：湖北/湖南/河北；第二梯队专题切片：山东/江苏/浙江/北京/广东/安徽/黑吉辽蒙） */
export type ChemistryProvince =
  | 'hubei'
  | 'hunan'
  | 'hebei'
  | 'shandong'
  | 'jiangsu'
  | 'zhejiang'
  | 'beijing'
  | 'guangdong'
  | 'anhui'
  | 'heijiliao'

/** 省份 × 专题 的题目分级：focus=该省列入五大模块推荐专题组合的强项专题题目（重点题目）；normal=其余专题题目（非重点题目） */
export type ProblemPriority = 'focus' | 'normal'

export type ChemistryTopic =
  | 'industrial-flow'
  | 'reaction-principle'
  | 'aqueous-equilibrium'
  | 'organic-synthesis'
  | 'experiment-comprehensive'
  | 'electrochemistry'
  | 'structure-crystal'
  | 'inorganic-redox'

export type FinaleQuestionCategory = 'free-response' | 'objective-finale'

export type FinaleQuestionFormat =
  | 'free-response'
  | 'single-choice'
  | 'multi-choice'

/**
 * 参考答案核对锚定状态：
 * 对照本地 `高考真题/` DOCX/DOC 原卷并完成独立化学验算后的核对状态。
 */
export type AnswerAnchorStatus =
  | 'docx_verified'
  | 'docx_typo_fixed'
  | 'self_verified_unanchored'

export type ErrorCategory =
  | 'missed_condition'
  | 'wrong_model'
  | 'tool_conversion_stuck'
  | 'calculation_slip'

export type CoachMode = 'deconstruct' | 'coach'

export type LlmConnectionStatus =
  | 'unconfigured'
  | 'checking'
  | 'connected'
  | 'error'

export interface LlmConnectionInfo {
  readonly status: LlmConnectionStatus
  readonly latencyMs?: number
  readonly error?: string
  readonly availableModels?: readonly string[]
  readonly checkedAt?: number
}

export interface LlmConfig {
  readonly baseUrl: string
  readonly apiKey: string
  readonly model: string
}

export interface CoachMessage {
  readonly id: string
  readonly role: 'coach' | 'student' | 'system'
  readonly content: string
  readonly timestamp: number
  readonly errorCategory?: ErrorCategory
  readonly checkpointIndex?: number
  readonly charCount?: number
}

export interface ProblemCoachSession {
  readonly problemId: string
  readonly currentStepIndex: number
  readonly completed: boolean
  readonly messages: readonly CoachMessage[]
  readonly diagnosticHistory: readonly ErrorCategory[]
}

export interface ExamFigure {
  /** 相对于 public/ 的路径，例如 'gaokao-papers/hubei/2025/q16-flow.png' */
  readonly src: string
  readonly alt: string
  readonly caption?: string
}

export interface BaseModelItem {
  readonly name: string
  readonly textbookModule: string
  readonly coreIdea: string
  /** 可选：关联站内 /gaokao-tool/:id 母题或 /animation/:id 动画路由 */
  readonly relatedRoute?: string
  readonly relatedRouteLabel?: string
}

export interface OnionDeconstruction {
  readonly baseModels: readonly BaseModelItem[]
  readonly stitchingPoints: readonly string[]
  readonly disguises: readonly string[]
}

export interface ConditionTranslationRow {
  readonly signal: string
  readonly triggeredModel: string
  readonly hiddenTrap: string
  readonly firstAction: string
}

export interface LogicSkeletonStep {
  readonly id: string
  readonly title: string
  readonly scorePoint?: string
  readonly derivation: string
  readonly isDecisiveMove?: boolean
  /** 胜负手或关键转化的动机说明（严禁上帝视角跳跃） */
  readonly motivation?: string
  /** 拓展/验证思路（显式隔离，不可直接写入大题步骤） */
  readonly extensionNote?: string
}

export interface SocraticHintCard {
  readonly level: 1 | 2 | 3 | 4
  readonly stage: string
  readonly prompt: string
}

export interface MicroVariantItem {
  readonly title: string
  readonly statement: string
  readonly oralRequirement: string
  readonly referenceApproach: string
}

export interface CoachCheckpoint {
  readonly id: string
  readonly title: string
  readonly prompt: string
  readonly expectedKeywords: readonly string[]
  readonly successFeedback: string
  readonly diagnostics: Readonly<Record<ErrorCategory, string>>
}

export interface CoachScript {
  readonly openingMessage: string
  readonly checkpoints: readonly CoachCheckpoint[]
  /** 严格 3 句话总结最值钱的破题直觉 */
  readonly closingSummary: readonly [string, string, string]
  readonly variantQuestion: string
}

export interface FinaleDeconstruction {
  readonly onion: OnionDeconstruction
  readonly conditionTable: readonly ConditionTranslationRow[]
  readonly logicSteps: readonly LogicSkeletonStep[]
  readonly hintCards: readonly SocraticHintCard[]
  readonly microVariant: MicroVariantItem
}

export interface FinaleProblem {
  readonly id: string
  readonly subject: Subject
  readonly province: ChemistryProvince
  readonly provinceLabel: string
  readonly year: number
  readonly paper: string
  readonly questionNumber: number
  readonly totalScore: number
  readonly category: FinaleQuestionCategory
  readonly questionFormat: FinaleQuestionFormat
  readonly title: string
  readonly topic: ChemistryTopic
  readonly topicLabel: string
  readonly difficulty: 1 | 2 | 3 | 4 | 5
  readonly textbookVersion: string
  /** 本地归档溯源标识（相对于 `高考真题/` 目录；运行时不直接读取该路径） */
  readonly sourceDoc: string
  readonly sourcePages: string
  readonly stem: string
  readonly stemImages?: readonly ExamFigure[]
  readonly officialAnswer: string
  readonly answerImages?: readonly ExamFigure[]
  readonly answerAnchorStatus: AnswerAnchorStatus
  readonly answerAnchorNote?: string
  readonly deconstruction: FinaleDeconstruction
  readonly coachScript: CoachScript
}

export interface DocArchiveItem {
  readonly filename: string
  readonly province: ChemistryProvince
  readonly provinceLabel: string
  readonly year: number
  readonly paper: string
  readonly status: 'partial' | 'pending' | 'complete'
  readonly ingestedProblemIds: readonly string[]
  readonly note: string
}
