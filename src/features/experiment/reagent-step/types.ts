export type ReagentSceneId =
  | 'multi-cation-comp'
  | 'al-amphoteric'
  | 'carbonate-hcl'
  | 'redox-comp'
  | 'ag-trans'
  | 'fe-air-ox'
  | 'cu-ammonia'
  | 'fe-test'

export type AlTitrationMode = 'forward-strong' | 'reverse-strong' | 'forward-weak' | 'aluminate-acid'
export type CarbonateMode = 'forward' | 'reverse'
export type RedoxMode = 'fei2' | 'febr2'
export type PrecipConversionMode = 'ag-cascade' | 'boiler-scale' | 'agcl-ammonia'
export type FeTestOrderMode = 'correct-order' | 'wrong-order'

export interface ReagentModeFlags {
  isAirIsolated: boolean
  alMode: AlTitrationMode
  carbonateMode: CarbonateMode
  redoxMode: RedoxMode
  precipMode: PrecipConversionMode
  feTestOrderMode: FeTestOrderMode
  /** 兼容保留字段（与 alMode 保持同步） */
  isReverseTitration: boolean
  isWeakBase: boolean
}

export interface ReagentStepPoint {
  /** 滴加量/进度 (0 ~ 1) */
  progress: number
  /** 生效进度区间 [start, end]（0 仅匹配 [0, 0]，确保 V=0 不提前反应） */
  range: [number, number]
  /** 阶段标题 */
  title: string
  /** 现象描述（高考标准用语） */
  description: string
  /** 溶液颜色 Hex/RGBA（来自 @/theme） */
  solutionColor: string
  /** 溶液透明度 (0~1) */
  solutionOpacity: number
  /** 沉淀类型/名称 */
  precipitateText: string
  /** 沉淀颜色 Hex（来自 @/theme） */
  precipitateColor: string
  /** 沉淀填充比例 (0~1) */
  precipitateLevel: number
  /** 离子/化学方程式（纯净正体 LaTeX，不含中文注释） */
  equation: string
  /** 估算 pH */
  ph: number
  /** 产气气泡强度 (0~1，用于碳酸盐/酸溶产气动画) */
  gasIntensity?: number
  /** 当前滴管内试剂颜色（来自 @/theme） */
  dropperLiquidColor?: string
  /** 当前滴加试剂名称 */
  activeReagentLabel?: string
}

export interface ChartMetricMeta {
  chartTitle: string
  yLabel: string
  cursorLabel: string
  rightPanelLabel: string
  xAxisLabel: string
}

export interface ReagentSceneConfig {
  id: ReagentSceneId
  title: string
  subtitle: string
  beakerSolution: string
  dropperReagent: string
  badgeText: string
  examPoints: string[]
  keyWarning: string
  steps: ReagentStepPoint[]
  /** 模式选项支持 */
  supportsAirIsolation?: boolean
  supportsAlMode?: boolean
  supportsCarbonateMode?: boolean
  supportsRedoxMode?: boolean
  supportsPrecipMode?: boolean
  supportsFeTestOrder?: boolean
  supportsReverseTitration?: boolean
  supportsWeakBase?: boolean
  /** 实验指引与核心设问 (铁律 3C) */
  guidance?: {
    condition: string
    coreQuestion: string
    observation: string
  }
}

export type ViewMode = 'animation' | 'scoring' | 'quiz'
