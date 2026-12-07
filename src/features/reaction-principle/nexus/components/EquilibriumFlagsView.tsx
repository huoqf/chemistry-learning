import React from 'react'
import { BaseChart, ChartCursor, ChartLine } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import type { EquilibriumFlagsData } from '../types'

interface EquilibriumFlagsViewProps {
  equilibriumFlagsData: EquilibriumFlagsData
  systemName: string
}

const CHART_INITIAL_SIZE = { width: 640, height: 250 }

export const EquilibriumFlagsView: React.FC<EquilibriumFlagsViewProps> = ({
  equilibriumFlagsData,
  systemName,
}) => {
  const {
    vesselMode,
    flags,
    hasFeedRatio,
    feedPoints,
    xDomain,
    xLabel,
    optimalRatio,
    currentX,
    currentAlphaA,
    currentAlphaB,
    currentProductFrac,
    singleReactantNote,
  } = equilibriumFlagsData

  const alphaAPoints = feedPoints.map((p) => ({ x: p.x, y: p.alphaA }))
  const alphaBPoints = feedPoints.map((p) => ({ x: p.x, y: p.alphaB }))
  const prodPoints = feedPoints.map((p) => ({ x: p.x, y: p.productFrac }))
  const inDomain = currentX >= xDomain[0] && currentX <= xDomain[1]

  return (
    <div className="w-full h-full flex flex-col gap-2.5 min-h-0 overflow-hidden">
      {/* 上区：全宽投料比/压强曲线图 */}
      <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>
            {hasFeedRatio
              ? `投料比规律 (${systemName})：按计量数比 ${optimalRatio}:1 投料时产物含量最大`
              : `单反应物充量/压强效应 (${systemName})`}
          </span>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
              {hasFeedRatio ? 'α(A)' : '转化率 α'}
            </span>
            {hasFeedRatio && (
              <span className="inline-flex items-center gap-1">
                <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareA }} />
                α(B)
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareD }} />
              产物百分含量
            </span>
          </div>
        </div>
        {singleReactantNote && (
          <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded px-2.5 py-1 mb-1 shrink-0">
            {singleReactantNote}
          </div>
        )}
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={
              hasFeedRatio
                ? `投料比 = ${currentX}: α(A)=${currentAlphaA}%, α(B)=${currentAlphaB}%, 产物=${currentProductFrac}%`
                : `总压 P = ${currentX} kPa: α=${currentAlphaA}%, 产物=${currentProductFrac}%`
            }
            xLabel={xLabel}
            yLabel="转化率 / 产物百分含量 (%)"
            xDomain={xDomain}
            yDomain={[0, 100]}
            initialSize={CHART_INITIAL_SIZE}
          >
            {hasFeedRatio && optimalRatio !== null && (
              <ChartLine
                points={[
                  { x: optimalRatio, y: 0 },
                  { x: optimalRatio, y: 100 },
                ]}
                color={CHART_COLORS.reference}
                strokeWidth={1.3}
                dash={[4, 4]}
              />
            )}
            <ChartLine points={alphaAPoints} color={CHART_COLORS.primary} strokeWidth={2.5} />
            {hasFeedRatio && (
              <ChartLine points={alphaBPoints} color={CHART_COLORS.compareA} strokeWidth={2.2} />
            )}
            <ChartLine points={prodPoints} color={CHART_COLORS.compareD} strokeWidth={2.5} dash={[6, 3]} />
            {inDomain && (
              <ChartCursor
                x={currentX}
                dataPoints={
                  hasFeedRatio
                    ? [
                        { y: currentAlphaA, label: 'α(A)', series: 'primary' },
                        { y: currentAlphaB, label: 'α(B)', series: 'warm' },
                        { y: currentProductFrac, label: '产物%', series: 'success' },
                      ]
                    : [
                        { y: currentAlphaA, label: 'α%', series: 'primary' },
                        { y: currentProductFrac, label: '产物%', series: 'success' },
                      ]
                }
              />
            )}
          </BaseChart>
        </div>
      </div>

      {/* 下区：平衡状态标志动态判别横向卡片网格 */}
      <div className="shrink-0 flex flex-col gap-1.5 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1">
          <span className="text-xs font-bold text-slate-800">
            平衡标志判别 ({vesselMode === 'constant-v' ? '恒温恒容' : '恒温恒压'})
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
            变量不变即平衡
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {flags.map((item) => (
            <div
              key={item.criterion}
              className={`p-2 rounded-lg border text-xs ${
                item.isVariable
                  ? 'bg-emerald-50/60 border-emerald-200'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="font-bold text-slate-800">{item.criterion}</span>
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                    item.isVariable
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.verdict}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-snug">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
