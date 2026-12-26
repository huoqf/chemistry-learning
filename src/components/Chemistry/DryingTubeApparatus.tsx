import { useId } from 'react'
import { SCENE_COLORS, withAlpha, STROKE, FONT } from '@/theme'
import type { FontScaler } from '@/theme'

export interface DryingTubeApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（设计单位，默认 110） */
  width?: number
  /** 器材高度（设计单位，默认 60） */
  height?: number
  /** 干燥管类型：'spherical' 球形干燥管 | 'U-shape' U型管 */
  variant?: 'spherical' | 'U-shape'
  /** 内部装填的干燥剂试剂名（如 "碱石灰" / "无水 CaCl₂"） */
  desiccantName?: string
  /** 干燥剂颜色 */
  desiccantColor?: string
  /**
   * 支撑竖杆高度（px，默认 85）
   * 由布局引擎传入，确保竖杆能精确延伸到桌面而不悬空或出头
   */
  holderHeight?: number
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * DryingTubeApparatus — 干燥管组件 (球形/U型管)
 *
 * 适用高中化学场景：
 * - 气体干燥与除杂 (碱石灰吸收 CO₂/H₂O；CaCl₂ 干燥)
 * - 防空气中水蒸气/CO₂ 进入发生装置
 *
 * 颜色：`SCENE_COLORS.reactionAndGas.dryingTube`
 */
export function DryingTubeApparatus({
  x,
  y,
  width = 110,
  height = 60,
  variant = 'spherical',
  desiccantName = '碱石灰',
  desiccantColor = SCENE_COLORS.reagent.precipitate,
  holderHeight,
  font = (n) => n,
}: DryingTubeApparatusProps) {
  const uid = useId().replace(/:/g, '')
  const sphericalClipId = `dry-sphere-clip-${uid}`
  const uTubeClipId = `dry-utube-clip-${uid}`
  const w = width
  const h = height
  const isTiny = w < 45
  // 球形干燥管支撑竖杆实际高度：优先使用 holderHeight prop，否则备用默认值 136
  const resolvedHolderH = holderHeight ?? (variant === 'spherical' ? 136 : 85)

  return (
    <g transform={`translate(${x}, ${y})`}>
      {variant === 'spherical' ? (
        /* 1. 球形干燥管 (一体化玻璃轮廓：遵循高考“大口进、小口出”，左大右小) */
        <g transform={`translate(0, ${h * 0.5})`}>
          {(() => {
            const bulbCx = w * 0.52
            const bulbR = h * 0.4
            const largeEndX = bulbCx - bulbR * 0.85
            const smallStartX = bulbCx + bulbR * 0.85
            const sphericalPath = `
              M 0 -8
              L ${largeEndX} -8
              A ${bulbR} ${bulbR} 0 0 1 ${smallStartX} -4
              L ${w} -4
              L ${w} 4
              L ${smallStartX} 4
              A ${bulbR} ${bulbR} 0 0 1 ${largeEndX} 8
              L 0 8
              Z
            `
            return (
              <>
                <defs>
                  <clipPath id={sphericalClipId}>
                    <path d={sphericalPath} />
                  </clipPath>
                </defs>
                {/* 一体化球形干燥管玻璃外壁 */}
                <path
                  d={sphericalPath}
                  fill={withAlpha(SCENE_COLORS.reactionAndGas.dryingTube, 0.4)}
                  stroke={SCENE_COLORS.container.beakerBorder}
                  strokeWidth={STROKE.objectLine}
                  strokeLinejoin="round"
                />
                {/* 内部固体干燥剂与左右脱脂棉（严格裁剪在管腔内） */}
                <g clipPath={`url(#${sphericalClipId})`}>
                  <rect
                    x={largeEndX + 2}
                    y={-bulbR}
                    width={smallStartX - largeEndX - 4}
                    height={bulbR * 2}
                    fill={desiccantColor}
                    opacity={0.85}
                  />
                  <ellipse cx={largeEndX + 2} cy={0} rx={3.5} ry={7} fill={SCENE_COLORS.materials.asbestos} />
                  <ellipse cx={smallStartX - 2} cy={0} rx={3} ry={4.5} fill={SCENE_COLORS.materials.asbestos} />
                </g>
                {/* 左侧大口单孔橡皮塞（教材规范：导气管经单孔塞接入球形干燥管大口） */}
                <rect
                  x={-4}
                  y={-7}
                  width={8}
                  height={14}
                  rx={1.5}
                  fill={SCENE_COLORS.stopper.rubberStopper}
                  stroke={SCENE_COLORS.stopper.rubberStopperBorder}
                  strokeWidth={1}
                />
              </>
            )
          })()}
        </g>
      ) : (
        /* 2. U型管 (标准双臂 U 形空隙玻璃管、双孔橡皮塞、脱脂棉与干燥颗粒) */
        <g id="u-shape-drying-tube">
          {(() => {
            const cx1 = Math.round(w * 0.28)
            const cx2 = Math.round(w * 0.72)
            const midX = (cx1 + cx2) / 2
            const tubeR = Math.min(12, Math.max(6, Math.floor((cx2 - cx1) * 0.28)))
            const outerR = midX - (cx1 - tubeR)
            const innerGapR = Math.max(3, midX - (cx1 + tubeR))
            const bendCenterY = Math.max(40, h - outerR - 4)

            const uOuterPath = `
              M ${cx1 - tubeR} 4
              L ${cx1 - tubeR} ${bendCenterY}
              A ${outerR} ${outerR} 0 0 0 ${cx2 + tubeR} ${bendCenterY}
              L ${cx2 + tubeR} 4
              L ${cx2 - tubeR} 4
              L ${cx2 - tubeR} ${bendCenterY}
              A ${innerGapR} ${innerGapR} 0 0 1 ${cx1 + tubeR} ${bendCenterY}
              L ${cx1 + tubeR} 4
              Z
            `

            return (
              <g>
                <defs>
                  <clipPath id={uTubeClipId}>
                    <path d={uOuterPath} />
                  </clipPath>
                </defs>

                {/* 双臂 U 型管玻璃主体（中间留出清晰 U 形空隙） */}
                <path
                  d={uOuterPath}
                  fill={withAlpha(SCENE_COLORS.container.gasJar, 0.35)}
                  stroke={SCENE_COLORS.container.beakerBorder}
                  strokeWidth={STROKE.objectLine}
                  strokeLinejoin="round"
                />

                {/* 下半部固体干燥剂、颗粒与脱脂棉（严格裁剪在双臂内腔） */}
                <g clipPath={`url(#${uTubeClipId})`}>
                  <rect
                    x={0}
                    y={h * 0.44}
                    width={w}
                    height={h}
                    fill={desiccantColor}
                    opacity={0.85}
                  />
                  {/* 颗粒纹理 */}
                  <circle cx={cx1 - 2} cy={h * 0.58} r={2.2} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.65} />
                  <circle cx={cx1 + 3} cy={h * 0.72} r={2.5} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.55} />
                  <circle cx={cx2 - 3} cy={h * 0.62} r={2.2} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.65} />
                  <circle cx={cx2 + 2} cy={h * 0.76} r={2.5} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.55} />
                  <circle cx={midX} cy={bendCenterY + innerGapR + tubeR * 0.8} r={2.8} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.55} />

                  {/* 左右两管脱脂棉 */}
                  <ellipse cx={cx1} cy={h * 0.44} rx={tubeR - 1} ry={3.5} fill={SCENE_COLORS.materials.asbestos} />
                  <ellipse cx={cx2} cy={h * 0.44} rx={tubeR - 1} ry={3.5} fill={SCENE_COLORS.materials.asbestos} />
                </g>

                {/* 塞内下段导管（绘制在橡皮塞下方，保证橡皮塞遮挡穿孔） */}
                <line x1={cx1} y1={2} x2={cx1} y2={24} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
                <line x1={cx1} y1={2} x2={cx1} y2={24} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />
                <line x1={cx2} y1={2} x2={cx2} y2={24} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
                <line x1={cx2} y1={2} x2={cx2} y2={24} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />

                {/* 左右管口单孔橡胶塞 (倒梯形内嵌塞，上顶面在 y=2) */}
                <polygon
                  points={`
                    ${cx1 - tubeR - 1},2
                    ${cx1 + tubeR + 1},2
                    ${cx1 + tubeR - 2},16
                    ${cx1 - tubeR + 2},16
                  `}
                  fill={SCENE_COLORS.stopper.rubberStopper}
                  stroke={SCENE_COLORS.stopper.rubberStopperBorder}
                  strokeWidth={1}
                />
                <polygon
                  points={`
                    ${cx2 - tubeR - 1},2
                    ${cx2 + tubeR + 1},2
                    ${cx2 + tubeR - 2},16
                    ${cx2 - tubeR + 2},16
                  `}
                  fill={SCENE_COLORS.stopper.rubberStopper}
                  stroke={SCENE_COLORS.stopper.rubberStopperBorder}
                  strokeWidth={1}
                />

                {/* 塞顶上方外露短导管（仅在 y=-10..2，不覆盖橡皮塞） */}
                <line x1={cx1} y1={-10} x2={cx1} y2={2} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
                <line x1={cx1} y1={-10} x2={cx1} y2={2} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />
                <line x1={cx2} y1={-10} x2={cx2} y2={2} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
                <line x1={cx2} y1={-10} x2={cx2} y2={2} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />
              </g>
            )
          })()}
        </g>
      )}

      {/* 干燥剂标注 */}
      {desiccantName && !isTiny && (
        <text
          x={w * 0.5}
          y={variant === 'spherical' ? h * 0.5 + 4 : h - 18}
          textAnchor="middle"
          fontSize={font(FONT.annotation)}
          fill={SCENE_COLORS.labels.chemicalFormula}
          fontWeight="bold"
        >
          {desiccantName}
        </text>
      )}

      {/* 干燥管物理托架支撑 */}
      <g id="drying-tube-holder">
        <rect
          x={w * 0.5 - 2}
          y={variant === 'spherical' ? h * 0.5 + h * 0.4 : h - 10}
          width={4}
          height={resolvedHolderH}
          fill={SCENE_COLORS.heatingAndSupport.ironSupport}
          rx={1}
        />
        <path
          d={`M ${w * 0.5 - 14} ${variant === 'spherical' ? h * 0.5 + 8 : h - 8} Q ${w * 0.5} ${variant === 'spherical' ? h * 0.5 + 20 : h + 4} ${w * 0.5 + 14} ${variant === 'spherical' ? h * 0.5 + 8 : h - 8}`}
          fill="none"
          stroke={SCENE_COLORS.heatingAndSupport.ironRing}
          strokeWidth={3}
        />
      </g>
    </g>
  )
}
