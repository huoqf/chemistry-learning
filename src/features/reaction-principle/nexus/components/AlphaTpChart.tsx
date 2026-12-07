import React from 'react'
import { CHART_COLORS, CHEMISTRY_COLORS, colors, withAlpha } from '@/theme'
import type { AlphaTpData } from '../types'

interface AlphaTpChartProps {
  alphaTpData: AlphaTpData
  temperature: number
  pressure: number
  deltaH: number
  gasMolesDiff: number
  font?: (v: number) => number
}

export const AlphaTpChart: React.FC<AlphaTpChartProps> = ({
  alphaTpData,
  temperature,
  pressure,
  deltaH,
  gasMolesDiff,
  font = (v) => v,
}) => {
  const width = 680
  const height = 370
  const padding = { top: 34, right: 64, bottom: 54, left: 68 }

  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const [minT, maxT] = alphaTpData.tempDomain
  const minAlpha = 0
  const maxAlpha = 100

  const toSvgX = (t: number) =>
    padding.left + ((t - minT) / Math.max(1, maxT - minT)) * chartWidth
  const toSvgY = (a: number) =>
    padding.top + chartHeight - ((a - minAlpha) / (maxAlpha - minAlpha)) * chartHeight

  const points = alphaTpData.points
  if (points.length === 0) return null

  let lowPD = ''
  let highPD = ''

  points.forEach((p, i) => {
    const x = toSvgX(p.temperature)
    const yLow = toSvgY(p.alphaLowP)
    const yHigh = toSvgY(p.alphaHighP)

    if (i === 0) {
      lowPD += `M ${x} ${yLow}`
      highPD += `M ${x} ${yHigh}`
    } else {
      lowPD += ` L ${x} ${yLow}`
      highPD += ` L ${x} ${yHigh}`
    }
  })

  const inTempRange = temperature >= minT && temperature <= maxT
  const curX = toSvgX(temperature)
  const curY = toSvgY(alphaTpData.currentAlpha)
  const flipRight = curX > width - padding.right - 210

  const curAlphaHigh = alphaTpData.currentAlphaHighP
  const curAlphaLow = alphaTpData.currentAlphaLowP
  const isEqualVol = gasMolesDiff === 0
  const hideHighPLabel = isEqualVol || Math.abs(alphaTpData.currentAlpha - curAlphaHigh) < 6
  const hideLowPLabel = isEqualVol || Math.abs(alphaTpData.currentAlpha - curAlphaLow) < 6

  const bannerPressurePart =
    gasMolesDiff < 0
      ? '增大 (P₂ > P₁ 时 α₂ > α₁)'
      : gasMolesDiff > 0
      ? '减小 (P₂ > P₁ 时 α₂ < α₁)'
      : '不变 (两条压强线重合)'

  const bannerTempPart =
    deltaH < 0 ? '减小 (ΔH < 0)' : deltaH > 0 ? '增大 (ΔH > 0)' : '不变'

  const highPDesc = isEqualVol ? '(重合)' : gasMolesDiff < 0 ? '(α 较高)' : '(α 较低)'
  const lowPDesc = isEqualVol ? '(重合)' : gasMolesDiff < 0 ? '(α 较低)' : '(α 较高)'

  const xTicks = Array.from({ length: 5 }, (_, idx) =>
    Math.round(minT + ((maxT - minT) * idx) / 4),
  )

  const xAxisEnd = width - padding.right + 15
  const xAxisY = padding.top + chartHeight
  const yAxisTop = padding.top - 15

  return (
    <div className="w-full h-full flex flex-col gap-1.5 min-h-0 overflow-hidden">
      {/* 顶部 HTML 图例与定一议二判据栏（彻底消除 SVG 内部图例遮挡曲线/撞车） */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        <div className="flex flex-wrap items-center gap-3 font-medium text-slate-700">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <span className="w-4 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareD }} />
            {alphaTpData.highPressureLabel} {highPDesc}
          </span>
          <span className="inline-flex items-center gap-1.5 font-bold">
            <span
              className="w-4 h-0.5 inline-block border-t-2"
              style={{
                borderColor: CHART_COLORS.primary,
                borderStyle: isEqualVol ? 'dashed' : 'solid',
              }}
            />
            {alphaTpData.lowPressureLabel} {lowPDesc}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold">
          定一议二：同温加压 α {bannerPressurePart}；升温 α {bannerTempPart}
        </span>
      </div>

      {alphaTpData.nonSpontaneousNote && (
        <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded px-2.5 py-1 shrink-0">
          {alphaTpData.nonSpontaneousNote}
        </div>
      )}

      {/* 纯净 SVG 坐标系 */}
      <div className="flex-1 min-h-0 w-full relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full select-none">
          {[20, 40, 60, 80].map((val) => (
            <g key={val}>
              <line
                x1={padding.left}
                y1={toSvgY(val)}
                x2={width - padding.right}
                y2={toSvgY(val)}
                stroke={withAlpha(colors.neutral[300], 0.5)}
                strokeDasharray="4 4"
              />
              <text
                x={padding.left - 10}
                y={toSvgY(val) + 4}
                fontSize={font(13)}
                fill={colors.neutral[600]}
                textAnchor="end"
              >
                {val}
              </text>
            </g>
          ))}

          {xTicks.map((tVal) => (
            <g key={tVal}>
              <line
                x1={toSvgX(tVal)}
                y1={xAxisY}
                x2={toSvgX(tVal)}
                y2={xAxisY + 5}
                stroke={colors.neutral[400]}
                strokeWidth={1}
              />
              <text
                x={toSvgX(tVal)}
                y={xAxisY + 19}
                fontSize={font(13)}
                fill={colors.neutral[600]}
                textAnchor="middle"
              >
                {tVal}
              </text>
            </g>
          ))}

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

          <text
            x={padding.left + chartWidth / 2}
            y={xAxisY + 40}
            fontSize={font(14)}
            fill={colors.neutral[700]}
            fontWeight="bold"
            textAnchor="middle"
          >
            体系温度 T / K →
          </text>
          <text
            x={padding.left}
            y={padding.top - 14}
            fontSize={font(14)}
            fill={colors.neutral[700]}
            fontWeight="bold"
            textAnchor="start"
          >
            ↑ 平衡转化率 α / %
          </text>

          <path
            d={highPD}
            fill="none"
            stroke={CHART_COLORS.compareD}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d={lowPD}
            fill="none"
            stroke={CHART_COLORS.primary}
            strokeWidth={3}
            strokeDasharray={isEqualVol ? '6 4' : undefined}
            strokeLinecap="round"
          />

          {inTempRange && (
            <>
              <line
                x1={curX}
                y1={padding.top}
                x2={curX}
                y2={xAxisY}
                stroke={CHEMISTRY_COLORS.temperature}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
              <circle
                cx={curX}
                cy={toSvgY(curAlphaHigh)}
                r={5}
                fill={CHART_COLORS.compareD}
                stroke={colors.neutral.white}
                strokeWidth={1.5}
              />
              {!hideHighPLabel && (
                <text
                  x={flipRight ? curX - 8 : curX + 8}
                  y={toSvgY(curAlphaHigh) + (gasMolesDiff < 0 ? -8 : 18)}
                  textAnchor={flipRight ? 'end' : 'start'}
                  fontSize={font(13)}
                  fontWeight="bold"
                  fill={CHART_COLORS.compareD}
                  paintOrder="stroke"
                  stroke={colors.neutral.white}
                  strokeWidth={3}
                >
                  P₂: α={curAlphaHigh}%
                </text>
              )}

              <circle
                cx={curX}
                cy={toSvgY(curAlphaLow)}
                r={5}
                fill={CHART_COLORS.primary}
                stroke={colors.neutral.white}
                strokeWidth={1.5}
              />
              {!hideLowPLabel && (
                <text
                  x={flipRight ? curX - 8 : curX + 8}
                  y={toSvgY(curAlphaLow) + (gasMolesDiff < 0 ? 18 : -8)}
                  textAnchor={flipRight ? 'end' : 'start'}
                  fontSize={font(13)}
                  fontWeight="bold"
                  fill={CHART_COLORS.primary}
                  paintOrder="stroke"
                  stroke={colors.neutral.white}
                  strokeWidth={3}
                >
                  P₁: α={curAlphaLow}%
                </text>
              )}

              <circle
                cx={curX}
                cy={curY}
                r={6.5}
                fill={colors.danger[500]}
                stroke={colors.neutral.white}
                strokeWidth={2}
              />
              <text
                x={flipRight ? curX - 10 : curX + 10}
                y={curY - 12}
                textAnchor={flipRight ? 'end' : 'start'}
                fontSize={font(14)}
                fontWeight="bold"
                fill={colors.danger[600]}
                paintOrder="stroke"
                stroke={colors.neutral.white}
                strokeWidth={3}
              >
                当前 (T={temperature}K, P={pressure}kPa): α ≈ {alphaTpData.currentAlpha}%
              </text>
            </>
          )}
        </svg>
      </div>
    </div>
  )
}
