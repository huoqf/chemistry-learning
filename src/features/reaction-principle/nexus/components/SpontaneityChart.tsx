import React from 'react'
import { BaseChart, ChartLine, ChartCursor } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import type { SpontaneityData, QuadrantId } from '../types'

interface SpontaneityChartProps {
  spontaneityData: SpontaneityData
  temperature: number
  deltaH: number
  deltaS: number
}

const QUADRANTS: Array<{
  id: QuadrantId
  title: string
  condition: string
  conclusion: string
}> = [
  { id: 'always-spontaneous', title: '一：全温自发', condition: 'ΔH < 0, ΔS > 0', conclusion: '任意温度 ΔG < 0' },
  { id: 'low-t-spontaneous', title: '二：低温自发', condition: 'ΔH < 0, ΔS < 0', conclusion: 'T < Tc 时 ΔG < 0' },
  { id: 'high-t-spontaneous', title: '三：高温自发', condition: 'ΔH > 0, ΔS > 0', conclusion: 'T > Tc 时 ΔG < 0' },
  { id: 'never-spontaneous', title: '四：均非自发', condition: 'ΔH > 0, ΔS < 0', conclusion: '任意温度 ΔG > 0' },
]

const CHART_INITIAL_SIZE = { width: 640, height: 270 }

export const SpontaneityChart: React.FC<SpontaneityChartProps> = ({
  spontaneityData,
  temperature,
  deltaH,
  deltaS,
}) => {
  const linePoints = spontaneityData.points.map((p) => ({ x: p.temperature, y: p.deltaG }))
  const zeroLine = [
    { x: 200, y: 0 },
    { x: 1200, y: 0 },
  ]
  const yVals = linePoints.map((p) => p.y)
  const yMin = Math.min(-100, Math.floor(Math.min(...yVals) / 50) * 50)
  const yMax = Math.max(100, Math.ceil(Math.max(...yVals) / 50) * 50)
  const inDomain = temperature >= 200 && temperature <= 1200
  const tcInDomain =
    spontaneityData.criticalTempK !== null &&
    spontaneityData.criticalTempK >= 200 &&
    spontaneityData.criticalTempK <= 1200

  return (
    <div className="w-full h-full flex flex-col gap-2.5 min-h-0 overflow-hidden">
      {/* 上区：全宽 ΔG-T 直线图 */}
      <div className="flex-1 min-h-0 w-full flex flex-col">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3">
            <span>自由能判据 ΔG(T) = ΔH − TΔS 变温直线</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
              ΔG(T) 曲线
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <span className="w-3.5 h-0.5 inline-block border-t border-dashed" style={{ borderColor: CHART_COLORS.reference }} />
              ΔG = 0 界线
            </span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded font-bold text-xs ${
              spontaneityData.isSpontaneous
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {spontaneityData.isSpontaneous ? 'ΔG < 0 自发进行' : 'ΔG ≥ 0 非自发 (需外界驱动)'}
          </span>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={tcInDomain ? `临界温度 Tc = ${spontaneityData.criticalTempK} K` : undefined}
            xLabel="温度 T / K"
            yLabel="ΔG / (kJ·mol⁻¹)"
            xDomain={[200, 1200]}
            yDomain={[yMin, yMax]}
            initialSize={CHART_INITIAL_SIZE}
          >
            <ChartLine points={zeroLine} color={CHART_COLORS.reference} strokeWidth={1.5} dash={[6, 4]} />
            {tcInDomain && spontaneityData.criticalTempK !== null && (
              <ChartLine
                points={[
                  { x: spontaneityData.criticalTempK, y: yMin },
                  { x: spontaneityData.criticalTempK, y: yMax },
                ]}
                color={CHART_COLORS.compareB}
                strokeWidth={1.3}
                dash={[4, 4]}
              />
            )}
            <ChartLine points={linePoints} color={CHART_COLORS.primary} strokeWidth={2.5} />
            {inDomain && (
              <ChartCursor
                x={temperature}
                dataPoints={[
                  {
                    y: spontaneityData.deltaG,
                    label: `${temperature}K`,
                    series: spontaneityData.isSpontaneous ? 'success' : 'secondary',
                  },
                ]}
              />
            )}
          </BaseChart>
        </div>
      </div>

      {/* 下区：四象限自发方向判据横向矩阵与定量核算 */}
      <div className="shrink-0 flex flex-col gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-800">四象限自发方向判据矩阵</span>
          <div className="flex flex-wrap items-center gap-3 text-slate-700">
            <span>ΔH = {deltaH > 0 ? `+${deltaH}` : deltaH} kJ/mol</span>
            <span>ΔS = {deltaS > 0 ? `+${deltaS}` : deltaS} J/(mol·K)</span>
            <span>T·ΔS = {spontaneityData.tDeltaS} kJ/mol</span>
            <span className="font-bold text-indigo-800">
              临界温度 Tc = {spontaneityData.criticalTempK ? `${spontaneityData.criticalTempK} K` : '无交点 (符号恒定)'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {QUADRANTS.map((q) => {
            const active = q.id === spontaneityData.quadrant
            return (
              <div
                key={q.id}
                className={`p-2 rounded-lg border text-xs transition-all ${
                  active
                    ? 'bg-indigo-50 border-indigo-500 shadow-2xs ring-1 ring-indigo-300'
                    : 'bg-white border-slate-200 text-slate-500 opacity-80'
                }`}
              >
                <div className="font-bold text-slate-900 flex items-center justify-between gap-1">
                  <span>{q.title}</span>
                  <span className="font-mono text-[11px] text-indigo-700">{q.condition}</span>
                </div>
                <div className="text-xs mt-0.5">{q.conclusion}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
