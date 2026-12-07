export type ChartTabMode =
  | 'spontaneity'
  | 'energy-profile'
  | 'le-chatelier'
  | 'kinetics-curves'
  | 'lnk-invt'
  | 'alpha-tp'
  | 'equilibrium-flags'
  | 'competition'

export type SystemReactionId =
  | 'no2-n2o4'
  | 'nh3-synthesis'
  | 'methanol-synthesis'
  | 'c-co2-reforming'
  | 'hi-synthesis'
  | 'ozone-formation'

export type CatalystType = 'none' | 'catalyst-a' | 'catalyst-b'

export interface FeedRatioConfig {
  reactantA: string
  reactantB: string
  product: string
  stoichA: number
  stoichB: number
  stoichP: number
}

export interface ReactionSystemConfig {
  id: SystemReactionId
  name: string
  shortLabel: string
  equation: string
  deltaH: number // kJ/mol (负为放热，正为吸热)
  deltaS: number // J/(mol·K)
  baseEaForward: number // kJ/mol
  baseEaReverse: number // kJ/mol
  gasMolesDiff: number // 产物气体系数和 - 反应物气体系数和
  cProductPerCReactant: number // 浓度变化比 Δc(产物)/Δc(反应物) = ν(产物)/ν(反应物)
  defaultTemp: number // K
  defaultPressure: number // kPa
  tempRange: [number, number] // K
  hasSolid: boolean
  hasColorChange: boolean
  colorHint?: string
  reactantLabel: string
  productLabel: string
  feedConfig: FeedRatioConfig | null
}

export interface NexusParams {
  chartTab: ChartTabMode
  reactionId: SystemReactionId
  catalyst: CatalystType
  temperature: number // K
  pressure: number // kPa (50 ~ 500)
  addedReactant: number // mol/L
  inertGasMode: 'none' | 'constant-v' | 'constant-p'
  kineticsCompareMode: 'temp' | 'pressure'
  feedRatio: number // n0(B) / n0(A)
  vesselMode: 'constant-v' | 'constant-p'
}

export interface EnergyProfilePoint {
  x: number
  y: number
  label?: string
  isTS?: boolean
  stepIndex?: number
  stepEa?: number
  isRDS?: boolean
}

export interface StepBarrierInfo {
  stepIndex: number
  fromLabel: string
  toLabel: string
  fromY: number
  toY: number
  ea: number
  isRDS: boolean
}

export interface HistoryPoint {
  time: number
  vForward: number
  vReverse: number
  cReactant: number
  cProduct: number
}

export interface AlphaTpPoint {
  temperature: number
  alphaLowP: number // 100 kPa 平衡转化率 (%)
  alphaHighP: number // 350 kPa 平衡转化率 (%)
}

export type QuadrantId =
  | 'always-spontaneous' // ΔH < 0, ΔS > 0
  | 'low-t-spontaneous' // ΔH < 0, ΔS < 0
  | 'high-t-spontaneous' // ΔH > 0, ΔS > 0
  | 'never-spontaneous' // ΔH > 0, ΔS < 0

export interface SpontaneityPoint {
  temperature: number
  deltaG: number // kJ/mol
}

export interface SpontaneityData {
  deltaG: number // kJ/mol at current T
  tDeltaS: number // kJ/mol at current T
  isSpontaneous: boolean
  criticalTempK: number | null
  quadrant: QuadrantId
  quadrantLabel: string
  ruleSummary: string
  points: SpontaneityPoint[]
}

export interface CompetitionPoint {
  temperature: number
  mainSelectivity: number // %
  byproductRatio: number // %
}

export interface KpThreeLineData {
  initialSummary: string
  deltaSummary: string
  equilibriumSummary: string
  totalMolesEq: number
  alphaPercent: number
  kpFormulaLatex: string
  kpUnit: string
  kpValueDisplay: string
}

export interface CompetitionData {
  eaMain: number
  eaSide: number
  deltaHMain: number
  deltaHSide: number
  currentMainSelectivity: number
  points: CompetitionPoint[]
  kpThreeLine: KpThreeLineData
}

export interface VantHoffPoint {
  invT1000: number // 1000 / T (K⁻¹)
  lnK: number
  lnKf: number
  lnKr: number
  temp: number
}

export interface VantHoffData {
  points: VantHoffPoint[]
  invTDomain: [number, number]
  currentInvT1000: number
  currentLnK: number
  currentLnKf: number
  currentLnKr: number
  currentK: number
  currentKDisplay: string
  intercept: number
  criticalTempK: number | null
}

export interface AlphaTpData {
  points: AlphaTpPoint[]
  tempDomain: [number, number]
  currentAlpha: number
  currentAlphaLowP: number
  currentAlphaHighP: number
  lowPressureLabel: string
  highPressureLabel: string
  nonSpontaneousNote: string | null
}

export interface KineticsCurvePoint {
  time: number
  alphaCond1: number // 较低条件 (T1 或 P1)
  alphaCond2: number // 较高条件 (T2 或 P2)
}

export interface VolcanoCurvePoint {
  temperature: number
  alphaEq: number
  alphaMeasured: number
}

export interface KineticsCurvesData {
  compareMode: 'temp' | 'pressure'
  cond1Label: string
  cond2Label: string
  eqAlpha1: number
  eqAlpha2: number
  alphaTPoints: KineticsCurvePoint[]
  volcanoPoints: VolcanoCurvePoint[]
  tempDomain: [number, number]
  turnoverTempK: number
  currentEqAlpha: number
  currentMeasuredAlpha: number
  nonSpontaneousNote: string | null
}

export interface EquilibriumFlagRow {
  criterion: string
  isVariable: boolean
  verdict: string
  reason: string
}

export interface FeedRatioPoint {
  x: number // r = n(B)/n(A) 或 P/kPa
  alphaA: number // %
  alphaB: number // %
  productFrac: number // %
}

export interface EquilibriumFlagsData {
  vesselMode: 'constant-v' | 'constant-p'
  flags: EquilibriumFlagRow[]
  hasFeedRatio: boolean
  feedPoints: FeedRatioPoint[]
  xDomain: [number, number]
  xLabel: string
  optimalRatio: number | null
  currentX: number
  currentAlphaA: number
  currentAlphaB: number
  currentProductFrac: number
  rateRatioExample: string
  singleReactantNote: string | null
}
