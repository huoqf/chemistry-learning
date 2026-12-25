import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AnimationControls, type AnimationStage } from '../AnimationControls'

const SAMPLE_STAGES: AnimationStage[] = [
  { label: '1. 常温平衡', time: 0, hint: '初始呈红棕色平衡态' },
  { label: '2. 压缩加压', time: 3, hint: '体积骤减，颜色瞬间变深' },
  { label: '3. 平衡右移', time: 6, hint: '颜色略变浅，但仍比初态深' },
]

describe('AnimationControls 化学分阶段播放控制测试', () => {
  it('在无 stages 时保持基础 timed 控制条向后兼容', () => {
    const onPlayPause = vi.fn()
    const onReset = vi.fn()
    render(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={2.5}
        maxTime={10}
        onPlayPause={onPlayPause}
        onReset={onReset}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: '播放' }))
    expect(onPlayPause).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: '重置' }))
    expect(onReset).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('group', { name: '化学过程阶段' })).toBeNull()
  })

  it('在传入 stages 时渲染化学阶段胶囊、提示文本与上下阶段步进按钮', () => {
    const onTimeChange = vi.fn()
    render(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={3.2}
        maxTime={9}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={onTimeChange}
        controlsMode="timed"
        stages={SAMPLE_STAGES}
      />,
    )

    expect(screen.getByText('体积骤减，颜色瞬间变深')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '3. 平衡右移' }))
    expect(onTimeChange).toHaveBeenCalledWith(6)

    fireEvent.click(screen.getByRole('button', { name: '上一阶段' }))
    expect(onTimeChange).toHaveBeenCalledWith(0)

    fireEvent.click(screen.getByRole('button', { name: '下一阶段' }))
    expect(onTimeChange).toHaveBeenCalledWith(6)
  })

  it('equilibriumReached 为 true 时显示已达平衡徽章', () => {
    render(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={9}
        maxTime={9}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
        equilibriumReached={true}
      />,
    )

    expect(screen.getByText('已达平衡')).toBeInTheDocument()
  })

  it('param 模式返回 null，loop 与 pause-only 模式正常工作', () => {
    const { container, rerender } = render(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={0}
        maxTime={10}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="param"
      />,
    )
    expect(container.firstChild).toBeNull()

    rerender(
      <AnimationControls
        isPlaying={true}
        speed={1}
        time={1}
        maxTime={10}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="loop"
      />,
    )
    expect(screen.getByText('循环运行中')).toBeInTheDocument()
  })

  it('进度条与滑块圆点不使用 transition-all 避免播放滞后，且越界时间能正确钳制', () => {
    const { container, rerender } = render(
      <AnimationControls
        isPlaying={true}
        speed={1}
        time={12}
        maxTime={8}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
      />,
    )

    const slider = screen.getByLabelText('动画时间进度') as HTMLInputElement
    expect(slider.value).toBe('8')
    expect(screen.getAllByText('8.0s')).toHaveLength(2)

    const fillBar = container.querySelector('div[style*="width: 100%"]') as HTMLElement
    expect(fillBar).not.toBeNull()
    expect(fillBar.className).not.toContain('transition-all')

    const thumb = container.querySelector('div[style*="calc(100% - 8px)"]') as HTMLElement
    expect(thumb).not.toBeNull()
    expect(thumb.className).not.toContain('transition-all')

    rerender(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={-1}
        maxTime={8}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
      />,
    )
    expect(slider.value).toBe('0')
    expect(screen.getByText('0.0s')).toBeInTheDocument()
    expect(container.querySelector('div[style*="width: 0%"]')).not.toBeNull()
  })

  it('可选 onReplay 与 progressText 生效且不影响未传时的默认展示', () => {
    const onReplay = vi.fn()
    const { rerender } = render(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={3}
        maxTime={6}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
      />,
    )

    expect(screen.queryByRole('button', { name: '从头重播' })).toBeNull()
    expect(screen.getByText('6.0s')).toBeInTheDocument()

    rerender(
      <AnimationControls
        isPlaying={false}
        speed={1}
        time={3}
        maxTime={6}
        onPlayPause={vi.fn()}
        onReset={vi.fn()}
        onSpeedChange={vi.fn()}
        onTimeChange={vi.fn()}
        controlsMode="timed"
        onReplay={onReplay}
        progressText="已填充 12 / 24 e⁻"
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: '从头重播' }))
    expect(onReplay).toHaveBeenCalledTimes(1)
    // 互斥防呆：传入 onReplay 时不再同时渲染独立的“重置”图标按钮
    expect(screen.queryByRole('button', { name: '重置' })).toBeNull()
    expect(screen.getByText('已填充 12 / 24 e⁻')).toBeInTheDocument()
  })
})
