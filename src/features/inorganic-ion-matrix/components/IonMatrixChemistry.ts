/**
 * 分步连续滴加的真实化学相变计算（统一门面入口）。
 * 遵循铁律 10 领域内聚准则，按化学大类拆分为阳离子、基础阴离子与增补阴离子相变子模块：
 * - cationStepChemistry.ts: 15 种阳离子（金属显色、两性沉淀、铁氰化钾与焰色）
 * - anionStepChemistry.ts: 19 种基础阴离子（卤素萃取、酸根沉淀与可逆/不可逆漂白）
 * - extendedAnionStepChemistry.ts: 6 种新高考增补阴离子（SCN⁻/HSO₃⁻/HS⁻/Cr₂O₇²⁻/CrO₄²⁻/C₂O₄²⁻）
 */
import { computeCationStepChemistry } from './cationStepChemistry'
import { computeHalogenStepChemistry } from './halogenStepChemistry'
import { computeAnionStepChemistry } from './anionStepChemistry'
import { computeExtendedAnionStepChemistry } from './extendedAnionStepChemistry'

export interface ExtractionLayerState {
  topColor: string
  bottomColor: string
  topLabel: string
  bottomLabel: string
}

export interface StepChemistryState {
  fillLevel: number
  fillColor: string
  hasPrecipitate: boolean
  precipitateLevel: number
  precipitateColor: string
  /** 若需演示沉淀颜色渐变（如 Fe(OH)₂ 白→灰绿→红褐、Mn(OH)₂ 白→棕褐），提供起始色 */
  transitionFromPrecipitateColor?: string
  hasGas: boolean
  litmusChange: boolean
  annotation: string
  stepTitle: string
  /** 第 1 步完成后按钮文案（用于“先加 A 再加 B / 微热”等分步操作，避免误写为“继续滴加过量”） */
  nextActionLabel?: string
  /** 给料/操作装置模式：胶头滴管 | 导气管通气 | 焰色试验 */
  deliveryMode?: 'dropper' | 'gas-tube' | 'flame'
  /** 是否使用酒精灯微热 */
  needsHeating?: boolean
  /** 试管口是否产生红棕色 NO₂ 气体 */
  brownMouthGas?: boolean
  /** 液-液萃取分层（如 Br⁻ 氯水 + CCl₄ 下层橙红） */
  extractionLayer?: ExtractionLayerState
  isFlameTest?: boolean
  flameColor?: string
  hasCobaltGlass?: boolean
}

/** 计算分步连续滴加的真实化学相变与现象描述 */
export function computeStepChemistry(
  ionId: string,
  reagentId: string,
  dropCount: number,
  baseColor: string
): StepChemistryState {
  const isFlameReagent = reagentId.includes('flame')
  const isGasTubeReagent = reagentId.includes('-co2')

  // ── 0 滴：未滴加初始状态 ──
  if (dropCount === 0) {
    return {
      fillLevel: 0.38,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: isFlameReagent
        ? '光洁铂丝已灼烧至无色，点击上方按钮蘸取待测样灼烧'
        : isGasTubeReagent
        ? '待测原液准备就绪，点击上方按钮通入气体观察变化'
        : '待测原液准备就绪，请在上方悬空滴加试剂',
      stepTitle: '未开始实验',
      deliveryMode: isFlameReagent ? 'flame' : isGasTubeReagent ? 'gas-tube' : 'dropper',
      isFlameTest: isFlameReagent,
      hasCobaltGlass: isFlameReagent && reagentId.includes('cobalt'),
    }
  }

  // 1. 优先按阳离子领域计算 (15 种阳离子)
  const cationResult = computeCationStepChemistry(ionId, reagentId, dropCount, baseColor)
  if (cationResult) {
    return cationResult
  }

  // 2. 按卤素与无氧酸根阴离子领域计算 (5 种阴离子)
  const halogenResult = computeHalogenStepChemistry(ionId, reagentId, dropCount, baseColor)
  if (halogenResult) {
    return halogenResult
  }

  // 3. 按含氧酸根与弱酸根阴离子领域计算 (14 种阴离子)
  const anionResult = computeAnionStepChemistry(ionId, reagentId, dropCount, baseColor)
  if (anionResult) {
    return anionResult
  }

  // 4. 按新高考增补阴离子领域计算 (6 种阴离子)
  const extAnionResult = computeExtendedAnionStepChemistry(ionId, reagentId, dropCount, baseColor)
  if (extAnionResult) {
    return extAnionResult
  }

  // 4. 通用无反应兜底状态（绝不伪造沉淀或气体）
  return {
    fillLevel: dropCount === 1 ? 0.48 : 0.56,
    fillColor: baseColor,
    hasPrecipitate: false,
    precipitateLevel: 0,
    precipitateColor: '#ffffff',
    hasGas: false,
    litmusChange: false,
    annotation: '【无明显反应】：所选试剂与该离子不发生特征反应，溶液无显著变化',
    stepTitle: '加入试剂 (无明显现象)',
  }
}
