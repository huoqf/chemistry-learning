import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useViewport } from '../useViewport'
import { SVG_TEXT_ROLE, SVG_FONT_BOUNDS } from '@/theme'
import type { CanvasSize } from '../useCanvasSize'

function makeCanvasSize(overrides?: Partial<CanvasSize>): CanvasSize {
  return {
    width: 840,
    height: 650,
    scale: 1,
    rawScale: 1,
    px: (v: number) => v,
    font: (v: number) => v,
    ...overrides,
  }
}

function makeScaledCanvas(width: number, height: number, designW = 840, designH = 650): CanvasSize {
  const rawScale = Math.min(width / designW, height / designH)
  return {
    width,
    height,
    scale: rawScale,
    rawScale,
    px: (v) => v * rawScale,
    font: (v) => Math.min(16, Math.max(7, v * rawScale)),
  }
}

describe('useViewport', () => {
  it('无 overlay 时可视区域 = 容器区域', () => {
    const canvas = makeCanvasSize({ width: 800, height: 600 })
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current
    expect(vp.visibleX).toBe(0)
    expect(vp.visibleY).toBe(0)
    expect(vp.visibleW).toBe(800)
    expect(vp.visibleH).toBe(600)
  })

  it('contain 缩放：宽容器 letterbox', () => {
    // 容器 900x600, 设计 840x650 → scale = min(900/840, 600/650) ≈ 0.923
    const canvas = makeCanvasSize({ width: 900, height: 600, scale: 0.923, rawScale: 0.923 })
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current
    expect(vp.scale).toBeCloseTo(0.923, 2)
    // tx > 0 因为 letterbox
    expect(vp.tx).toBeGreaterThan(0)
  })

  it('contain 缩放：高容器 pillarbox', () => {
    // 容器 800x700, 设计 840x650 → scale = min(800/840, 700/650) ≈ 0.952
    const canvas = makeCanvasSize({ width: 800, height: 700, scale: 0.952, rawScale: 0.952 })
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current
    expect(vp.scale).toBeCloseTo(0.952, 2)
    // ty > 0 因为 pillarbox
    expect(vp.ty).toBeGreaterThan(0)
  })

  it('overlay 扣除后可视区域缩小', () => {
    const canvas = makeCanvasSize({ width: 1000, height: 650 })
    const { result } = renderHook(() =>
      useViewport(canvas, {
        designWidth: 840,
        designHeight: 650,
        overlayRight: 200,
      }),
    )
    const vp = result.current
    expect(vp.visibleW).toBe(800) // 1000 - 200
    expect(vp.visibleH).toBe(650)
  })

  it('designVisibleW/H = visibleW/H / scale', () => {
    const canvas = makeCanvasSize({ width: 800, height: 600, scale: 0.923, rawScale: 0.923 })
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current
    expect(vp.designVisibleW).toBeCloseTo(vp.visibleW / vp.scale, 5)
    expect(vp.designVisibleH).toBeCloseTo(vp.visibleH / vp.scale, 5)
  })

  it('transform 字符串格式正确', () => {
    const canvas = makeCanvasSize({ width: 840, height: 650 })
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current
    expect(vp.transform).toMatch(/^translate\([\d.]+ [\d.]+\) scale\([\d.]+\)$/)
  })

  it('presetCompensation 影响 scale 和 transform', () => {
    const canvas = makeCanvasSize({ width: 840, height: 650, scale: 1.2, rawScale: 1.0 })
    const { result } = renderHook(() =>
      useViewport(canvas, {
        designWidth: 840,
        designHeight: 650,
        presetCompensation: 1.2,
      }),
    )
    const vp = result.current
    expect(vp.scale).toBeCloseTo(1.2, 5)
  })
})

describe('useViewport designFont / svgFont（保序等效缩放，消除 scale² 二次缩水与压平）', () => {
  it.each([
    { w: 420, h: 325, label: 'scale=0.5 窄屏' },
    { w: 588, h: 455, label: 'scale=0.7 1366 笔记本三栏' },
    { w: 840, h: 650, label: 'scale=1.0 标准设计稿' },
    { w: 1050, h: 812.5, label: 'scale=1.25 高分宽屏' },
    { w: 2301.6, h: 1781, label: 'scale=2.74 3K 大屏 100%' },
  ])('$label 下屏幕字号落在 SVG_FONT_BOUNDS 内且严格保序', ({ w, h }) => {
    const canvas = makeScaledCanvas(w, h)
    const { result } = renderHook(() =>
      useViewport(canvas, { designWidth: 840, designHeight: 650 }),
    )
    const vp = result.current

    const captionPx = vp.svgFont('caption') * vp.scale
    const labelPx = vp.svgFont('label') * vp.scale
    const subtitlePx = vp.svgFont('subtitle') * vp.scale
    const titlePx = vp.svgFont('title') * vp.scale

    // 均严格落在共享边界内
    expect(captionPx).toBeGreaterThanOrEqual(SVG_FONT_BOUNDS.minScreenPx - 0.05)
    expect(titlePx).toBeLessThanOrEqual(SVG_FONT_BOUNDS.maxScreenPx + 0.05)

    // 任意缩放倍率下保持严格层级顺序，不压平成同一字号
    expect(captionPx).toBeLessThan(labelPx)
    expect(labelPx).toBeLessThan(subtitlePx)
    expect(subtitlePx).toBeLessThan(titlePx)

    // 1.0 倍下 svgFont 精确等于 SVG_TEXT_ROLE 定义值
    if (Math.abs(vp.scale - 1) < 0.01) {
      expect(vp.svgFont('title')).toBeCloseTo(SVG_TEXT_ROLE.title, 1)
      expect(vp.svgFont('label')).toBeCloseTo(SVG_TEXT_ROLE.label, 1)
      expect(vp.svgFont('caption')).toBeCloseTo(SVG_TEXT_ROLE.caption, 1)
    }

    // 1.25 倍下 title(19) 屏幕实际像素 ≈ 23.75px（不被削平在 16px）
    if (Math.abs(vp.scale - 1.25) < 0.01) {
      expect(titlePx).toBeCloseTo(19 * 1.25, 1)
    }
  })
})
