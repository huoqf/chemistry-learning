import React from 'react'
import { CHART_COLORS, CHEMISTRY_COLORS, colors, withAlpha } from '@/theme'

interface BoltzmannDistributionChartProps {
  boltzmannData: {
    distribution: { energy: number; fraction: number; isActivated: boolean }[]
    activatedFraction: number
    baselineDistribution?: { energy: number; fraction: number; isActivated: boolean }[]
    baselineActivatedFraction?: number
    baselineEa?: number
    baselineTemp?: number
  }
  eaForward: number
  temperature: number
  font?: (v: number) => number
}

export const BoltzmannDistributionChart: React.FC<BoltzmannDistributionChartProps> = ({
  boltzmannData,
  eaForward,
  temperature,
  font = (v) => v,
}) => {
  const width = 680
  const height = 275
  const padding = { top: 38, right: 48, bottom: 42, left: 68 }

  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const baselineTemp = boltzmannData.baselineTemp ?? 298

  const maxE = Math.max(
    120,
    boltzmannData.distribution[boltzmannData.distribution.length - 1]?.energy ?? 120,
  )
  const maxF = Math.max(
    ...boltzmannData.distribution.map((d) => d.fraction),
    ...(boltzmannData.baselineDistribution?.map((d) => d.fraction) || []),
    0.005,
  )

  const toSvgX = (e: number) => padding.left + (e / maxE) * chartWidth
  const toSvgY = (f: number) => padding.top + chartHeight - (f / maxF) * chartHeight

  let lineD = ''
  let fillD = ''
  boltzmannData.distribution.forEach((d, i) => {
    const x = toSvgX(d.energy)
    const y = toSvgY(d.fraction)
    if (i === 0) lineD += `M ${x} ${y}`
    else lineD += ` L ${x} ${y}`
  })

  const activatedPoints = boltzmannData.distribution.filter((d) => d.isActivated)
  if (activatedPoints.length > 0) {
    const startX = toSvgX(activatedPoints[0].energy)
    const baseY = toSvgY(0)
    fillD = `M ${startX} ${baseY}`
    activatedPoints.forEach((d) => {
      fillD += ` L ${toSvgX(d.energy)} ${toSvgY(d.fraction)}`
    })
    fillD += ` L ${toSvgX(activatedPoints[activatedPoints.length - 1].energy)} ${baseY} Z`
  }

  let baselineLineD = ''
  const isTempChanged = temperature !== baselineTemp
  const isCatalystApplied = Boolean(
    boltzmannData.baselineEa && boltzmannData.baselineEa !== eaForward,
  )
  const hasBaseline = Boolean(
    boltzmannData.baselineDistribution && (isTempChanged || isCatalystApplied),
  )

  if (hasBaseline && boltzmannData.baselineDistribution) {
    boltzmannData.baselineDistribution.forEach((d, i) => {
      const x = toSvgX(d.energy)
      const y = toSvgY(d.fraction)
      if (i === 0) baselineLineD += `M ${x} ${y}`
      else baselineLineD += ` L ${x} ${y}`
    })
  }

  const xAxisEnd = width - padding.right + 15
  const xAxisY = padding.top + chartHeight
  const yAxisTop = padding.top - 15
  const eaX = toSvgX(eaForward)
  const flipEaLeft = eaX > width - padding.right - 210
  const baseEaX = boltzmannData.baselineEa ? toSvgX(boltzmannData.baselineEa) : 0
  const flipBaseEaLeft = baseEaX > width - padding.right - 140

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full select-none">
      {/* 活化高能区阴影 */}
      {fillD && (
        <path
          d={fillD}
          fill={withAlpha(CHEMISTRY_COLORS.temperature, 0.35)}
          stroke="none"
        />
      )}

      {/* 坐标轴 + 内联正方向箭头 */}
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

      {/* 坐标轴标签 */}
      <text
        x={width - padding.right}
        y={xAxisY + 24}
        fontSize={font(14)}
        fill={colors.neutral[700]}
        fontWeight="bold"
        textAnchor="end"
      >
        分子能量 E / (kJ·mol⁻¹) →
      </text>
      <text
        x={padding.left}
        y={padding.top - 14}
        fontSize={font(14)}
        fill={colors.neutral[700]}
        fontWeight="bold"
        textAnchor="start"
      >
        ↑ 分子数百分数 f(E)
      </text>

      {/* 基准态对照曲线 (灰色虚线) */}
      {baselineLineD && (
        <path
          d={baselineLineD}
          fill="none"
          stroke={colors.neutral[400]}
          strokeWidth={2}
          strokeDasharray="4 4"
        />
      )}

      {/* 当前态曲线 */}
      <path
        d={lineD}
        fill="none"
        stroke={CHART_COLORS.primary}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* 基准态 Ea 门槛（与当前 Ea 错开垂直高度，永不撞车） */}
      {isCatalystApplied && boltzmannData.baselineEa && (
        <g>
          <line
            x1={baseEaX}
            y1={padding.top + 8}
            x2={baseEaX}
            y2={xAxisY}
            stroke={colors.neutral[400]}
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          <text
            x={flipBaseEaLeft ? baseEaX - 6 : baseEaX + 6}
            y={padding.top + 22}
            textAnchor={flipBaseEaLeft ? 'end' : 'start'}
            fontSize={font(13)}
            fontWeight="bold"
            fill={colors.neutral[600]}
            paintOrder="stroke"
            stroke={colors.neutral.white}
            strokeWidth={3}
          >
            无催化 Ea={boltzmannData.baselineEa}
          </text>
        </g>
      )}

      {/* 当前活化能 Ea 门槛线 */}
      <line
        x1={eaX}
        y1={padding.top + 10}
        x2={eaX}
        y2={xAxisY}
        stroke={CHEMISTRY_COLORS.temperature}
        strokeWidth={2}
        strokeDasharray="4 4"
      />

      <text
        x={flipEaLeft ? eaX - 8 : eaX + 8}
        y={isCatalystApplied ? padding.top + 44 : padding.top + 26}
        textAnchor={flipEaLeft ? 'end' : 'start'}
        fontSize={font(13)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.temperature}
        paintOrder="stroke"
        stroke={colors.neutral.white}
        strokeWidth={3}
      >
        Ea = {eaForward} kJ/mol
      </text>

      <text
        x={flipEaLeft ? eaX - 8 : eaX + 8}
        y={isCatalystApplied ? padding.top + 64 : padding.top + 46}
        textAnchor={flipEaLeft ? 'end' : 'start'}
        fontSize={font(13)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.temperature}
        paintOrder="stroke"
        stroke={colors.neutral.white}
        strokeWidth={3}
      >
        活化分子占比(示意): {boltzmannData.activatedFraction}%
      </text>

      {/* 活化分子区指向标注 */}
      {activatedPoints.length > 0 && !flipEaLeft && (
        <g>
          <text
            x={toSvgX(Math.min(maxE - 22, eaForward + 28))}
            y={toSvgY(maxF * 0.36)}
            fontSize={font(13)}
            fontWeight="bold"
            fill={CHEMISTRY_COLORS.temperature}
            textAnchor="middle"
            paintOrder="stroke"
            stroke={colors.neutral.white}
            strokeWidth={3}
          >
            活化分子区 (E ≥ Ea)
          </text>
          <line
            x1={toSvgX(Math.min(maxE - 22, eaForward + 28))}
            y1={toSvgY(maxF * 0.3)}
            x2={toSvgX(Math.min(maxE - 22, eaForward + 18))}
            y2={toSvgY(maxF * 0.12)}
            stroke={CHEMISTRY_COLORS.temperature}
            strokeWidth={1.5}
          />
        </g>
      )}
    </svg>
  )
}
