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

const CHART_INITIAL_SIZE = { width: 640, height: 255 }

export const CompetitionControlChart: React.FC<CompetitionControlChartProps> = ({
  competitionData,
  temperature,
  pressure,
  systemName,
}) => {
  const mainPoints = competitionData.points.map((p) => ({ x: p.temperature, y: p.mainSelectivity }))
  const sidePoints = competitionData.points.map((p) => ({ x: p.temperature, y: p.byproductRatio }))
  const { kpThreeLine } = competitionData
  const isTempInRange = temperature >= 250 && temperature <= 650

  return (
    <div className="w-full h-full flex flex-col gap-2.5 min-h-0 overflow-hidden">
      {/* 上区：全宽动力学/热力学选择性曲线 */}
      <div className="flex-1 min-h-0 w-full flex flex-col">
        <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <span>平行竞争（教学示意模型，独立于下方具体反应）</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareD }} />
              主产物(动力学)
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <span className="w-3.5 h-0.5 inline-block border-t border-dashed" style={{ borderColor: CHART_COLORS.compareA }} />
              副产物(热力学)
            </span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded font-bold text-xs ${
              isTempInRange ? 'bg-indigo-50 text-indigo-800' : 'bg-amber-50 text-amber-800'
            }`}
          >
            {isTempInRange
              ? `主产物选择性 ${competitionData.currentMainSelectivity}% (示意量级)`
              : `T=${temperature} K 超出示意窗 (250~650 K)，主产物选择性 ≈ ${competitionData.currentMainSelectivity}%`}
          </span>
        </div>
        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={`主 Ea1 = ${competitionData.eaMain} vs 副 Ea2 = ${competitionData.eaSide} kJ/mol`}
            xLabel="温度 T / K"
            yLabel="产物选择性 / %"
            xDomain={[250, 650]}
            yDomain={[0, 100]}
            initialSize={CHART_INITIAL_SIZE}
          >
            <ChartLine points={mainPoints} color={CHART_COLORS.compareD} strokeWidth={2.5} />
            <ChartLine points={sidePoints} color={CHART_COLORS.compareA} strokeWidth={2} dash={[6, 4]} />
            {isTempInRange && (
              <ChartCursor
                x={temperature}
                dataPoints={[
                  {
                    y: competitionData.currentMainSelectivity,
                    label: '主产物(%)',
                    series: 'success',
                  },
                ]}
              />
            )}
          </BaseChart>
        </div>
      </div>

      {/* 下区：当前体系 Kp 分压三段式双栏卡片 */}
      <div className="shrink-0 grid grid-cols-1 md:grid-cols-2 gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800">
            <span>分压平衡常数 Kp 三段式 ({systemName})</span>
            <span className="text-slate-500 font-normal">
              α = {kpThreeLine.alphaPercent}% ｜ P = {pressure.toFixed(0)} kPa
            </span>
          </div>
          <div className="p-1.5 rounded bg-white border border-slate-200 text-xs">
            <span className="font-bold text-slate-700">始 (mol)：</span>
            <span className="font-mono">{kpThreeLine.initialSummary}</span>
          </div>
          <div className="p-1.5 rounded bg-amber-50/70 border border-amber-200/70 text-xs">
            <span className="font-bold text-amber-800">变 (mol)：</span>
            <span className="font-mono">{kpThreeLine.deltaSummary}</span>
          </div>
          <div className="p-1.5 rounded bg-emerald-50/70 border border-emerald-200/70 text-xs">
            <span className="font-bold text-emerald-800">平 (mol)：</span>
            <span className="font-mono">{kpThreeLine.equilibriumSummary}</span>
          </div>
        </div>

        <div className="p-2.5 bg-indigo-50/70 rounded-lg border border-indigo-200 flex flex-col justify-between gap-1.5">
          <span className="text-xs font-bold text-indigo-900">分压代入表达式 (pᵢ = xᵢ · P总)：</span>
          <div className="bg-white p-2 rounded border border-indigo-100 flex justify-center overflow-x-auto">
            <KatexFormula formula={kpThreeLine.kpFormulaLatex} mode="inline" />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600">{kpThreeLine.kpUnit}</span>
            <span className="font-bold text-indigo-800 text-sm">Kp = {kpThreeLine.kpValueDisplay}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
