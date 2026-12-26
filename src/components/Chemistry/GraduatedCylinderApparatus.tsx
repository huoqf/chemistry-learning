import { SCENE_COLORS, withAlpha, STROKE, FONT, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'

export interface GraduatedCylinderApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（含底座，默认 48） */
  width?: number
  /** 器材高度（默认 170） */
  height?: number
  /** 液面比例 0~1 */
  fillLevel?: number
  /** 液体颜色 */
  fillColor?: string
  /** 读数视角：'level' 平视（正确）| 'high' 俯视（偏大）| 'low' 仰视（偏小） */
  eyeAngle?: 'level' | 'high' | 'low'
  /** 可选规格标注（如 "50mL"） */
  label?: string
  /** 是否显示内置 50/30/10 mL 刻度（默认 true；非 mL 量纲对比场景可设 false） */
  showScale?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * GraduatedCylinderApparatus — 量筒组件（含凹液面与俯/平/仰视读数视角）
 *
 * 适用高中化学场景：
 * - 溶液配制中量取浓溶液/水（高考必考：自下而上刻度、无 0 刻度、俯视偏大仰视偏小）
 *
 * 颜色：`SCENE_COLORS.titrationAndMeasurement.graduatedCylinder`
 * 坐标：设计坐标，左上角 `(x, y)` 定位
 *
 * @example
 * ```tsx
 * <GraduatedCylinderApparatus x={120} y={180} fillLevel={0.6} eyeAngle="level" />
 * ```
 */
export function GraduatedCylinderApparatus({
  x,
  y,
  width = 48,
  height = 170,
  fillLevel = 0.55,
  fillColor = SCENE_COLORS.reagent.solution,
  eyeAngle,
  label = '50mL',
  showScale = true,
  font = identityFontScaler,
}: GraduatedCylinderApparatusProps) {
  const w = width
  const h = height
  const isTiny = w < 28
  const baseH = 10
  const bodyW = w * 0.56
  const bodyLeft = (w - bodyW) / 2
  const bodyRight = bodyLeft + bodyW
  const bodyBottom = h - baseH
  const maxLiquidH = height - baseH - 18
  const clamped = Math.max(0, Math.min(1, fillLevel))
  const liquidH = maxLiquidH * clamped
  const liquidY = bodyBottom - liquidH

  return (
    <g transform={`translate(${x}, ${y})`} id="graduated-cylinder-apparatus">
      {/* 1. 稳固底座 */}
      <polygon
        points={`0,${h} ${w},${h} ${w - 4},${bodyBottom} 4,${bodyBottom}`}
        fill={withAlpha(SCENE_COLORS.titrationAndMeasurement.graduatedCylinder, 0.55)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {/* 2. 直筒主体（含左侧倾倒小嘴） */}
      <path
        d={`
          M ${bodyLeft - 3} 0
          L ${bodyRight} 0
          L ${bodyRight} ${bodyBottom}
          L ${bodyLeft} ${bodyBottom}
          L ${bodyLeft} 5
          Z
        `}
        fill={withAlpha(SCENE_COLORS.titrationAndMeasurement.graduatedCylinder, 0.3)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {/* 3. 溶液与凹液面 */}
      {clamped > 0 && (
        <g>
          <rect
            x={bodyLeft + 1.5}
            y={liquidY}
            width={bodyW - 3}
            height={liquidH - 1}
            fill={fillColor}
            opacity={0.82}
          />
          <path
            d={`M ${bodyLeft + 1.5} ${liquidY} Q ${w * 0.5} ${liquidY + 3.2} ${bodyRight - 1.5} ${liquidY}`}
            fill="none"
            stroke={SCENE_COLORS.container.beakerBorder}
            strokeWidth={STROKE.reference}
          />
        </g>
      )}

      {/* 4. 自下而上刻度（无 0 刻度） */}
      {!isTiny && showScale && (
        <g opacity={0.8}>
          {[0.2, 0.4, 0.6, 0.8, 1].map((r) => {
            const ty = bodyBottom - maxLiquidH * r
            const ml = Math.round(r * 50)
            return (
              <g key={r}>
                <line x1={bodyLeft} y1={ty} x2={bodyLeft + bodyW * 0.45} y2={ty} stroke={SCENE_COLORS.measurement.gasBuretteScale} strokeWidth={STROKE.reference} />
                {(r === 0.2 || r === 0.6 || r === 1) && (
                  <text x={bodyRight + 4} y={ty + 3} fontSize={font(FONT.annotation)} fill={SCENE_COLORS.measurement.gasBuretteScale}>
                    {ml}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      )}

      {/* 5. 俯/平/仰视视线虚线 */}
      {eyeAngle && !isTiny && (() => {
        const eyeX = w + 38
        const eyeY = eyeAngle === 'level' ? liquidY + 1.6 : eyeAngle === 'high' ? liquidY - 22 : liquidY + 24
        const hitY = eyeAngle === 'level' ? liquidY + 1.6 : eyeAngle === 'high' ? liquidY - 12 : liquidY + 14
        const hint = eyeAngle === 'level' ? '平视(正)' : eyeAngle === 'high' ? '俯视(偏大)' : '仰视(偏小)'
        const lineColor = eyeAngle === 'level' ? SCENE_COLORS.industrialEquipment.crystallizer : SCENE_COLORS.titrationAndMeasurement.volumetricFlaskMark
        return (
          <g id="cylinder-eye-line">
            <line x1={eyeX} y1={eyeY} x2={bodyLeft + 2} y2={hitY} stroke={lineColor} strokeWidth={1.4} strokeDasharray="3 2" />
            <circle cx={eyeX} cy={eyeY} r={3} fill={lineColor} />
            <text x={eyeX + 6} y={eyeY + 4} fontSize={font(FONT.annotation)} fill={lineColor} fontWeight="bold">
              {hint}
            </text>
          </g>
        )
      })()}

      {label && !isTiny && (
        <text x={w * 0.5} y={h + 14} textAnchor="middle" fontSize={font(FONT.annotation)} fill={SCENE_COLORS.labels.chemicalFormula}>
          {label}
        </text>
      )}
    </g>
  )
}
