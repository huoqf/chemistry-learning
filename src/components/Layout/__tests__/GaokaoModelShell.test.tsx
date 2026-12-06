import { describe, it, expect, vi, beforeAll } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import { GaokaoModelShell } from '../GaokaoModelShell'
import { getModelQuizData } from '@/data/quiz'

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  }
})

describe('GaokaoModelShell', () => {
  const quizData = getModelQuizData('model-electrochemical-twin')

  it('传入 playback 配置时，在 viewMode=0 下自动挂载 AnimationControls', () => {
    render(
      <MemoryRouter>
        <GaokaoModelShell
          modelId="model-electrochemical-twin"
          viewMode={0}
          onViewModeChange={vi.fn()}
          quizData={quizData}
          left={<div>LEFT</div>}
          center={<div>CENTER</div>}
          right={<div>RIGHT</div>}
          playback={{
            controlsMode: 'timed',
            isPlaying: true,
            speed: 1,
            time: 0,
            maxTime: 20,
            onPlayPause: vi.fn(),
            onReset: vi.fn(),
            onSpeedChange: vi.fn(),
            onTimeChange: vi.fn(),
          }}
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('CENTER')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '暂停' })).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeInTheDocument()
  })

  it('显式传 playback="none" 时不挂载 AnimationControls，且支持踩分/变式视角切换', () => {
    const { rerender } = render(
      <MemoryRouter>
        <GaokaoModelShell
          modelId="model-electrochemical-twin"
          viewMode={0}
          onViewModeChange={vi.fn()}
          quizData={quizData}
          left={<div>LEFT</div>}
          center={<div>STATIC_CENTER</div>}
          right={<div>RIGHT</div>}
          playback="none"
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('STATIC_CENTER')).toBeInTheDocument()
    expect(screen.queryByRole('slider', { name: '动画时间进度' })).not.toBeInTheDocument()

    rerender(
      <MemoryRouter>
        <GaokaoModelShell
          modelId="model-electrochemical-twin"
          viewMode={1}
          onViewModeChange={vi.fn()}
          quizData={quizData}
          left={<div>LEFT</div>}
          center={<div>STATIC_CENTER</div>}
          right={<div>RIGHT</div>}
          playback="none"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/第一步/)).toBeInTheDocument()

    rerender(
      <MemoryRouter>
        <GaokaoModelShell
          modelId="model-electrochemical-twin"
          viewMode={2}
          onViewModeChange={vi.fn()}
          quizData={quizData}
          left={<div>LEFT</div>}
          center={<div>STATIC_CENTER</div>}
          right={<div>RIGHT</div>}
          playback="none"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/母题高频考点变式演练/)).toBeInTheDocument()
  })
})
