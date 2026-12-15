import { createElement } from 'react'
import { describe, it, expect } from 'vitest'
import { render, renderHook } from '@testing-library/react'
import { useAvogadroChemistry } from '../useAvogadroChemistry'
import { AvogadroStructureScene } from '../../components/AvogadroStructureScene'
import type { AvogadroParams } from '../../types'

describe('useAvogadroChemistry — 阿伏加德罗常数全维度陷阱测试', () => {
  const baseParams: AvogadroParams = {
    trapCategory: 'structure-bonds',
    stateItem: 'SO3',
    structureItem: 'SiO2',
    electrolyteItem: 'CH3COOH',
    redoxItem: 'Cl2-NaOH',
    amountValue: 1,
    amountUnit: 'mol',
    temperatureCondition: 'standard',
    solutionVolume: 1,
    solutionConcentration: 1,
    matrixStepIndex: 0,
  }

  // 1. 结构与化学键陷阱
  describe('结构化学与化学键/中子数统计陷阱 (structure-bonds)', () => {
    it('正确计算 60 g SiO2 的 Si-O 共价键数 (4 N_A)', () => {
      const params: AvogadroParams = {
        ...baseParams,
        structureItem: 'SiO2',
        amountValue: 60,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const bondStat = result.current.particleStats.find((s) => s.label === 'Si-O 共价键数')
      expect(bondStat).toBeDefined()
      expect(bondStat?.actualMoles).toBeCloseTo(4)
    })

    it('正确计算 78 g Na2O2 的阴离子数 (1 N_A) 和 O-O 键数', () => {
      const params: AvogadroParams = {
        ...baseParams,
        structureItem: 'Na2O2',
        amountValue: 78,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const anionStat = result.current.particleStats.find((s) => s.label.includes('阴离子数'))
      expect(anionStat).toBeDefined()
      expect(anionStat?.actualMoles).toBeCloseTo(1)
    })

    it('正确计算 20 g D2O 的中子数 (10 N_A) 及对比陷阱值', () => {
      const params: AvogadroParams = {
        ...baseParams,
        structureItem: 'D2O',
        amountValue: 20,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const neutronStat = result.current.particleStats.find((s) => s.label === '中子数')
      expect(neutronStat).toBeDefined()
      expect(neutronStat?.actualMoles).toBeCloseTo(10)
      // 20 g D2O 相当于 1 mol，理论对比误算中子数 (按 18 g/mol H2O, 8中子) 应为 (20/18)*8
      expect(neutronStat?.theoreticalMoles).toBeCloseTo((20 / 18) * 8)
    })

    it('正确计算 22 g T2O 的中子数 (12 N_A)', () => {
      const params: AvogadroParams = {
        ...baseParams,
        structureItem: 'T2O',
        amountValue: 22,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const neutronStat = result.current.particleStats.find((s) => s.label === '中子数')
      expect(neutronStat).toBeDefined()
      expect(neutronStat?.actualMoles).toBeCloseTo(12)
      expect(neutronStat?.theoreticalMoles).toBeCloseTo((22 / 18) * 8)
    })
  })

  // 2. 标况非气体与体积陷阱
  describe('标况状态与气体摩尔体积陷阱 (state-volume)', () => {
    it('标况 22.4 L SO3 为固态晶体，判定为非气体陷阱 (isStateGas = false)', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'state-volume',
        stateItem: 'SO3',
        amountValue: 22.4,
        amountUnit: 'L',
        temperatureCondition: 'standard',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      expect(result.current.isStateGas).toBe(false)
      expect(result.current.physicalState).toContain('固态')
      expect(result.current.particleStats[0].isTrap).toBe(true)
    })

    it('标况 22.4 L H2O 判定为冰水混合物/液体，不可套用 22.4 L/mol', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'state-volume',
        stateItem: 'H2O',
        amountValue: 22.4,
        amountUnit: 'L',
        temperatureCondition: 'standard',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      expect(result.current.isStateGas).toBe(false)
      expect(result.current.particleStats[0].isTrap).toBe(true)
    })
  })

  // 3. 弱电解质电离与盐类水解陷阱
  describe('电解质电离与水解陷阱 (electrolyte-hydrolysis)', () => {
    it('1 L 1 mol/L CH3COOH 溶液中弱酸部分电离，H+ 粒子数远小于 1 N_A，物料守恒总数恒为 1 N_A', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'CH3COOH',
        solutionVolume: 1,
        solutionConcentration: 1,
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const hStat = result.current.particleStats.find((s) => s.label === 'H⁺ 离子数')
      const conservationStat = result.current.particleStats.find((s) => s.label.includes('CH₃COOH'))

      expect(hStat).toBeDefined()
      expect(hStat?.isTrap).toBe(true)
      expect(hStat?.actualMoles).toBeLessThan(1.0)

      expect(conservationStat).toBeDefined()
      expect(conservationStat?.actualMoles).toBe(1.0)
    })

    it('1 mol 熔融 NaHSO4 仅电离出 Na+ 和 HSO4-，总离子数为 2 N_A (而非 3 N_A)', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'NaHSO4-molten',
        amountValue: 1,
        amountUnit: 'mol',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const moltenStat = result.current.particleStats.find((s) => s.label.includes('熔融态'))
      expect(moltenStat).toBeDefined()
      expect(moltenStat?.actualMoles).toBe(2)
      expect(moltenStat?.isTrap).toBe(true)
    })
  })

  // 4. 氧化还原反应电子转移数陷阱
  describe('氧化还原反应电子转移数陷阱 (redox-electron)', () => {
    it('1 mol Cl2 与足量 NaOH 歧化反应生成 NaCl 和 NaClO，转移 1 mol 电子', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'redox-electron',
        redoxItem: 'Cl2-NaOH',
        amountValue: 1,
        amountUnit: 'mol',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const neStat = result.current.particleStats.find((s) => s.label.includes('转移电子数'))
      expect(neStat).toBeDefined()
      expect(neStat?.actualMoles).toBe(1)
    })

    it('1 mol Cu 与足量 S 反应生成 Cu2S (变价陷阱)，转移 1 mol 电子 (非 2 mol)', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'redox-electron',
        redoxItem: 'Cu-S',
        amountValue: 1,
        amountUnit: 'mol',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const neStat = result.current.particleStats.find((s) => s.label.includes('转移电子数'))
      expect(neStat).toBeDefined()
      expect(neStat?.actualMoles).toBe(1)
      expect(neStat?.isTrap).toBe(true)
    })

    it('1 mol NO2 存在二聚平衡 2NO2 ⇌ N2O4，气体分子总数小于 1 N_A', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'redox-electron',
        redoxItem: 'NO2-N2O4-reversible',
        amountValue: 1,
        amountUnit: 'mol',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const moleculeStat = result.current.particleStats.find((s) => s.label.includes('气体分子总数'))
      expect(moleculeStat).toBeDefined()
      expect(moleculeStat?.actualMoles).toBeLessThan(1.0)
      expect(moleculeStat?.isTrap).toBe(true)
    })

    it('4 g 稀有气体 He 为单原子分子，含 1 N_A 原子（非 2 N_A）', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'state-volume',
        stateItem: 'He',
        amountValue: 4,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      expect(result.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)
      expect(result.current.particleStats[0].theoreticalMoles).toBeCloseTo(2.0, 4)
    })

    it('粗铜电解精炼：64 g 阳极减重转移电子不定，阴极纯 Cu 增重 64 g 恒转移 2 N_A 电子', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'redox-electron',
        redoxItem: 'electrolysis-Cu',
        amountValue: 64,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      expect(result.current.particleStats[0].isIndeterminate).toBe(true)
      expect(result.current.particleStats[1].actualMoles).toBeCloseTo(2.0, 4)
    })
  })

  // 4. 胶体/水解类数值必须标注为"教学示意量"，不得伪装成精确计算结果
  describe('数值可信度标注（isIndicative）', () => {
    it('FeCl₃ 沸水制胶体卡的胶粒数标记为示意量，且小于 Fe 元素守恒总量', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'FeCl3',
        solutionVolume: 1,
        solutionConcentration: 1,
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))

      const colloid = result.current.particleStats.find((s) => s.label.includes('胶体粒子数'))
      const feTotal = result.current.particleStats.find((s) => s.label.includes('Fe 元素守恒'))
      expect(colloid).toBeDefined()
      expect(feTotal).toBeDefined()

      expect(colloid?.isIndicative).toBe(true)
      expect(colloid!.actualMoles).toBeLessThan(feTotal!.actualMoles)
      expect(feTotal!.actualMoles).toBeCloseTo(1, 4)
    })
  })

  // 5. 口径一致性（L 单位兜底、阴阳离子比方向、配平写法）
  describe('口径一致性与书写规范', () => {
    it('Na₂O₂ 阴阳离子比必须写明方向：阳:阴 = 2:1', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'structure-bonds',
        structureItem: 'Na2O2',
        amountValue: 78,
        amountUnit: 'g',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      expect(result.current.trapBadge).toContain('阳:阴')
      expect(result.current.trapBadge).toContain('2:1')
    })

    it('NH₄Cl 的 L 单位兜底与其余体系一致（unit = L 时按 mol 计）', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'structure-bonds',
        structureItem: 'NH4Cl',
        amountValue: 2,
        amountUnit: 'L',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const covalent = result.current.particleStats.find((s) => s.label.includes('N-H 共价键总数'))
      expect(covalent).toBeDefined()
      // 2 (兜底按 mol) × 4 = 8 N_A
      expect(covalent?.actualMoles).toBeCloseTo(8)
      // 结论文案须带上输入量与有效单位口径
      expect(result.current.correctAnswerSummary).toContain('8.00')
    })

    it('全部结论文案与要点不得出现自造符号 ≜，且方程配平为最小整数比', () => {
      const params: AvogadroParams = {
        ...baseParams,
        trapCategory: 'redox-electron',
        redoxItem: 'Cu-S',
        amountValue: 1,
        amountUnit: 'mol',
      }
      const { result } = renderHook(() => useAvogadroChemistry(params))
      const text = [
        ...result.current.keyPointAnalysis,
        result.current.correctAnswerSummary,
        result.current.formulaLatex,
        ...result.current.stepByStepMatrix.map((s) => s.finding),
      ].join('\n')
      expect(text).not.toContain('≜')
      expect(text).not.toMatch(/1\.5\s*Cl/)
    })

    it('回归：O₂ 按 32 g 换算、SO₃/HF 常温物态严谨区分、金刚石与石墨独立统计、可逆/水解析出物均标 isIndicative', () => {
      // 1. O2 32 g = 1.00 mol（不能误除 Cl2 的 71）
      const { result: o2Res } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'state-volume',
          stateItem: 'O2',
          temperatureCondition: 'standard',
          amountValue: 32,
          amountUnit: 'g',
        })
      )
      expect(o2Res.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)

      // 2. SO3 常温 (25℃) 为液态非气体；HF 常温 (25℃) 呈气态但因缔合标示 isIndicative
      const { result: so3Amb } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'state-volume',
          stateItem: 'SO3',
          temperatureCondition: 'ambient',
          amountValue: 22.4,
          amountUnit: 'L',
        })
      )
      expect(so3Amb.current.isStateGas).toBe(false)
      expect(so3Amb.current.physicalState).toBe('液态')

      const { result: hfAmb } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'state-volume',
          stateItem: 'HF',
          temperatureCondition: 'ambient',
          amountValue: 24.5,
          amountUnit: 'L',
        })
      )
      expect(hfAmb.current.isStateGas).toBe(true)
      expect(hfAmb.current.particleStats[0].isIndicative).toBe(true)
      // 定温定压定体积气体，独立微粒数约 V/Vm，但因 (HF)ₙ 缔合使 HF 单元数 > V/Vm
      expect(hfAmb.current.particleStats[0].actualMoles).toBeGreaterThan(hfAmb.current.particleStats[0].theoreticalMoles)

      const { result: hfAmbMol } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'state-volume',
          stateItem: 'HF',
          temperatureCondition: 'ambient',
          amountValue: 1,
          amountUnit: 'mol',
        })
      )
      // 给定 1 mol HF 化学式单元，缔合后独立分子数显著 < 1 NA
      expect(hfAmbMol.current.particleStats[0].actualMoles).toBeLessThan(hfAmbMol.current.particleStats[0].theoreticalMoles)

      // 3. 金刚石与石墨分别计算各自均摊键数，石墨提及导电离域电子
      const { result: diaRes } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'structure-bonds',
          structureItem: 'diamond',
          amountValue: 12,
          amountUnit: 'g',
        })
      )
      expect(diaRes.current.particleStats.length).toBe(1)
      expect(diaRes.current.particleStats[0].actualMoles).toBeCloseTo(2.0, 4)

      const { result: graRes } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'structure-bonds',
          structureItem: 'graphite',
          amountValue: 12,
          amountUnit: 'g',
        })
      )
      expect(graRes.current.particleStats.length).toBe(1)
      expect(graRes.current.particleStats[0].actualMoles).toBeCloseTo(1.5, 4)
      expect(graRes.current.stepByStepMatrix[4].finding).toContain('导电')

      // 4. Na2CO3 水解与 NO2-N2O4 / SO2-O2 可逆平衡近似数值全部带 isIndicative: true
      const { result: na2co3 } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'electrolyte-hydrolysis',
          electrolyteItem: 'Na2CO3',
        })
      )
      expect(na2co3.current.particleStats.every((s) => s.isIndicative)).toBe(true)

      const { result: no2Rev } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'redox-electron',
          redoxItem: 'NO2-N2O4-reversible',
        })
      )
      expect(no2Rev.current.particleStats[0].isIndicative).toBe(true)

      const { result: so2Rev } = renderHook(() =>
        useAvogadroChemistry({
          ...baseParams,
          trapCategory: 'redox-electron',
          redoxItem: 'SO2-O2-reversible',
        })
      )
      expect(so2Rev.current.particleStats.every((s) => s.isIndicative)).toBe(true)
    })

    it('AvogadroStructureScene 在 diamond 与 NH4Cl 下渲染专属拓扑而非回退 Na2O2', () => {
      const { container: diaSvg } = render(
        createElement('svg', null, createElement(AvogadroStructureScene, {
          structureItem: 'diamond',
          animTime: 0,
          font: (n) => n,
        }))
      )
      expect(diaSvg.textContent).toContain('1 mol C 含 2 mol C-C 键')
      expect(diaSvg.textContent).not.toContain('阳:阴 = 2:1')

      const { container: nh4Svg } = render(
        createElement('svg', null, createElement(AvogadroStructureScene, {
          structureItem: 'NH4Cl',
          animTime: 0,
          font: (n) => n,
        }))
      )
      expect(nh4Svg.textContent).toContain('1 mol NH₄Cl 含 4 mol 共价键')
    })
  })
})
