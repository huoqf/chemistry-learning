import { SCENE_COLORS, STROKE, FONT } from '@/theme'
import type { FontScaler } from '@/theme'

export interface CrucibleApparatusProps {
  /** 器材左上角 x */
  x: number
  /** 器材左上角 y */
  y: number
  /** 宽度 (默认 60) */
  width?: number
  /** 高度 (默认 50) */
  height?: number
  /** 坩埚内固体/熔融物颜色 */
  sampleColor?: string
  /** 是否处于高温红热状态 (如 800℃+ 强热煅烧) */
  isGlowing?: boolean
  /** 是否加盖 */
  hasLid?: boolean
  /** 是否显示夹持坩埚钳 */
  showTongs?: boolean
  /** 说明文字 */
  label?: string
  /** 字体缩放 */
  font?: FontScaler
}

/**
 * CrucibleApparatus — 高考瓷坩埚与熔融煅烧组件
 *
 * 适用于：
 * - 固体高温煅烧 (石灰石分解)、熔融固体 (如熔融 NaOH / Na2CO3)
 * - 结合 ClayTriangleApparatus (泥三角) 与三脚架使用，支持可选坩埚钳夹持
 * - 导出静态 `getCruciblePorts`
 */
export function CrucibleApparatus({
  x,
  y,
  width = 60,
  height = 50,
  sampleColor = SCENE_COLORS.reagent.salt,
  isGlowing = false,
  hasLid = false,
  showTongs = false,
  label,
  font = (n) => n,
}: CrucibleApparatusProps) {
  const w = width
  const h = height

  // 瓷质颜色
  const porcelainColor = isGlowing
    ? SCENE_COLORS.porcelain.incandescentGlow
    : SCENE_COLORS.porcelain.porcelainWhite

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* 高温灼热发光光晕 */}
      {isGlowing && (
        <ellipse
          cx={w * 0.5}
          cy={h * 0.5}
          rx={w * 0.75}
          ry={h * 0.75}
          fill={SCENE_COLORS.porcelain.incandescentGlow}
          opacity={0.3}
          filter="blur(4px)"
        />
      )}

      {/* 1. 坩埚主体外壳 (上大下小瓷台形) */}
      <path
        d={`
          M 4 8
          Q ${w * 0.5} 14, ${w - 4} 8
          L ${w * 0.78} ${h - 4}
          Q ${w * 0.5} ${h + 2}, ${w * 0.22} ${h - 4}
          Z
        `}
        fill={porcelainColor}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.objectLine}
      />

      {/* 2. 开口椭圆内底与内部样品（严格绘于上方开口内，不穿透不透明瓷外壁） */}
      <ellipse
        cx={w * 0.5}
        cy={8}
        rx={w * 0.44}
        ry={5.5}
        fill={SCENE_COLORS.materials.asbestos}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.reference}
      />
      {!hasLid && (
        <ellipse
          cx={w * 0.5}
          cy={8.5}
          rx={w * 0.28}
          ry={3.2}
          fill={sampleColor}
        />
      )}

      {/* 3. 坩埚上沿边缘厚度 */}
      <ellipse
        cx={w * 0.5}
        cy={8}
        rx={w * 0.48}
        ry={6}
        fill="none"
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.objectLine}
      />

      {/* 3b. 可选坩埚钳夹持 */}
      {showTongs && (
        <g id="crucible-tongs" stroke={SCENE_COLORS.heatingAndSupport.crucibleTongs} strokeWidth={2.2} strokeLinecap="round" fill="none">
          <path d={`M ${w - 4} 6 L ${w + 18} -10 L ${w + 34} -16`} />
          <path d={`M ${w - 2} 14 L ${w + 18} -2 L ${w + 34} -6`} />
          <circle cx={w + 18} cy={-6} r={2} fill={SCENE_COLORS.materials.iron} stroke="none" />
        </g>
      )}

      {/* 4. 坩埚盖子 (可选) */}
      {hasLid && (
        <g transform={`translate(0, -6)`}>
          <path
            d={`
              M 0 10
              Q ${w * 0.5} -2, ${w} 10
              Z
            `}
            fill={porcelainColor}
            stroke={SCENE_COLORS.materials.metalBorder}
            strokeWidth={STROKE.objectLine}
          />
          {/* 盖纽 */}
          <circle
            cx={w * 0.5}
            cy={2}
            r={4}
            fill={SCENE_COLORS.materials.metalBorder}
          />
        </g>
      )}

      {/* 标注提示 */}
      {label && (
        <text
          x={w * 0.5}
          y={h + 16}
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
