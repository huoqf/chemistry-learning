import { createElement, type ReactElement } from 'react'
import { expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { render, screen, fireEvent } from '@testing-library/react'

const FORBIDDEN_WARN_PATTERNS = [
  'useSceneScale',
  '[BaseChart]',
  'is unrecognized in this browser',
  'unique "key" prop',
]

export interface GaokaoModelContractOptions {
  /** 待测试的母题组件元素（通常为 `<XxxCanvas />`） */
  element: ReactElement
  /** 期望页面至少渲染的开关数量（可选） */
  expectedSwitchCount?: number
  /** 切至「规范踩分」后触发的左屏交互（用于验证自动回切探究视图） */
  triggerLeftPanelAction?: () => void
  /** 自定义断言「探究视图已恢复可见」；默认断言 `role="slider"` 存在 */
  expectExploreVisible?: () => void
  /** 自定义断言「已离开探究视图」；默认断言 `role="slider"` 不存在 */
  expectExploreHidden?: () => void
  /** 是否在渲染前包裹 MemoryRouter（默认 true） */
  wrapRouter?: boolean
}

/**
 * 高考母题通用合约断言工具：
 * 1) 拦截 console.warn / console.error，禁止 useSceneScale / BaseChart / React DOM/key 告警
 * 2) 校验底栏播控“重置”与“从头重播”按钮总数 <= 1
 * 3) 校验所有 role="switch" 均有非空 aria-label
 * 4) 校验不包含原生 <input type="checkbox">
 * 5) 若传入 triggerLeftPanelAction，验证切至「规范踩分」后点击左屏控件自动回切探究视图
 */
export function assertGaokaoModelContract(options: GaokaoModelContractOptions) {
  const {
    element,
    expectedSwitchCount,
    triggerLeftPanelAction,
    expectExploreVisible,
    expectExploreHidden,
    wrapRouter = true,
  } = options

  const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

  try {
    const view = wrapRouter
      ? render(createElement(MemoryRouter, null, element))
      : render(element)

    // 1. 播控栏唯一性
    const resetReplayButtons = view.container.querySelectorAll(
      'button[aria-label="重置"], button[aria-label="从头重播"]',
    )
    expect(
      resetReplayButtons.length,
      `播控栏同时存在 ${resetReplayButtons.length} 个重置/重播按钮`,
    ).toBeLessThanOrEqual(1)

    // 2. 所有 switch 必须有非空无障碍名称
    const switches = view.container.querySelectorAll('[role="switch"]')
    if (expectedSwitchCount !== undefined) {
      expect(switches.length, `期望 ${expectedSwitchCount} 个开关`).toBe(expectedSwitchCount)
    }
    switches.forEach((sw, idx) => {
      const ariaLabel = (sw.getAttribute('aria-label') ?? '').trim()
      expect(ariaLabel.length, `第 ${idx + 1} 个 role="switch" 缺少 aria-label`).toBeGreaterThan(0)
    })

    // 3. 禁止原生 checkbox
    const rawCheckboxes = view.container.querySelectorAll('input[type="checkbox"]')
    expect(rawCheckboxes.length, '禁止使用原生 <input type="checkbox">，请使用 ToggleSwitch').toBe(0)

    // 4. 跨视角点击左屏自动回切探究视图
    if (triggerLeftPanelAction) {
      fireEvent.click(screen.getByRole('button', { name: /规范踩分/ }))
      if (expectExploreHidden) {
        expectExploreHidden()
      } else {
        expect(screen.queryByRole('slider', { name: '动画时间进度' })).toBeNull()
      }

      triggerLeftPanelAction()
      if (expectExploreVisible) {
        expectExploreVisible()
      } else {
        expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeInTheDocument()
      }
    }

    // 5. 严禁出现关键运行时警告
    const allLogs = [...warnSpy.mock.calls, ...errorSpy.mock.calls]
    const badLogs = allLogs.filter((args) => {
      const msg = args.map((a) => String(a)).join(' ')
      return FORBIDDEN_WARN_PATTERNS.some((pat) => msg.includes(pat))
    })
    expect(
      badLogs,
      `检测到违规控制台告警:\n${badLogs.map((a) => a.join(' ')).join('\n')}`,
    ).toEqual([])

    return view
  } finally {
    warnSpy.mockRestore()
    errorSpy.mockRestore()
  }
}
