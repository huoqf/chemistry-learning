import React from 'react'
import { BaseChart, ChartCursor, ChartLine } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import type { KineticsCurvesData } from '../types'

interface KineticsCurvesChartProps {
  kineticsCurvesData: KineticsCurvesData
  temperature: number
  animTime: number
}

const CHART_INITIAL_SIZE = { width: 620, height: 235 }

export const KineticsCurvesChart: React.FC<KineticsCurvesChartProps> = ({
  kineticsCurvesData,
  temperature,
  animTime,
}) => {
  const {
    cond1Label,
    cond2Label,
    alphaTPoints,
    volcanoPoints,
    tempDomain,
    turnoverTempK,
    currentEqAlpha,
    currentMeasuredAlpha,
    nonSpontaneousNote,
  } = kineticsCurvesData

  const visibleAlphaT = alphaTPoints.filter((p) => p.time <= Math.max(0.2, animTime))
  const cond1Points = visibleAlphaT.map((p) => ({ x: p.time, y: p.alphaCond1 }))
  const cond2Points = visibleAlphaT.map((p) => ({ x: p.time, y: p.alphaCond2 }))
  const lastPoint = visibleAlphaT[visibleAlphaT.length - 1] ?? alphaTPoints[0]

  const eqPoints = volcanoPoints.map((p) => ({ x: p.temperature, y: p.alphaEq }))
  const measuredPoints = volcanoPoints.map((p) => ({ x: p.temperature, y: p.alphaMeasured }))
  const inTempDomain = temperature >= tempDomain[0] && temperature <= tempDomain[1]

  return (
    <div className="w-full h-full flex flex-col gap-2 min-h-0 overflow-hidden">
      {/* 上图：先拐先平 α-t 动力学-平衡双曲线 */}
      <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>“先拐先平数值大” α - t 动力学演化</span>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
              {cond1Label}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareA }} />
              {cond2Label}
            </span>
          </div>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={
              lastPoint
                ? `t = ${lastPoint.time.toFixed(1)} s: 条件1 α=${lastPoint.alphaCond1}% ｜ 条件2 α=${lastPoint.alphaCond2}%`
                : undefined
            }
            xLabel="反应时间 t / s"
            yLabel="转化率 α / %"
            xDomain={[0, 10]}
            yDomain={[0, 100]}
            initialSize={CHART_INITIAL_SIZE}
          >
            <ChartLine points={cond1Points} color={CHART_COLORS.primary} strokeWidth={2.5} />
            <ChartLine points={cond2Points} color={CHART_COLORS.compareA} strokeWidth={2.5} />
            {lastPoint && (
              <ChartCursor
                x={lastPoint.time}
                dataPoints={[
                  { y: lastPoint.alphaCond1, label: '条件1(%)', series: 'primary' },
                  { y: lastPoint.alphaCond2, label: '条件2(%)', series: 'warm' },
                ]}
              />
            )}
          </BaseChart>
        </div>
      </div>

      <div className="h-px w-full bg-slate-200 shrink-0" />

      {/* 下图：相同反应时间实测转化率 vs 平衡转化率 (火山图) */}
      <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>相同时间实测 vs 平衡转化率（拐点 ≈ {turnoverTempK} K）</span>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block border-t border-dashed" style={{ borderColor: CHART_COLORS.compareD }} />
              平衡转化率
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareA }} />
              相同时间实测
            </span>
          </div>
        </div>
        {nonSpontaneousNote && (
          <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded px-2.5 py-1 mb-1 shrink-0">
            {nonSpontaneousNote}
          </div>
        )}
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={
              inTempDomain
                ? `T = ${temperature} K: 平衡 ${currentEqAlpha}% / 实测 ${currentMeasuredAlpha}%`
                : `T = ${temperature} K 超出当前反应温区 (${tempDomain[0]}~${tempDomain[1]} K)`
            }
            xLabel="体系温度 T / K"
            yLabel="转化率 α / %"
            xDomain={tempDomain}
            yDomain={[0, 100]}
            initialSize={CHART_INITIAL_SIZE}
          >
            <ChartLine points={eqPoints} color={CHART_COLORS.compareD} strokeWidth={2} dash={[6, 4]} />
            <ChartLine points={measuredPoints} color={CHART_COLORS.compareA} strokeWidth={2.5} />
            {inTempDomain && (
              <ChartCursor
                x={temperature}
                dataPoints={[
                  { y: currentEqAlpha, label: '平衡(%)', series: 'success' },
                  { y: currentMeasuredAlpha, label: '实测(%)', series: 'warm' },
                ]}
              />
            )}
          </BaseChart>
        </div>
      </div>
    </div>
  )
}
