import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HessLawCenterView } from '../components/HessLawCenterView'
import { useHessLawChemistry } from '../hooks/useHessLawChemistry'
import type { HessLawParams } from '../types'

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

const Harness = ({
  params,
  animTime = 6,
  maxTime = 6,
}: {
  params: HessLawParams
  animTime?: number
  maxTime?: number
}) => {
  const chemistry = useHessLawChemistry(params)
  return (
    <MemoryRouter>
      <HessLawCenterView
        params={params}
        chemistry={chemistry}
        animTime={animTime}
        maxTime={maxTime}
      />
    </MemoryRouter>
  )
}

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

describe('HessLawCenterView 四大模式渲染冒烟测试', () => {
  it('在 hess-overlay 模式下 t=0 处于待合并初态，t=maxTime 渲染叠加完成态与能量循环阶梯', () => {
    const { rerender } = render(<Harness params={baseParams} animTime={0} maxTime={6} />)
    expect(screen.getByText('盖斯定律方程式线性叠加与能量循环')).toBeDefined()
    expect(screen.getByText('正在逐步合并')).toBeDefined()

    rerender(<Harness params={baseParams} animTime={6} maxTime={6} />)
    expect(screen.getByText(/已对齐目标反应/)).toBeDefined()
    expect(screen.getByText('盖斯能量循环阶梯')).toBeDefined()
  })

  it('在 bond-energy 模式下渲染微观断键与成键能级高程图并汇总全部断/成键总数', () => {
    const { rerender, container } = render(
      <Harness
        params={{ ...baseParams, mode: 'bond-energy', bondMoleculeIndex: 3 }}
        animTime={0}
        maxTime={8}
      />,
    )
    expect(screen.getByText(/微观断键与成键能量高程图/)).toBeDefined()
    expect(screen.getByText('总断键：0/3 mol')).toBeDefined()

    rerender(
      <Harness
        params={{ ...baseParams, mode: 'bond-energy', bondMoleculeIndex: 3 }}
        animTime={8}
        maxTime={8}
      />,
    )
    expect(screen.getByText('总成键：4/4 mol')).toBeDefined()
    expect(screen.getByText(/断键吸热 Q吸/)).toBeDefined()
    expect(screen.getByText(/成键放热 Q放/)).toBeDefined()

    // 回归：N₂ + O₂ = 2NO 断键阶段应绘制 N≡N 三键（3 条键线）
    rerender(
      <Harness
        params={{ ...baseParams, mode: 'bond-energy', bondMoleculeIndex: 2 }}
        animTime={1}
        maxTime={8}
      />,
    )
    const bondLines = container.querySelectorAll(
      'g[transform="translate(296, 108)"] g[transform="translate(104, 78)"] line',
    )
    expect(bondLines.length).toBe(3)
  })

  it('在 thermo-compare 模式下渲染聚集态、同素异形体及中和热对比（含 t=0 重置态可见性）', () => {
    const { rerender, container } = render(
      <Harness params={{ ...baseParams, mode: 'thermo-compare', thermoPresetIndex: 0 }} />,
    )
    expect(screen.getByText('聚集态与燃烧程度 ΔH 比较')).toBeDefined()

    rerender(
      <Harness params={{ ...baseParams, mode: 'thermo-compare', thermoPresetIndex: 3 }} />,
    )
    expect(screen.getByText('中和热测定与误差分析')).toBeDefined()
    expect(screen.getByText(/简易中和热量热计/)).toBeDefined()

    // 验证 t=0 时 4 根虚线对比柱轮廓高度依然 > 50（不会归零消失）
    rerender(
      <Harness params={{ ...baseParams, mode: 'thermo-compare', thermoPresetIndex: 3 }} animTime={0} />,
    )
    const outlineBars = container.querySelectorAll('rect[stroke-dasharray="4 3"]')
    expect(outlineBars.length).toBe(4)
    outlineBars.forEach((bar) => {
      expect(Number(bar.getAttribute('height'))).toBeGreaterThan(50)
    })
  })

  it('在 energy-profile 模式下使用 BaseChart 渲染无催化与催化双峰历程', () => {
    const { container } = render(
      <Harness params={{ ...baseParams, mode: 'energy-profile', hasCatalyst: 1 }} />,
    )
    expect(container.querySelector('svg')).not.toBeNull()
    expect(screen.getByText(/催化双峰路径/)).toBeDefined()
    expect(screen.getAllByText(/决速步/).length).toBeGreaterThanOrEqual(1)
  })
})
