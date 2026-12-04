import { SCENE_COLORS, STROKE } from '@/theme'
import type { FontScaler } from '@/theme'

export interface TestTubeRackApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标，架体底部落在 y + height） */
  y: number
  /** 试管架宽度（默认 140） */
  width?: number
  /** 试管架高度（默认 100） */
  height?: number
  /** 孔位数（1 或 2，默认 1） */
  slots?: 1 | 2
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * TestTubeRackApparatus — 标准木质多孔试管架组件
 *
 * 适用高中化学场景：
 * - 稳固承载圆底试管（底部凹槽托底 + 顶板穿孔限位），杜绝圆底试管悬空或“立”在平板上的物理错误
 */
export function TestTubeRackApparatus({
  x,
  y,
  width = 140,
  height = 100,
  slots = 1,
}: TestTubeRackApparatusProps) {
  const w = width
  const h = height
  const baseH = 12
  const railH = 10
  const postW = 10
  const slotPositions = slots === 2 ? [w * 0.3, w * 0.7] : [w * 0.5]

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* 1. 两侧竖立支架柱 */}
      <rect
        x={6}
        y={railH}
        width={postW}
        height={h - baseH - railH}
        fill={SCENE_COLORS.materials.woodenBench}
        stroke={SCENE_COLORS.materials.woodenBenchBorder}
        strokeWidth={STROKE.reference}
      />
      <rect
        x={w - 6 - postW}
        y={railH}
        width={postW}
        height={h - baseH - railH}
        fill={SCENE_COLORS.materials.woodenBench}
        stroke={SCENE_COLORS.materials.woodenBenchBorder}
        strokeWidth={STROKE.reference}
      />

      {/* 2. 上层多孔横板与孔洞 */}
      <rect
        x={0}
        y={0}
        width={w}
        height={railH}
        rx={2}
        fill={SCENE_COLORS.materials.woodenBench}
        stroke={SCENE_COLORS.materials.woodenBenchBorder}
        strokeWidth={STROKE.reference}
      />
      {slotPositions.map((sx, idx) => (
        <ellipse
          key={idx}
          cx={sx}
          cy={railH * 0.5}
          rx={14}
          ry={3}
          fill={SCENE_COLORS.materials.woodenBenchBorder}
          opacity={0.45}
        />
      ))}

      {/* 3. 底座托板（底部恰好落在 y + height = baseY） */}
      <rect
        x={0}
        y={h - baseH}
        width={w}
        height={baseH}
        rx={2.5}
        fill={SCENE_COLORS.materials.woodenBench}
        stroke={SCENE_COLORS.materials.woodenBenchBorder}
        strokeWidth={STROKE.objectThin}
      />
    </g>
  )
}
