import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EnergyProfileChart } from '../components/EnergyProfileChart'
import type { EnergyProfilePoint, StepBarrierInfo } from '../types'

describe('EnergyProfileChart 反应势能面与微粒推进动画测试', () => {
  const multiStepPoints: EnergyProfilePoint[] = [
    { x: 10, y: 100, label: '反应物' },
    { x: 30, y: 135, label: 'TS1', isTS: true, stepIndex: 1, stepEa: 35 },
    { x: 48, y: 112, label: '中间体' },
    { x: 68, y: 168, label: 'TS2', isTS: true, stepIndex: 2, stepEa: 56, isRDS: true },
    { x: 90, y: 60, label: '产物' },
  ]

  const stepBarriers: StepBarrierInfo[] = [
    { stepIndex: 1, fromLabel: '反应物', toLabel: 'TS1', fromY: 100, toY: 135, ea: 35, isRDS: false },
    { stepIndex: 2, fromLabel: '中间体', toLabel: 'TS2', fromY: 112, toY: 168, ea: 56, isRDS: true },
  ]

  it('1. 多步催化模式在不同 animPhase (0/0.5/0.75/1.0) 下均正常渲染单微粒及全部有效坐标且无手写 SVG marker', () => {
    for (const phase of [0, 0.5, 0.75, 1.0]) {
      const { container, unmount } = render(
        <EnergyProfileChart
          tsPoints={multiStepPoints}
          eaForward={68}
          eaReverse={108}
          deltaH={-40}
          catalyst="catalyst-b"
          stepBarriers={stepBarriers}
          rdsIndex={2}
          animPhase={phase}
        />,
      )

      expect(screen.getByText('TS2')).toBeDefined()
      expect(screen.getByText('ΔEa2 = 56 (决速步)')).toBeDefined()
      expect(container.querySelectorAll('marker').length).toBe(0)

      const circles = Array.from(container.querySelectorAll('circle'))
      // 5 个势能节点 + 1 个单微粒外光晕 + 1 个单微粒主体 = 7
      expect(circles.length).toBe(7)
      circles.forEach((circle) => {
        const cx = Number(circle.getAttribute('cx'))
        const cy = Number(circle.getAttribute('cy'))
        expect(Number.isFinite(cx)).toBe(true)
        expect(Number.isFinite(cy)).toBe(true)
      })
      unmount()
    }
  })

  it('2. 放热与吸热 ΔH 方向箭头垂直指向产物能级，正值 ΔH 显式显示 + 号', () => {
    const parseDeltaPolygonTipY = (container: HTMLElement) => {
      const polygons = Array.from(container.querySelectorAll('polygon'))
      expect(polygons.length).toBe(3)
      const deltaPoly = polygons[2]
      const pts = (deltaPoly.getAttribute('points') ?? '')
        .trim()
        .split(/\s+/)
        .map((pair) => pair.split(',').map(Number))
      return { tipY: pts[0][1], baseY: pts[1][1] }
    }

    const { container: exoContainer, unmount: unmountExo } = render(
      <EnergyProfileChart
        tsPoints={[
          { x: 10, y: 100, label: '反应物' },
          { x: 50, y: 140, label: 'TS', isTS: true, isRDS: true },
          { x: 90, y: 42.8, label: '产物' },
        ]}
        eaForward={40}
        eaReverse={97.2}
        deltaH={-57.2}
        catalyst="none"
      />,
    )
    const exoTip = parseDeltaPolygonTipY(exoContainer)
    expect(exoTip.tipY).toBeGreaterThan(exoTip.baseY) // SVG Y 向下，放热箭头朝下
    expect(screen.getByText('ΔH = -57.2 kJ/mol')).toBeDefined()
    unmountExo()

    const { container: endoContainer, unmount: unmountEndo } = render(
      <EnergyProfileChart
        tsPoints={[
          { x: 10, y: 100, label: '反应物' },
          { x: 50, y: 310, label: 'TS', isTS: true, isRDS: true },
          { x: 90, y: 272.5, label: '产物' },
        ]}
        eaForward={210}
        eaReverse={37.5}
        deltaH={172.5}
        catalyst="none"
      />,
    )
    const endoTip = parseDeltaPolygonTipY(endoContainer)
    expect(endoTip.tipY).toBeLessThan(endoTip.baseY) // SVG Y 向下，吸热箭头朝上
    expect(screen.getByText('ΔH = +172.5 kJ/mol')).toBeDefined()
    unmountEndo()
  })

  it('3. 启用催化剂并传入 baseEaForward 时，同图叠加“无催化路径”虚线对照曲线', () => {
    const { container } = render(
      <EnergyProfileChart
        tsPoints={[
          { x: 10, y: 100, label: '反应物' },
          { x: 50, y: 126, label: 'TS', isTS: true, isRDS: true },
          { x: 90, y: 42.8, label: '产物' },
        ]}
        eaForward={26}
        eaReverse={83.2}
        deltaH={-57.2}
        catalyst="catalyst-a"
        baseEaForward={40}
      />,
    )
    expect(screen.getByText('无催化路径 (Ea=40)')).toBeDefined()
    const paths = Array.from(container.querySelectorAll('path'))
    expect(paths.length).toBe(2)
  })

  it('4. 小 |ΔH| 体系 (如 HI 合成 ΔH=-9.5) 将 ΔH 标签左翻置于下方，避免与产物标签碰撞', () => {
    render(
      <EnergyProfileChart
        tsPoints={[
          { x: 10, y: 100, label: '反应物' },
          { x: 50, y: 265, label: 'TS', isTS: true, isRDS: true },
          { x: 90, y: 90.5, label: '产物' },
        ]}
        eaForward={165}
        eaReverse={174.5}
        deltaH={-9.5}
        catalyst="none"
      />,
    )
    const deltaText = screen.getByText('ΔH = -9.5 kJ/mol')
    const prodText = screen.getByText('产物')
    expect(deltaText.getAttribute('text-anchor')).toBe('end')
    expect(Number(deltaText.getAttribute('y'))).toBeGreaterThan(Number(prodText.getAttribute('y')))
  })
})
