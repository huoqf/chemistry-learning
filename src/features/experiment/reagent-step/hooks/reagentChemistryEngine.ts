import { PHENOMENON_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import { REAGENT_SCENES } from '../data/reagentData'
import {
  getAgClAmmoniaSteps,
  getAlOverrideSteps,
  getBoilerScaleSteps,
  getCarbonateReverseSteps,
  getFeTestWrongOrderSteps,
  getRedoxFeBr2Steps,
} from '../data/modeOverrideSteps'
import type {
  ChartMetricMeta,
  ReagentModeFlags,
  ReagentSceneId,
  ReagentStepPoint,
} from '../types'

const CLEAR_SOLUTION = withAlpha(SCENE_COLORS.container.testTube, 0.15)
const CLEAR_REAGENT = withAlpha(SCENE_COLORS.reagent.solution, 0.55)

export const DEFAULT_MODE_FLAGS: ReagentModeFlags = {
  isAirIsolated: false,
  alMode: 'forward-strong',
  carbonateMode: 'forward',
  redoxMode: 'fei2',
  precipMode: 'ag-cascade',
  feTestOrderMode: 'correct-order',
  isReverseTitration: false,
  isWeakBase: false,
}

export interface ReagentDataPointResult {
  /** 曲线纵轴相对量 (0 ~ 100 %) */
  metricValue: number
  /** 试管内视觉沉淀填充比例 (0 ~ 0.5) */
  pptLevel: number
  /** 环境估算 pH（无量纲） */
  ph: number
  /** 产气气泡强度 (0 ~ 1) */
  gasIntensity: number
}

/**
 * 兼容旧版 flags 入参，归一化为完整的 ReagentModeFlags。
 */
export function normalizeModeFlags(
  flags?: Partial<ReagentModeFlags>
): ReagentModeFlags {
  const alMode =
    flags?.alMode ??
    (flags?.isReverseTitration
      ? 'reverse-strong'
      : flags?.isWeakBase
        ? 'forward-weak'
        : 'forward-strong')

  return {
    isAirIsolated: flags?.isAirIsolated ?? false,
    alMode,
    carbonateMode: flags?.carbonateMode ?? 'forward',
    redoxMode: flags?.redoxMode ?? 'fei2',
    precipMode: flags?.precipMode ?? 'ag-cascade',
    feTestOrderMode: flags?.feTestOrderMode ?? 'correct-order',
    isReverseTitration: alMode === 'reverse-strong',
    isWeakBase: alMode === 'forward-weak',
  }
}

/**
 * 计算指定场景与滴加体积下的定量数据点（纯教学示意模型）。
 * @param sceneId 场景 ID
 * @param v 滴加体积 (0 ~ 10 mL)
 * @param rawFlags 实验模式标志
 */
export function computeReagentDataPoint(
  sceneId: ReagentSceneId,
  v: number,
  rawFlags: Partial<ReagentModeFlags> = {}
): ReagentDataPointResult {
  const flags = normalizeModeFlags(rawFlags)
  const p = Math.max(0, Math.min(1, v / 10))
  let metricValue = 0
  let pptLevel = 0
  let ph = 7.0
  let gasIntensity = 0

  if (sceneId === 'multi-cation-comp') {
    if (p <= 0.1) {
      metricValue = 0
      ph = 1.0 + (p / 0.1) * 0.8
    } else if (p <= 0.4) {
      metricValue = ((p - 0.1) / 0.3) * 50
      ph = 1.8 + ((p - 0.1) / 0.3) * 1.5
    } else if (p <= 0.7) {
      metricValue = 50 + ((p - 0.4) / 0.3) * 50
      ph = 3.3 + ((p - 0.4) / 0.3) * 2.2
    } else if (p <= 0.8) {
      metricValue = 100
      ph = 5.5 + ((p - 0.7) / 0.1) * 3.7
    } else if (p <= 0.9) {
      metricValue = 100 - ((p - 0.8) / 0.1) * 50
      ph = 9.2 + ((p - 0.8) / 0.1) * 2.4
    } else {
      metricValue = 50
      ph = 11.6 + ((p - 0.9) / 0.1) * 1.2
    }
    pptLevel = (metricValue / 100) * 0.5
  } else if (sceneId === 'al-amphoteric') {
    if (flags.alMode === 'forward-weak') {
      metricValue = p <= 0.5 ? (p / 0.5) * 100 : 100
      ph = p <= 0.5 ? 3.5 + (p / 0.5) * 4.5 : 8.0 + ((p - 0.5) / 0.5) * 2.2
    } else if (flags.alMode === 'reverse-strong') {
      metricValue = p < 0.75 ? 0 : ((p - 0.75) / 0.25) * 100
      ph = p < 0.75 ? 13.0 - (p / 0.75) * 4.5 : 8.5 - ((p - 0.75) / 0.25) * 2.0
    } else if (flags.alMode === 'aluminate-acid') {
      metricValue = p <= 0.25 ? (p / 0.25) * 100 : Math.max(0, ((1 - p) / 0.75) * 100)
      ph = p <= 0.25 ? 12.5 - (p / 0.25) * 4.5 : 8.0 - ((p - 0.25) / 0.75) * 6.8
    } else {
      metricValue = p <= 0.75 ? (p / 0.75) * 100 : Math.max(0, ((1 - p) / 0.25) * 100)
      ph = p <= 0.75 ? 3.5 + Math.pow(p / 0.75, 1.8) * 4.0 : 7.5 + ((p - 0.75) / 0.25) * 5.5
    }
    pptLevel = (metricValue / 100) * 0.5
  } else if (sceneId === 'carbonate-hcl') {
    if (flags.carbonateMode === 'reverse') {
      metricValue = p * 100
      ph = 1.0 + Math.pow(p, 0.8) * 5.8
      gasIntensity = p > 0 ? 0.9 : 0
    } else {
      metricValue = p <= 0.5 ? 0 : ((p - 0.5) / 0.5) * 100
      ph = p <= 0.5 ? 11.6 - (p / 0.5) * 3.3 : 8.3 - ((p - 0.5) / 0.5) * 6.3
      gasIntensity = p > 0.5 ? 0.85 : 0
    }
    pptLevel = 0
  } else if (sceneId === 'redox-comp') {
    if (flags.redoxMode === 'febr2') {
      metricValue = p <= 0.333 ? (p / 0.333) * 100 : 100
      ph = 5.2 - p * 3.4
    } else {
      metricValue = p <= 0.667 ? 0 : ((p - 0.667) / 0.333) * 100
      ph = 5.2 - p * 3.2
    }
    pptLevel = 0
  } else if (sceneId === 'ag-trans') {
    if (flags.precipMode === 'boiler-scale') {
      metricValue = p <= 0.5 ? 100 : Math.max(0, ((1 - p) / 0.5) * 100)
      ph = p <= 0.5 ? 7.2 + (p / 0.5) * 3.8 : 11.0 - ((p - 0.5) / 0.5) * 9.2
      gasIntensity = p > 0.5 && p < 0.995 ? 0.85 : 0
    } else if (flags.precipMode === 'agcl-ammonia') {
      metricValue = Math.max(0, (1 - p) * 100)
      ph = 7.0 + Math.pow(p, 0.5) * 4.0
    } else {
      if (p <= 0.333) {
        metricValue = (p / 0.333) * 100
        ph = 6.8 + (p / 0.333) * 0.1
      } else if (p <= 0.667) {
        metricValue = 100
        ph = 6.9 + ((p - 0.333) / 0.334) * 0.1
      } else {
        metricValue = 100 - ((p - 0.667) / 0.333) * 50
        ph = 7.0 + Math.pow((p - 0.667) / 0.333, 0.6) * 4.2
      }
    }
    pptLevel = (metricValue / 100) * 0.45
  } else if (sceneId === 'fe-air-ox') {
    metricValue = p <= 0.4 ? (p / 0.4) * 100 : 100
    ph = p <= 0.4 ? 5.8 + (p / 0.4) * 3.0 : 8.8 + ((p - 0.4) / 0.6) * 0.7
    pptLevel = (metricValue / 100) * 0.45
  } else if (sceneId === 'cu-ammonia') {
    metricValue = p <= 0.333 ? (p / 0.333) * 100 : Math.max(0, ((1 - p) / 0.667) * 100)
    ph = p <= 0.333 ? 4.6 + (p / 0.333) * 3.2 : 7.8 + ((p - 0.333) / 0.667) * 3.4
    pptLevel = (metricValue / 100) * 0.45
  } else if (sceneId === 'fe-test') {
    metricValue = p <= 0.5 ? 0 : ((p - 0.5) / 0.5) * 100
    if (flags.feTestOrderMode === 'wrong-order') {
      ph = p <= 0.5 ? 5.5 - (p / 0.5) * 3.7 : 1.8
    } else {
      ph = p <= 0.5 ? 5.5 : 5.5 - ((p - 0.5) / 0.5) * 3.7
    }
    pptLevel = 0
  }

  return {
    metricValue: parseFloat(metricValue.toFixed(1)),
    pptLevel: parseFloat(pptLevel.toFixed(4)),
    ph: parseFloat(ph.toFixed(2)),
    gasIntensity,
  }
}

/**
 * 依据区间 [start, end] 匹配步骤，杜绝阶段阈值错位。
 */
function pickStepByRange(
  steps: ReagentStepPoint[],
  progress: number
): { stepIndex: number; step: ReagentStepPoint } {
  if (steps.length === 0) {
    return {
      stepIndex: 0,
      step: {
        progress: 0,
        range: [0, 0],
        title: '',
        description: '',
        solutionColor: 'transparent',
        solutionOpacity: 0,
        precipitateText: '无沉淀',
        precipitateColor: 'transparent',
        precipitateLevel: 0,
        equation: '',
        ph: 7.0,
      },
    }
  }
  if (progress <= 0.0001) {
    return { stepIndex: 0, step: steps[0] }
  }
  for (let i = 1; i < steps.length; i++) {
    const [start, end] = steps[i].range
    const isLast = i === steps.length - 1
    if (progress >= start && (isLast ? progress <= end : progress < end || Math.abs(progress - end) < 1e-6)) {
      return { stepIndex: i, step: steps[i] }
    }
  }
  return { stepIndex: steps.length - 1, step: steps[steps.length - 1] }
}

/**
 * 解析当前进度与模式对应的视觉、现象及方程式状态。
 */
export function resolveActiveStep(
  sceneId: ReagentSceneId,
  progress: number,
  rawFlags: Partial<ReagentModeFlags>,
  computedPh: number
): { stepIndex: number; currentStep: ReagentStepPoint } {
  const flags = normalizeModeFlags(rawFlags)
  const p = Math.max(0, Math.min(1, progress))

  if (sceneId === 'fe-air-ox' && flags.isAirIsolated && p > 0.0001) {
    const isStanding = p > 0.4
    return {
      stepIndex: isStanding ? 2 : 1,
      currentStep: {
        progress: p,
        range: isStanding ? [0.4, 1] : [0.0001, 0.4],
        title: isStanding ? '隔绝空气静置：长久保持白色 Fe(OH)₂' : '隔绝空气滴加：水下生成白色 Fe(OH)₂',
        description: isStanding
          ? '液面植物油/石蜡隔绝空气 O₂，白色 Fe(OH)₂ 沉淀不被氧化，长久保持纯白。'
          : '煮沸去氧后的溶液配合长滴管伸入液面下滴加 NaOH，生成白色絮状 Fe(OH)₂ 沉淀。',
        solutionColor: CLEAR_SOLUTION,
        solutionOpacity: 0.16,
        precipitateText: '白色沉淀 Fe(OH)₂ (抗氧化)',
        precipitateColor: PHENOMENON_COLORS.feOh2Precipitate,
        precipitateLevel: 0.45,
        equation: '\\mathrm{Fe}^{2+} + 2\\mathrm{OH}^- = \\mathrm{Fe(OH)}_2\\downarrow',
        ph: computedPh,
        dropperLiquidColor: CLEAR_REAGENT,
        activeReagentLabel: isStanding ? '液封隔绝空气静置' : 'NaOH 溶液 (液面下滴加)',
      },
    }
  }

  if (sceneId === 'al-amphoteric' && flags.alMode !== 'forward-strong') {
    const modeSteps = getAlOverrideSteps(flags.alMode)
    const { stepIndex, step } = pickStepByRange(modeSteps, p)
    return { stepIndex, currentStep: { ...step, ph: computedPh } }
  }

  if (sceneId === 'carbonate-hcl' && flags.carbonateMode === 'reverse') {
    const modeSteps = getCarbonateReverseSteps()
    const { stepIndex, step } = pickStepByRange(modeSteps, p)
    return { stepIndex, currentStep: { ...step, ph: computedPh } }
  }

  if (sceneId === 'redox-comp' && flags.redoxMode === 'febr2') {
    const modeSteps = getRedoxFeBr2Steps()
    const { stepIndex, step } = pickStepByRange(modeSteps, p)
    return { stepIndex, currentStep: { ...step, ph: computedPh } }
  }

  if (sceneId === 'ag-trans' && flags.precipMode !== 'ag-cascade') {
    const modeSteps =
      flags.precipMode === 'boiler-scale' ? getBoilerScaleSteps() : getAgClAmmoniaSteps()
    const { stepIndex, step } = pickStepByRange(modeSteps, p)
    return { stepIndex, currentStep: { ...step, ph: computedPh } }
  }

  if (sceneId === 'fe-test' && flags.feTestOrderMode === 'wrong-order') {
    const modeSteps = getFeTestWrongOrderSteps()
    const { stepIndex, step } = pickStepByRange(modeSteps, p)
    return { stepIndex, currentStep: { ...step, ph: computedPh } }
  }

  const baseSteps = REAGENT_SCENES[sceneId]?.steps ?? []
  const { stepIndex, step } = pickStepByRange(baseSteps, p)
  return { stepIndex, currentStep: { ...step, ph: computedPh } }
}

/**
 * 获取各场景对应的图表坐标轴与右屏指标标签。
 */
export function getChartMetricMeta(
  sceneId: ReagentSceneId,
  rawFlags: Partial<ReagentModeFlags> = {}
): ChartMetricMeta {
  const flags = normalizeModeFlags(rawFlags)

  if (sceneId === 'carbonate-hcl') {
    return {
      chartTitle: 'CO₂ 累计生成量 - 滴加体积图像（教学示意模型）',
      yLabel: 'CO₂ 相对生成量 (%)',
      cursorLabel: 'CO₂ 相对生成量',
      rightPanelLabel: 'CO₂ 相对生成量',
      xAxisLabel: flags.carbonateMode === 'reverse' ? '滴加 Na₂CO₃ 体积 V (mL)' : '滴加稀 HCl 体积 V (mL)',
    }
  }
  if (sceneId === 'redox-comp') {
    return {
      chartTitle: '溶液中 Fe³⁺ 相对生成量 - 氯水体积图像（教学示意模型）',
      yLabel: 'Fe³⁺ 相对生成量 (%)',
      cursorLabel: 'Fe³⁺ 相对生成量',
      rightPanelLabel: 'Fe³⁺ 相对生成量',
      xAxisLabel: '滴加氯水体积 V (mL)',
    }
  }
  if (sceneId === 'fe-test') {
    return {
      chartTitle: 'Fe(SCN)₃ 血红色络合物相对显色度 - 体积图像（教学示意模型）',
      yLabel: '血红色显色度 (%)',
      cursorLabel: '血红色显色度',
      rightPanelLabel: '血红色显色度',
      xAxisLabel: '试剂滴加累计体积 V (mL)',
    }
  }
  if (sceneId === 'ag-trans' && flags.precipMode === 'ag-cascade') {
    return {
      chartTitle: '沉淀总物质的量 n(沉淀) - 滴加体积图像（教学示意模型）',
      yLabel: '沉淀物质的量相对值 (%)',
      cursorLabel: '沉淀物质的量相对值',
      rightPanelLabel: '沉淀物质的量相对值',
      xAxisLabel: '依次滴加累计体积 V (mL)',
    }
  }
  return {
    chartTitle: '沉淀物质的量相对值 - 滴加体积图像（教学示意模型）',
    yLabel: '沉淀相对量 (%)',
    cursorLabel: '沉淀相对量',
    rightPanelLabel: '沉淀相对量',
    xAxisLabel:
      sceneId === 'al-amphoteric' && flags.alMode === 'reverse-strong'
        ? '滴加 AlCl₃ 体积 V (mL)'
        : sceneId === 'fe-air-ox'
          ? '加碱 (0~4 mL) / 静置氧化 (4~10)'
          : '滴加体积 V (mL)',
  }
}

/**
 * 获取底部 TitrationControls 快跳节点（与当前模式精确同步）。
 */
export function getModeStepsForControls(
  sceneId: ReagentSceneId,
  rawFlags: Partial<ReagentModeFlags> = {}
): { title: string; volume: number }[] {
  const flags = normalizeModeFlags(rawFlags)

  if (sceneId === 'fe-air-ox' && flags.isAirIsolated) {
    return [
      { title: '滴加前：浅绿色 Fe²⁺ 溶液', volume: 0 },
      { title: '滴加完成：白色 Fe(OH)₂', volume: 4.0 },
      { title: '液封静置：长久保持白色', volume: 10.0 },
    ]
  }
  if (sceneId === 'al-amphoteric' && flags.alMode !== 'forward-strong') {
    return getAlOverrideSteps(flags.alMode).map((s) => ({ title: s.title, volume: s.progress * 10 }))
  }
  if (sceneId === 'carbonate-hcl' && flags.carbonateMode === 'reverse') {
    return getCarbonateReverseSteps().map((s) => ({ title: s.title, volume: s.progress * 10 }))
  }
  if (sceneId === 'redox-comp' && flags.redoxMode === 'febr2') {
    return getRedoxFeBr2Steps().map((s) => ({ title: s.title, volume: s.progress * 10 }))
  }
  if (sceneId === 'ag-trans' && flags.precipMode !== 'ag-cascade') {
    const list = flags.precipMode === 'boiler-scale' ? getBoilerScaleSteps() : getAgClAmmoniaSteps()
    return list.map((s) => ({ title: s.title, volume: s.progress * 10 }))
  }
  if (sceneId === 'fe-test' && flags.feTestOrderMode === 'wrong-order') {
    return getFeTestWrongOrderSteps().map((s) => ({ title: s.title, volume: s.progress * 10 }))
  }
  return (REAGENT_SCENES[sceneId]?.steps ?? []).map((s) => ({ title: s.title, volume: s.progress * 10 }))
}

/**
 * 返回当前模式下的动态实验前提条件与核心设问（避免反滴等模式文字错位）。
 */
export function getActiveGuidance(
  sceneId: ReagentSceneId,
  rawFlags: Partial<ReagentModeFlags> = {}
): { condition: string; coreQuestion: string; observation: string } | undefined {
  const flags = normalizeModeFlags(rawFlags)
  const base = REAGENT_SCENES[sceneId]?.guidance

  if (sceneId === 'al-amphoteric') {
    if (flags.alMode === 'reverse-strong') {
      return {
        condition: '烧杯：1.0 mol/L NaOH 溶液；滴管：0.1 mol/L AlCl₃ 溶液（反滴互换）',
        coreQuestion: '为何向强碱中滴加 AlCl₃ 前期无沉淀，碱耗尽后才突然产生大量沉淀？',
        observation: '观察 0~7.5 mL 无沉淀生成 [Al(OH)₄]⁻，7.5~10 mL 沉淀骤增至 100%。',
      }
    }
    if (flags.alMode === 'forward-weak') {
      return {
        condition: '烧杯：0.1 mol/L AlCl₃ 溶液；滴管：1.0 mol/L 氨水 (NH₃·H₂O)',
        coreQuestion: '弱碱氨水为何只生成 Al(OH)₃ 沉淀而不能使其两性溶解？',
        observation: '观察 0~5 mL 沉淀升至 100%，5~10 mL 氨水过量时沉淀保持水平不变。',
      }
    }
    if (flags.alMode === 'aluminate-acid') {
      return {
        condition: '烧杯：0.1 mol/L Na[Al(OH)₄] 溶液；滴管：1.0 mol/L 稀 HCl 溶液',
        coreQuestion: '[Al(OH)₄]⁻ 滴加稀盐酸时，生成沉淀与沉淀溶解消耗 H⁺ 为何呈 1:3？',
        observation: '观察 0~2.5 mL 快速沉淀至 100%，2.5~10 mL 缓慢溶解，与正滴强碱 3:1 互为镜像。',
      }
    }
  }
  if (sceneId === 'carbonate-hcl' && flags.carbonateMode === 'reverse') {
    return {
      condition: '烧杯：1.0 mol/L 稀 HCl 溶液；滴管：Na₂CO₃ 溶液（反滴操作）',
      coreQuestion: '反滴时溶液始终酸过量，气体曲线为何从 0 mL 起立即线性上升？',
      observation: '观察 0 mL 起立刻冒出大量 CO₂↑ 气泡，与正滴“先无气后产气”形成鲜明对比。',
    }
  }
  if (sceneId === 'redox-comp' && flags.redoxMode === 'febr2') {
    return {
      condition: '烧杯：含 2 mmol FeBr₂ 的浅绿色溶液；滴管：新制氯水 (Cl₂)',
      coreQuestion: '由于还原性 Fe²⁺ > Br⁻，滴加少量氯水时谁优先被氧化？',
      observation: '观察 0~3.3 mL Fe³⁺ 立即升至 100%，3.3~10 mL 才氧化 Br⁻ 生成橙黄溴水。',
    }
  }
  if (sceneId === 'ag-trans') {
    if (flags.precipMode === 'boiler-scale') {
      return {
        condition: '烧杯：锅炉 CaSO₄ 水垢；依次滴加饱和 Na₂CO₃ 与稀 HCl',
        coreQuestion: 'CaSO₄ 不溶于酸，为何用浓 Na₂CO₃ 浸泡转化为 CaCO₃ 后即可被稀盐酸除去？',
        observation: '观察 0~5 mL 沉淀转化为 CaCO₃，5~10 mL 加酸产生大量气泡并彻底溶清。',
      }
    }
    if (flags.precipMode === 'agcl-ammonia') {
      return {
        condition: '烧杯：新制白色 AgCl 沉淀；滴管：浓氨水 (NH₃·H₂O)',
        coreQuestion: '氨水为何能使难溶的 AgCl 溶解，而不能溶解 AgI 或 Ag₂S？',
        observation: '观察 AgCl 沉淀随氨水滴加逐步减少至完全澄清，形成 [Ag(NH₃)₂]⁺。',
      }
    }
  }
  if (sceneId === 'fe-test' && flags.feTestOrderMode === 'wrong-order') {
    return {
      condition: '烧杯：待测 FeSO₄ 溶液；错误顺序：先滴新制氯水，再滴 KSCN 溶液',
      coreQuestion: '先加氯水再加 KSCN 同样出现血红色，为何高考实验评价仍判错？',
      observation: '观察先加氯水后原液是否含 Fe³⁺ 已无法区分，检验逻辑失效。',
    }
  }

  return base
}

/**
 * 返回当前场景与模式下的极简底液标签（用于试管画布标注）。
 */
export function getShortBeakerLabel(
  sceneId: ReagentSceneId,
  rawFlags: Partial<ReagentModeFlags> = {}
): string {
  const flags = normalizeModeFlags(rawFlags)

  if (sceneId === 'multi-cation-comp') return 'H⁺/Fe³⁺/Al³⁺/NH₄⁺'
  if (sceneId === 'al-amphoteric') {
    if (flags.alMode === 'reverse-strong') return 'NaOH 溶液'
    if (flags.alMode === 'aluminate-acid') return 'Na[Al(OH)₄] 溶液'
    return 'AlCl₃ 溶液'
  }
  if (sceneId === 'carbonate-hcl') {
    return flags.carbonateMode === 'reverse' ? '稀 HCl 溶液' : 'Na₂CO₃ 溶液'
  }
  if (sceneId === 'redox-comp') {
    return flags.redoxMode === 'febr2' ? 'FeBr₂ 溶液' : 'FeI₂ 溶液'
  }
  if (sceneId === 'ag-trans') {
    if (flags.precipMode === 'boiler-scale') return 'CaSO₄ 水垢'
    if (flags.precipMode === 'agcl-ammonia') return 'AgCl 沉淀'
    return 'AgNO₃ 溶液'
  }
  if (sceneId === 'fe-air-ox') return 'FeSO₄ 溶液'
  if (sceneId === 'cu-ammonia') return 'CuSO₄ 溶液'
  if (sceneId === 'fe-test') return 'FeSO₄ 待测液'
  return ''
}
