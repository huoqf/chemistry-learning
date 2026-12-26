import { SCENE_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'

export interface GlassRodApparatusProps {
  /** 起点 x（设计坐标） */
  x1: number
  /** 起点 y（设计坐标） */
  y1: number
  /** 终点 x（设计坐标） */
  x2: number
  /** 终点 y（设计坐标） */
  y2: number
  /** 玻璃棒直径（设计单位，默认 5） */
  thickness?: number
  /** 字体缩放函数（保持统一组件接口） */
  font?: FontScaler
}

/**
 * GlassRodApparatus — 独立玻璃棒组件（引流 / 搅拌 / 蘸取）
 *
 * 适用高中化学场景：
 * - 过滤引流（“三靠”之玻璃棒靠在三层滤纸处）
 * - 溶解/蒸发搅拌加速扩散、防止液滴飞溅
 *
 * 颜色：`SCENE_COLORS.materials.glass` / `glassBorder` / `glassHighlight`
 * 坐标：设计坐标，两端点 `(x1, y1)` → `(x2, y2)` 精确定位
 *
 * @example
 * ```tsx
 * <GlassRodApparatus x1={120} y1={180} x2={200} y2={280} />
 * ```
 */
export function GlassRodApparatus({
  x1,
  y1,
  x2,
  y2,
  thickness = 5,
}: GlassRodApparatusProps) {
  const outerW = Math.max(3, thickness)
  const innerW = Math.max(1.5, outerW - 2)

  return (
    <g id="glass-rod-apparatus">
      {/* 玻璃棒外轮廓 */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={outerW}
        strokeLinecap="round"
      />
      {/* 透明玻璃内芯 */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={withAlpha(SCENE_COLORS.materials.glass, 0.9)}
        strokeWidth={innerW}
        strokeLinecap="round"
      />
      {/* 中心细高光线 */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={SCENE_COLORS.materials.glassHighlight}
        strokeWidth={0.9}
        strokeLinecap="round"
        opacity={0.75}
      />
    </g>
  )
}
