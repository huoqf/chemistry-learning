import { SCENE_COLORS, withAlpha, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface HardGlassTubeApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 玻璃管长度（设计单位，默认 220） */
  width?: number
  /** 玻璃管外径（设计单位，默认 38） */
  height?: number
  /** 管内固体颜色（如黑 CuO / 红棕 Fe₂O₃） */
  solidColor?: string
  /** 固体化学式标注（如 "CuO" / "Fe粉"） */
  solidLabel?: string
  /** 是否在两端塞入单孔橡皮塞并引出导管 */
  hasStoppers?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * HardGlassTubeApparatus — 硬质玻璃管通气加热反应管组件
 *
 * 适用高中化学场景：
 * - CO/H₂ 还原 CuO / Fe₂O₃、Fe 与水蒸气反应、热分解与气体检验
 *
 * 颜色：`SCENE_COLORS.container.testTube` / `reagentCharacteristic.cuOxide`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <HardGlassTubeApparatus x={180} y={240} solidLabel="CuO" />
 * ```
 */
export function HardGlassTubeApparatus({
  x,
  y,
  width = 220,
  height = 38,
  solidColor = SCENE_COLORS.reagentCharacteristic.cuOxide,
  solidLabel = 'CuO',
  hasStoppers = true,
  font = identityFontScaler,
}: HardGlassTubeApparatusProps) {
  const w = width
  const h = height
  const cy = h * 0.5
  const isTiny = w < 60

  return (
    <g transform={`translate(${x}, ${y})`} id="hard-glass-tube-apparatus">
      {/* 1. 两端塞内玻璃导管（位于塞子下层完成穿塞遮挡） */}
      {hasStoppers && (
        <>
          <line x1={-18} y1={cy} x2={14} y2={cy} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
          <line x1={-18} y1={cy} x2={14} y2={cy} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />
          <line x1={w - 14} y1={cy} x2={w + 18} y2={cy} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth={6} strokeLinecap="square" />
          <line x1={w - 14} y1={cy} x2={w + 18} y2={cy} stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)} strokeWidth={3} strokeLinecap="square" />
        </>
      )}

      {/* 2. 硬质玻璃管主体 */}
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={3}
        fill={withAlpha(SCENE_COLORS.container.testTube, 0.35)}
        stroke={SCENE_COLORS.container.testTubeBorder}
        strokeWidth={STROKE.objectLine}
      />

      {/* 3. 中央瓷舟与固体反应物 */}
      {!isTiny && (
        <g id="hard-tube-sample">
          <path
            d={`M ${w * 0.32} ${h - 10} L ${w * 0.68} ${h - 10} L ${w * 0.65} ${h - 3} L ${w * 0.35} ${h - 3} Z`}
            fill={SCENE_COLORS.porcelain.porcelainWhite}
            stroke={SCENE_COLORS.materials.metalBorder}
            strokeWidth={1}
          />
          <path
            d={`M ${w * 0.36} ${h - 10} Q ${w * 0.5} ${h - 24} ${w * 0.64} ${h - 10} Z`}
            fill={solidColor}
          />
          {solidLabel && (
            <text
              x={w * 0.5}
              y={13}
              textAnchor="middle"
              fontSize={font(FONT.annotation)}
              fill={SCENE_COLORS.labels.chemicalFormula}
              fontWeight="bold"
            >
              {solidLabel}
            </text>
          )}
        </g>
      )}

      {/* 4. 顶部高光 */}
      <line
        x1={14}
        y1={4}
        x2={w - 14}
        y2={4}
        stroke={SCENE_COLORS.materials.glassHighlight}
        strokeWidth={1.2}
        opacity={0.7}
      />

      {/* 5. 两端单孔橡皮塞 */}
      {hasStoppers && (
        <>
          <polygon
            points={`-8,3 10,1 10,${h - 1} -8,${h - 3}`}
            fill={SCENE_COLORS.stopper.rubberStopper}
            stroke={SCENE_COLORS.stopper.rubberStopperBorder}
            strokeWidth={1}
          />
          <polygon
            points={`${w + 8},3 ${w - 10},1 ${w - 10},${h - 1} ${w + 8},${h - 3}`}
            fill={SCENE_COLORS.stopper.rubberStopper}
            stroke={SCENE_COLORS.stopper.rubberStopperBorder}
            strokeWidth={1}
          />
        </>
      )}
    </g>
  )
}
