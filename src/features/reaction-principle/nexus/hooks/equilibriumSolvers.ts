import type {
  AlphaTpData,
  AlphaTpPoint,
  CompetitionData,
  EquilibriumFlagRow,
  EquilibriumFlagsData,
  FeedRatioPoint,
  NexusParams,
  QuadrantId,
  ReactionSystemConfig,
  SpontaneityData,
  SystemReactionId,
  VantHoffData,
  VantHoffPoint,
} from '../types'

const R_GAS = 8.314

function round1(v: number): number {
  return Math.round(v * 10) / 10
}

function round2(v: number): number {
  return Math.round(v * 100) / 100
}

export function formatEquilibriumK(kVal: number): string {
  if (!Number.isFinite(kVal)) return '∞'
  if (kVal >= 1e4 || (kVal > 0 && kVal < 1e-3)) return kVal.toExponential(2)
  if (kVal >= 100) return kVal.toFixed(1)
  return kVal.toPrecision(3)
}

/**
 * 依据当前温度 T 的 lnKp 与相对压强 pRel = P(kPa)/100，严格求解各体系平衡转化率 α ∈ (0, 1)。
 */
export function solveEquilibriumAlpha(
  systemId: SystemReactionId,
  lnKp: number,
  pRel: number,
): number {
  const safeP = Math.max(0.1, pRel)

  if (systemId === 'no2-n2o4') {
    const fourKpP = Math.exp(Math.min(60, Math.max(-60, lnKp + Math.log(4 * safeP))))
    const alpha = 1 - 1 / Math.sqrt(1 + fourKpP)
    return Math.min(0.9999, Math.max(0.0001, alpha))
  }

  if (systemId === 'c-co2-reforming') {
    const invKpTerm = 4 * safeP * Math.exp(Math.min(60, Math.max(-60, -lnKp)))
    const alpha = 1 / Math.sqrt(1 + invKpTerm)
    return Math.min(0.9999, Math.max(0.0001, alpha))
  }

  if (systemId === 'hi-synthesis') {
    const alpha = 1 / (1 + 2 * Math.exp(Math.min(60, Math.max(-60, -lnKp / 2))))
    return Math.min(0.9999, Math.max(0.0001, alpha))
  }

  if (systemId === 'nh3-synthesis') {
    const kTerm = (3 * Math.sqrt(3) * safeP * Math.exp(Math.min(60, Math.max(-60, lnKp / 2)))) / 4
    const alpha = 1 - 1 / Math.sqrt(1 + kTerm)
    return Math.min(0.9999, Math.max(0.0001, alpha))
  }

  if (systemId === 'ozone-formation') {
    let lo = 1e-12
    let hi = 1 - 1e-9
    for (let i = 0; i < 48; i++) {
      const mid = (lo + hi) / 2
      const lnQp =
        Math.log(4) +
        2 * Math.log(mid) +
        Math.log(3 - mid) -
        Math.log(27) -
        3 * Math.log(1 - mid) -
        Math.log(safeP)
      if (lnQp < lnKp) lo = mid
      else hi = mid
    }
    return Math.min(0.9999, Math.max(0.0001, (lo + hi) / 2))
  }

  let lo = 1e-12
  let hi = 1 - 1e-9
  for (let i = 0; i < 48; i++) {
    const mid = (lo + hi) / 2
    const lnQp =
      Math.log(mid) +
      2 * Math.log(3 - 2 * mid) -
      Math.log(4) -
      3 * Math.log(1 - mid) -
      2 * Math.log(safeP)
    if (lnQp < lnKp) lo = mid
    else hi = mid
  }
  return Math.min(0.9999, Math.max(0.0001, (lo + hi) / 2))
}

/** 压强平衡常数 Kp 的单位（p 以 kPa 计）：(kPa)^Δng；Δng = 0 时无单位。 */
export function kpUnitLabel(dng: number): string {
  if (dng === 0) return ''
  const sup: Record<string, string> = { '-3': 'kPa⁻³', '-2': 'kPa⁻²', '-1': 'kPa⁻¹', '1': 'kPa', '2': 'kPa²' }
  return sup[String(dng)] ?? 'kPa^' + dng
}

/** 将标准平衡常数 K°（p° = 100 kPa）换算为以 kPa 为单位的 Kp：Kp = K° × (100 kPa)^Δng。 */
export function formatKpInKpa(system: ReactionSystemConfig, kStandard: number): string {
  return formatEquilibriumK(kStandard * Math.pow(100, system.gasMolesDiff))
}

export function calcLnKp(system: ReactionSystemConfig, tempK: number): number {
  return (-system.deltaH * 1000) / (R_GAS * tempK) + system.deltaS / R_GAS
}

/**
 * 构建范特霍夫 lnK - (1000/T) 与速率常数对数 lnk(正)/lnk(逆) - (1000/T) 双线数据。
 */
export function buildVantHoffAndRateData(
  system: ReactionSystemConfig,
  eaForward: number,
  eaReverse: number,
  temperature: number,
): VantHoffData {
  const [tMin, tMax] = system.tempRange
  const steps = 32
  const dt = (tMax - tMin) / steps
  const intercept = system.deltaS / R_GAS
  const lnAf = 22.0
  const lnAr = lnAf - intercept

  const points: VantHoffPoint[] = []
  for (let i = 0; i <= steps; i++) {
    const t = tMin + i * dt
    const invT1000 = 1000 / t
    const lnK = calcLnKp(system, t)
    const lnKf = lnAf - (eaForward * 1000) / (R_GAS * t)
    const lnKr = lnAr - (eaReverse * 1000) / (R_GAS * t)
    points.push({
      invT1000: Math.round(invT1000 * 1000) / 1000,
      lnK: round2(lnK),
      lnKf: round2(lnKf),
      lnKr: round2(lnKr),
      temp: Math.round(t),
    })
  }

  points.reverse()

  const currentLnK = calcLnKp(system, temperature)
  const currentK = Math.exp(currentLnK)
  const currentKNum = Number.isFinite(currentK) ? Number(currentK.toPrecision(4)) : currentK
  const criticalTempK =
    system.deltaH * system.deltaS > 0
      ? round1((system.deltaH * 1000) / system.deltaS)
      : null

  return {
    points,
    invTDomain: [Math.floor((1000 / tMax) * 100) / 100, Math.ceil((1000 / tMin) * 100) / 100],
    currentInvT1000: Math.round((1000 / temperature) * 1000) / 1000,
    currentLnK: round2(currentLnK),
    currentLnKf: round2(lnAf - (eaForward * 1000) / (R_GAS * temperature)),
    currentLnKr: round2(lnAr - (eaReverse * 1000) / (R_GAS * temperature)),
    currentK: currentKNum,
    currentKDisplay: formatEquilibriumK(currentK),
    intercept: round2(intercept),
    criticalTempK,
  }
}

/**
 * 构建与 Kp 100% 同源的 α - T - P 平衡转化率图谱数据。
 */
export function buildAlphaTpData(
  system: ReactionSystemConfig,
  temperature: number,
  pressureKpa: number,
): AlphaTpData {
  const P_LOW_KPA = 100
  const P_HIGH_KPA = 350
  const [tMin, tMax] = system.tempRange
  const steps = 32
  const tStep = (tMax - tMin) / steps

  const points: AlphaTpPoint[] = []
  for (let i = 0; i <= steps; i++) {
    const t = Math.round(tMin + i * tStep)
    const lnK = calcLnKp(system, t)
    points.push({
      temperature: t,
      alphaLowP: round1(solveEquilibriumAlpha(system.id, lnK, P_LOW_KPA / 100) * 100),
      alphaHighP: round1(solveEquilibriumAlpha(system.id, lnK, P_HIGH_KPA / 100) * 100),
    })
  }

  const curLnK = calcLnKp(system, temperature)
  const currentAlpha = round1(solveEquilibriumAlpha(system.id, curLnK, pressureKpa / 100) * 100)
  const currentAlphaLowP = round1(solveEquilibriumAlpha(system.id, curLnK, P_LOW_KPA / 100) * 100)
  const currentAlphaHighP = round1(solveEquilibriumAlpha(system.id, curLnK, P_HIGH_KPA / 100) * 100)

  const nonSpontaneousNote =
    system.id === 'ozone-formation'
      ? '该反应任意温度 ΔG > 0（非自发），热力学平衡转化率极低（≈ 0%），工业常通过高压放电非平衡途径制备 O₃。'
      : null

  return {
    points,
    tempDomain: [tMin, tMax],
    currentAlpha,
    currentAlphaLowP,
    currentAlphaHighP,
    lowPressureLabel: `P₁ = ${P_LOW_KPA} kPa`,
    highPressureLabel: `P₂ = ${P_HIGH_KPA} kPa`,
    nonSpontaneousNote,
  }
}

/**
 * 构建 ΔG = ΔH - TΔS 热力学自发方向四象限数据。
 */
export function buildSpontaneityData(
  system: ReactionSystemConfig,
  temperature: number,
): SpontaneityData {
  const tDeltaS = (temperature * system.deltaS) / 1000
  const deltaG = system.deltaH - tDeltaS
  const isSpontaneous = deltaG < 0

  let quadrant: QuadrantId = 'low-t-spontaneous'
  let quadrantLabel = 'ΔH < 0, ΔS < 0（低温自发）'
  let ruleSummary = '放热熵减反应：低温下 |TΔS| < |ΔH|，ΔG < 0 自发；高于临界温度 Tc 后转为非自发。'

  if (system.deltaH < 0 && system.deltaS > 0) {
    quadrant = 'always-spontaneous'
    quadrantLabel = 'ΔH < 0, ΔS > 0（全温自发）'
    ruleSummary = '放热熵增反应：任意温度下 ΔG = ΔH - TΔS 恒小于 0，反应在热力学上均自发进行。'
  } else if (system.deltaH > 0 && system.deltaS > 0) {
    quadrant = 'high-t-spontaneous'
    quadrantLabel = 'ΔH > 0, ΔS > 0（高温自发）'
    ruleSummary = '吸热熵增反应：高温下 TΔS 足够大以克服吸热 ΔH，当 T > Tc 时 ΔG < 0 自发。'
  } else if (system.deltaH > 0 && system.deltaS < 0) {
    quadrant = 'never-spontaneous'
    quadrantLabel = 'ΔH > 0, ΔS < 0（任意温度均非自发）'
    ruleSummary = '吸热熵减反应：任意温度下 ΔG 恒大于 0，需靠放电、电解等外界做功强迫驱动。'
  }

  const criticalTempK =
    system.deltaH * system.deltaS > 0
      ? round1((system.deltaH * 1000) / system.deltaS)
      : null

  const points = []
  for (let t = 200; t <= 1200; t += 50) {
    points.push({
      temperature: t,
      deltaG: round1(system.deltaH - (t * system.deltaS) / 1000),
    })
  }

  return {
    deltaG: round1(deltaG),
    tDeltaS: round1(tDeltaS),
    isSpontaneous,
    criticalTempK,
    quadrant,
    quadrantLabel,
    ruleSummary,
    points,
  }
}

/**
 * 构建化学平衡状态标志判别表与投料比对转化率/产物含量影响数据。
 */
export function buildEquilibriumFlagsAndFeedData(
  system: ReactionSystemConfig,
  temperature: number,
  pressureKpa: number,
  feedRatio: number,
  vesselMode: 'constant-v' | 'constant-p',
): EquilibriumFlagsData {
  const isConstV = vesselMode === 'constant-v'
  const dngZero = system.gasMolesDiff === 0

  const flags: EquilibriumFlagRow[] = [
    {
      criterion: '混合气体总压强 P',
      isVariable: isConstV && !dngZero,
      verdict: isConstV && !dngZero ? '✓ 可作平衡标志' : '✕ 不可作标志',
      reason: !isConstV
        ? '恒温恒压体系总压强 P 始终不变（恒量）'
        : dngZero
        ? `Δng = 0，恒容下总气体物质的量不变，P 始终恒定`
        : `Δng = ${system.gasMolesDiff} ≠ 0，恒容下随反应进行气体总物质的量改变，P 为变量`,
    },
    {
      criterion: '混合气体密度 ρ (m气/V)',
      isVariable: isConstV ? system.hasSolid : system.hasSolid || !dngZero,
      verdict: (isConstV ? system.hasSolid : system.hasSolid || !dngZero) ? '✓ 可作平衡标志' : '✕ 不可作标志',
      reason: isConstV
        ? system.hasSolid
          ? '存在固体 C(s)，气相总质量 m气 随反应改变而 V 不变，故 ρ 为变量'
          : '全气相反应且容器容积 V 恒定，质量守恒知 m气 恒定，故 ρ 始终不变'
        : dngZero && !system.hasSolid
        ? '全气相且 Δng = 0，m气 与 V 均不变，ρ 为恒量'
        : '恒压下体积 V（或含固体时 m气）随平衡移动改变，故 ρ 为变量',
    },
    {
      criterion: '平均摩尔质量 M̄ (m气/n气)',
      isVariable: system.hasSolid || !dngZero,
      verdict: system.hasSolid || !dngZero ? '✓ 可作平衡标志' : '✕ 不可作标志',
      reason:
        system.hasSolid || !dngZero
          ? `随反应进行 ${system.hasSolid ? 'm气 与 n气 均改变' : 'n气 改变而 m气 守恒'}，M̄ 为变量`
          : '全气相且 Δng = 0，m气 与 n气 均恒定，M̄ 始终不变',
    },
    {
      criterion: '混合气体颜色深度',
      isVariable: system.hasColorChange,
      verdict: system.hasColorChange ? '✓ 可作平衡标志' : '✕ 不可作标志',
      reason: system.hasColorChange
        ? `${system.colorHint}，颜色不再变化说明有色物质浓度恒定`
        : '反应物与生成物均为无色气体，无法通过颜色判断',
    },
    {
      criterion: '正、逆反应速率换算比',
      isVariable: true,
      verdict: '✓ 本质判据 (需一正一逆)',
      reason: '必须满足一正一逆且速率之比等于化学计量数之比（同向速率比恒成立，不可判别）',
    },
  ]

  const rateRatioExample = system.feedConfig
    ? `v正(${system.feedConfig.reactantA}) : v逆(${system.feedConfig.product}) = ${system.feedConfig.stoichA} : ${system.feedConfig.stoichP}`
    : `v正(${system.reactantLabel.split('(')[0]}) : v逆(${system.productLabel.split('(')[0]}) = ${system.cProductPerCReactant === 0.5 ? '2 : 1' : system.cProductPerCReactant === 2 ? '1 : 2' : '3 : 2'}`

  const pRel = Math.max(0.1, pressureKpa / 100)
  const lnKp = calcLnKp(system, temperature)

  if (system.feedConfig) {
    const { stoichA, stoichB, stoichP, reactantA, reactantB } = system.feedConfig
    const optimalRatio = round2(stoichB / stoichA)

    const solveAtRatio = (r: number): FeedRatioPoint => {
      const maxXi = Math.min(1 / stoichA, r / stoichB)
      let lo = 1e-10 * maxXi
      let hi = (1 - 1e-9) * maxXi
      const dng = stoichP - stoichA - stoichB
      for (let i = 0; i < 48; i++) {
        const xi = (lo + hi) / 2
        const nA = 1 - stoichA * xi
        const nB = r - stoichB * xi
        const nP = stoichP * xi
        const nTot = 1 + r + dng * xi
        const lnQp =
          stoichP * Math.log(nP / nTot) -
          stoichA * Math.log(nA / nTot) -
          stoichB * Math.log(nB / nTot) +
          dng * Math.log(pRel)
        if (lnQp < lnKp) lo = xi
        else hi = xi
      }
      const xi = (lo + hi) / 2
      const nP = stoichP * xi
      const nTot = 1 + r + dng * xi
      return {
        x: round2(r),
        alphaA: round1((stoichA * xi) * 100),
        alphaB: round1(((stoichB * xi) / r) * 100),
        productFrac: round1((nP / nTot) * 100),
      }
    }

    const feedPoints: FeedRatioPoint[] = []
    for (let r = 0.5; r <= 6.001; r += 0.25) {
      feedPoints.push(solveAtRatio(r))
    }
    const cur = solveAtRatio(feedRatio)

    return {
      vesselMode,
      flags,
      hasFeedRatio: true,
      feedPoints,
      xDomain: [0.5, 6.0],
      xLabel: `起始投料比 n₀(${reactantB}) / n₀(${reactantA})`,
      optimalRatio,
      currentX: cur.x,
      currentAlphaA: cur.alphaA,
      currentAlphaB: cur.alphaB,
      currentProductFrac: cur.productFrac,
      rateRatioExample,
      singleReactantNote: null,
    }
  }

  const feedPoints: FeedRatioPoint[] = []
  const calcSingleAtP = (pKpa: number): FeedRatioPoint => {
    const a = solveEquilibriumAlpha(system.id, lnKp, pKpa / 100)
    let prodFrac = 0
    if (system.id === 'no2-n2o4') {
      prodFrac = (a / (2 - a)) * 100
    } else if (system.id === 'c-co2-reforming') {
      prodFrac = ((2 * a) / (1 + a)) * 100
    } else {
      prodFrac = ((2 * a) / (3 - a)) * 100
    }
    return {
      x: pKpa,
      alphaA: round1(a * 100),
      alphaB: round1(a * 100),
      productFrac: round1(prodFrac),
    }
  }

  for (let p = 50; p <= 500; p += 25) {
    feedPoints.push(calcSingleAtP(p))
  }
  const cur = calcSingleAtP(pressureKpa)

  return {
    vesselMode,
    flags,
    hasFeedRatio: false,
    feedPoints,
    xDomain: [50, 500],
    xLabel: '体系总压 P / kPa',
    optimalRatio: null,
    currentX: cur.x,
    currentAlphaA: cur.alphaA,
    currentAlphaB: cur.alphaB,
    currentProductFrac: cur.productFrac,
    rateRatioExample,
    singleReactantNote: '本体系仅含单一气态反应物，无双组分投料比；恒容时增大起始充量等效于增大压强。',
  }
}

/**
 * 构建竞争控制选择性与与当前体系 Kp 严格联动的分压三段式数据。
 */
export function buildCompetitionData(
  system: ReactionSystemConfig,
  params: NexusParams,
  currentLnK: number,
  currentK: number,
): CompetitionData {
  const baseMainEa = 65
  const baseSideEa = 98
  const eaMain =
    params.catalyst === 'catalyst-a'
      ? baseMainEa * 0.65
      : params.catalyst === 'catalyst-b'
      ? baseMainEa * 0.52
      : baseMainEa
  const eaSide =
    params.catalyst === 'catalyst-a'
      ? baseSideEa * 0.85
      : params.catalyst === 'catalyst-b'
      ? baseSideEa * 0.92
      : baseSideEa

  const calcSelectivity = (tempK: number) => {
    const kRatio = Math.exp(((eaSide - eaMain) * 1000) / (R_GAS * Math.max(200, tempK) * 3.5))
    const sel = (kRatio / (1 + kRatio)) * 100
    return round1(Math.min(99, Math.max(50, sel)))
  }

  const points = []
  for (let t = 250; t <= 650; t += 25) {
    const mainSel = calcSelectivity(t)
    points.push({
      temperature: t,
      mainSelectivity: mainSel,
      byproductRatio: round1(100 - mainSel),
    })
  }

  const pRel = Math.max(0.1, params.pressure / 100)
  const alpha = solveEquilibriumAlpha(system.id, currentLnK, pRel)

  let initialSummary = ''
  let deltaSummary = ''
  let equilibriumSummary = ''
  let totalMolesEq = 1
  let kpFormulaLatex = ''
  let kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`

  if (system.id === 'no2-n2o4') {
    const nNO2 = 2 * (1 - alpha)
    const nN2O4 = alpha
    totalMolesEq = nNO2 + nN2O4
    initialSummary = 'n(NO₂)=2.00 mol, n(N₂O₄)=0'
    deltaSummary = `Δn(NO₂)=-${(2 * alpha).toFixed(2)}, Δn(N₂O₄)=+${alpha.toFixed(2)}`
    equilibriumSummary = `n(NO₂)=${nNO2.toFixed(2)}, n(N₂O₄)=${nN2O4.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
    kpFormulaLatex = 'K_p = \\frac{p(\\mathrm{N_2O_4})}{p^2(\\mathrm{NO_2})}'
    kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`
  } else if (system.id === 'c-co2-reforming') {
    const nCO2 = 1 - alpha
    const nCO = 2 * alpha
    totalMolesEq = nCO2 + nCO
    initialSummary = 'C(s) 过量, n(CO₂)=1.00 mol, n(CO)=0'
    deltaSummary = `Δn(CO₂)=-${alpha.toFixed(2)}, Δn(CO)=+${(2 * alpha).toFixed(2)}`
    equilibriumSummary = `n(CO₂)=${nCO2.toFixed(2)}, n(CO)=${nCO.toFixed(2)}, n总(气)=${totalMolesEq.toFixed(2)}`
    kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{CO})}{p(\\mathrm{CO_2})} \\; (\\text{固体 C 不计入})'
    kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`
  } else if (system.id === 'hi-synthesis') {
    const nH2 = 1 - alpha
    const nI2 = 1 - alpha
    const nHI = 2 * alpha
    totalMolesEq = nH2 + nI2 + nHI
    initialSummary = 'n(H₂)=1.00, n(I₂)=1.00, n(HI)=0'
    deltaSummary = `Δn(H₂)=-${alpha.toFixed(2)}, Δn(I₂)=-${alpha.toFixed(2)}, Δn(HI)=+${(2 * alpha).toFixed(2)}`
    equilibriumSummary = `n(H₂)=${nH2.toFixed(2)}, n(I₂)=${nI2.toFixed(2)}, n(HI)=${nHI.toFixed(2)}, n总=2.00`
    kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{HI})}{p(\\mathrm{H_2})\\cdot p(\\mathrm{I_2})} = \\frac{4\\alpha^2}{(1-\\alpha)^2}'
    kpUnit = 'Kp 无单位（Δng = 0）'
  } else if (system.id === 'nh3-synthesis') {
    const nN2 = 1 - alpha
    const nH2 = 3 * (1 - alpha)
    const nNH3 = 2 * alpha
    totalMolesEq = nN2 + nH2 + nNH3
    initialSummary = 'n(N₂)=1.00, n(H₂)=3.00, n(NH₃)=0'
    deltaSummary = `Δn(N₂)=-${alpha.toFixed(2)}, Δn(H₂)=-${(3 * alpha).toFixed(2)}, Δn(NH₃)=+${(2 * alpha).toFixed(2)}`
    equilibriumSummary = `n(N₂)=${nN2.toFixed(2)}, n(H₂)=${nH2.toFixed(2)}, n(NH₃)=${nNH3.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
    kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{NH_3})}{p(\\mathrm{N_2})\\cdot p^3(\\mathrm{H_2})}'
    kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`
  } else if (system.id === 'ozone-formation') {
    const nO2 = 3 * (1 - alpha)
    const nO3 = 2 * alpha
    totalMolesEq = nO2 + nO3
    initialSummary = 'n(O₂)=3.00 mol, n(O₃)=0'
    deltaSummary = `Δn(O₂)=-${(3 * alpha).toFixed(2)}, Δn(O₃)=+${(2 * alpha).toFixed(2)}`
    equilibriumSummary = `n(O₂)=${nO2.toFixed(2)}, n(O₃)=${nO3.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
    kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{O_3})}{p^3(\\mathrm{O_2})}'
    kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`
  } else {
    const nCO = 1 - alpha
    const nH2 = 2 * (1 - alpha)
    const nCH3OH = alpha
    totalMolesEq = nCO + nH2 + nCH3OH
    initialSummary = 'n(CO)=1.00, n(H₂)=2.00, n(CH₃OH)=0'
    deltaSummary = `Δn(CO)=-${alpha.toFixed(2)}, Δn(H₂)=-${(2 * alpha).toFixed(2)}, Δn(CH₃OH)=+${alpha.toFixed(2)}`
    equilibriumSummary = `n(CO)=${nCO.toFixed(2)}, n(H₂)=${nH2.toFixed(2)}, n(CH₃OH)=${nCH3OH.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
    kpFormulaLatex = 'K_p = \\frac{p(\\mathrm{CH_3OH})}{p(\\mathrm{CO})\\cdot p^2(\\mathrm{H_2})}'
    kpUnit = `Kp 单位：${kpUnitLabel(system.gasMolesDiff)}（p 以 kPa 计）`
  }

  return {
    eaMain: round1(eaMain),
    eaSide: round1(eaSide),
    currentMainSelectivity: calcSelectivity(params.temperature),
    points,
    kpThreeLine: {
      initialSummary,
      deltaSummary,
      equilibriumSummary,
      totalMolesEq: round2(totalMolesEq),
      alphaPercent: round1(alpha * 100),
      kpFormulaLatex,
      kpUnit,
      kpValueDisplay: formatKpInKpa(system, currentK),
    },
  }
}
