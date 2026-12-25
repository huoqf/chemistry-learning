import { describe, it, expect, beforeAll, vi } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { IndustrialFlowCanvas } from '../IndustrialFlowCanvas'
import { assertGaokaoModelContract } from '@/test/gaokaoModelContract'

vi.mock('@/utils/useBreakpoint', () => ({
  useBreakpoint: () => 'standard',
}))

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

describe('IndustrialFlowCanvas 播控合约测试', () => {
  it('接入 GaokaoModelShell + timed 四工序播控，保留解题指引按钮，跨视角可自动回切', () => {
    assertGaokaoModelContract({
      element: <IndustrialFlowCanvas />,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByText('1. 还原酸浸槽'))
      },
    })
    expect(screen.queryByText('循环运行中')).toBeNull()
    expect(screen.getByRole('group', { name: '化学过程阶段' })).toBeDefined()
    expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeDefined()
    expect(screen.getByText('解题指引与用法')).toBeDefined()
    // 默认停在工序③（调 pH 除杂），且不自动播放抢切用户工序
    expect(screen.getByRole('button', { name: '播放' })).toBeDefined()
    expect(screen.getAllByText(/调pH除杂|调 pH 沉淀槽/).length).toBeGreaterThanOrEqual(1)
  })
})
