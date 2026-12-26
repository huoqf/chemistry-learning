import { SCENE_COLORS, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface StopcockClampApparatusProps {
  /** 中心 x（设计坐标） */
  x: number
  /** 中心 y（设计坐标） */
  y: number
  /** 组件尺寸（默认 24） */
  size?: number
  /** 类型：'spring-clamp' 止水夹/弹簧夹 | 'stopcock' 玻璃旋塞 */
  variant?: 'spring-clamp' | 'stopcock'
  /** 是否打开（true 导通，false 夹闭） */
  isOpen?: boolean
  /** 可选标签（如 "K₁"） */
  label?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * StopcockClampApparatus — 止水夹 / 弹簧夹 / 玻璃旋塞组件
 *
 * 适用高中化学场景：
 * - 气密性检查、气压差控制、气体制备开关（如 K₁ / K₂ 串联控制）
 *
 * 颜色：`SCENE_COLORS.materials.iron` / `titrationAndMeasurement.volumetricFlaskMark`
 * 坐标：设计坐标，中心点 `(x, y)` 定位（便于直接挂载于导管中点）
 *
 * @example
 * ```tsx
 * <StopcockClampApparatus x={320} y={190} variant="spring-clamp" isOpen={false} label="K" />
 * ```
 */
export function StopcockClampApparatus({
  x,
  y,
  size = 24,
  variant = 'spring-clamp',
  isOpen = false,
  label,
  font = identityFontScaler,
}: StopcockClampApparatusProps) {
  const half = size * 0.5
  const stateColor = isOpen
    ? SCENE_COLORS.valve.open
    : SCENE_COLORS.valve.closed

  return (
    <g transform={`translate(${x}, ${y})`} id="stopcock-clamp-apparatus">
      {variant === 'spring-clamp' ? (
        <g>
          {/* 橡胶管短护套 */}
          <rect x={-half * 0.7} y={-4} width={size * 0.7} height={8} rx={1.5} fill={SCENE_COLORS.stopper.hoseTube} />
          {/* 弹簧止水夹金属双耳与夹口 */}
          <path
            d={isOpen ? `M -4 -12 L 0 -5 L 4 -12 M -4 12 L 0 5 L 4 12` : `M -5 -12 L 0 -2 L 5 -12 M -5 12 L 0 2 L 5 12`}
            fill="none"
            stroke={SCENE_COLORS.materials.iron}
            strokeWidth={STROKE.objectLine}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={0} cy={0} r={2.5} fill={stateColor} />
        </g>
      ) : (
        <g>
          <rect x={-half * 0.45} y={-6} width={size * 0.45} height={12} rx={1.5} fill={SCENE_COLORS.materials.glass} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={STROKE.reference} />
          {/* 水平管路上：开启水平平行、关闭垂直截断 */}
          <line
            x1={isOpen ? -half * 0.7 : 0}
            y1={isOpen ? 0 : -half * 0.7}
            x2={isOpen ? half * 0.7 : 0}
            y2={isOpen ? 0 : half * 0.7}
            stroke={stateColor}
            strokeWidth={STROKE.objectLine + 0.5}
            strokeLinecap="round"
          />
        </g>
      )}
      {label && (
        <text
          x={0}
          y={-half - 4}
          textAnchor="middle"
          fontSize={font(FONT.annotation)}
          fill={SCENE_COLORS.labels.chemicalFormula}
          fontWeight="bold"
        >
          {label}
        </text>
      )}
    </g>
  )
}
