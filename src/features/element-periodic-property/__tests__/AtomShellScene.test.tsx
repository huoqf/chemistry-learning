import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AtomShellScene } from '../components/AtomShellScene'
import { getElectronAngle } from '../hooks/periodicAnimationStages'
import { ElementPeriodicPropertyCanvas } from '../ElementPeriodicPropertyCanvas'
import { PERIODIC_ELEMENTS } from '../data/periodicData'

let originalResizeObserver: typeof globalThis.ResizeObserver | undefined

beforeAll(() => {
  originalResizeObserver = globalThis.ResizeObserver
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  }
})

afterAll(() => {
  if (originalResizeObserver === undefined) {
    delete (globalThis as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver
  } else {
    globalThis.ResizeObserver = originalResizeObserver
  }
})

describe('AtomShellScene 与母题八页面渲染守门测试', () => {
  it('在基态、激发态与离子态下均能渲染完整能层且无 NaN 坐标', () => {
    const carbon = PERIODIC_ELEMENTS[6]
    const { container, rerender } = render(
      <svg>
        <AtomShellScene
          element={carbon}
          stateType="ground"
          shellLayers={[2, 4]}
          orbitPhase={0}
          font={(s) => s}
        />
      </svg>,
    )

    expect(screen.getByText('C (碳)')).toBeDefined()
    expect(screen.getByText(/电子按电子云概率分布，无固定轨道/)).toBeDefined()

    // 跨层激发态
    rerender(
      <svg>
        <AtomShellScene
          element={carbon}
          stateType="excited"
          excitationShell={2}
          excitationTargetShell={3}
          excitationTransitionLabel="2p→3s"
          shellLayers={[2, 3, 1]}
          orbitPhase={1.25}
          font={(s) => s}
        />
      </svg>,
    )

    expect(screen.getByText('受激价电子')).toBeDefined()
    expect(screen.getByText(/激发态（2p→3s）/)).toBeDefined()

    // 阳离子态（Fe³⁺ 失去 4s²）
    const iron = PERIODIC_ELEMENTS[26]
    rerender(
      <svg>
        <AtomShellScene
          element={iron}
          stateType="ion"
          activeIon={{ charge: 3, symbol: 'Fe³⁺', name: '铁离子', note: '价层为 3d⁵ 半充满稳态' }}
          shellLayers={[2, 8, 13]}
          orbitPhase={0.5}
          font={(s) => s}
        />
      </svg>,
    )
    expect(screen.getByText('Fe³⁺ (铁)')).toBeDefined()
    expect(screen.getByText(/N\(n=4\): 0e⁻ \(已失去\)/)).toBeDefined()

    const circles = Array.from(container.querySelectorAll('circle'))
    expect(circles.length).toBeGreaterThan(6)
    circles.forEach((circle) => {
      const cx = circle.getAttribute('cx')
      const cy = circle.getAttribute('cy')
      if (cx !== null) expect(Number.isFinite(Number(cx))).toBe(true)
      if (cy !== null) expect(Number.isFinite(Number(cy))).toBe(true)
    })

    // 确认字号清晰度：AtomShellScene 所有文字均 >= 11
    const texts = Array.from(container.querySelectorAll('text'))
    expect(texts.length).toBeGreaterThan(3)
    texts.forEach((t) => {
      const fs = Number(t.getAttribute('font-size'))
      expect(fs).toBeGreaterThanOrEqual(11)
    })

    // 确认基态碳 (2层) 满幅构图：存在 >= 150 半径的 L 层圆环
    rerender(
      <svg>
        <AtomShellScene
          element={carbon}
          stateType="ground"
          shellLayers={[2, 4]}
          font={(s) => s}
        />
      </svg>,
    )
    const radii = Array.from(container.querySelectorAll('circle'))
      .map((c) => Number(c.getAttribute('r')))
      .filter((r) => Number.isFinite(r) && r > 100 && r < 180)
    expect(Math.max(...radii)).toBeGreaterThanOrEqual(150)

    // 电子排布角度永不落在正上方 12 点钟 (-π/2)，避免压盖能层标签
    for (const count of [1, 2, 4, 6, 8, 18]) {
      for (let i = 0; i < count; i++) {
        const ang = getElectronAngle(i, count)
        expect(Math.abs(Math.cos(ang))).toBeGreaterThan(0.05)
      }
    }
  })

  it('母题八主页面默认渲染符合三屏规范：无挤压网格、含教学提示、右屏模式强绑定且无 .00 整数后缀', () => {
    const { container } = render(
      <MemoryRouter>
        <ElementPeriodicPropertyCanvas />
      </MemoryRouter>,
    )
    const text = container.textContent ?? ''

    expect(text).toContain('洪特规则')
    expect(text).toContain('1s² 2s² 2p²')
    expect(text).toContain('教学思考与探究提示')
    expect(text).not.toContain('参数设置')
    expect(text).not.toContain('最大逐级倍率')
    expect(text).not.toContain('2.00')
    expect(text).not.toContain('1086.00')
    expect(text).not.toContain('I_n')
    expect(text).not.toContain('10E')

    // 左屏 SegmentedControl 不得出现 4/5 列挤压
    const radioGroups = Array.from(container.querySelectorAll('[role="radiogroup"]'))
    radioGroups.forEach((rg) => {
      expect(rg.className).not.toContain('grid-cols-5')
      expect(rg.className).not.toContain('grid-cols-4')
    })

    // 切换第 4 周期分栏，19~36 号全元素（含 Ga/Ge/As/Se/Br/Kr）全部一键可见并可点击
    fireEvent.click(screen.getByRole('radio', { name: '第 4 周期' }))
    for (const sym of ['Ga', 'Ge', 'As', 'Se', 'Br', 'Kr']) {
      expect(screen.getByRole('button', { name: sym })).toBeDefined()
    }
    fireEvent.click(screen.getByRole('button', { name: 'As' }))
    expect(container.textContent).toContain('Z = 33 · As (砷)')

    // 切到电离能与电负性模式：隐藏播控条，自动同步至第 4 周期 (Zn~Kr) 并保留 As (Z=33)
    fireEvent.click(screen.getByRole('radio', { name: '电离能与电负性' }))
    expect(screen.queryByRole('button', { name: '从头重播' })).toBeNull()
    expect(container.textContent).toContain('第 4 周期 (Zn~Kr)')
    expect(container.textContent).toContain('Z = 33')

    // 手动切回第 2 周期按钮：正向验证图谱切换为第 2 周期
    fireEvent.click(screen.getByRole('radio', { name: '第 2 周期' }))
    expect(container.textContent).toContain('第 2 周期 第一电离能')

    // 切回逐级电离能模式：恢复播控条与重播按钮
    fireEvent.click(screen.getByRole('radio', { name: '逐级电离能突跃' }))
    expect(screen.getByRole('button', { name: '从头重播' })).toBeDefined()
    expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeDefined()
  })
})
