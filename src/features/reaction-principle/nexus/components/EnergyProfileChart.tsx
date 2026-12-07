import React from 'react'
import { CHART_COLORS, CHEMISTRY_COLORS, colors, withAlpha } from '@/theme'
import type { CatalystType, EnergyProfilePoint, StepBarrierInfo } from '../types'

interface EnergyProfileChartProps {
  tsPoints: EnergyProfilePoint[]
  eaForward: number
  eaReverse: number
  deltaH: number
  catalyst: CatalystType
  baseEaForward?: number
  stepBarriers?: StepBarrierInfo[]
  rdsIndex?: number
  animPhase?: number
  font?: (v: number) => number
}

export const EnergyProfileChart: React.FC<EnergyProfileChartProps> = ({
  tsPoints,
  eaForward,
  eaReverse,
  deltaH,
  catalyst,
  baseEaForward,
  stepBarriers = [],
  rdsIndex = 1,
  animPhase,
  font = (v) => v,
}) => {
  const width = 680
  const height = 275
  const padding = { top: 44, right: 70, bottom: 42, left: 68 }

  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const maxX = 100
  const showUncatalyzedRef = catalyst !== 'none' && typeof baseEaForward === 'number'
  const minY = Math.min(...tsPoints.map((p) => p.y), 0) - 15
  const maxY = Math.max(
    ...tsPoints.map((p) => p.y),
    showUncatalyzedRef ? 100 + (baseEaForward ?? 0) : 0,
  ) + 28

  const toSvgX = (x: number) => padding.left + (x / maxX) * chartWidth
  const toSvgY = (y: number) =>
    padding.top + chartHeight - ((y - minY) / (maxY - minY)) * chartHeight

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return ''
    let d = `M ${toSvgX(pts[0].x)} ${toSvgY(pts[0].y)}`

    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i]
      const next = pts[i + 1]
      const cx1 = toSvgX(curr.x + (next.x - curr.x) * 0.5)
      const cy1 = toSvgY(curr.y)
      const cx2 = toSvgX(curr.x + (next.x - curr.x) * 0.5)
      const cy2 = toSvgY(next.y)
      d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${toSvgX(next.x)} ${toSvgY(next.y)}`
    }
    return d
  }

  const reactY = tsPoints[0]?.y ?? 100
  const prodY = tsPoints[tsPoints.length - 1]?.y ?? 100 + deltaH
  const isMulti = catalyst === 'catalyst-b' && stepBarriers.length > 1

  const uncatalyzedPathD = showUncatalyzedRef
    ? buildSmoothPath([
        { x: 10, y: reactY },
        { x: 50, y: 100 + (baseEaForward ?? eaForward) },
        { x: 90, y: prodY },
      ])
    : ''

  const sampleEnergyCurve = (uPhase: number): { sx: number; sy: number; onRds: boolean } | null => {
    if (tsPoints.length < 2) return null
    if (uPhase >= 1) {
      const last = tsPoints[tsPoints.length - 1]
      return { sx: toSvgX(last.x), sy: toSvgY(last.y), onRds: false }
    }
    const segCount = tsPoints.length - 1
    const clamped = Math.max(0, uPhase)
    const raw = clamped * segCount
    const idx = Math.floor(raw)
    const t = raw - idx
    const u = 1 - t
    const curr = tsPoints[idx]
    const next = tsPoints[idx + 1]
    const x0 = toSvgX(curr.x)
    const y0 = toSvgY(curr.y)
    const cx1 = toSvgX(curr.x + (next.x - curr.x) * 0.5)
    const cy1 = y0
    const x3 = toSvgX(next.x)
    const y3 = toSvgY(next.y)
    const cx2 = cx1
    const cy2 = y3
    const sx = u * u * u * x0 + 3 * u * u * t * cx1 + 3 * u * t * t * cx2 + t * t * t * x3
    const sy = u * u * u * y0 + 3 * u * u * t * cy1 + 3 * u * t * t * cy2 + t * t * t * y3
    const onRds = Boolean(isMulti && (next.isRDS || curr.stepIndex === rdsIndex) && t > 0.05 && t < 0.95)
    return { sx, sy, onRds }
  }

  const xAxisEnd = width - padding.right + 15
  const xAxisY = padding.top + chartHeight
  const yAxisTop = padding.top - 15
  const deltaArrowX = toSvgX(81)
  const reactSvgY = toSvgY(reactY)
  const prodSvgY = toSvgY(prodY)
  const isSmallDeltaH = Math.abs(prodY - reactY) < 25
  const deltaColor = deltaH < 0 ? CHEMISTRY_COLORS.temperature : CHEMISTRY_COLORS.amount
  const deltaSign = deltaH > 0 ? '+' : ''
  const isExothermic = deltaH < 0
  const curveColor = catalyst === 'none' ? CHART_COLORS.primary : CHART_COLORS.compareD
  const particleSample = typeof animPhase === 'number' ? sampleEnergyCurve(animPhase) : null

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full select-none">
      {/* X 轴与 Y 轴 + 内联正方向箭头 */}
      <line
        x1={padding.left}
        y1={xAxisY}
        x2={xAxisEnd}
        y2={xAxisY}
        stroke={colors.neutral[600]}
        strokeWidth={1.5}
      />
      <polygon
        points={`${xAxisEnd + 6},${xAxisY} ${xAxisEnd - 2},${xAxisY - 3.5} ${xAxisEnd - 2},${xAxisY + 3.5}`}
        fill={colors.neutral[600]}
      />
      <line
        x1={padding.left}
        y1={xAxisY}
        x2={padding.left}
        y2={yAxisTop}
        stroke={colors.neutral[600]}
        strokeWidth={1.5}
      />
      <polygon
        points={`${padding.left},${yAxisTop - 6} ${padding.left - 3.5},${yAxisTop + 2} ${padding.left + 3.5},${yAxisTop + 2}`}
        fill={colors.neutral[600]}
      />

      {/* 轴标签 */}
      <text
        x={width - padding.right + 15}
        y={xAxisY + 24}
        fontSize={font(14)}
        fill={colors.neutral[700]}
        fontWeight="bold"
        textAnchor="end"
      >
        反应历程 →
      </text>
      <text
        x={padding.left}
        y={padding.top - 16}
        fontSize={font(14)}
        fill={colors.neutral[700]}
        fontWeight="bold"
        textAnchor="start"
      >
        ↑ 相对势能 E / (kJ·mol⁻¹)
      </text>

      {/* 无催化基准参考虚线路径（启用催化剂时展示对照，对齐教材图 2-3） */}
      {showUncatalyzedRef && uncatalyzedPathD && (
        <g>
          <path
            d={uncatalyzedPathD}
            fill="none"
            stroke={colors.neutral[400]}
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <text
            x={toSvgX(50)}
            y={toSvgY(100 + (baseEaForward ?? eaForward)) - 8}
            fontSize={font(13)}
            fontWeight="bold"
            fill={colors.neutral[500]}
            textAnchor="middle"
            paintOrder="stroke"
            stroke={colors.neutral.white}
            strokeWidth={3}
          >
            无催化路径 (Ea={baseEaForward})
          </text>
        </g>
      )}

      {/* 当前能量曲线 */}
      <path
        d={buildSmoothPath(tsPoints)}
        fill="none"
        stroke={curveColor}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* 势能面单微粒反应进度越垒动效 */}
      {particleSample && (
        <g>
          <circle
            cx={particleSample.sx}
            cy={particleSample.sy}
            r={11}
            fill={withAlpha(particleSample.onRds ? colors.danger[500] : curveColor, 0.2)}
            stroke={particleSample.onRds ? colors.danger[500] : 'none'}
            strokeWidth={particleSample.onRds ? 1.5 : 0}
          />
          <circle
            cx={particleSample.sx}
            cy={particleSample.sy}
            r={6}
            fill={particleSample.onRds ? colors.danger[500] : curveColor}
            stroke={colors.neutral.white}
            strokeWidth={1.8}
          />
        </g>
      )}

      {/* 过渡态点与物质点 */}
      {tsPoints.map((p, idx) => {
        const sx = toSvgX(p.x)
        const sy = toSvgY(p.y)
        const isRds = p.isRDS

        return (
          <g key={idx}>
            <circle
              cx={sx}
              cy={sy}
              r={p.isTS ? (isRds ? 6 : 4.5) : 4}
              fill={isRds ? colors.danger[500] : p.isTS ? CHEMISTRY_COLORS.temperature : colors.neutral[600]}
              stroke={colors.neutral.white}
              strokeWidth={1.5}
            />
            {p.label && (
              <text
                x={sx}
                y={sy - 11}
                fontSize={font(p.isRDS ? 13 : 13)}
                fontWeight={p.isTS ? 'bold' : '600'}
                fill={isRds ? colors.danger[700] : p.isTS ? CHEMISTRY_COLORS.temperature : colors.neutral[700]}
                textAnchor="middle"
                paintOrder="stroke"
                stroke={colors.neutral.white}
                strokeWidth={3}
              >
                {p.label}
              </text>
            )}
          </g>
        )
      })}

      {/* 相对能垒标注 */}
      {!isMulti ? (
        <g>
          <line
            x1={toSvgX(10)}
            y1={reactSvgY}
            x2={toSvgX(55)}
            y2={reactSvgY}
            stroke={colors.neutral[400]}
            strokeDasharray="3 3"
          />
          <line
            x1={toSvgX(45)}
            y1={prodSvgY}
            x2={toSvgX(92)}
            y2={prodSvgY}
            stroke={colors.neutral[400]}
            strokeDasharray="3 3"
          />
          <line
            x1={toSvgX(38)}
            y1={toSvgY(100 + eaForward)}
            x2={toSvgX(62)}
            y2={toSvgY(100 + eaForward)}
            stroke={colors.neutral[400]}
            strokeDasharray="2 2"
          />

          <line
            x1={toSvgX(42)}
            y1={reactSvgY}
            x2={toSvgX(42)}
            y2={toSvgY(100 + eaForward)}
            stroke={CHEMISTRY_COLORS.activationEnergy}
            strokeWidth={2}
          />
          <text
            x={toSvgX(42) - 8}
            y={toSvgY(reactY + eaForward / 2)}
            fontSize={font(13)}
            fontWeight="bold"
            fill={CHEMISTRY_COLORS.activationEnergy}
            textAnchor="end"
            paintOrder="stroke"
            stroke={colors.neutral.white}
            strokeWidth={3}
            strokeLinejoin="round"
          >
            Ea(正) = {eaForward} kJ/mol
          </text>

          <line
            x1={toSvgX(58)}
            y1={prodSvgY}
            x2={toSvgX(58)}
            y2={toSvgY(100 + eaForward)}
            stroke={colors.secondary[600]}
            strokeWidth={2}
          />
          <text
            x={toSvgX(58) + 8}
            y={toSvgY(prodY + eaReverse / 2)}
            fontSize={font(13)}
            fontWeight="bold"
            fill={colors.secondary[700]}
            textAnchor="start"
            paintOrder="stroke"
            stroke={colors.neutral.white}
            strokeWidth={3}
            strokeLinejoin="round"
          >
            Ea(逆) = {eaReverse} kJ/mol
          </text>
        </g>
      ) : (
        <g>
          <line
            x1={toSvgX(10)}
            y1={reactSvgY}
            x2={toSvgX(52)}
            y2={reactSvgY}
            stroke={colors.neutral[400]}
            strokeDasharray="3 3"
          />
          {stepBarriers[0] && (
            <>
              <line
                x1={toSvgX(24)}
                y1={reactSvgY}
                x2={toSvgX(24)}
                y2={toSvgY(stepBarriers[0].toY)}
                stroke={stepBarriers[0].isRDS ? colors.danger[600] : colors.primary[600]}
                strokeWidth={stepBarriers[0].isRDS ? 2.5 : 2}
              />
              <text
                x={toSvgX(24) + 6}
                y={toSvgY(reactY + stepBarriers[0].ea / 2)}
                fontSize={font(13)}
                fontWeight="bold"
                fill={stepBarriers[0].isRDS ? colors.danger[700] : colors.primary[700]}
                textAnchor="start"
                paintOrder="stroke"
                stroke={colors.neutral.white}
                strokeWidth={3}
              >
                ΔEa1 = {stepBarriers[0].ea}
                {stepBarriers[0].isRDS ? ' (决速步)' : ''}
              </text>
            </>
          )}

          {stepBarriers[1] && (
            <>
              <line
                x1={toSvgX(40)}
                y1={toSvgY(stepBarriers[1].fromY)}
                x2={toSvgX(85)}
                y2={toSvgY(stepBarriers[1].fromY)}
                stroke={colors.neutral[400]}
                strokeDasharray="3 3"
              />
              <line
                x1={toSvgX(64)}
                y1={toSvgY(stepBarriers[1].fromY)}
                x2={toSvgX(64)}
                y2={toSvgY(stepBarriers[1].toY)}
                stroke={stepBarriers[1].isRDS ? colors.danger[600] : colors.primary[600]}
                strokeWidth={stepBarriers[1].isRDS ? 2.5 : 2}
              />
              <text
                x={toSvgX(64) - 6}
                y={toSvgY(stepBarriers[1].fromY + stepBarriers[1].ea / 2)}
                fontSize={font(13)}
                fontWeight="bold"
                fill={stepBarriers[1].isRDS ? colors.danger[700] : colors.primary[700]}
                textAnchor="end"
                paintOrder="stroke"
                stroke={colors.neutral.white}
                strokeWidth={3}
              >
                ΔEa2 = {stepBarriers[1].ea}
                {stepBarriers[1].isRDS ? ' (决速步)' : ''}
              </text>
            </>
          )}
        </g>
      )}

      {/* 反应热 ΔH 垂直方向箭头 */}
      <line
        x1={toSvgX(70)}
        y1={reactSvgY}
        x2={toSvgX(86)}
        y2={reactSvgY}
        stroke={colors.neutral[400]}
        strokeDasharray="3 3"
      />
      <line
        x1={toSvgX(70)}
        y1={prodSvgY}
        x2={toSvgX(90)}
        y2={prodSvgY}
        stroke={colors.neutral[400]}
        strokeDasharray="3 3"
      />
      <line
        x1={deltaArrowX}
        y1={reactSvgY}
        x2={deltaArrowX}
        y2={isExothermic ? prodSvgY - 4 : prodSvgY + 4}
        stroke={deltaColor}
        strokeWidth={2.5}
      />
      <polygon
        points={
          isExothermic
            ? `${deltaArrowX},${prodSvgY} ${deltaArrowX - 4.5},${prodSvgY - 8} ${deltaArrowX + 4.5},${prodSvgY - 8}`
            : `${deltaArrowX},${prodSvgY} ${deltaArrowX - 4.5},${prodSvgY + 8} ${deltaArrowX + 4.5},${prodSvgY + 8}`
        }
        fill={deltaColor}
      />
      <text
        x={isSmallDeltaH ? deltaArrowX - 6 : deltaArrowX + 8}
        y={
          isSmallDeltaH
            ? Math.max(reactSvgY, prodSvgY) + 18
            : toSvgY(reactY + (prodY - reactY) / 2)
        }
        fontSize={font(13)}
        fontWeight="bold"
        fill={deltaColor}
        textAnchor={isSmallDeltaH ? 'end' : 'start'}
        paintOrder="stroke"
        stroke={colors.neutral.white}
        strokeWidth={3}
      >
        ΔH = {deltaSign}
        {deltaH} kJ/mol
      </text>
    </svg>
  )
}
