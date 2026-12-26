import { useId } from 'react'
import { SCENE_COLORS, withAlpha, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface ReagentBottleApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（默认 64） */
  width?: number
  /** 器材高度（默认 110） */
  height?: number
  /** 类型：'wide-mouth' 广口瓶(装固体) | 'narrow-mouth' 细口瓶(装液体) | 'brown-dropper' 棕色滴瓶(见光易分解) */
  variant?: 'wide-mouth' | 'narrow-mouth' | 'brown-dropper'
  /** 瓶塞材质：'glass' 磨砂玻璃塞 | 'rubber' 橡胶塞(NaOH 等强碱) */
  stopperType?: 'glass' | 'rubber'
  /** 填充比例 0~1 */
  fillLevel?: number
  /** 内容物颜色 */
  fillColor?: string
  /** 瓶签文字（如 "NaOH" / "浓HNO₃"） */
  label?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * ReagentBottleApparatus — 高中标准试剂瓶组件（广口/细口/棕色避光瓶）
 *
 * 适用高中化学场景：
 * - 药品保存规范（广口装固体、细口装液体、棕色瓶避光存浓 HNO₃/AgNO₃/氯水、NaOH 用橡胶塞）
 *
 * 颜色：`SCENE_COLORS.container.bottle` / `materials.wood`（棕色避光）
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <ReagentBottleApparatus x={100} y={240} variant="brown-dropper" label="AgNO₃" />
 * ```
 */
export function ReagentBottleApparatus({
  x,
  y,
  width = 64,
  height = 110,
  variant = 'narrow-mouth',
  stopperType = 'glass',
  fillLevel = 0.65,
  fillColor = SCENE_COLORS.reagent.solution,
  label,
  font = identityFontScaler,
}: ReagentBottleApparatusProps) {
  const clipId = `reagent-bottle-clip-${useId().replace(/:/g, '')}`
  const w = width
  const h = height
  const isBrown = variant === 'brown-dropper'
  const neckW = variant === 'wide-mouth' ? w * 0.56 : w * 0.3
  const neckLeft = (w - neckW) / 2
  const neckRight = neckLeft + neckW
  const shoulderY = 30
  const glassFill = isBrown
    ? withAlpha(SCENE_COLORS.materials.brownGlass, 0.55)
    : withAlpha(SCENE_COLORS.container.bottle, 0.35)
  const borderCol = isBrown ? SCENE_COLORS.materials.brownGlass : SCENE_COLORS.container.bottleBorder

  const bottlePath = `
    M ${neckLeft} 6
    L ${neckRight} 6
    L ${neckRight} 18
    Q ${w} 22, ${w} ${shoulderY + 8}
    L ${w} ${h - 3}
    Q ${w} ${h}, ${w - 3} ${h}
    L 3 ${h}
    Q 0 ${h}, 0 ${h - 3}
    L 0 ${shoulderY + 8}
    Q 0 22, ${neckLeft} 18
    Z
  `

  const clampedFill = Math.max(0, Math.min(1, fillLevel))
  const bodyH = h - shoulderY - 8

  return (
    <g transform={`translate(${x}, ${y})`} id="reagent-bottle-apparatus">
      <defs>
        <clipPath id={clipId}>
          <path d={bottlePath} />
        </clipPath>
      </defs>

      <path d={bottlePath} fill={glassFill} stroke={borderCol} strokeWidth={STROKE.objectLine} strokeLinejoin="round" />

      {clampedFill > 0 && (
        <g clipPath={`url(#${clipId})`}>
          <rect x={0} y={h - bodyH * clampedFill} width={w} height={bodyH * clampedFill} fill={fillColor} opacity={isBrown ? 0.45 : 0.78} />
        </g>
      )}

      {/* 瓶塞（棕色滴瓶自带滴管胶头） */}
      {isBrown ? (
        <path
          d={`M ${neckLeft + 1} 6 L ${neckLeft + 1} -8 Q ${w * 0.5} -16 ${neckRight - 1} -8 L ${neckRight - 1} 6 Z`}
          fill={SCENE_COLORS.titrationAndMeasurement.dropperBulb}
          stroke={SCENE_COLORS.titrationAndMeasurement.dropperBulbBorder}
          strokeWidth={1}
        />
      ) : (
        <polygon
          points={`${neckLeft - 2},-4 ${neckRight + 2},-4 ${neckRight - 1},8 ${neckLeft + 1},8`}
          fill={stopperType === 'rubber' ? SCENE_COLORS.stopper.rubberStopper : SCENE_COLORS.materials.glass}
          stroke={stopperType === 'rubber' ? SCENE_COLORS.stopper.rubberStopperBorder : SCENE_COLORS.container.bottleBorder}
          strokeWidth={STROKE.reference}
        />
      )}

      {/* 瓶签 */}
      {label && (
        <g>
          <rect
            x={w * 0.14}
            y={h * 0.48}
            width={w * 0.72}
            height={22}
            rx={2}
            fill={SCENE_COLORS.porcelain.porcelainWhite}
            stroke={SCENE_COLORS.materials.metalBorder}
            strokeWidth={0.9}
          />
          <text
            x={w * 0.5}
            y={h * 0.48 + 15}
            textAnchor="middle"
            fontSize={font(FONT.annotation)}
            fill={SCENE_COLORS.labels.chemicalFormula}
            fontWeight="bold"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  )
}
