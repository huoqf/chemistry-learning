import React from 'react'
import { BaseChart, ChartCursor, ChartLine } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import type { VantHoffData } from '../types'

interface LnkInvTChartProps {
  vantHoffData: VantHoffData
  temperature: number
  deltaH: number
}

const CHART_INITIAL_SIZE = { width: 620, height: 235 }

export const LnkInvTChart: React.FC<LnkInvTChartProps> = ({
  vantHoffData,
  temperature,
  deltaH,
}) => {
  const { points, invTDomain, currentInvT1000, currentLnK, currentLnKf, currentLnKr } = vantHoffData
  if (points.length === 0) return null

  const lnKPoints = points.map((p) => ({ x: p.invT1000, y: p.lnK }))
  const lnKfPoints = points.map((p) => ({ x: p.invT1000, y: p.lnKf }))
  const lnKrPoints = points.map((p) => ({ x: p.invT1000, y: p.lnKr }))

  const minLnK = Math.min(...lnKPoints.map((p) => p.y), -5)
  const maxLnK = Math.max(...lnKPoints.map((p) => p.y), 5)
  const padK = Math.max(2, (maxLnK - minLnK) * 0.12)

  const rateYs = [...lnKfPoints.map((p) => p.y), ...lnKrPoints.map((p) => p.y)]
  const minRate = Math.min(...rateYs)
  const maxRate = Math.max(...rateYs)
  const padRate = Math.max(2, (maxRate - minRate) * 0.12)

  const inDomain = currentInvT1000 >= invTDomain[0] - 1e-4 && currentInvT1000 <= invTDomain[1] + 1e-4
  const tcInvT1000 =
    vantHoffData.criticalTempK !== null
      ? Math.round((1000 / vantHoffData.criticalTempK) * 1000) / 1000
      : null
  const tcInDomain =
    tcInvT1000 !== null && tcInvT1000 >= invTDomain[0] && tcInvT1000 <= invTDomain[1]

  return (
    <div className="w-full h-full flex flex-col gap-2 min-h-0 overflow-hidden">
      {/* 上图：ln K - (1000/T) 范特霍夫直线图 */}
      <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>
            【信息题素材】ln K - (1000/T)：{deltaH < 0 ? '斜率 > 0 ⇒ 放热 (ΔH < 0)' : '斜率 < 0 ⇒ 吸热 (ΔH > 0)'}
          </span>
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
            ← 升温 (1000/T 减小) ｜ 降温 (1000/T 增大) →
          </span>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={`T = ${temperature} K: ln K = ${currentLnK}, K（p°=100 kPa）≈ ${vantHoffData.currentKDisplay}`}
            xLabel="(1000/T) / K⁻¹"
            yLabel="ln K"
            xDomain={invTDomain}
            yDomain={[Math.floor(minLnK - padK), Math.ceil(maxLnK + padK)]}
            initialSize={CHART_INITIAL_SIZE}
          >
            <ChartLine
              points={[
                { x: invTDomain[0], y: 0 },
                { x: invTDomain[1], y: 0 },
              ]}
              color={CHART_COLORS.reference}
              strokeWidth={1.2}
              dash={[5, 4]}
            />
            <ChartLine points={lnKPoints} color={CHART_COLORS.primary} strokeWidth={2.5} />
            {inDomain && (
              <ChartCursor
                x={currentInvT1000}
                dataPoints={[{ y: currentLnK, label: 'ln K', series: 'primary' }]}
              />
            )}
          </BaseChart>
        </div>
      </div>

      <div className="h-px w-full bg-slate-200 shrink-0" />

      {/* 下图：ln k(正) / ln k(逆) - (1000/T) 速率常数双线交点图 */}
      <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>速率常数双线：K = k(正)/k(逆) ⇒ ln K = ln k(正) - ln k(逆)</span>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareD }} />
              ln k(正)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareA }} />
              ln k(逆)
            </span>
          </div>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={
              tcInDomain
                ? `K = 1 交点: T = ${vantHoffData.criticalTempK} K`
                : '两线纵向差值等于 ln K'
            }
            xLabel="(1000/T) / K⁻¹"
            yLabel="ln k"
            xDomain={invTDomain}
            yDomain={[Math.floor(minRate - padRate), Math.ceil(maxRate + padRate)]}
            initialSize={CHART_INITIAL_SIZE}
          >
            {tcInDomain && tcInvT1000 !== null && (
              <ChartLine
                points={[
                  { x: tcInvT1000, y: Math.floor(minRate - padRate) },
                  { x: tcInvT1000, y: Math.ceil(maxRate + padRate) },
                ]}
                color={CHART_COLORS.reference}
                strokeWidth={1.3}
                dash={[4, 4]}
              />
            )}
            <ChartLine points={lnKfPoints} color={CHART_COLORS.compareD} strokeWidth={2.5} />
            <ChartLine points={lnKrPoints} color={CHART_COLORS.compareA} strokeWidth={2.5} />
            {inDomain && (
              <ChartCursor
                x={currentInvT1000}
                dataPoints={[
                  { y: currentLnKf, label: 'ln k正', series: 'success' },
                  { y: currentLnKr, label: 'ln k逆', series: 'warm' },
                ]}
              />
            )}
          </BaseChart>
        </div>
      </div>
    </div>
  )
}
