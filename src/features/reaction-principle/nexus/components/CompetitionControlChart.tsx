import React from 'react'
import { BaseChart, ChartLine, ChartCursor } from '@/components/Chart'
import { KatexFormula } from '@/components/UI'
import { CHART_COLORS } from '@/theme'
import type { CompetitionData } from '../types'

interface CompetitionControlChartProps {
  competitionData: CompetitionData
  temperature: number
  pressure: number
  systemName: string
}

export const CompetitionControlChart: React.FC<CompetitionControlChartProps> = ({
  competitionData,
  temperature,
  pressure,
  systemName,
}) => {
  const mainPoints = competitionData.points.map((p) => ({ x: p.temperature, y: p.mainSelectivity }))
  const sidePoints = competitionData.points.map((p) => ({ x: p.temperature, y: p.byproductRatio }))
  const { kpThreeLine } = competitionData
  const clampedTemp = Math.min(650, Math.max(250, temperature))

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-3 min-h-0 overflow-hidden">
      <div className="flex-1 min-w-0 h-full flex flex-col">
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <span>通用平行竞争（教学示意模型，独立于右侧具体反应）：主 Ea={competitionData.eaMain} vs 副 Ea={competitionData.eaSide} kJ/mol</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600">
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareD }} />
              主产物(动力学)
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600">
              <span className="w-3 h-0.5 inline-block border-t border-dashed" style={{ borderColor: CHART_COLORS.compareA }} />
              副产物(热力学)
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold">
            主产物选择性 {competitionData.currentMainSelectivity}% (示意量级)
          </span>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title="动力学控制 vs 热力学控制选择性-温度图"
            xLabel="温度 T / K"
            yLabel="产物选择性 / %"
            xDomain={[250, 650]}
            yDomain={[0, 100]}
          >
            <ChartLine points={mainPoints} color={CHART_COLORS.compareD} strokeWidth={2.5} />
            <ChartLine points={sidePoints} color={CHART_COLORS.compareA} strokeWidth={2} dash={[6, 4]} />
            <ChartCursor
              x={clampedTemp}
              dataPoints={[
                {
                  y: competitionData.currentMainSelectivity,
                  label: '主产物(%)',
                  series: 'success',
                },
              ]}
            />
          </BaseChart>
        </div>
      </div>

      <div className="w-full md:w-80 shrink-0 flex flex-col gap-2.5 overflow-y-auto p-3 bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-xs font-bold text-slate-800 border-b border-slate-200 pb-1.5">
          分压平衡常数 Kp 三段式推导 ({systemName})
        </div>

        <div className="p-2 bg-white rounded-lg border border-slate-200 text-xs flex flex-col gap-1.5">
          <div className="flex justify-between text-slate-500 text-[11px]">
            <span>当前转化率 α = {kpThreeLine.alphaPercent}%</span>
            <span>总压 P = {pressure.toFixed(1)} atm</span>
          </div>
          <div className="p-1.5 rounded bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-700">始 (mol)：</span>
            <span className="font-mono text-[11px]">{kpThreeLine.initialSummary}</span>
          </div>
          <div className="p-1.5 rounded bg-amber-50/70 border border-amber-100">
            <span className="font-bold text-amber-800">变 (mol)：</span>
            <span className="font-mono text-[11px]">{kpThreeLine.deltaSummary}</span>
          </div>
          <div className="p-1.5 rounded bg-emerald-50/70 border border-emerald-100">
            <span className="font-bold text-emerald-800">平 (mol)：</span>
            <span className="font-mono text-[11px]">{kpThreeLine.equilibriumSummary}</span>
          </div>
        </div>

        <div className="p-2.5 bg-indigo-50/70 rounded-lg border border-indigo-200 flex flex-col gap-1.5">
          <span className="text-[11px] font-bold text-indigo-900">分压代入表达式 (pᵢ = xᵢ · P总)：</span>
          <div className="bg-white p-2 rounded border border-indigo-100 flex justify-center overflow-x-auto">
            <KatexFormula formula={kpThreeLine.kpFormulaLatex} mode="inline" />
          </div>
          <div className="text-xs font-bold text-indigo-800 text-right">
            当前工况 Kp = {kpThreeLine.kpValueDisplay}
          </div>
        </div>
      </div>
    </div>
  )
}
