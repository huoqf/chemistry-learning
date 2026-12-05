import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import {
  getBurettePorts,
  getErlenmeyerFlaskPorts,
  solveIronStandForVessel,
  checkClampOuterWall,
} from '@/components/Chemistry'
import { useTitrationChemistry } from '../hooks/useTitrationChemistry'
import {
  DIPROTIC_ACIDS,
  computeDistributionAtPh,
  useAqueousEquilibria,
} from '../hooks/useAqueousEquilibria'
import type { TitrationParams } from '../types'

describe('titrationTruthAuditor — 滴定平衡化学真理与三大守恒审计', () => {
  const baseParams: TitrationParams = {
    viewMode: 0,
    systemType: 'strongBaseWeakAcid',
    vRatio: 1.0,
    pKa: 4.75,
    c0: 0.1,
    indicator: 'phenolphthalein',
  }

  it('NaOH 滴定 CH3COOH 化学计量点 (vRatio=1.0): 溶液显碱性，满足质子守恒与指示剂落入突跃区', () => {
    const { result } = renderHook(() => useTitrationChemistry(baseParams))
    const r = result.current

    expect(r.pH).toBeGreaterThan(7.5)
    expect(r.chargeBalance.equationLatex).toContain('c(\\text{Na}^+) + c(\\text{H}^+)')
    expect(r.protonBalance.equationLatex).toBe('c(\\text{OH}^-) = c(\\text{HA}) + c(\\text{H}^+)')
    expect(r.concOrderingLatex).toMatch(/c\(\\text\{Na\}\^?\+\) > c\(\\text\{A\}\^-\) > c\(\\text\{OH\}\^-\)/)
    expect(r.jumpEndPH).toBeGreaterThan(r.jumpStartPH)
    expect(r.indicatorTip).toContain('可选用')
  })

  it('NaOH 滴定 CH3COOH 半中和点 (vRatio=0.5): 缓冲液显弱酸性且满足半中和质子守恒式', () => {
    const { result } = renderHook(() =>
      useTitrationChemistry({ ...baseParams, vRatio: 0.5 })
    )
    const r = result.current

    expect(r.pH).toBeCloseTo(4.75, 1)
    expect(r.protonBalance.equationLatex).toBe(
      '2c(\\text{H}^+) + c(\\text{HA}) = c(\\text{A}^-) + 2c(\\text{OH}^-)'
    )
    expect(r.concOrderingLatex.startsWith('c(\\text{A}^-) > c(\\text{Na}^+)')).toBe(true)
  })

  it('HCl 滴定 NH3·H2O 化学计量点 (vRatio=1.0): BH+ 水解显酸性，选甲基橙优于酚酞', () => {
    const { result: methylResult } = renderHook(() =>
      useTitrationChemistry({
        ...baseParams,
        systemType: 'strongAcidWeakBase',
        vRatio: 1.0,
        indicator: 'methylOrange',
      })
    )
    const { result: phenolResult } = renderHook(() =>
      useTitrationChemistry({
        ...baseParams,
        systemType: 'strongAcidWeakBase',
        vRatio: 1.0,
        indicator: 'phenolphthalein',
      })
    )

    expect(methylResult.current.pH).toBeLessThan(6.5)
    expect(methylResult.current.protonBalance.equationLatex).toBe(
      'c(\\text{H}^+) = c(\\text{BOH}) + c(\\text{OH}^-)'
    )
    expect(methylResult.current.indicatorTip).toContain('可选用')
    expect(phenolResult.current.indicatorTip).toContain('更换指示剂')
  })

  it('NaOH 滴定 HCl 强强体系全过程任意点严格满足电荷守恒', () => {
    const ratios = [0, 0.5, 1.0, 1.5]
    ratios.forEach((vRatio) => {
      const { result } = renderHook(() =>
        useTitrationChemistry({
          ...baseParams,
          systemType: 'strongBaseStrongAcid',
          vRatio,
        })
      )
      const byName = new Map(result.current.ionConcs.map((i) => [i.name, i.conc]))
      const lhs = (byName.get('Na⁺') ?? 0) + (byName.get('H⁺') ?? 0)
      const rhs = (byName.get('Cl⁻') ?? 0) + (byName.get('OH⁻') ?? 0)
      // JS IEEE-754 在 d≈0 时 sqrt(d^2 + 4e-14) 存在 ~3e-8 级数值误差，相对 0.1 mol/L 主离子精度 < 1e-6
      expect(Math.abs(lhs - rhs)).toBeLessThan(1e-7)
    })
  })

  it('回归：NaOH 滴定 HCl 在 vRatio = 0.99 处仍属 HCl 过量区，不得误判为 NaOH 过量', () => {
    const { result } = renderHook(() =>
      useTitrationChemistry({
        ...baseParams,
        systemType: 'strongBaseStrongAcid',
        vRatio: 0.99,
      })
    )
    expect(result.current.pH).toBeLessThan(7)
    expect(result.current.protonBalance.title).toContain('HCl 过量')
    expect(result.current.orderingExplanation).toContain('HCl 过量')
    expect(result.current.concOrderingLatex).toContain('c(\\text{Cl}^-) > c(\\text{Na}^+)')
  })

  it('二元弱酸分布系数守恒 (δ0+δ1+δ2=1) 与交点 pH=pKa1/pKa2 精确相等', () => {
    const h2so3 = DIPROTIC_ACIDS.h2so3
    const dAtPka1 = computeDistributionAtPh(h2so3, h2so3.pKa1)
    expect(dAtPka1.delta0 + dAtPka1.delta1 + dAtPka1.delta2).toBeCloseTo(1, 8)
    expect(dAtPka1.delta0).toBeCloseTo(dAtPka1.delta1, 6)

    const dAtPka2 = computeDistributionAtPh(h2so3, h2so3.pKa2)
    expect(dAtPka2.delta1).toBeCloseTo(dAtPka2.delta2, 6)

    expect(DIPROTIC_ACIDS.h2so3.saltIsAcidic).toBe(true)
    expect(DIPROTIC_ACIDS.h2co3.saltIsAcidic).toBe(false)

    // 默认草酸 pH = pKa2 = 4.27 时交点必须输出 '=' 而非 '>'
    const { result: oxalicEq } = renderHook(() =>
      useAqueousEquilibria({
        ...baseParams,
        exploreMode: 'distribution',
        diproticAcidId: 'h2c2o4',
        aqueousPh: 4.27,
      })
    )
    expect(oxalicEq.current.speciesOrderingText).toContain('c(HC₂O₄⁻) = c(C₂O₄²⁻)')
  })

  it('沉淀溶解平衡 pM-pH：直线下方 (pM < pM_eq) 过饱和析出沉淀，上方不饱和，Fe(OH)3 完全沉淀 pH 约 2.8', () => {
    const { result: precipRes } = renderHook(() =>
      useAqueousEquilibria({
        ...baseParams,
        exploreMode: 'ksp-precip',
        precipIonId: 'fe3',
        aqueousPh: 3.0,
        precipLogConc: 2.0, // pM_eq = 38.6 - 3*(14-3) = 5.6; 测试点 pM=2.0 < 5.6 -> 过饱和沉淀
      })
    )
    expect(precipRes.current.eqPmAtPh).toBeCloseTo(5.6, 1)
    expect(precipRes.current.precipState).toBe('precipitate')
    expect(precipRes.current.activePrecipLine.completePh).toBeCloseTo(2.8, 1)

    const { result: unsatRes } = renderHook(() =>
      useAqueousEquilibria({
        ...baseParams,
        exploreMode: 'ksp-precip',
        precipIonId: 'fe3',
        aqueousPh: 1.5,
        precipLogConc: 3.0, // pM_eq = 38.6 - 3*(14-1.5) = 1.1; 测试点 pM=3.0 > 1.1 -> 不饱和
      })
    )
    expect(unsatRes.current.precipState).toBe('unsaturated')

    // 强碱下 Al(OH)3 两性溶解校验 + pM-pH 直线严格裁切在 [0, 8]
    const { result: alBaseRes } = renderHook(() =>
      useAqueousEquilibria({
        ...baseParams,
        exploreMode: 'ksp-precip',
        precipIonId: 'al3',
        aqueousPh: 12.5,
        precipLogConc: 2.0,
      })
    )
    expect(alBaseRes.current.amphotericDissolved).toBe(true)
    expect(alBaseRes.current.precipState).toBe('unsaturated')
    for (const line of alBaseRes.current.allPrecipLines) {
      for (const pt of line.points) {
        expect(pt.x).toBeGreaterThanOrEqual(0)
        expect(pt.x).toBeLessThanOrEqual(14)
        expect(pt.y).toBeGreaterThanOrEqual(0)
        expect(pt.y).toBeLessThanOrEqual(8)
      }
    }
  })

  it('回归：装置几何防穿帮（铁架台底座完整承托锥形瓶与白纸、铁夹不穿管、pH电极高于瓶口且位于瓶颈内）', () => {
    const baseY = 560
    const buretteCenterX = 148
    const buretteW = 34
    const buretteH = 250
    const buretteTopY = 86
    const buretteX = buretteCenterX - buretteW * 0.5
    const burettePorts = getBurettePorts(buretteX, buretteTopY, buretteW, buretteH)
    const stand = solveIronStandForVessel({
      vesselWallX: burettePorts.clampLeftWall.x - 4,
      clampY: burettePorts.clampLeftWall.y,
      standY: 74,
      baseY,
      clampSide: 'right',
      standWidth: 225,
      clearance: 82,
    })
    const baseW = stand.width * 0.9
    const baseLeft = stand.x + (stand.width - baseW) / 2
    const baseRight = baseLeft + baseW

    const flaskW = 110
    const flaskH = 154
    const paperTopY = 546
    const flaskX = buretteCenterX - flaskW * 0.5
    const flaskY = paperTopY - flaskH
    const flaskPorts = getErlenmeyerFlaskPorts(flaskX, flaskY, flaskW, flaskH, 0.4)

    // 白纸与锥形瓶底边必须完全落于铁架台底座内，无悬空
    expect(buretteCenterX - 60).toBeGreaterThanOrEqual(baseLeft)
    expect(buretteCenterX + 60).toBeLessThanOrEqual(baseRight)
    expect(flaskX).toBeGreaterThanOrEqual(baseLeft)
    expect(flaskX + flaskW).toBeLessThanOrEqual(baseRight)

    // 铁夹仅从左外壁夹持，不穿管
    const clampIssues = checkClampOuterWall(
      'titration-balance-stand',
      stand.poleCenterX,
      stand.targetClampPoint.x,
      stand.clampSide,
      buretteCenterX,
    )
    expect(clampIssues).toBeNull()

    // pH 电极顶端高于瓶口，且水平位于瓶颈开口内、液面以下
    const probeStemTopY = flaskY - 24
    const probeTargetX = flaskPorts.rightHoleX + 3
    expect(probeStemTopY).toBeLessThan(flaskY)
    expect(probeTargetX).toBeGreaterThan(flaskPorts.neckLeft)
    expect(probeTargetX).toBeLessThan(flaskPorts.neckRight)
  })

  it('回归：中性点 (pH=7) 与 vRatio=1.001 处水电离说明与计量点窗口保持一致', () => {
    const { result: neutralInfo } = renderHook(() =>
      useTitrationChemistry({ ...baseParams, pKa: 4.75, vRatio: 1.0 })
    )
    const { result: atNeutral } = renderHook(() =>
      useTitrationChemistry({
        ...baseParams,
        pKa: 4.75,
        vRatio: neutralInfo.current.neutralVRatio,
      })
    )
    expect(atNeutral.current.waterIonizationNote).toContain('中性点')
    expect(atNeutral.current.waterIonizationNote).not.toContain('c_水')

    const { result: nearEquiv } = renderHook(() =>
      useTitrationChemistry({ ...baseParams, pKa: 4.75, vRatio: 1.001 })
    )
    expect(nearEquiv.current.protonBalance.title).toContain('计量点')
    expect(nearEquiv.current.waterIonizationNote).toContain('计量点')
  })
})
