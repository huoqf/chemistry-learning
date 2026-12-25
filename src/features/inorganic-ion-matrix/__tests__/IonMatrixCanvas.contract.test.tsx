import { describe, it, expect, beforeAll, vi } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { IonMatrixCanvas } from '../IonMatrixCanvas'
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

describe('IonMatrixCanvas 播控合约测试', () => {
  it('接入 GaokaoModelShell + timed 三阶段播控，不含循环运行中，跨视角可自动回切', () => {
    assertGaokaoModelContract({
      element: <IonMatrixCanvas />,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByText('烧杯模拟'))
      },
    })
    expect(screen.queryByText('循环运行中')).toBeNull()
    expect(screen.getByRole('group', { name: '化学过程阶段' })).toBeDefined()
    expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeDefined()
  })

  it('单离子检验点击滴管按钮后推进至下一阶段并启动单步播放', () => {
    const view = assertGaokaoModelContract({
      element: <IonMatrixCanvas />,
    })
    const slider = view.getByRole('slider', { name: '动画时间进度' }) as HTMLInputElement
    expect(Number(slider.value)).toBe(0)
    fireEvent.click(view.getAllByRole('button', { name: '滴加少量试剂' })[0])
    expect(Number((view.getByRole('slider', { name: '动画时间进度' }) as HTMLInputElement).value)).toBeGreaterThanOrEqual(3)
  })
})
