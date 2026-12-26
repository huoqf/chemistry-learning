import { SCENE_COLORS, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface AsbestosMeshApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 宽度（设计单位，默认 96） */
  width?: number
  /** 高度（设计单位，默认 8） */
  height?: number
  /** 可选右侧说明标注（如 "陶土网(均匀受热)"） */
  label?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * AsbestosMeshApparatus — 独立陶土网 / 石棉网组件
 *
 * 适用高中化学场景：
 * - 加热烧杯、锥形瓶、圆底烧瓶、蒸馏烧瓶时垫在底部使其均匀受热
 *
 * 颜色：`SCENE_COLORS.heatingAndSupport.asbestosMesh` / `materials.asbestos` / `materials.iron`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <AsbestosMeshApparatus x={100} y={240} width={96} height={8} />
 * ```
 */
export function AsbestosMeshApparatus({
  x,
  y,
  width = 96,
  height = 8,
  label,
  font = identityFontScaler,
}: AsbestosMeshApparatusProps) {
  const w = width
  const h = height
  const isTiny = w < 40

  return (
    <g transform={`translate(${x}, ${y})`} id="asbestos-mesh-apparatus">
      {/* 铁丝网外框 */}
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={Math.max(1, h * 0.25)}
        fill={SCENE_COLORS.heatingAndSupport.asbestosMesh}
        stroke={SCENE_COLORS.materials.iron}
        strokeWidth={STROKE.reference}
      />
      {/* 中央圆形耐火陶土层 */}
      <ellipse
        cx={w * 0.5}
        cy={h * 0.5}
        rx={w * 0.36}
        ry={Math.max(1.5, h * 0.42)}
        fill={SCENE_COLORS.materials.asbestos}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={0.8}
      />
      {/* 网格虚线纹理 */}
      {!isTiny && (
        <line
          x1={Math.max(4, w * 0.08)}
          y1={h * 0.5}
          x2={w - Math.max(4, w * 0.08)}
          y2={h * 0.5}
          stroke={SCENE_COLORS.materials.iron}
          strokeWidth={0.7}
          strokeDasharray="2 2"
        />
      )}
      {label && !isTiny && (
        <text
          x={w + 6}
          y={h * 0.75}
          fontSize={font(FONT.annotation)}
          fill={SCENE_COLORS.labels.stateSymbol}
          fontWeight="500"
        >
          {label}
        </text>
      )}
    </g>
  )
}
