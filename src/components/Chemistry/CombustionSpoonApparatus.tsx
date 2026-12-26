import { SCENE_COLORS, STROKE, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface CombustionSpoonApparatusProps {
  /** 手柄顶部 x（设计坐标，即伸入集气瓶口的轴线） */
  x: number
  /** 手柄顶部 y（设计坐标） */
  y: number
  /** 金属柄长度（默认 120） */
  height?: number
  /** 燃烧药品颜色（如红磷、硫粉、碳） */
  sampleColor?: string
  /** 是否正在燃烧 */
  burning?: boolean
  /** 火焰颜色（如硫在 O₂ 中呈蓝紫色，默认外焰黄橙） */
  flameColor?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * CombustionSpoonApparatus — 燃烧匙组件
 *
 * 适用高中化学场景：
 * - 红磷测氧气含量、硫/铁/木炭在氧气中燃烧（配合 `GasJarApparatus mode="open"`）
 *
 * 颜色：`SCENE_COLORS.materials.iron` / `heatingAndSupport.flame`
 * 坐标：设计坐标，手柄顶端 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <CombustionSpoonApparatus x={200} y={100} height={110} burning />
 * ```
 */
export function CombustionSpoonApparatus({
  x,
  y,
  height = 120,
  sampleColor = SCENE_COLORS.reagentCharacteristic.cuMetal,
  burning = false,
  flameColor = SCENE_COLORS.heatingAndSupport.flame,
  font: _font = identityFontScaler,
}: CombustionSpoonApparatusProps) {
  const bowlY = y + height

  return (
    <g id="combustion-spoon-apparatus">
      {/* 手柄环 */}
      <circle cx={x} cy={y} r={5} fill="none" stroke={SCENE_COLORS.materials.iron} strokeWidth={STROKE.objectThin} />
      {/* 细长金属柄 */}
      <line x1={x} y1={y + 5} x2={x} y2={bowlY - 4} stroke={SCENE_COLORS.materials.iron} strokeWidth={2.5} strokeLinecap="round" />
      {/* 燃烧匙凹盘 */}
      <path
        d={`M ${x - 10} ${bowlY - 4} Q ${x} ${bowlY + 6} ${x + 10} ${bowlY - 4} Z`}
        fill={SCENE_COLORS.materials.metal}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.reference}
      />
      {/* 药品 */}
      <ellipse cx={x} cy={bowlY - 4} rx={6} ry={2.5} fill={sampleColor} />
      {/* 燃烧火焰 */}
      {burning && (
        <g transform={`translate(${x}, ${bowlY - 5})`} id="spoon-flame">
          <path
            d="M 0 -20 C 8 -10, 7 0, 0 0 C -7 0, -8 -10, 0 -20 Z"
            fill={flameColor}
            opacity={0.92}
          />
          <path
            d="M 0 -11 C 4 -6, 3 0, 0 0 C -3 0, -4 -6, 0 -11 Z"
            fill={SCENE_COLORS.heatingAndSupport.flameCore}
            opacity={0.85}
          />
        </g>
      )}
    </g>
  )
}
