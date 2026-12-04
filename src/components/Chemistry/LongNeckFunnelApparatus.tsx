import { useId } from 'react'
import { SCENE_COLORS, STROKE, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'

export interface LongNeckFunnelApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（漏斗上口宽度，默认 76） */
  width?: number
  /** 器材总高度（默认 260） */
  height?: number
  /** 上部漏斗杯内液体填充比例 0~1 */
  cupFillLevel?: number
  /** 长颈管内液柱顶面相对于组件 y 的位置（0~1，0 表示满管，1 表示空管） */
  stemLiquidTopRatio?: number
  /** 液体颜色 */
  liquidColor?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * LongNeckFunnelApparatus — 高考标准长颈漏斗组件（一体化玻璃轮廓）
 *
 * 适用高中化学场景：
 * - 液差法气密性检验、固液不加热制气（配合液封）
 * - 消除手拼多边形+直线造成的接缝错位
 */
export function LongNeckFunnelApparatus({
  x,
  y,
  width = 76,
  height = 260,
  cupFillLevel = 0,
  stemLiquidTopRatio = 1,
  liquidColor = withAlpha(SCENE_COLORS.reagent.solution, 0.55),
}: LongNeckFunnelApparatusProps) {
  const w = width
  const h = height
  const cx = w * 0.5
  const cupH = Math.round(h * 0.2)
  const stemW = 10
  const stemLeft = cx - stemW / 2
  const stemRight = cx + stemW / 2

  const glassPath = `
    M 0 0
    L ${w} 0
    L ${stemRight} ${cupH}
    L ${stemRight} ${h}
    L ${stemLeft} ${h}
    L ${stemLeft} ${cupH}
    Z
  `

  const effCupFill = Math.max(0, Math.min(1, cupFillLevel))
  const effStemTop = Math.max(0, Math.min(1, stemLiquidTopRatio))
  const liquidTopY = effCupFill > 0
    ? cupH * (1 - effCupFill * 0.8)
    : cupH + (h - cupH) * effStemTop
  const clipId = `long-neck-clip-${useId().replace(/:/g, '')}`

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={glassPath} />
        </clipPath>
      </defs>

      {/* 1. 一体化长颈漏斗玻璃主体 */}
      <path
        d={glassPath}
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.28)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {/* 2. 内部液柱 / 漏斗内液面 */}
      {(effCupFill > 0 || effStemTop < 0.99) && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            x={0}
            y={liquidTopY}
            width={w}
            height={h - liquidTopY}
            fill={liquidColor}
          />
        </g>
      )}

      {/* 3. 上口翻边加厚沿 */}
      <line
        x1={-2}
        y1={0}
        x2={w + 2}
        y2={0}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine + 0.5}
        strokeLinecap="round"
      />
    </g>
  )
}
