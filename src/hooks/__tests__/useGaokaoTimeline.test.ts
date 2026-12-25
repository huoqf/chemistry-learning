import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useGaokaoTimeline, buildGaokaoPlayback } from '../useGaokaoTimeline'

describe('useGaokaoTimeline', () => {
  it('默认从 t=0 自动播放，且首帧 isWorking=true 防止断电闪烁', () => {
    const { result } = renderHook(() => useGaokaoTimeline({ maxTime: 20 }))
    expect(result.current.animTime).toBe(0)
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.isWorking).toBe(true)
    expect(result.current.speed).toBe(1)
  })

  it('handleReset 归零并暂停，isWorking 变为 false', () => {
    const { result } = renderHook(() => useGaokaoTimeline({ maxTime: 20 }))
    act(() => {
      result.current.handleTimeChange(8)
    })
    expect(result.current.animTime).toBe(8)

    act(() => {
      result.current.handleReset()
    })
    expect(result.current.animTime).toBe(0)
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.isWorking).toBe(false)
  })

  it('restartFromZero 归零并立即开始播放；resetAllPlayback 同时重置倍速为 1', () => {
    const { result } = renderHook(() => useGaokaoTimeline({ maxTime: 20 }))
    act(() => {
      result.current.setSpeed(2)
      result.current.handleTimeChange(15)
      result.current.handlePlayPause()
    })
    expect(result.current.isPlaying).toBe(false)

    act(() => {
      result.current.restartFromZero()
    })
    expect(result.current.animTime).toBe(0)
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.speed).toBe(2)

    act(() => {
      result.current.handleTimeChange(10)
      result.current.resetAllPlayback()
    })
    expect(result.current.animTime).toBe(0)
    expect(result.current.speed).toBe(1)
    expect(result.current.isPlaying).toBe(true)
  })

  it('handleTimeChange 正确钳位到 [0, maxTime]，到达终点后再点播放自动从 0 重播', () => {
    const { result } = renderHook(() => useGaokaoTimeline({ maxTime: 20 }))
    act(() => {
      result.current.handleTimeChange(-5)
    })
    expect(result.current.animTime).toBe(0)

    act(() => {
      result.current.handleTimeChange(30)
    })
    expect(result.current.animTime).toBe(20)

    act(() => {
      result.current.handlePlayPause()
    })
    expect(result.current.isPlaying).toBe(false)

    act(() => {
      result.current.handlePlayPause()
    })
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.animTime).toBe(0)
  })

  it('resetKey 变化时即使此前已暂停在终点也会自动归零并从头播放', () => {
    const { result, rerender } = renderHook(
      ({ resetKey }) => useGaokaoTimeline({ maxTime: 10, resetKey }),
      { initialProps: { resetKey: 'mode-a' } },
    )

    act(() => {
      result.current.handleTimeChange(10)
      result.current.handlePlayPause()
    })
    expect(result.current.animTime).toBe(10)
    expect(result.current.isPlaying).toBe(false)

    rerender({ resetKey: 'mode-b' })
    expect(result.current.animTime).toBe(0)
    expect(result.current.isPlaying).toBe(true)
  })

  it('buildGaokaoPlayback 标准映射 timeline 并确保 reset/replay 语义互斥', () => {
    const { result } = renderHook(() => useGaokaoTimeline({ maxTime: 12 }))
    const stages = [{ label: '阶段一', time: 0 }, { label: '阶段二', time: 6 }]

    const resetCfg = buildGaokaoPlayback(result.current, { stages, progressText: '1 / 2' })
    expect(resetCfg.controlsMode).toBe('timed')
    expect(resetCfg.showStepButtons).toBe(true)
    expect(resetCfg.onReplay).toBeUndefined()
    expect(resetCfg.progressText).toBe('1 / 2')

    const replayCfg = buildGaokaoPlayback(result.current, { resetAction: 'replay' })
    expect(replayCfg.showStepButtons).toBe(false)
    expect(replayCfg.onReplay).toBe(result.current.restartFromZero)
  })
})
