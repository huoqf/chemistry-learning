import { useId } from 'react'
import { SCENE_COLORS, STROKE, FONT, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'

export interface FilterFunnelApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（漏斗上口外径，默认 120） */
  width?: number
  /** 器材总高度（默认 180） */
  height?: number
  /** 是否显示滤纸（低低于漏斗边缘，遵守“一贴二低”） */
  hasFilterPaper?: boolean
  /** 滤纸内液体填充比例 0~1 */
  liquidLevel?: number
  /** 液体颜色 */
  liquidColor?: string
  /** 是否显示底部沉淀 */
  hasPrecipitate?: boolean
  /** 沉淀标签（如 "沉淀"） */
  precipitateLabel?: string
  /** 45° 斜切尖嘴长边朝向：'left'（默认靠烧杯左内壁） | 'right'（靠右内壁） */
  tipSide?: 'left' | 'right'
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * FilterFunnelApparatus — 高考标准 60° 圆锥过滤漏斗组件
 *
 * 规范与高考考点（“一贴二低三靠”）：
 * - 滤纸紧贴漏斗内壁，滤纸边缘低于漏斗口
 * - 液面低于滤纸边缘
 * - 下端 45° 斜切尖嘴长边紧靠接收烧杯内壁（配合 `getFilterFunnelPorts` 对齐）
 */
export function FilterFunnelApparatus({
  x,
  y,
  width = 120,
  height = 180,
  hasFilterPaper = true,
  liquidLevel = 0,
  liquidColor = withAlpha(SCENE_COLORS.reagent.solution, 0.45),
  hasPrecipitate = false,
  precipitateLabel,
  tipSide = 'left',
  font = (n) => n,
}: FilterFunnelApparatusProps) {
  const w = width
  const h = height
  const cx = w * 0.5
  const coneH = Math.round(h * 0.55)
  const stemW = 12
  const stemLeft = cx - stemW / 2
  const stemRight = cx + stemW / 2
  const tipCutY = h - 12
  const leftTipY = tipSide === 'left' ? h : tipCutY
  const rightTipY = tipSide === 'right' ? h : tipCutY

  // 一体化过滤漏斗外轮廓
  const funnelPath = `
    M 0 0
    L ${w} 0
    L ${stemRight} ${coneH}
    L ${stemRight} ${rightTipY}
    L ${stemLeft} ${leftTipY}
    L ${stemLeft} ${coneH}
    Z
  `

  // 滤纸低于漏斗上缘（二低）
  const paperTopY = 8
  const paperInset = 10
  const paperPath = `
    M ${paperInset} ${paperTopY}
    L ${w - paperInset} ${paperTopY}
    L ${stemRight - 2} ${coneH - 4}
    L ${stemLeft + 2} ${coneH - 4}
    Z
  `

  const effFill = Math.max(0, Math.min(1, liquidLevel))
  const liquidTopY = paperTopY + (coneH - 6 - paperTopY) * (1 - effFill * 0.85)
  const clipId = `filter-funnel-clip-${useId().replace(/:/g, '')}`

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={paperPath} />
        </clipPath>
      </defs>

      {/* 1. 漏斗玻璃主体 */}
      <path
        d={funnelPath}
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.25)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {/* 2. 滤纸内衬与待滤液体 */}
      {hasFilterPaper && (
        <g>
          <path
            d={paperPath}
            fill="none"
            stroke={SCENE_COLORS.materials.asbestos}
            strokeWidth={STROKE.objectThin}
            strokeDasharray="4 3"
          />
          {effFill > 0 && (
            <g clipPath={`url(#${clipId})`}>
              <rect
                x={0}
                y={liquidTopY}
                width={w}
                height={coneH - liquidTopY}
                fill={liquidColor}
              />
            </g>
          )}
        </g>
      )}

      {/* 3. 滤纸底部沉淀 */}
      {hasPrecipitate && (
        <g>
          <ellipse
            cx={cx}
            cy={coneH - 12}
            rx={Math.max(12, w * 0.16)}
            ry={7}
            fill={SCENE_COLORS.reagent.precipitate}
            stroke={SCENE_COLORS.materials.metalBorder}
            strokeWidth={1}
          />
          {precipitateLabel && (
            <text
              x={cx}
              y={coneH - 8}
              textAnchor="middle"
              fontSize={font(FONT.annotation)}
              fill={SCENE_COLORS.labels.chemicalFormula}
              fontWeight="bold"
            >
              {precipitateLabel}
            </text>
          )}
        </g>
      )}

      {/* 4. 45° 斜切尖嘴高光线 */}
      <line
        x1={stemLeft}
        y1={leftTipY}
        x2={stemRight}
        y2={rightTipY}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={1.5}
      />
    </g>
  )
}
