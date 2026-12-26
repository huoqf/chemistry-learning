import { useId } from 'react'
import { SCENE_COLORS, withAlpha, STROKE, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { computeThreeNeckFlaskGeometry } from './geometry/apparatusGeometry'

export interface ThreeNeckFlaskApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（设计单位，默认 130） */
  width?: number
  /** 器材高度（设计单位，默认 140） */
  height?: number
  /** 内部液体填充比例 0~1 */
  fillLevel?: number
  /** 内部液体颜色 */
  fillColor?: string
  /** 左/中/右颈是否加橡皮塞 */
  stoppers?: { left?: boolean; center?: boolean; right?: boolean }
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * ThreeNeckFlaskApparatus — 三颈烧瓶（新高考有机合成压轴常考容器）
 *
 * 适用高中化学场景：
 * - 左口接恒压滴液漏斗、中口接球形回流冷凝管、右口插温度计
 *
 * 颜色：`SCENE_COLORS.reactionAndGas.threeNeckFlask`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <ThreeNeckFlaskApparatus x={180} y={240} fillLevel={0.45} />
 * ```
 */
export function ThreeNeckFlaskApparatus({
  x,
  y,
  width = 130,
  height = 140,
  fillLevel = 0.4,
  fillColor = SCENE_COLORS.reagent.solution,
  stoppers,
  font: _font = identityFontScaler,
}: ThreeNeckFlaskApparatusProps) {
  const clipId = `three-neck-clip-${useId().replace(/:/g, '')}`
  const w = width
  const h = height
  const geo = computeThreeNeckFlaskGeometry(0, 0, w, h, fillLevel)
  const { cx, neckW, sideNeckW, bulbR, bulbCy, centerTopY, sideTopY, shoulderY, leftCx, rightCx, visualH, liquidH } = geo

  const bodyPath = `
    M ${cx - neckW * 0.5} ${centerTopY}
    L ${cx + neckW * 0.5} ${centerTopY}
    L ${cx + neckW * 0.5} ${shoulderY}
    L ${rightCx - sideNeckW * 0.5} ${shoulderY + 6}
    L ${rightCx - sideNeckW * 0.5} ${sideTopY}
    L ${rightCx + sideNeckW * 0.5} ${sideTopY}
    L ${rightCx + sideNeckW * 0.5} ${shoulderY + 14}
    A ${bulbR} ${bulbR} 0 1 1 ${leftCx - sideNeckW * 0.5} ${shoulderY + 14}
    L ${leftCx - sideNeckW * 0.5} ${sideTopY}
    L ${leftCx + sideNeckW * 0.5} ${sideTopY}
    L ${leftCx + sideNeckW * 0.5} ${shoulderY + 6}
    L ${cx - neckW * 0.5} ${shoulderY}
    Z
  `

  return (
    <g transform={`translate(${x}, ${y})`} id="three-neck-flask-apparatus">
      <defs>
        <clipPath id={clipId}>
          <path d={bodyPath} />
        </clipPath>
      </defs>

      <path
        d={bodyPath}
        fill={withAlpha(SCENE_COLORS.reactionAndGas.threeNeckFlask, 0.35)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {liquidH > 0 && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            x={0}
            y={visualH - liquidH}
            width={w}
            height={liquidH}
            fill={fillColor}
            opacity={0.82}
          />
          <line
            x1={cx - bulbR}
            y1={visualH - liquidH}
            x2={cx + bulbR}
            y2={visualH - liquidH}
            stroke={fillColor}
            strokeWidth={STROKE.reference}
          />
        </g>
      )}

      {/* 三口加厚磨砂翻边 */}
      <rect x={leftCx - sideNeckW * 0.5 - 2} y={sideTopY - 2} width={sideNeckW + 4} height={4} rx={1} fill={SCENE_COLORS.materials.glass} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={STROKE.reference} />
      <rect x={cx - neckW * 0.5 - 2} y={centerTopY - 2} width={neckW + 4} height={4} rx={1} fill={SCENE_COLORS.materials.glass} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={STROKE.reference} />
      <rect x={rightCx - sideNeckW * 0.5 - 2} y={sideTopY - 2} width={sideNeckW + 4} height={4} rx={1} fill={SCENE_COLORS.materials.glass} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={STROKE.reference} />

      {/* 玻璃高光 */}
      <path
        d={`M ${cx - bulbR * 0.65} ${bulbCy - bulbR * 0.3} A ${bulbR * 0.78} ${bulbR * 0.78} 0 0 0 ${cx - bulbR * 0.35} ${bulbCy + bulbR * 0.65}`}
        fill="none"
        stroke={SCENE_COLORS.materials.glassHighlight}
        strokeWidth={1.6}
        opacity={0.65}
        strokeLinecap="round"
      />

      {/* 可选三颈橡皮塞 */}
      {stoppers?.left && (
        <polygon points={`${leftCx - sideNeckW * 0.5 - 1},${sideTopY - 6} ${leftCx + sideNeckW * 0.5 + 1},${sideTopY - 6} ${leftCx + sideNeckW * 0.5 - 1},${sideTopY + 5} ${leftCx - sideNeckW * 0.5 + 1},${sideTopY + 5}`} fill={SCENE_COLORS.stopper.rubberStopper} stroke={SCENE_COLORS.stopper.rubberStopperBorder} strokeWidth={1} />
      )}
      {stoppers?.center && (
        <polygon points={`${cx - neckW * 0.5 - 1},${centerTopY - 6} ${cx + neckW * 0.5 + 1},${centerTopY - 6} ${cx + neckW * 0.5 - 1},${centerTopY + 5} ${cx - neckW * 0.5 + 1},${centerTopY + 5}`} fill={SCENE_COLORS.stopper.rubberStopper} stroke={SCENE_COLORS.stopper.rubberStopperBorder} strokeWidth={1} />
      )}
      {stoppers?.right && (
        <polygon points={`${rightCx - sideNeckW * 0.5 - 1},${sideTopY - 6} ${rightCx + sideNeckW * 0.5 + 1},${sideTopY - 6} ${rightCx + sideNeckW * 0.5 - 1},${sideTopY + 5} ${rightCx - sideNeckW * 0.5 + 1},${sideTopY + 5}`} fill={SCENE_COLORS.stopper.rubberStopper} stroke={SCENE_COLORS.stopper.rubberStopperBorder} strokeWidth={1} />
      )}
    </g>
  )
}
