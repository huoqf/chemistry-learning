import { SCENE_COLORS, withAlpha, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { computeSyringeGeometry } from './geometry/apparatusGeometry'

export interface SyringeApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（水平模式下为总长，默认 130） */
  width?: number
  /** 器材高度（水平模式下为筒径，默认 34） */
  height?: number
  /** 方向：'horizontal' 水平 | 'vertical' 竖直（尖嘴朝下） */
  orientation?: 'horizontal' | 'vertical'
  /** 活塞推拉位置 0~1（0=推到底，1=拉满量程） */
  plungerRatio?: number
  /** 气体/液体颜色 */
  fillColor?: string
  /** 可选刻度读数标注（如 "20 mL"） */
  label?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * SyringeApparatus — 实验室注射器组件（气密性检验 / 气体体积定量测定 / 控制滴速）
 *
 * 颜色：`SCENE_COLORS.container.beaker` / `stopper.rubberStopper`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <SyringeApparatus x={240} y={200} plungerRatio={0.6} label="30 mL" />
 * ```
 */
export function SyringeApparatus({
  x,
  y,
  width = 130,
  height = 34,
  orientation = 'horizontal',
  plungerRatio = 0.4,
  fillColor = withAlpha(SCENE_COLORS.materials.glass, 0.45),
  label,
  font = identityFontScaler,
}: SyringeApparatusProps) {
  const isVertical = orientation === 'vertical'
  const geo = computeSyringeGeometry(x, y, width, height, orientation, plungerRatio)
  const { len, dia, tipLen, barrelLen, barrelStart, plungerX, handleEnd } = geo

  const renderBody = () => (
    <g>
      {/* 左侧尖嘴 */}
      <polygon
        points={`0,${dia * 0.42} ${tipLen},${dia * 0.26} ${tipLen},${dia * 0.74} 0,${dia * 0.58}`}
        fill={withAlpha(SCENE_COLORS.materials.glass, 0.4)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.reference}
      />
      {/* 针筒主体 */}
      <rect
        x={barrelStart}
        y={2}
        width={barrelLen}
        height={dia - 4}
        rx={2}
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.25)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
      />
      {/* 筒内气体/液体填充 */}
      {geo.clamped > 0 && (
        <rect
          x={barrelStart + 1}
          y={3}
          width={Math.max(0, plungerX - barrelStart - 2)}
          height={dia - 6}
          fill={fillColor}
        />
      )}
      {/* 针筒刻度 */}
      {[0.2, 0.4, 0.6, 0.8].map((r) => (
        <line
          key={r}
          x1={barrelStart + barrelLen * r}
          y1={2}
          x2={barrelStart + barrelLen * r}
          y2={9}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth={0.9}
        />
      ))}
      {/* 右侧指托法兰 */}
      <rect
        x={barrelStart + barrelLen}
        y={-3}
        width={4}
        height={dia + 6}
        rx={1}
        fill={SCENE_COLORS.materials.glass}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.reference}
      />
      {/* 橡胶活塞头 */}
      <rect
        x={plungerX - 6}
        y={3}
        width={7}
        height={dia - 6}
        rx={1}
        fill={SCENE_COLORS.stopper.rubberStopper}
      />
      {/* 推杆与尾柄 */}
      <rect
        x={plungerX + 1}
        y={dia * 0.38}
        width={Math.max(8, handleEnd - plungerX)}
        height={dia * 0.24}
        fill={SCENE_COLORS.materials.asbestos}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.reference}
      />
      <rect
        x={handleEnd}
        y={dia * 0.14}
        width={5}
        height={dia * 0.72}
        rx={1.5}
        fill={SCENE_COLORS.materials.asbestos}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={STROKE.reference}
        data-syringe-tail="true"
      />
    </g>
  )

  return (
    <g
      transform={isVertical ? `translate(${x}, ${y + height}) rotate(-90)` : `translate(${x}, ${y})`}
      id="syringe-apparatus"
    >
      {renderBody()}
      {label && !isVertical && (
        <text
          x={tipLen + len * 0.31}
          y={-6}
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
