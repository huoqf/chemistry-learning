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

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-3 min-h-0 overflow-hidden">
      <div className="flex-1 min-w-0 h-full flex flex-col">
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3">
            <span>自由能判据 ΔG(T) = ΔH − TΔS 变温直线</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600">
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
              ΔG(T) 曲线
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500">
              <span className="w-3 h-0.5 inline-block border-t border-dashed" style={{ borderColor: CHART_COLORS.reference }} />
              ΔG = 0 界线
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded font-bold ${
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
            title="ΔG — T 化学反应方向复合判据图"
            xLabel="温度 T / K"
            yLabel="ΔG / (kJ·mol⁻¹)"
            xDomain={[200, 1200]}
            yDomain={[yMin, yMax]}
          >
            <ChartLine points={zeroLine} color={CHART_COLORS.reference} strokeWidth={1.5} dash={[6, 4]} />
            <ChartLine points={linePoints} color={CHART_COLORS.primary} strokeWidth={2.5} />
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
          </BaseChart>
        </div>
      </div>

      <div className="w-full md:w-72 shrink-0 flex flex-col gap-2.5 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-xs font-bold text-slate-800 border-b border-slate-200 pb-1.5">
          四象限自发方向判据矩阵
        </div>
        <div className="grid grid-cols-1 gap-2">
          {QUADRANTS.map((q) => {
            const active = q.id === spontaneityData.quadrant
            return (
              <div
                key={q.id}
                className={`p-2 rounded-lg border text-xs transition-all ${
                  active
                    ? 'bg-indigo-50 border-indigo-500 shadow-2xs ring-1 ring-indigo-300'
                    : 'bg-white border-slate-200 text-slate-500 opacity-75'
                }`}
              >
                <div className="font-bold text-slate-900 flex items-center justify-between">
                  <span>{q.title}</span>
                  <span className="font-mono text-[10px] text-indigo-700">{q.condition}</span>
                </div>
                <div className="text-[11px] mt-0.5">{q.conclusion}</div>
              </div>
            )
          })}
        </div>

        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-xs flex flex-col gap-1">
          <div className="font-bold text-slate-800">当前定量核算</div>
          <div className="text-slate-600">ΔH° = {deltaH} kJ/mol</div>
          <div className="text-slate-600">ΔS° = {deltaS} J/(mol·K)</div>
          <div className="text-slate-600">T·ΔS° = {spontaneityData.tDeltaS} kJ/mol</div>
          <div className="font-bold text-indigo-800">
            临界温度 Tc = {spontaneityData.criticalTempK ? `${spontaneityData.criticalTempK} K` : '无交点 (符号恒定)'}
          </div>
        </div>
      </div>
    </div>
  )
}
