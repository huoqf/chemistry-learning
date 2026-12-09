/**
 * 母题七：盖斯定律与微观反应热叠加 — 学科真理与渲染不变量守门审计
 */

import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { renderHook } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HessLawCanvas } from '../HessLawCanvas'
import {
  HESS_PRESETS,
  BOND_PRESETS,
  THERMO_COMPARE_PRESETS,
  NEUTRALIZATION_CASES,
  ENERGY_PROFILE_PRESETS,
  formatDeltaH,
} from '../data/hessLawData'
import { useHessLawChemistry } from '../hooks/useHessLawChemistry'
import { HessLawCenterView } from '../components/HessLawCenterView'
import { HessLawRightPanel } from '../components/HessLawRightPanel'
import type { HessLawParams } from '../types'

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

const baseParams: HessLawParams = {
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
}

function getVisibleText(container: HTMLElement): string {
  const clone = container.cloneNode(true) as HTMLElement
  clone.querySelectorAll('.katex-mathml').forEach((el) => el.remove())
  return clone.textContent ?? ''
}

describe('母题七（盖斯定律与反应热）学科真理守门审计', () => {
  it('全部 5 组盖斯定律预设默认系数均精准匹配目标 ΔH、净反应式且完全消去中间体', () => {
    HESS_PRESETS.forEach((group, idx) => {
      const k1 = group.equations[0]?.defaultK ?? 0
      const k2 = group.equations[1]?.defaultK ?? 0
      const k3 = group.equations[2]?.defaultK ?? 0
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...baseParams, hessGroupIndex: idx, k1, k2, k3 }),
      )

      expect(result.current.hessCalculated.totalDeltaH).toBeCloseTo(group.targetDeltaH, 1)
      expect(result.current.hessCalculated.isMatchTarget).toBe(true)
      expect(result.current.hessCalculated.netEquationText).toBe(group.targetFormula)

      // 能量循环路径和必须等于直接路径 ΔH
      const pathSum = group.cycleSteps.pathSteps.reduce((acc, s) => acc + s.deltaH, 0)
      expect(pathSum).toBeCloseTo(group.cycleSteps.directDeltaH, 1)
    })
  })

  it('全部 7 组键能预设均满足 ΔH = ∑E(断) - ∑E(成) 且反求未知键能恒等回推', () => {
    BOND_PRESETS.forEach((preset, idx) => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...baseParams, mode: 'bond-energy', bondMoleculeIndex: idx, bondSolveMode: 1 }),
      )
      expect(result.current.bondCalculated.deltaH).toBe(preset.calculatedDeltaH)

      const targetMeta = preset.unknownBondTarget!
      const expectedBond =
        targetMeta.side === 'reactant'
          ? preset.reactantBonds[targetMeta.index].bondEnergy
          : preset.productBonds[targetMeta.index].bondEnergy
      expect(result.current.bondCalculated.reverseSolve.solvedBondEnergy).toBe(expectedBond)
    })
  })

  it('反求反应物侧键能（金刚石 E(C-C)）时右屏 KaTeX 公式方向与左框反求标题保持一致', () => {
    const p: HessLawParams = { ...baseParams, mode: 'bond-energy', bondMoleculeIndex: 5, bondSolveMode: 1 }
    const { result } = renderHook(() => useHessLawChemistry(p))
    const { container, unmount } = render(
      <MemoryRouter>
        <HessLawCenterView params={p} chemistry={result.current} animTime={10} maxTime={12} />
        <HessLawRightPanel params={p} chemistry={result.current} />
      </MemoryRouter>,
    )
    const mathml = container.querySelectorAll('annotation')
    const texStrings = Array.from(mathml).map((m) => m.textContent ?? '')
    expect(texStrings.some((t) => t.includes('其余断'))).toBe(true)
    expect(getVisibleText(container)).toContain('反求目标：E(C-C)')
    unmount()
  })

  it('热化学规范与中和热：石墨能量低于金刚石，非基准中和热均标记 isIndicative', () => {
    const allotrope = THERMO_COMPARE_PRESETS.find((p) => p.category === 'allotrope')!
    expect(allotrope.items[0].energyLevel!).toBeLessThan(allotrope.items[1].energyLevel!)

    const benchmark = NEUTRALIZATION_CASES.find((c) => c.isBenchmark)!
    expect(benchmark.deltaH).toBe(-57.3)
    expect(benchmark.isIndicative).toBe(false)

    NEUTRALIZATION_CASES.filter((c) => !c.isBenchmark).forEach((c) => {
      expect(c.isIndicative).toBe(true)
    })
  })

  it('放热与吸热反应历程均满足热力学与动力学双重守恒', () => {
    ENERGY_PROFILE_PRESETS.forEach((_, idx) => {
      const { result } = renderHook(() =>
        useHessLawChemistry({ ...baseParams, mode: 'energy-profile', energyProfileIndex: idx }),
      )
      const ep = result.current.energyProfile
      expect(ep.deltaH).toBe(ep.productEnergy - ep.reactantEnergy)
      expect(ep.deltaH).toBe(ep.eaForwardUncat - ep.eaReverseUncat)
      expect(ep.deltaH).toBe(ep.step1DeltaH + ep.step2DeltaH)
      // 正逆反应总能垒因催化剂同降相等幅度
      expect(ep.eaForwardUncat - ep.catBarrierFromReactant).toBe(
        ep.eaReverseUncat - ep.catReverseBarrierFromProduct,
      )
      expect(ep.maxCatEa).toBeLessThan(ep.eaForwardUncat)
    })
  })

  it('formatDeltaH 对正值强制输出 + 号且消除 -0.0', () => {
    expect(formatDeltaH(172.5)).toBe('+172.5')
    expect(formatDeltaH(-110.5)).toBe('-110.5')
    expect(formatDeltaH(-0)).toBe('0.0')
  })

  it('HessLawCanvas 接入 GaokaoModelShell 播控、支持四模式与三视角交互及 step-5 判分', () => {
    const { container, unmount } = render(
      <MemoryRouter>
        <HessLawCanvas />
      </MemoryRouter>,
    )
    // 播控栏存在播放/重置按钮
    expect(screen.getByRole('button', { name: /暂停|播放/ })).toBeDefined()
    expect(screen.getByRole('button', { name: '重置' })).toBeDefined()

    // 切换到三方程消碳案例，验证显示 k₃ 滑块
    fireEvent.click(screen.getByText('高炉消碳三式联立'))
    expect(screen.getByText(/方程式 ③ 叠加系数 k₃/)).toBeDefined()

    // 切换四模式
    fireEvent.click(screen.getByText('微观键能'))
    expect(screen.getByText(/微观断键与成键能量高程图/)).toBeDefined()
    fireEvent.click(screen.getByText('热化学规范'))
    expect(screen.getAllByText('聚集态与燃烧程度 ΔH 比较').length).toBeGreaterThanOrEqual(2)
    fireEvent.click(screen.getByText('反应历程'))
    expect(screen.getByText(/催化双峰路径/)).toBeDefined()

    // 切换三视角：规范踩分（测试 step-5 关键词判分）与变式演练
    fireEvent.click(screen.getByText('规范踩分'))
    expect(screen.getByText(/步骤 5：带符号比较/)).toBeDefined()
    const step5Input = screen.getByPlaceholderText('请输入大小关系及核心原因关键词...')
    fireEvent.change(step5Input, { target: { value: '偏大，因为醋酸电离吸热' } })
    const submitBtns = screen.getAllByText('提交验证')
    fireEvent.click(submitBtns[submitBtns.length - 1])
    expect(screen.getByText('✓ 匹配踩分点')).toBeDefined()

    fireEvent.click(screen.getByText('变式演练'))
    expect(screen.getByText(/同素异形体稳定性、燃烧热基准与中和热测定误差/)).toBeDefined()

    // 在非图谱视角点击左屏控件，应自动回切图谱探究并从 0.0s 重播
    fireEvent.click(screen.getByText('盖斯叠加'))
    expect(screen.getByText('盖斯定律方程式线性叠加与能量循环')).toBeDefined()
    expect(screen.getByText('0.0s')).toBeDefined()
    expect(screen.getByRole('button', { name: '暂停' })).toBeDefined()

    // 回归：拖动时间轴到非零位置后，切换模式与规范专题必须强制从 0.0s 从头播放
    fireEvent.change(screen.getByLabelText('动画时间进度'), { target: { value: '4.5' } })
    expect(screen.getByText('4.5s')).toBeDefined()

    fireEvent.click(screen.getByText('微观键能'))
    expect(screen.getByText('0.0s')).toBeDefined()
    expect(screen.getByRole('button', { name: '暂停' })).toBeDefined()

    fireEvent.change(screen.getByLabelText('动画时间进度'), { target: { value: '5.2' } })
    expect(screen.getByText('5.2s')).toBeDefined()

    fireEvent.click(screen.getByText('热化学规范'))
    expect(screen.getByText('0.0s')).toBeDefined()
    expect(screen.getByRole('button', { name: '暂停' })).toBeDefined()

    fireEvent.change(screen.getByLabelText('动画时间进度'), { target: { value: '4.0' } })
    fireEvent.click(screen.getByText('同素异形体能量与稳定性'))
    expect(screen.getByText('0.0s')).toBeDefined()
    expect(screen.getByRole('button', { name: '暂停' })).toBeDefined()

    fireEvent.change(screen.getByLabelText('动画时间进度'), { target: { value: '3.5' } })
    fireEvent.click(screen.getByText('中和热测定与误差分析'))
    expect(screen.getByText('0.0s')).toBeDefined()
    expect(screen.getByRole('button', { name: '暂停' })).toBeDefined()

    // 燃烧热标准写法判别采用 param 模式，不显示空跑时间进度条
    fireEvent.click(screen.getByText('燃烧热标准写法判别'))
    expect(screen.queryByLabelText('动画时间进度')).toBeNull()

    // 点击左屏底部统一重置按钮，恢复默认模式与 0.0s
    fireEvent.click(screen.getByText('重置参数与时间轴'))
    expect(screen.getByText('盖斯定律方程式线性叠加与能量循环')).toBeDefined()
    expect(screen.getByText('0.0s')).toBeDefined()

    // 回归：在 0.0s 待合算状态拖动 k₁ 滑块，应立即跳到完成态显示 ΔH叠加 结果
    expect(screen.getByText(/待合算/)).toBeDefined()
    const k1Slider = screen.getByRole('slider', { name: /方程式 ① 叠加系数 k₁/ })
    fireEvent.change(k1Slider, { target: { value: '2' } })
    expect(screen.getByText(/ΔH叠加 =/)).toBeDefined()

    const fullText = getVisibleText(container)
    expect(fullText).not.toMatch(/ΔH_1|ΔH_2|ΔH_target|Q_吸|Q_放|E_反应物|E_生成物|k_i/)
    unmount()
  })

  it('四模式中屏与右屏全量渲染无裸下划线且吸热 ΔH 带 + 号', () => {
    const scenarios: HessLawParams[] = [
      { ...baseParams, mode: 'hess-overlay', hessGroupIndex: 1, k1: 0, k2: 1, k3: 2 },
      { ...baseParams, mode: 'bond-energy', bondMoleculeIndex: 2, bondSolveMode: 1 },
      { ...baseParams, mode: 'thermo-compare', thermoPresetIndex: 3, neutralizationCaseIndex: 1 },
      { ...baseParams, mode: 'energy-profile', energyProfileIndex: 1, hasCatalyst: 1 },
    ]

    for (const p of scenarios) {
      const { result } = renderHook(() => useHessLawChemistry(p))
      const { container, unmount } = render(
        <MemoryRouter>
          <HessLawCenterView params={p} chemistry={result.current} animTime={10} maxTime={12} />
          <HessLawRightPanel params={p} chemistry={result.current} />
        </MemoryRouter>,
      )
      const text = getVisibleText(container)
      expect(text).not.toMatch(/ΔH_1|ΔH_2|ΔH_target|Q_吸|Q_放|E_反应物|E_生成物|k_i|ΔH_键能/)
      if (p.mode === 'hess-overlay') {
        expect(text).toContain('+172.5')
      }
      if (p.mode === 'bond-energy') {
        expect(text).toContain('+180')
      }
      unmount()
    }
  })

  it('回归：金刚石正向键能不误标分子晶体，白磷保留忽略分子晶体升华热，吸热历程决速步为 TS1', () => {
    // 1. 金刚石正向求 ΔH（bondMoleculeIndex: 5, bondSolveMode: 0）
    const diamondParams: HessLawParams = {
      ...baseParams,
      mode: 'bond-energy',
      bondMoleculeIndex: 5,
      bondSolveMode: 0,
    }
    const { result: diamondChem } = renderHook(() => useHessLawChemistry(diamondParams))
    const { container: diamondContainer, unmount: unmountDiamond } = render(
      <MemoryRouter>
        <HessLawCenterView params={diamondParams} chemistry={diamondChem.current} animTime={8} maxTime={8} />
      </MemoryRouter>,
    )
    const diamondText = getVisibleText(diamondContainer)
    expect(diamondText).toContain('键能为平均值')
    expect(diamondText).not.toContain('分子晶体')
    unmountDiamond()

    // 2. 白磷正向求 ΔH（bondMoleculeIndex: 4, bondSolveMode: 0）
    const p4Params: HessLawParams = {
      ...baseParams,
      mode: 'bond-energy',
      bondMoleculeIndex: 4,
      bondSolveMode: 0,
    }
    const { result: p4Chem } = renderHook(() => useHessLawChemistry(p4Params))
    const { container: p4Container, unmount: unmountP4 } = render(
      <MemoryRouter>
        <HessLawCenterView params={p4Params} chemistry={p4Chem.current} animTime={8} maxTime={8} />
      </MemoryRouter>,
    )
    expect(getVisibleText(p4Container)).toContain('忽略分子晶体升华热')
    unmountP4()

    // 3. 吸热反应历程在 HessLawCanvas 下决速步阶段应为 TS1 而非 TS2
    const { container: canvasContainer, unmount: unmountCanvas } = render(
      <MemoryRouter>
        <HessLawCanvas />
      </MemoryRouter>,
    )
    fireEvent.click(screen.getByText('反应历程'))
    fireEvent.click(screen.getByText('吸热反应历程'))
    const canvasText = getVisibleText(canvasContainer)
    expect(canvasText).toContain('决速步 TS1')
    expect(canvasText).not.toContain('决速步 TS2')
    unmountCanvas()
  })
})
