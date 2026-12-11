import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useElementPeriodicChemistry } from '../hooks/useElementPeriodicChemistry'
import type { ElementPeriodicParams, OrbitalElectron } from '../types'
import { PERIODIC_ELEMENTS, GAOKAO_INFERENCE_CASES } from '../data/periodicData'

/**
 * 母题八：元素位-构-性推断与电子排布 守门测试
 */

const baseParams: ElementPeriodicParams = {
  exploreMode: 'orbital-config',
  selectedAtomicNumber: 6,
  stateType: 'ground',
  selectedIonCharge: null,
  periodFilter: 2,
  trendMetric: 'ionization',
  isoGroupFilter: '10e',
  inferenceId: '',
}

const hookAt = (
  z: number,
  stateType: 'ground' | 'excited' | 'ion',
  selectedIonCharge: number | null = null,
  playbackTime?: number,
) =>
  renderHook(() =>
    useElementPeriodicChemistry(
      {
        ...baseParams,
        selectedAtomicNumber: z,
        stateType,
        selectedIonCharge,
      },
      playbackTime,
    ),
  ).result.current

const electronSum = (boxes: OrbitalElectron[]) =>
  boxes.reduce((acc, b) => acc + b.electrons.length, 0)

const shellSum = (boxes: OrbitalElectron[], l: 's' | 'p' | 'd') =>
  boxes.filter((b) => b.l === l).reduce((acc, b) => acc + b.electrons.length, 0)

const countOf = (boxes: OrbitalElectron[], label: string) =>
  boxes.find((b) => b.label === label)?.electrons.length ?? 0

const ALL_Z = Object.keys(PERIODIC_ELEMENTS)
  .map(Number)
  .sort((a, b) => a - b)

describe('母题八：元素位-构-性 电子排布化学正确性守门 (1~36号全覆盖)', () => {
  it('1. 基态与激发态下核外电子总数恒等于原子序数 Z（Z = 1~36 全覆盖）', () => {
    expect(ALL_Z.length).toBe(36)
    expect(ALL_Z[0]).toBe(1)
    expect(ALL_Z[ALL_Z.length - 1]).toBe(36)

    for (const z of ALL_Z) {
      for (const stateType of ['ground', 'excited'] as const) {
        const { currentElement, orbitalBoxes, activeConfigSummary } = hookAt(z, stateType)
        expect(currentElement.z).toBe(z)
        expect(electronSum(orbitalBoxes)).toBe(z)
        expect(activeConfigSummary.totalElectrons).toBe(z)
      }
    }
  })

  it('2. 基态不产生跃迁：excitationShell 必须为 null', () => {
    for (const z of ALL_Z) {
      expect(hookAt(z, 'ground').excitationShell).toBeNull()
    }
  })

  it('3. 激发态跃迁层 excitationShell 恒等于最外层，且恰好有 1 个电子从基态轨道迁入另一轨道', () => {
    for (const z of ALL_Z) {
      const ground = hookAt(z, 'ground')
      const { currentElement, excitationShell, orbitalBoxes } = hookAt(z, 'excited')
      expect(excitationShell).not.toBeNull()
      expect(excitationShell).toBe(currentElement.electronLayers.length)

      const groundOuterSum = ground.orbitalBoxes
        .filter((b) => b.n === excitationShell)
        .reduce((acc, b) => acc + b.electrons.length, 0)
      const excitedOuterSum = orbitalBoxes
        .filter((b) => b.n === excitationShell)
        .reduce((acc, b) => acc + b.electrons.length, 0)
      const excitedHigherCount = orbitalBoxes
        .filter((b) => b.n > excitationShell!)
        .reduce((acc, b) => acc + b.electrons.length, 0)
      expect(excitedOuterSum + excitedHigherCount).toBe(groundOuterSum)

      const allLabels = new Set([
        ...ground.orbitalBoxes.map((b) => b.label),
        ...orbitalBoxes.map((b) => b.label),
      ])
      let totalMovedAbs = 0
      allLabels.forEach((lbl) => {
        totalMovedAbs += Math.abs(countOf(orbitalBoxes, lbl) - countOf(ground.orbitalBoxes, lbl))
      })
      expect(totalMovedAbs).toBe(2)
    }
  })

  it('4. C (Z=6) 激发态：2s 由 2 → 1，2p 由 2 → 3（同层 np 接收电子）', () => {
    const ground = hookAt(6, 'ground')
    const excited = hookAt(6, 'excited')
    expect(electronSum(ground.orbitalBoxes)).toBe(6)
    expect(countOf(ground.orbitalBoxes, '2s')).toBe(2)
    expect(shellSum(ground.orbitalBoxes, 'p')).toBe(2)

    expect(countOf(excited.orbitalBoxes, '2s')).toBe(1)
    expect(shellSum(excited.orbitalBoxes, 'p')).toBe(3)
    expect(excited.excitationShell).toBe(2)
    expect(excited.excitationTransitionLabel).toMatch(/^2s→2p/)
    expect(excited.activeConfigSummary.unpairedElectrons).toBe(4)
  })

  it('5. Ne (Z=10) 与 Ar (Z=18) 与 Kr (Z=36) 激发态：np⁶ 满层激发至 (n+1)s', () => {
    const neExcited = hookAt(10, 'excited')
    expect(neExcited.excitationTransitionLabel).toMatch(/^2p.*→3s$/)
    expect(neExcited.shellLayers).toEqual([2, 7, 1])

    const arExcited = hookAt(18, 'excited')
    expect(arExcited.excitationTransitionLabel).toBe('3p→4s')
    expect(arExcited.shellLayers).toEqual([2, 8, 7, 1])

    const krExcited = hookAt(36, 'excited')
    expect(krExcited.excitationTransitionLabel).toBe('4p→5s')
    expect(krExcited.shellLayers).toEqual([2, 8, 18, 7, 1])
  })

  it('6. Cr (Z=24) 与 Cu (Z=29) 洪特规则特例及 As (Z=33) > Se (Z=34) 第一电离能反常', () => {
    const cr = hookAt(24, 'ground')
    expect(countOf(cr.orbitalBoxes, '4s')).toBe(1)
    expect(shellSum(cr.orbitalBoxes, 'd')).toBe(5)
    expect(cr.currentElement.isHundSpecial).toBe(true)

    const cu = hookAt(29, 'ground')
    expect(countOf(cu.orbitalBoxes, '4s')).toBe(1)
    expect(shellSum(cu.orbitalBoxes, 'd')).toBe(10)
    expect(cu.currentElement.isHundSpecial).toBe(true)

    expect(PERIODIC_ELEMENTS[33].firstIonization).toBeGreaterThan(
      PERIODIC_ELEMENTS[34].firstIonization,
    )
    expect(PERIODIC_ELEMENTS[30].firstIonization).toBeGreaterThan(
      PERIODIC_ELEMENTS[31].firstIonization,
    )
  })

  it('7. 常见离子态电子排布与失电子顺序（先失 4s 再失 3d）', () => {
    const cr3 = hookAt(24, 'ion', 3)
    expect(cr3.activeConfigSummary.totalElectrons).toBe(21)
    expect(cr3.activeConfigSummary.outerConfig).toBe('3d³')
    expect(cr3.activeConfigSummary.unpairedElectrons).toBe(3)

    const fe2 = hookAt(26, 'ion', 2)
    expect(fe2.activeConfigSummary.totalElectrons).toBe(24)
    expect(fe2.activeConfigSummary.outerConfig).toBe('3d⁶')
    expect(fe2.activeConfigSummary.unpairedElectrons).toBe(4)

    const fe3 = hookAt(26, 'ion', 3)
    expect(fe3.activeConfigSummary.totalElectrons).toBe(23)
    expect(fe3.activeConfigSummary.outerConfig).toBe('3d⁵')
    expect(fe3.activeConfigSummary.unpairedElectrons).toBe(5)
    expect(fe3.orbitalGroups.filter((g) => g.isValence).map((g) => g.subshellLabel)).toEqual(['3d'])

    const cu1 = hookAt(29, 'ion', 1)
    expect(cu1.activeConfigSummary.totalElectrons).toBe(28)
    expect(cu1.activeConfigSummary.outerConfig).toBe('3d¹⁰')
    expect(cu1.activeConfigSummary.unpairedElectrons).toBe(0)

    const cu2 = hookAt(29, 'ion', 2)
    expect(cu2.activeConfigSummary.totalElectrons).toBe(27)
    expect(cu2.activeConfigSummary.outerConfig).toBe('3d⁹')
    expect(cu2.activeConfigSummary.unpairedElectrons).toBe(1)

    const o2Minus = hookAt(8, 'ion', -2)
    expect(o2Minus.activeConfigSummary.totalElectrons).toBe(10)
    expect(o2Minus.activeConfigSummary.fullConfig).toBe('1s² 2s² 2p⁶')
    expect(o2Minus.activeConfigSummary.unpairedElectrons).toBe(0)

    // 遍历 1~36 号所有预设常见离子，验证电子数守恒
    for (const z of ALL_Z) {
      for (const ion of PERIODIC_ELEMENTS[z].commonIons ?? []) {
        const res = hookAt(z, 'ion', ion.charge)
        expect(res.activeConfigSummary.totalElectrons).toBe(z - ion.charge)
      }
    }
  })

  it('8. 规范能级分组：p 为 3 框组、d 为 5 框组，且 3d 位于 4s 之前', () => {
    const ga = hookAt(31, 'ground')
    const labels = ga.orbitalGroups.map((g) => g.subshellLabel)
    expect(labels).toEqual(['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p'])
    expect(ga.orbitalGroups.find((g) => g.subshellLabel === '3d')?.boxes.length).toBe(5)
    expect(ga.orbitalGroups.find((g) => g.subshellLabel === '4p')?.boxes.length).toBe(3)
  })

  it('9. 稀有气体 0 族电负性与共价/金属原子半径均标为 null，不参与误导性对比', () => {
    for (const z of [2, 10, 18, 36]) {
      expect(PERIODIC_ELEMENTS[z].electronegativity).toBeNull()
      expect(PERIODIC_ELEMENTS[z].atomicRadius).toBeNull()
    }
  })

  it('10. 逐级电离能：C(6) 在含 I₅ 数据下可准确判出 4 价电子，N(7) 在 I₁~I₄ 窗口给出 ≥ 4 说明且无裸露 I1', () => {
    const cAnalysis = hookAt(6, 'ground').stepIonizationAnalysis
    expect(cAnalysis.hasCredibleJump).toBe(true)
    expect(cAnalysis.valenceCountPredicted).toBe(4)

    const nAnalysis = hookAt(7, 'ground').stepIonizationAnalysis
    expect(nAnalysis.hasCredibleJump).toBe(false)
    expect(nAnalysis.jumpDescription).toContain('≥ 4')
    expect(nAnalysis.jumpDescription).not.toMatch(/I[1-4]/)
  })

  it('11. 高考推断案例库 atomicNumber 与 realSymbol 100% 匹配', () => {
    for (const c of GAOKAO_INFERENCE_CASES) {
      for (const el of c.elements) {
        expect(PERIODIC_ELEMENTS[el.atomicNumber]?.symbol).toBe(el.realSymbol)
      }
    }
  })

  it('12. 每个电子层的电子数不超过 2n² 上限（Z = 1~36 全覆盖）', () => {
    for (const z of ALL_Z) {
      for (const stateType of ['ground', 'excited'] as const) {
        const { orbitalBoxes } = hookAt(z, stateType)
        const byShell = new Map<number, number>()
        orbitalBoxes.forEach((b) => {
          byShell.set(b.n, (byShell.get(b.n) ?? 0) + b.electrons.length)
        })
        byShell.forEach((count, n) => {
          expect(count).toBeLessThanOrEqual(2 * n * n)
        })
      }
    }
  })

  it('13. 过程动画：Cr(24) 在构造过渡阶段 (t=4.0) 暂呈 3d⁴4s²，在洪特特例阶段 (t=6.0) 转为 3d⁵4s¹', () => {
    const mid = hookAt(24, 'ground', null, 4.0)
    expect(mid.hundAdjustActive).toBe(false)
    expect(mid.displayOrbitalGroups.find((g) => g.subshellLabel === '4s')?.boxes[0].electrons.length).toBe(2)

    const final = hookAt(24, 'ground', null, 6.0)
    expect(final.hundAdjustActive).toBe(true)
    expect(final.displayOrbitalGroups.find((g) => g.subshellLabel === '4s')?.boxes[0].electrons.length).toBe(1)
  })

  it('14. 逐级电离能：Si(14) 复合判据可识别 I₅/I₄ 突跃，Ga(31) 归入第 4 周期 p 区不适用', () => {
    const siAnalysis = hookAt(14, 'ground').stepIonizationAnalysis
    expect(siAnalysis.hasCredibleJump).toBe(true)
    expect(siAnalysis.valenceCountPredicted).toBe(4)

    const gaAnalysis = hookAt(31, 'ground').stepIonizationAnalysis
    expect(gaAnalysis.hasCredibleJump).toBe(false)
    expect(gaAnalysis.isPeriod4P).toBe(true)
    expect(gaAnalysis.isTransition).toBe(false)
    expect(gaAnalysis.jumpDescription).toContain('3d¹⁰')
  })

  it('15. 动画早期 displayStateType 同步：激发态 t<1.8s、离子态 t<2.2s 回退基态', () => {
    const feIonEarly = hookAt(26, 'ion', 3, 1.0)
    expect(feIonEarly.displayStateType).toBe('ground')
    expect(feIonEarly.activeConfigSummary.totalElectrons).toBe(26)

    const feIonFinal = hookAt(26, 'ion', 3, 6.0)
    expect(feIonFinal.displayStateType).toBe('ion')
    expect(feIonFinal.activeConfigSummary.totalElectrons).toBe(23)

    const cExcitedEarly = hookAt(6, 'excited', null, 1.0)
    expect(cExcitedEarly.displayStateType).toBe('ground')
    expect(cExcitedEarly.activeConfigSummary.unpairedElectrons).toBe(2)

    const cExcitedFinal = hookAt(6, 'excited', null, 6.0)
    expect(cExcitedFinal.displayStateType).toBe('excited')
    expect(cExcitedFinal.activeConfigSummary.unpairedElectrons).toBe(4)
  })
})
