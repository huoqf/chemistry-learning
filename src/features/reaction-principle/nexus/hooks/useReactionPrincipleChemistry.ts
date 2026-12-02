import { useMemo } from 'react'
import type {
  NexusParams,
  ReactionSystemConfig,
  EnergyProfilePoint,
  StepBarrierInfo,
  HistoryPoint,
  AlphaTpPoint,
  QuadrantId,
  SpontaneityData,
  CompetitionData,
} from '../types'

export const REACTION_SYSTEMS: Record<string, ReactionSystemConfig> = {
  'no2-n2o4': {
    id: 'no2-n2o4',
    name: '2NO₂(g) ⇌ N₂O₄(g)',
    equation: '2NO_2(g) \\rightleftharpoons N_2O_4(g)',
    deltaH: -57.2,
    deltaS: -175.8, // 298 K 文献值：304.4 - 2×240.1
    baseEaForward: 40.0,
    baseEaReverse: 97.2,
    gasMolesDiff: -1,
    cProductPerCReactant: 0.5, // 2NO₂ → N₂O₄：反应物减 2 份，产物只增 1 份
    defaultTemp: 298,
    defaultPressure: 1.0,
  },
  'nh3-synthesis': {
    id: 'nh3-synthesis',
    name: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
    equation: 'N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)',
    deltaH: -92.4,
    deltaS: -198.1, // 298 K 文献值：2×192.8 - (191.6 + 3×130.7)
    baseEaForward: 176.0,
    baseEaReverse: 268.4,
    gasMolesDiff: -2,
    cProductPerCReactant: 2, // N₂ → 2NH₃：反应物(N₂)减 1 份，产物(NH₃)增 2 份
    defaultTemp: 400,
    defaultPressure: 2.0,
  },
  'methanol-synthesis': {
    id: 'methanol-synthesis',
    name: 'CO(g) + 2H₂(g) ⇌ CH₃OH(g)',
    equation: 'CO(g) + 2H_2(g) \\rightleftharpoons CH_3OH(g)',
    deltaH: -90.5,
    deltaS: -219.3, // 298 K 文献值：239.8 - (197.7 + 2×130.7)
    baseEaForward: 110.0,
    baseEaReverse: 200.5,
    gasMolesDiff: -2,
    cProductPerCReactant: 1, // CO → CH₃OH：反应物与产物按 1:1 变化
    defaultTemp: 350,
    defaultPressure: 1.5,
  },
  'c-co2-reforming': {
    id: 'c-co2-reforming',
    name: 'C(s) + CO₂(g) ⇌ 2CO(g)',
    equation: 'C(s) + CO_2(g) \\rightleftharpoons 2CO(g)',
    deltaH: 172.5,
    deltaS: 175.9, // 298 K 文献值：2×197.7 - (5.7 + 213.8)
    baseEaForward: 210.0,
    baseEaReverse: 37.5,
    gasMolesDiff: 1, // 吸热且气体体积增大 (高温自发)
    cProductPerCReactant: 2,
    defaultTemp: 950,
    defaultPressure: 1.0,
  },
  'hi-synthesis': {
    id: 'hi-synthesis',
    name: 'H₂(g) + I₂(g) ⇌ 2HI(g)',
    equation: 'H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)',
    deltaH: -9.5,
    deltaS: 21.8, // 298 K 文献值：2×206.6 - (130.7 + 260.7) (气态碘基态近似)
    baseEaForward: 165.0,
    baseEaReverse: 174.5,
    gasMolesDiff: 0, // 等体积放热增熵 (任意温度均自发，加压平衡不移动)
    cProductPerCReactant: 2,
    defaultTemp: 450,
    defaultPressure: 1.0,
  },
}

export function useReactionPrincipleChemistry(params: NexusParams) {
  const system = REACTION_SYSTEMS[params.reactionId] || REACTION_SYSTEMS['no2-n2o4']

  const { eaForward, eaReverse, isMultistep, tsPoints, stepBarriers, rdsIndex } = useMemo(() => {
    let forward = system.baseEaForward
    let reverse = system.baseEaReverse
    let multi = false

    if (params.catalyst === 'catalyst-a') {
      forward *= 0.65
      reverse = forward - system.deltaH
    } else if (params.catalyst === 'catalyst-b') {
      multi = true
    }

    const points: EnergyProfilePoint[] = []
    const barriers: StepBarrierInfo[] = []
    let rds = 1

    if (!multi) {
      points.push(
        { x: 10, y: 100, label: '反应物' },
        { x: 50, y: 100 + forward, label: 'TS (过渡态)', isTS: true, stepEa: forward, isRDS: true },
        { x: 90, y: 100 + system.deltaH, label: '产物' }
      )

      barriers.push({
        stepIndex: 1,
        fromLabel: '反应物',
        toLabel: 'TS',
        fromY: 100,
        toY: 100 + forward,
        ea: Math.round(forward * 10) / 10,
        isRDS: true,
      })
    } else {
      // 催化剂 B: 两步反应
      // 步1: 反应物(100) -> TS1(113) -> 中间体(98)
      // 步2: 中间体(98) -> TS2(121, 决速步最高峰) -> 产物
      const step1Ea = Math.round(forward * 0.32 * 10) / 10 // 步1活化能较小 (约 13 kJ/mol)
      const intermediateY = 98 // 活性中间体势能
      const step2Ea = Math.round(forward * 0.58 * 10) / 10 // 步2活化能最大 (约 23 kJ/mol，决速步)
      const ts2Y = intermediateY + step2Ea
      forward = ts2Y - 100 // 表观活化能精确等于最高峰与反应物能量差
      reverse = forward - system.deltaH
      rds = 2

      points.push(
        { x: 10, y: 100, label: '反应物' },
        { x: 32, y: 100 + step1Ea, label: 'TS1', isTS: true, stepIndex: 1, stepEa: step1Ea, isRDS: false },
        { x: 52, y: intermediateY, label: '中间体' },
        { x: 72, y: ts2Y, label: 'TS2 (决速步)', isTS: true, stepIndex: 2, stepEa: step2Ea, isRDS: true },
        { x: 90, y: 100 + system.deltaH, label: '产物' }
      )

      barriers.push(
        {
          stepIndex: 1,
          fromLabel: '反应物',
          toLabel: 'TS1',
          fromY: 100,
          toY: 100 + step1Ea,
          ea: step1Ea,
          isRDS: false,
        },
        {
          stepIndex: 2,
          fromLabel: '中间体',
          toLabel: 'TS2',
          fromY: intermediateY,
          toY: ts2Y,
          ea: step2Ea,
          isRDS: true,
        }
      )
    }

    return {
      eaForward: Math.round(forward * 10) / 10,
      eaReverse: Math.round(reverse * 10) / 10,
      isMultistep: multi,
      tsPoints: points,
      stepBarriers: barriers,
      rdsIndex: rds,
    }
  }, [system, params.catalyst])

  // 玻尔兹曼分布（当前态与基准态对照）
  const boltzmannData = useMemo(() => {
    const maxEnergy = Math.max(
      120,
      Math.ceil((Math.max(eaForward, system.baseEaForward) + 40) / 20) * 20
    )
    const calcDistribution = (T: number, ea: number) => {
      const data: { energy: number; fraction: number; isActivated: boolean }[] = []
      // 麦克斯韦-玻尔兹曼能量分布函数: f(E) ~ √(E/(kT)) · exp(-E/(kT))
      // 注：为让曲线在可视横轴上完整展开（真实 kT(298 K) ≈ 2.48 kJ/mol，
      // 曲线会全部挤在 5 kJ/mol 以内而无法读图），此处 kT 采用**教学标定尺度** 0.085·T，
      // 即 298 K → kT ≈ 25.3 kJ/mol（高温高活化能反应如合成氨自动按 Ea 扩展横轴）。
      // 该分布的极大值点严格在 E = kT/2 处：298 K 时 ≈ 12.7 kJ/mol。
      const kT = 0.085 * T
      for (let e = 0; e <= maxEnergy; e += 1.5) {
        const x = e / kT
        const f = Math.sqrt(x) * Math.exp(-x) * 1.5
        data.push({
          energy: Math.round(e * 10) / 10,
          fraction: Math.max(0, f),
          isActivated: e >= ea,
        })
      }
      const activatedCount = data.filter((d) => d.isActivated).reduce((acc, d) => acc + d.fraction, 0)
      const totalCount = data.reduce((acc, d) => acc + d.fraction, 0)
      const activatedFraction = totalCount > 0 ? (activatedCount / totalCount) * 100 : 0
      return {
        distribution: data,
        activatedFraction: Math.round(activatedFraction * 10) / 10,
        // 分布峰值能量 E_peak = kT/2（可由 d/dE [√x·e^{-x}] = 0 ⇒ x = 1/2 严格导出）
        peakEnergy: Math.round((kT / 2) * 10) / 10,
      }
    }

    const current = calcDistribution(params.temperature, eaForward)
    // 基准态：取各体系自身默认温度下、无催化剂时的 baseEaForward
    const baseline = calcDistribution(system.defaultTemp, system.baseEaForward)

    return {
      ...current,
      baselineDistribution: baseline.distribution,
      baselineActivatedFraction: baseline.activatedFraction,
      baselineEa: system.baseEaForward,
    }
  }, [params.temperature, eaForward, system.baseEaForward, system.defaultTemp])

  // 范特霍夫方程数据（lnK = -ΔH/(RT) + ΔS/R）
  const vantHoffData = useMemo(() => {
    const R = 8.314
    const deltaH_J = system.deltaH * 1000
    // 截距 C = ΔS°/R：由 ΔG° = ΔH° - TΔS° 与 ΔG° = -RT·lnK 联立消去 ΔG° 得到，
    // 故 lnK = -ΔH°/(RT) + ΔS°/R。
    const intercept = system.deltaS / R
    const points: { invT: number; lnK: number; temp: number }[] = []

    for (let t = 250; t <= 600; t += 10) {
      const invT = 1 / t
      const lnK = -deltaH_J / (R * t) + intercept
      points.push({
        invT: Math.round(invT * 10000) / 10000,
        lnK: Math.round(lnK * 100) / 100,
        temp: t,
      })
    }
    const currentLnK = -deltaH_J / (R * params.temperature) + intercept
    const currentK = Math.exp(currentLnK)
    const currentKNum = Number.isFinite(currentK) ? Number(currentK.toPrecision(4)) : currentK
    const currentKDisplay =
      !Number.isFinite(currentK)
        ? '∞'
        : currentK >= 1e4 || (currentK > 0 && currentK < 1e-3)
        ? currentK.toExponential(2)
        : currentK >= 100
        ? currentK.toFixed(1)
        : currentK.toPrecision(3)

    return {
      points,
      currentLnK: Math.round(currentLnK * 100) / 100,
      currentK: currentKNum,
      currentKDisplay,
      intercept: Math.round(intercept * 100) / 100,
    }
  }, [system, params.temperature])

  // 平衡转化率 α - T - P 双因素图数据（定一议二探究）
  const alphaTpData = useMemo(() => {
    const points: AlphaTpPoint[] = []

    // 计算理论平衡转化率 α (随温度升高，放热反应 α 单调降低；加压向分子数减少移动，α 增大)
    // 经验热力学拟合模型: α(T, P) = 100 / [1 + exp((T - T_mid) / width) · (P_ref / P)^β]
    const tMid = system.defaultTemp + 30
    const width = 60
    const P_REF = 1.0
    // 两条对照曲线的压强：必须与 lowPressureLabel / highPressureLabel 一字对应（同一常量驱动，杜绝"标签与公式脱钩"）
    const P_LOW = 1.0
    const P_HIGH = 3.5

    const calcClamped = (t: number, p: number, minFloor: number, maxCeil: number) => {
      // 符号方向严格跟随 ΔH 与 Δng：
      //   放热 (ΔH < 0) 升温转化率降；吸热 (ΔH > 0) 升温转化率升；
      //   Δng < 0 加压转化率升；Δng > 0 加压转化率降；Δng = 0 压强对转化率无影响
      const dhSign = system.deltaH < 0 ? 1 : -1
      const termT = (dhSign * (t - tMid)) / width
      // Δng < 0 时增大压强(p > P_REF)使分母变小从而 α 增大，故 (p/P_REF) 指数与 Δng 同号：pExponent = Δng * 0.45
      const pExponent = system.gasMolesDiff * 0.45
      const raw = 100 / (1 + Math.exp(termT) * Math.pow(Math.max(0.2, p) / P_REF, pExponent))
      return Math.round(Math.min(maxCeil, Math.max(minFloor, raw)) * 10) / 10
    }

    const tMin = system.id === 'c-co2-reforming' ? 600 : 250
    const tMax = system.id === 'c-co2-reforming' ? 1200 : 600
    const tStep = system.id === 'c-co2-reforming' ? 30 : 15
    for (let t = tMin; t <= tMax; t += tStep) {
      points.push({
        temperature: t,
        alphaLowP: calcClamped(t, P_LOW, 2, 98),
        alphaHighP: calcClamped(t, P_HIGH, 2, 99),
      })
    }

    return {
      points,
      currentAlpha: calcClamped(params.temperature, params.pressure, 2, 99),
      currentAlphaLowP: calcClamped(params.temperature, P_LOW, 2, 98),
      currentAlphaHighP: calcClamped(params.temperature, P_HIGH, 2, 99),
      lowPressureLabel: `P₁ = ${P_LOW.toFixed(1)} atm (常压)`,
      highPressureLabel: `P₂ = ${P_HIGH.toFixed(1)} atm (加压)`,
    }
  }, [system, params.temperature, params.pressure])

  // 热力学方向判据：ΔG° = ΔH° - T·ΔS°
  const spontaneityData: SpontaneityData = useMemo(() => {
    const tDeltaS = (params.temperature * system.deltaS) / 1000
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
      ruleSummary = '吸热熵减反应：任意温度下 ΔG 恒大于 0，需靠电解等外界做功强迫驱动。'
    }

    const criticalTempK =
      system.deltaH * system.deltaS > 0
        ? Math.round(((system.deltaH * 1000) / system.deltaS) * 10) / 10
        : null

    const points = []
    for (let t = 200; t <= 1200; t += 50) {
      points.push({
        temperature: t,
        deltaG: Math.round((system.deltaH - (t * system.deltaS) / 1000) * 10) / 10,
      })
    }

    return {
      deltaG: Math.round(deltaG * 10) / 10,
      tDeltaS: Math.round(tDeltaS * 10) / 10,
      isSpontaneous,
      criticalTempK,
      quadrant,
      quadrantLabel,
      ruleSummary,
      points,
    }
  }, [system, params.temperature])

  // 平行竞争反应选择性（动力学控制 vs 热力学控制）+ Kp 分压三段式
  const competitionData: CompetitionData = useMemo(() => {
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

    const deltaHMain = -45
    const deltaHSide = -90

    // 动力学比 k1/k2 ~ exp((Ea2 - Ea1)/(RT_eff))，温度越低、主路径活化能越低，动力学主产物选择性越高
    const calcSelectivity = (T: number) => {
      const kRatio = Math.exp(((eaSide - eaMain) * 1000) / (8.314 * Math.max(200, T) * 3.5))
      const sel = (kRatio / (1 + kRatio)) * 100
      return Math.round(Math.min(99, Math.max(50, sel)) * 10) / 10
    }

    const points = []
    for (let t = 250; t <= 650; t += 25) {
      const mainSel = calcSelectivity(t)
      points.push({
        temperature: t,
        mainSelectivity: mainSel,
        byproductRatio: Math.round((100 - mainSel) * 10) / 10,
      })
    }

    // 针对当前选择体系：由同一温度下的热力学 Kp(T) = exp(vantHoffData.currentLnK) 与总压 P
    // 严格解出平衡转化率 α(T, P)，确保改变压强 P 时只改变 α 与分压，Kp 保持恒定且与 lnK-1/T 图完全自洽！
    const lnKp = vantHoffData.currentLnK
    const P = Math.max(0.2, params.pressure)
    let alpha = 0.5
    let initialSummary = ''
    let deltaSummary = ''
    let equilibriumSummary = ''
    let totalMolesEq = 1
    let kpFormulaLatex = ''

    if (system.id === 'no2-n2o4') {
      // 2NO2 ⇌ N2O4: n0(NO2)=2 -> n(NO2)=2(1-α), n(N2O4)=α, n总=2-α
      // Kp = [α/(2-α) * P] / [2(1-α)/(2-α) * P]^2 = α(2-α) / [4(1-α)^2 * P]
      // => 4 Kp P (1-α)^2 = 1 - (1-α)^2 => (1-α) = 1 / sqrt(1 + 4 Kp P)
      const fourKpP = Math.exp(lnKp + Math.log(4 * P))
      alpha = 1 - 1 / Math.sqrt(1 + fourKpP)
      alpha = Math.min(0.999, Math.max(0.001, alpha))
      const nNO2 = 2 * (1 - alpha)
      const nN2O4 = alpha
      totalMolesEq = nNO2 + nN2O4
      initialSummary = 'n(NO₂)=2.00 mol, n(N₂O₄)=0'
      deltaSummary = `Δn(NO₂)=-${(2 * alpha).toFixed(2)}, Δn(N₂O₄)=+${alpha.toFixed(2)}`
      equilibriumSummary = `n(NO₂)=${nNO2.toFixed(2)}, n(N₂O₄)=${nN2O4.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
      kpFormulaLatex = 'K_p = \\frac{p(\\mathrm{N_2O_4})}{p^2(\\mathrm{NO_2})}'
    } else if (system.id === 'c-co2-reforming') {
      // C(s) + CO2 ⇌ 2CO: n0(CO2)=1 -> n(CO2)=1-α, n(CO)=2α, n总=1+α
      // Kp = 4α^2 P / (1 - α^2) => α = 1 / sqrt(1 + 4P / Kp)
      const invKpTerm = 4 * P * Math.exp(-lnKp)
      alpha = 1 / Math.sqrt(1 + invKpTerm)
      alpha = Math.min(0.999, Math.max(0.001, alpha))
      const nCO2 = 1 - alpha
      const nCO = 2 * alpha
      totalMolesEq = nCO2 + nCO
      initialSummary = 'C(s) 过量, n(CO₂)=1.00 mol, n(CO)=0'
      deltaSummary = `Δn(CO₂)=-${alpha.toFixed(2)}, Δn(CO)=+${(2 * alpha).toFixed(2)}`
      equilibriumSummary = `n(CO₂)=${nCO2.toFixed(2)}, n(CO)=${nCO.toFixed(2)}, n总(气)=${totalMolesEq.toFixed(2)}`
      kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{CO})}{p(\\mathrm{CO_2})} \\; (\\text{固体 C 不计入})'
    } else if (system.id === 'hi-synthesis') {
      // H2 + I2 ⇌ 2HI: Kp = 4α^2 / (1-α)^2 => α = sqrt(Kp) / (2 + sqrt(Kp)) = 1 / (1 + 2*exp(-lnKp/2))
      alpha = 1 / (1 + 2 * Math.exp(-lnKp / 2))
      alpha = Math.min(0.999, Math.max(0.001, alpha))
      const nH2 = 1 - alpha
      const nI2 = 1 - alpha
      const nHI = 2 * alpha
      totalMolesEq = nH2 + nI2 + nHI
      initialSummary = 'n(H₂)=1.00, n(I₂)=1.00, n(HI)=0'
      deltaSummary = `Δn(H₂)=-${alpha.toFixed(2)}, Δn(I₂)=-${alpha.toFixed(2)}, Δn(HI)=+${(2 * alpha).toFixed(2)}`
      equilibriumSummary = `n(H₂)=${nH2.toFixed(2)}, n(I₂)=${nI2.toFixed(2)}, n(HI)=${nHI.toFixed(2)}, n总=2.00`
      kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{HI})}{p(\\mathrm{H_2})\\cdot p(\\mathrm{I_2})} = \\frac{4\\alpha^2}{(1-\\alpha)^2} \\; (\\text{与 } P \\text{ 无关})'
    } else if (system.id === 'nh3-synthesis') {
      // N2 + 3H2 ⇌ 2NH3: n0=(1,3,0) -> n=(1-α, 3(1-α), 2α), n总=4-2α=2(2-α)
      // Kp = [4α^2 * 16(2-α)^2] / [27(1-α)^4 * 4 P^2] = 16α^2(2-α)^2 / [27(1-α)^4 P^2]
      // => α(2-α)/(1-α)^2 = (3√3/4) P sqrt(Kp) => 1/(1-α)^2 - 1 = k => α = 1 - 1/sqrt(1+k)
      const kTerm = (3 * Math.sqrt(3) * P * Math.exp(lnKp / 2)) / 4
      alpha = 1 - 1 / Math.sqrt(1 + kTerm)
      alpha = Math.min(0.999, Math.max(0.001, alpha))
      const nN2 = 1 - alpha
      const nH2 = 3 * (1 - alpha)
      const nNH3 = 2 * alpha
      totalMolesEq = nN2 + nH2 + nNH3
      initialSummary = 'n(N₂)=1.00, n(H₂)=3.00, n(NH₃)=0'
      deltaSummary = `Δn(N₂)=-${alpha.toFixed(2)}, Δn(H₂)=-${(3 * alpha).toFixed(2)}, Δn(NH₃)=+${(2 * alpha).toFixed(2)}`
      equilibriumSummary = `n(N₂)=${nN2.toFixed(2)}, n(H₂)=${nH2.toFixed(2)}, n(NH₃)=${nNH3.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
      kpFormulaLatex = 'K_p = \\frac{p^2(\\mathrm{NH_3})}{p(\\mathrm{N_2})\\cdot p^3(\\mathrm{H_2})}'
    } else {
      // CO + 2H2 ⇌ CH3OH: n0=(1,2,0) -> n=(1-α, 2(1-α), α), n总=3-2α
      // ln Qp(α) = ln(α) + 2 ln(3-2α) - ln(4) - 3 ln(1-α) - 2 ln(P)
      let lo = 1e-9
      let hi = 1 - 1e-9
      for (let i = 0; i < 48; i++) {
        const mid = (lo + hi) / 2
        const lnQp =
          Math.log(mid) +
          2 * Math.log(3 - 2 * mid) -
          Math.log(4) -
          3 * Math.log(1 - mid) -
          2 * Math.log(P)
        if (lnQp < lnKp) lo = mid
        else hi = mid
      }
      alpha = (lo + hi) / 2
      const nCO = 1 - alpha
      const nH2 = 2 * (1 - alpha)
      const nCH3OH = alpha
      totalMolesEq = nCO + nH2 + nCH3OH
      initialSummary = 'n(CO)=1.00, n(H₂)=2.00, n(CH₃OH)=0'
      deltaSummary = `Δn(CO)=-${alpha.toFixed(2)}, Δn(H₂)=-${(2 * alpha).toFixed(2)}, Δn(CH₃OH)=+${alpha.toFixed(2)}`
      equilibriumSummary = `n(CO)=${nCO.toFixed(2)}, n(H₂)=${nH2.toFixed(2)}, n(CH₃OH)=${nCH3OH.toFixed(2)}, n总=${totalMolesEq.toFixed(2)}`
      kpFormulaLatex = 'K_p = \\frac{p(\\mathrm{CH_3OH})}{p(\\mathrm{CO})\\cdot p^2(\\mathrm{H_2})}'
    }

    return {
      eaMain: Math.round(eaMain * 10) / 10,
      eaSide: Math.round(eaSide * 10) / 10,
      deltaHMain,
      deltaHSide,
      currentMainSelectivity: calcSelectivity(params.temperature),
      points,
      kpThreeLine: {
        initialSummary,
        deltaSummary,
        equilibriumSummary,
        totalMolesEq: Math.round(totalMolesEq * 100) / 100,
        alphaPercent: Math.round(alpha * 1000) / 10,
        kpFormulaLatex,
        kpValueDisplay: vantHoffData.currentKDisplay,
      },
    }
  }, [params.catalyst, params.temperature, params.pressure, vantHoffData.currentLnK, vantHoffData.currentKDisplay, system.id])

  // 勒夏特列移动与速率时间轴（支持多扰动并发叠加，且按反应计量差 δng 与 ΔH 自适应计算）
  const history = useMemo(() => {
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

    for (let t = 0; t <= MAX_TIME; t += dt) {
      const timeRound = Math.round(t * 10) / 10

      if (timeRound < perturbTime) {
        vF = 1.0
        vR = 1.0
      } else if (timeRound === perturbTime) {
        // 1. 催化剂（同等倍数提升正逆速率，不改变平衡）
        if (params.catalyst !== 'none') {
          const catBoost = params.catalyst === 'catalyst-b' ? 2.5 : 1.8
          vF *= catBoost
          vR *= catBoost
        }
        // 2. 突加反应物（cReactant 瞬增、vF 瞬增，vR 瞬间不变）
        if (params.addedReactant > 0) {
          cReactant += params.addedReactant
          minReactantAfterPerturb = Math.max(
            minReactantAfterPerturb,
            c0Reactant + params.addedReactant * 0.25
          )
          vF *= 1 + params.addedReactant * 0.8
        }
        // 3. 升降温（放热反应升温逆速率增长更大；吸热则正速率增长更大）
        if (params.temperature !== system.defaultTemp) {
          const factor = (params.temperature - system.defaultTemp) / 100
          const isEndothermic = system.deltaH > 0
          vF *= Math.exp((isEndothermic ? 1.2 : 0.6) * factor)
          vR *= Math.exp((isEndothermic ? 0.6 : 1.2) * factor)
        }
        // 4. 增减压（依据 Δng 确定正逆反应气态分子数敏感度）
        if (params.pressure !== system.defaultPressure) {
          const pFactor = params.pressure / system.defaultPressure
          cReactant *= pFactor
          cProduct *= pFactor
          if (pFactor > 1 && system.gasMolesDiff < 0) {
            minReactantAfterPerturb = Math.max(
              minReactantAfterPerturb,
              c0Reactant + (cReactant - c0Reactant) * 0.4
            )
          }
          const forwardOrder = system.gasMolesDiff < 0 ? 1 - system.gasMolesDiff : 1
          const reverseOrder = system.gasMolesDiff > 0 ? 1 + system.gasMolesDiff : 1
          vF *= Math.pow(pFactor, Math.min(2.4, forwardOrder))
          vR *= Math.pow(pFactor, Math.min(2.4, reverseOrder))
        }
        // 5. 恒温恒压充惰性气体（等效体系体积加倍、各气态组分分压降为 0.5 倍）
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
        // 趋向新平衡的弛豫阶段：正逆速率差指数衰减直至 v'正 = v'逆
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
        vForward: Math.round(vF * 100) / 100,
        vReverse: Math.round(vR * 100) / 100,
        cReactant: Math.round(cReactant * 100) / 100,
        cProduct: Math.round(cProduct * 100) / 100,
      })
    }

    return points
  }, [params, system])

  return {
    system,
    eaForward,
    eaReverse,
    isMultistep,
    tsPoints,
    stepBarriers,
    rdsIndex,
    boltzmannData,
    vantHoffData,
    alphaTpData,
    spontaneityData,
    competitionData,
    history,
  }
}
