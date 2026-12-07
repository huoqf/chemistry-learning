import type {
  CatalystType,
  EnergyProfilePoint,
  HistoryPoint,
  KineticsCurvePoint,
  KineticsCurvesData,
  NexusParams,
  ReactionSystemConfig,
  StepBarrierInfo,
  VolcanoCurvePoint,
} from '../types'
import { calcLnKp, solveEquilibriumAlpha } from './equilibriumSolvers'

function round1(v: number): number {
  return Math.round(v * 10) / 10
}

function round2(v: number): number {
  return Math.round(v * 100) / 100
}

/**
 * 构建单步/多步反应势能历程（保证任何体系及催化剂下正逆活化能严格 > 0 且满足 Ea(正) - Ea(逆) = ΔH）。
 */
export function buildEnergyProfile(system: ReactionSystemConfig, catalyst: CatalystType) {
  let eaForward = system.baseEaForward
  let eaReverse = system.baseEaReverse
  let isMultistep = false
  const extraBarrier = Math.min(system.baseEaForward, system.baseEaReverse)

  const tsPoints: EnergyProfilePoint[] = []
  const stepBarriers: StepBarrierInfo[] = []
  let rdsIndex = 1

  if (catalyst === 'none') {
    tsPoints.push(
      { x: 10, y: 100, label: '反应物' },
      { x: 50, y: 100 + eaForward, label: 'TS (过渡态)', isTS: true, stepEa: eaForward, isRDS: true },
      { x: 90, y: 100 + system.deltaH, label: '产物' },
    )
    stepBarriers.push({
      stepIndex: 1,
      fromLabel: '反应物',
      toLabel: 'TS',
      fromY: 100,
      toY: 100 + eaForward,
      ea: round1(eaForward),
      isRDS: true,
    })
  } else if (catalyst === 'catalyst-a') {
    const drop = round1(extraBarrier * 0.35)
    eaForward = round1(system.baseEaForward - drop)
    eaReverse = round1(system.baseEaReverse - drop)
    tsPoints.push(
      { x: 10, y: 100, label: '反应物' },
      { x: 50, y: 100 + eaForward, label: 'TS (过渡态)', isTS: true, stepEa: eaForward, isRDS: true },
      { x: 90, y: 100 + system.deltaH, label: '产物' },
    )
    stepBarriers.push({
      stepIndex: 1,
      fromLabel: '反应物',
      toLabel: 'TS',
      fromY: 100,
      toY: 100 + eaForward,
      ea: eaForward,
      isRDS: true,
    })
  } else {
    isMultistep = true
    const reactY = 100
    const prodY = 100 + system.deltaH
    const intermediateY =
      system.deltaH <= 0
        ? round1(reactY - Math.min(8, extraBarrier * 0.08))
        : round1(reactY + system.deltaH * 0.48)
    const ts1Y =
      system.deltaH <= 0
        ? round1(reactY + extraBarrier * 0.32)
        : round1(intermediateY + extraBarrier * 0.42)
    const ts2Y =
      system.deltaH <= 0
        ? round1(reactY + extraBarrier * 0.56)
        : round1(prodY + extraBarrier * 0.62)

    const step1Ea = round1(ts1Y - reactY)
    const step2Ea = round1(ts2Y - intermediateY)
    rdsIndex = step2Ea >= step1Ea ? 2 : 1
    const peakY = Math.max(ts1Y, ts2Y)
    eaForward = round1(peakY - reactY)
    eaReverse = round1(peakY - prodY)

    tsPoints.push(
      { x: 10, y: reactY, label: '反应物' },
      {
        x: 32,
        y: ts1Y,
        label: rdsIndex === 1 ? 'TS1 (决速步)' : 'TS1',
        isTS: true,
        stepIndex: 1,
        stepEa: step1Ea,
        isRDS: rdsIndex === 1,
      },
      { x: 52, y: intermediateY, label: '中间体' },
      {
        x: 72,
        y: ts2Y,
        label: rdsIndex === 2 ? 'TS2 (决速步)' : 'TS2',
        isTS: true,
        stepIndex: 2,
        stepEa: step2Ea,
        isRDS: rdsIndex === 2,
      },
      { x: 90, y: prodY, label: '产物' },
    )
    stepBarriers.push(
      {
        stepIndex: 1,
        fromLabel: '反应物',
        toLabel: 'TS1',
        fromY: reactY,
        toY: ts1Y,
        ea: step1Ea,
        isRDS: rdsIndex === 1,
      },
      {
        stepIndex: 2,
        fromLabel: '中间体',
        toLabel: 'TS2',
        fromY: intermediateY,
        toY: ts2Y,
        ea: step2Ea,
        isRDS: rdsIndex === 2,
      },
    )
  }

  return {
    eaForward: round1(eaForward),
    eaReverse: round1(eaReverse),
    isMultistep,
    tsPoints,
    stepBarriers,
    rdsIndex,
  }
}

/**
 * 构建玻尔兹曼能量分布（严格面积归一化：升温峰值必然变矮、右移、变宽）。
 */
export function buildBoltzmannData(
  system: ReactionSystemConfig,
  temperature: number,
  eaForward: number,
) {
  const maxEnergy = Math.max(
    120,
    Math.ceil((Math.max(eaForward, system.baseEaForward) + 40) / 20) * 20,
  )
  const stepE = 1.5

  const calcDistribution = (tempK: number, ea: number) => {
    const raw: { energy: number; val: number; isActivated: boolean }[] = []
    const scaleT = 0.085 * tempK
    let area = 0

    for (let e = 0; e <= maxEnergy; e += stepE) {
      const x = e / scaleT
      const val = Math.sqrt(x) * Math.exp(-x)
      area += val * stepE
      raw.push({
        energy: round1(e),
        val: Math.max(0, val),
        isActivated: e >= ea,
      })
    }

    const distribution = raw.map((d) => ({
      energy: d.energy,
      fraction: area > 0 ? d.val / area : 0,
      isActivated: d.isActivated,
    }))

    const activatedArea = distribution
      .filter((d) => d.isActivated)
      .reduce((acc, d) => acc + d.fraction * stepE, 0)

    return {
      distribution,
      activatedFraction: round1(Math.min(100, Math.max(0, activatedArea * 100))),
      peakEnergy: round1(scaleT / 2),
    }
  }

  const current = calcDistribution(temperature, eaForward)
  const baseline = calcDistribution(system.defaultTemp, system.baseEaForward)

  return {
    ...current,
    baselineDistribution: baseline.distribution,
    baselineActivatedFraction: baseline.activatedFraction,
    baselineEa: system.baseEaForward,
    baselineTemp: system.defaultTemp,
  }
}

/**
 * 构建“先拐先平数值大” α-t 与“相同反应时间实测 vs 平衡”火山型曲线数据。
 */
export function buildKineticsCurvesData(
  system: ReactionSystemConfig,
  temperature: number,
  pressureKpa: number,
  catalyst: CatalystType,
  compareMode: 'temp' | 'pressure',
): KineticsCurvesData {
  const [tMin, tMax] = system.tempRange
  const pRel = pressureKpa / 100
  const catFactor = catalyst === 'catalyst-b' ? 2.4 : catalyst === 'catalyst-a' ? 1.7 : 1.0

  const lowT = Math.max(tMin, Math.min(tMax - 100, system.defaultTemp - 30))
  const highT = Math.min(tMax, lowT + 100)
  const p1Kpa = 100
  const p2Kpa = 350

  const cond1Label = compareMode === 'temp' ? `T₁ = ${lowT} K` : `P₁ = ${p1Kpa} kPa`
  const cond2Label =
    compareMode === 'temp' ? `T₂ = ${highT} K (升温先拐)` : `P₂ = ${p2Kpa} kPa (加压先拐)`

  const eqAlpha1 =
    compareMode === 'temp'
      ? round1(solveEquilibriumAlpha(system.id, calcLnKp(system, lowT), pRel) * 100)
      : round1(solveEquilibriumAlpha(system.id, calcLnKp(system, temperature), p1Kpa / 100) * 100)
  const eqAlpha2 =
    compareMode === 'temp'
      ? round1(solveEquilibriumAlpha(system.id, calcLnKp(system, highT), pRel) * 100)
      : round1(solveEquilibriumAlpha(system.id, calcLnKp(system, temperature), p2Kpa / 100) * 100)

  const k1 = (compareMode === 'temp' ? 0.55 : 0.6) * catFactor
  const k2 = (compareMode === 'temp' ? 1.35 : 1.45) * catFactor

  const alphaTPoints: KineticsCurvePoint[] = []
  for (let t = 0; t <= 10.001; t += 0.2) {
    const tr = round1(t)
    alphaTPoints.push({
      time: tr,
      alphaCond1: round1(eqAlpha1 * (1 - Math.exp(-k1 * tr))),
      alphaCond2: round1(eqAlpha2 * (1 - Math.exp(-k2 * tr))),
    })
  }

  const tMid = (tMin + tMax) / 2
  const span = Math.max(100, tMax - tMin)
  const volcanoPoints: VolcanoCurvePoint[] = []
  let turnoverTempK = Math.round(tMid)

  const calcMeasured = (t: number) => {
    const eq = solveEquilibriumAlpha(system.id, calcLnKp(system, t), pRel) * 100
    const kEff = Math.exp((t - (tMin + span * 0.24)) / (span * 0.10)) * catFactor
    const approach = 1 - Math.exp(-0.9 * kEff)
    const measured = eq * approach
    return { eq: round1(eq), measured: round1(measured) }
  }

  let maxMeasured = -1
  let foundEndoTurnover = false
  for (let i = 0; i <= 32; i++) {
    const t = Math.round(tMin + (span * i) / 32)
    const { eq, measured } = calcMeasured(t)
    volcanoPoints.push({ temperature: t, alphaEq: eq, alphaMeasured: measured })
    if (system.deltaH < 0) {
      if (measured > maxMeasured) {
        maxMeasured = measured
        turnoverTempK = t
      }
    } else if (!foundEndoTurnover && eq > 1 && Math.abs(eq - measured) / eq < 0.04) {
      foundEndoTurnover = true
      turnoverTempK = t
    }
  }

  const cur = calcMeasured(temperature)
  const nonSpontaneousNote =
    system.id === 'ozone-formation'
      ? '该反应任意温度 ΔG > 0（非自发），平衡转化率极低（≈ 0%），请切换其他体系对比火山曲线。'
      : null

  return {
    compareMode,
    cond1Label,
    cond2Label,
    eqAlpha1,
    eqAlpha2,
    alphaTPoints,
    volcanoPoints,
    tempDomain: [tMin, tMax],
    turnoverTempK,
    currentEqAlpha: cur.eq,
    currentMeasuredAlpha: cur.measured,
    nonSpontaneousNote,
  }
}

/**
 * 构建勒夏特列 v-t 与 c-t 突变全量时间轴（0 ~ 10 s，t = 4 s 施加扰动）。
 */
export function buildLeChatelierHistory(
  system: ReactionSystemConfig,
  params: NexusParams,
): HistoryPoint[] {
  const points: HistoryPoint[] = []
  const MAX_TIME = 10
  const dt = 0.2

  const c0Reactant = 2.0
  let cReactant = c0Reactant
  let cProduct = 1.0
  let vF = 1.0
  let vR = 1.0
  let minReactantAfterPerturb = 0
  const perturbTime = 4.0

  for (let t = 0; t <= MAX_TIME + 1e-6; t += dt) {
    const timeRound = round1(t)

    if (timeRound < perturbTime) {
      vF = 1.0
      vR = 1.0
    } else if (timeRound === perturbTime) {
      points.push({
        time: 3.99,
        vForward: round2(vF),
        vReverse: round2(vR),
        cReactant: round2(cReactant),
        cProduct: round2(cProduct),
      })
      if (params.catalyst !== 'none') {
        const catBoost = params.catalyst === 'catalyst-b' ? 2.5 : 1.8
        vF *= catBoost
        vR *= catBoost
      }
      if (params.addedReactant > 0) {
        cReactant += params.addedReactant
        minReactantAfterPerturb = Math.max(
          minReactantAfterPerturb,
          c0Reactant + params.addedReactant * 0.25,
        )
        vF *= 1 + params.addedReactant * 0.8
      }
      if (params.temperature !== system.defaultTemp) {
        const factor = (params.temperature - system.defaultTemp) / 100
        const isEndothermic = system.deltaH > 0
        vF *= Math.exp((isEndothermic ? 1.2 : 0.6) * factor)
        vR *= Math.exp((isEndothermic ? 0.6 : 1.2) * factor)
      }
      if (params.pressure !== system.defaultPressure) {
        const pFactor = params.pressure / system.defaultPressure
        cReactant *= pFactor
        cProduct *= pFactor
        if (pFactor > 1 && system.gasMolesDiff < 0) {
          minReactantAfterPerturb = Math.max(
            minReactantAfterPerturb,
            c0Reactant + (cReactant - c0Reactant) * 0.4,
          )
        }
        const forwardOrder = system.gasMolesDiff < 0 ? 1 - system.gasMolesDiff : 1
        const reverseOrder = system.gasMolesDiff > 0 ? 1 + system.gasMolesDiff : 1
        vF *= Math.pow(pFactor, Math.min(2.4, forwardOrder))
        vR *= Math.pow(pFactor, Math.min(2.4, reverseOrder))
      }
      if (params.inertGasMode === 'constant-p') {
        cReactant *= 0.5
        cProduct *= 0.5
        const dilute = 0.5
        const forwardOrder = system.gasMolesDiff < 0 ? 1 - system.gasMolesDiff : 1
        const reverseOrder = system.gasMolesDiff > 0 ? 1 + system.gasMolesDiff : 1
        vF *= Math.pow(dilute, Math.min(2.4, forwardOrder) * 0.5)
        vR *= Math.pow(dilute, Math.min(2.4, reverseOrder) * 0.5)
      }
    } else {
      const gap = Math.abs(vF - vR)
      const stoichRatio = system.cProductPerCReactant
      const stepFactor = 0.3
      const dC = Math.min(0.06, (gap / Math.max(vF, vR, 1)) * 0.12)
      if (vF > vR + 1e-4) {
        const dv = (vF - vR) * stepFactor
        vF -= dv * 0.55
        vR += dv * 0.45
        const nextReactant = Math.max(minReactantAfterPerturb, cReactant - dC)
        const actualDelta = cReactant - nextReactant
        cReactant = nextReactant
        cProduct += actualDelta * stoichRatio
      } else if (vR > vF + 1e-4) {
        const dv = (vR - vF) * stepFactor
        vF += dv * 0.45
        vR -= dv * 0.55
        const nextProduct = Math.max(0.05, cProduct - dC * stoichRatio)
        const actualDeltaProd = cProduct - nextProduct
        cProduct = nextProduct
        cReactant += actualDeltaProd / stoichRatio
      }
    }

    points.push({
      time: timeRound,
      vForward: round2(vF),
      vReverse: round2(vR),
      cReactant: round2(cReactant),
      cProduct: round2(cProduct),
    })
  }

  return points
}
