/**
 * 盖斯定律线性叠加与微观键能计算单元测试
 */

import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useHessLawChemistry } from '../useHessLawChemistry'
import type { HessLawParams } from '../../types'

describe('useHessLawChemistry — 盖斯定律与键能计算测试', () => {
  const defaultParams: HessLawParams = {
    mode: 'hess-overlay',
    hessGroupIndex: 0,
    k1: 1,
    k2: -0.5,
    k3: 0,
    bondMoleculeIndex: 0,
    bondSolveMode: 0,
    thermoPresetIndex: 0,
    neutralizationCaseIndex: 0,
    energyProfileIndex: 0,
    hasCatalyst: 1,
    temperature: 298,
  }

  // ──────────────────────────────────────────────
  // 1. 盖斯定律线性叠加
  // ──────────────────────────────────────────────
  describe('盖斯定律热化学方程式线性叠加', () => {
    it('CO 反应热间接推导: ① - 0.5×② 准确得到 ΔH = -110.5 kJ/mol 并展开变换式', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 0, k1: 1, k2: -0.5 }),
      )

      expect(result.current.currentHessGroup.targetFormula).toContain('CO(g)')
      expect(result.current.hessCalculated.totalDeltaH).toBeCloseTo(-110.5, 1)
      expect(result.current.hessCalculated.isMatchTarget).toBe(true)
      expect(result.current.hessCalculated.stepsInfo[1].expandedEquationText).toBe(
        'CO₂(g) = CO(g) + ½O₂(g)',
      )
      expect(result.current.hessCalculated.netEquationText).toBe('C(s) + ½O₂(g) = CO(g)')
    })

    it('高炉消碳三式联立: 0×① + ② + 2×③ 准确得到 ΔH = +172.5 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 1, k1: 0, k2: 1, k3: 2 }),
      )

      expect(result.current.currentHessGroup.targetDeltaH).toBe(172.5)
      expect(result.current.hessCalculated.totalDeltaH).toBeCloseTo(172.5, 1)
      expect(result.current.hessCalculated.isMatchTarget).toBe(true)
      expect(result.current.hessCalculated.netEquationText).toBe('CO₂(g) + C(s) = 2CO(g)')
    })

    it('甲醇合成燃烧热三式联立: ① + 2×② - ③ 准确得到 ΔH = -128.1 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 4, k1: 1, k2: 2, k3: -1 }),
      )

      expect(result.current.currentHessGroup.id).toBe('methanol-synthesis')
      expect(result.current.hessCalculated.totalDeltaH).toBeCloseTo(-128.1, 1)
      expect(result.current.hessCalculated.isMatchTarget).toBe(true)
      expect(result.current.hessCalculated.netEquationText).toBe('CO(g) + 2H₂(g) = CH₃OH(l)')
    })

    it('系数设定错误时 isMatchTarget 为 false', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 0, k1: 1, k2: 1 }),
      )

      expect(result.current.hessCalculated.isMatchTarget).toBe(false)
    })

    it('甲烷燃烧热叠加 (k1=1, k2=2) 消去 2H₂O(g) 并得到 ΔH = -890.3 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 3, k1: 1, k2: 2 }),
      )

      expect(result.current.currentHessGroup.id).toBe('methane-combustion')
      expect(result.current.hessCalculated.totalDeltaH).toBeCloseTo(-890.3, 1)
      expect(result.current.hessCalculated.isMatchTarget).toBe(true)
      expect(result.current.hessCalculated.eliminatedIntermediates).toContain('H₂O(g)')
    })

    it('系数全为 0 时净反应为所有物种完全抵消且 isMatchTarget 为 false', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 1, k1: 0, k2: 0, k3: 0 }),
      )
      expect(result.current.hessCalculated.netEquationText).toBe('所有物种完全抵消（净反应为 0）')
      expect(result.current.hessCalculated.totalDeltaH).toBe(0)
      expect(result.current.hessCalculated.isMatchTarget).toBe(false)
    })

    it('回归：仅有 ΔH 数值巧合相等但系数未对齐目标方程时，isMatchTarget 必须为 false', () => {
      const { result: spoofed } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, hessGroupIndex: 0, k1: 110.5 / 393.5, k2: 0 }),
      )
      expect(Math.abs(spoofed.current.hessCalculated.totalDeltaH - -110.5)).toBeLessThan(0.1)
      expect(spoofed.current.hessCalculated.isCoeffsMatched).toBe(false)
      expect(spoofed.current.hessCalculated.isMatchTarget).toBe(false)
    })
  })

  // ──────────────────────────────────────────────
  // 2. 键能与反应热计算（含吸热与反求）
  // ──────────────────────────────────────────────
  describe('微观键能计算与立体微观陷阱', () => {
    it('HCl 形成反应: ΔH = (436 + 243) - 2×431 = -183 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 0 }),
      )

      expect(result.current.currentBondPreset.id).toBe('h2-cl2-hcl')
      expect(result.current.bondCalculated.deltaH).toBe(-183)
    })

    it('合成氨反应: ΔH = -92 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 1 }),
      )

      expect(result.current.currentBondPreset.id).toBe('n2-h2-nh3')
      expect(result.current.bondCalculated.deltaH).toBe(-92)
    })

    it('氮气与氧气化合（吸热反应）: ΔH = +180 kJ/mol', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 2 }),
      )

      expect(result.current.currentBondPreset.id).toBe('n2-o2-no')
      expect(result.current.bondCalculated.deltaH).toBe(180)
    })

    it('晶体硅燃烧 (高考陷阱): 1 mol Si 含 2 mol Si-Si 键，1 mol SiO2 含 4 mol Si-O 键', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 3 }),
      )

      expect(result.current.currentBondPreset.id).toBe('silicon-combustion')
      const siSiBond = result.current.currentBondPreset.reactantBonds.find((b) =>
        b.name.includes('Si-Si'),
      )
      expect(siSiBond?.count).toBe(2)
      const siOBond = result.current.currentBondPreset.productBonds.find((b) =>
        b.name.includes('Si-O'),
      )
      expect(siOBond?.count).toBe(4)
      expect(result.current.bondCalculated.deltaH).toBe(-898)
    })

    it('白磷燃烧 (正四面体陷阱): 1 mol P4 含 6 mol P-P 键', () => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 4 }),
      )

      expect(result.current.currentBondPreset.id).toBe('p4-combustion')
      const ppBond = result.current.currentBondPreset.reactantBonds.find((b) =>
        b.name.includes('P-P'),
      )
      expect(ppBond?.count).toBe(6)
      expect(result.current.bondCalculated.deltaH).toBe(-2982)
    })

    it('金刚石与甲烷燃烧键能计算及反求未知键能准确回推', () => {
      const { result: diamond } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 5, bondSolveMode: 1 }),
      )
      expect(diamond.current.currentBondPreset.id).toBe('diamond-combustion')
      expect(diamond.current.bondCalculated.deltaH).toBe(-406)
      expect(diamond.current.bondCalculated.reverseSolve.solvedBondEnergy).toBe(347)

      const { result: methane } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, bondMoleculeIndex: 6, bondSolveMode: 1 }),
      )
      expect(methane.current.currentBondPreset.id).toBe('ch4-combustion')
      expect(methane.current.bondCalculated.deltaH).toBe(-802)
      expect(methane.current.bondCalculated.reverseSolve.solvedBondEnergy).toBe(799)
    })
  })

  // ──────────────────────────────────────────────
  // 3. 反应历程与催化活化能（放热 + 吸热）
  // ──────────────────────────────────────────────
  describe('反应历程与催化活化能', () => {
    it('放热与吸热历程均满足 ΔH = Ea(正) - Ea(逆) = ΔH1 + ΔH2 且决速步精确自洽', () => {
      const { result: exo } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, energyProfileIndex: 0 }),
      )
      const epExo = exo.current.energyProfile
      expect(epExo.deltaH).toBe(-90)
      expect(epExo.eaForwardUncat - epExo.eaReverseUncat).toBe(epExo.deltaH)
      expect(epExo.step1DeltaH + epExo.step2DeltaH).toBe(epExo.deltaH)
      expect(epExo.rdsStepIndex).toBe(2)
      expect(epExo.maxCatEa).toBe(55)

      const { result: endo } = renderHook(() =>
        useHessLawChemistry({ ...defaultParams, energyProfileIndex: 1 }),
      )
      const epEndo = endo.current.energyProfile
      expect(epEndo.deltaH).toBe(70)
      expect(epEndo.eaForwardUncat - epEndo.eaReverseUncat).toBe(epEndo.deltaH)
      expect(epEndo.step1DeltaH + epEndo.step2DeltaH).toBe(epEndo.deltaH)
      expect(epEndo.rdsStepIndex).toBe(1)
      expect(epEndo.maxCatEa).toBe(90)
    })
  })
})
