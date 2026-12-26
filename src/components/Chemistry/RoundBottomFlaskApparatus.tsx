import { useId } from 'react'
import { SCENE_COLORS, withAlpha, STROKE, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { computeRoundBottomFlaskGeometry } from './geometry/apparatusGeometry'

export interface RoundBottomFlaskApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（设计单位，默认 90） */
  width?: number
  /** 器材高度（设计单位，默认 140） */
  height?: number
  /** 内部液体填充比例 0~1 */
  fillLevel?: number
  /** 内部液体颜色 */
  fillColor?: string
  /** 是否加橡皮塞 */
  hasStopper?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * RoundBottomFlaskApparatus — 普通圆底烧瓶组件（无侧支管）
 *
 * 适用高中化学场景：
 * - 回流反应、需加热的气体制备（如实验室制 Cl₂ / SO₂ 配合分液漏斗与导管）
 *
 * 颜色：`SCENE_COLORS.reactionAndGas.roundBottomFlask`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <RoundBottomFlaskApparatus x={120} y={200} fillLevel={0.45} hasStopper />
 * ```
 */
export function RoundBottomFlaskApparatus({
  x,
  y,
  width = 90,
  height = 140,
  fillLevel = 0,
  fillColor = SCENE_COLORS.reagent.solution,
  hasStopper = false,
  font: _font = identityFontScaler,
}: RoundBottomFlaskApparatusProps) {
  const clipId = `round-flask-clip-${useId().replace(/:/g, '')}`
  const w = width
  const h = height
  const isTiny = w < 40
  const { neckW, neckH, neckLeft, neckRight, bulbR, visualH } = computeRoundBottomFlaskGeometry(0, 0, w, h)
  const clampedFill = Math.max(0, Math.min(1, fillLevel))

  const bodyPath = `
    M ${neckLeft} 0
    L ${neckRight} 0
    L ${neckRight} ${neckH}
    A ${bulbR} ${bulbR} 0 1 1 ${neckLeft} ${neckH}
    Z
  `

  return (
    <g transform={`translate(${x}, ${y})`} id="round-bottom-flask-apparatus">
      <defs>
        <clipPath id={clipId}>
          <path d={bodyPath} />
        </clipPath>
      </defs>

      <path
        d={bodyPath}
        fill={withAlpha(SCENE_COLORS.reactionAndGas.roundBottomFlask, 0.35)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {clampedFill > 0 && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            x={0}
            y={visualH - bulbR * 2 * clampedFill}
            width={w}
            height={visualH}
            fill={fillColor}
            opacity={0.82}
          />
        </g>
      )}

      {/* 瓶口翻边 */}
      <rect
        x={neckLeft - 2}
        y={-1}
        width={neckW + 4}
        height={3}
        rx={1}
        fill={SCENE_COLORS.materials.glass}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.reference}
      />

      {!isTiny && (
        <path
          d={`M ${w * 0.24} ${neckH + bulbR * 0.25} A ${bulbR * 0.8} ${bulbR * 0.8} 0 0 0 ${w * 0.28} ${neckH + bulbR * 1.4}`}
          fill="none"
          stroke={SCENE_COLORS.materials.glassHighlight}
          strokeWidth={1.5}
          opacity={0.65}
          strokeLinecap="round"
        />
      )}

      {hasStopper && (
        <polygon
          points={`${neckLeft - 2},-8 ${neckRight + 2},-8 ${neckRight},3 ${neckLeft},3`}
          fill={SCENE_COLORS.stopper.rubberStopper}
          stroke={SCENE_COLORS.stopper.rubberStopperBorder}
          strokeWidth={STROKE.reference}
        />
      )}
    </g>
  )
}
