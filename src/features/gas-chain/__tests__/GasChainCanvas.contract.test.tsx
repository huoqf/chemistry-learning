import { describe, it, expect, beforeAll, vi } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { GasChainCanvas } from '../GasChainCanvas'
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

describe('GasChainCanvas 播控合约测试', () => {
  it('接入 GaokaoModelShell + timed 四阶段播控，不含循环运行中，跨视角可自动回切', () => {
    assertGaokaoModelContract({
      element: <GasChainCanvas />,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByText('NH₃ 碱性防倒吸'))
      },
    })
    expect(screen.queryByText('循环运行中')).toBeNull()
    expect(screen.getByRole('group', { name: '化学过程阶段' })).toBeDefined()
    expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeDefined()
  })
})
