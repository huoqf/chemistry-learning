import React from 'react'
import { BaseChart, ChartLine, ChartCursor } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import type { TitrationParams } from '../types'
import type { useAqueousEquilibria } from '../hooks/useAqueousEquilibria'

interface AqueousEquilibriaCenterViewProps {
  params: TitrationParams
  equilibria: ReturnType<typeof useAqueousEquilibria>
}

export const AqueousEquilibriaCenterView: React.FC<AqueousEquilibriaCenterViewProps> = ({
  params,
  equilibria,
}) => {
  const mode = params.exploreMode ?? 'titration'

  if (mode === 'distribution') {
    const { acid, ph, currentDist, distSeries0, distSeries1, distSeries2 } = equilibria
    return (
      <div className="w-full h-full flex flex-col p-3 gap-2 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 shrink-0">
          <span className="text-xs font-bold text-slate-800">
            二元弱酸分布系数 δ — pH 曲线 ({acid.name} · pKa1={acid.pKa1}, pKa2={acid.pKa2})
          </span>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1" style={{ color: CHART_COLORS.compareA }}>
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareA }} />
              δ({acid.h2aLabel})
            </span>
            <span className="inline-flex items-center gap-1" style={{ color: CHART_COLORS.compareB }}>
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.compareB }} />
              δ({acid.haLabel})
            </span>
            <span className="inline-flex items-center gap-1" style={{ color: CHART_COLORS.primary }}>
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
              δ({acid.a2Label})
            </span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold">
            交点 pH = pKa₁ ({acid.pKa1}) / pKa₂ ({acid.pKa2})
          </span>
        </div>

        <div className="flex-1 min-h-0 w-full relative">
          <BaseChart
            title={`${acid.formula} 水溶液物种分布分数 δ(pH)`}
            xLabel="溶液 pH"
            yLabel="分布系数 δ"
            xDomain={[0, 14]}
            yDomain={[0, 1]}
          >
            <ChartLine points={distSeries0} color={CHART_COLORS.compareA} strokeWidth={2.5} />
            <ChartLine points={distSeries1} color={CHART_COLORS.compareB} strokeWidth={2.5} />
            <ChartLine points={distSeries2} color={CHART_COLORS.primary} strokeWidth={2.5} />
            <ChartCursor
              x={ph}
              dataPoints={[
                { y: currentDist.delta0, label: acid.h2aLabel, series: 'secondary' },
                { y: currentDist.delta1, label: acid.haLabel, series: 'accent' },
                { y: currentDist.delta2, label: acid.a2Label, series: 'primary' },
              ]}
            />
          </BaseChart>
        </div>
      </div>
    )
  }

  const { precipIon, ph, testPm, eqPmAtPh, amphotericDissolved, precipState, allPrecipLines } = equilibria
  const isEqInView = eqPmAtPh >= 0 && eqPmAtPh <= 8
  const cursorDataPoints = [
    ...(isEqInView
      ? [
          {
            y: eqPmAtPh,
            label: '平衡 pM',
            series: 'primary' as const,
          },
        ]
      : []),
    {
      y: testPm,
      label: '测试点 pM',
      series: 'accent' as const,
    },
  ]

  return (
    <div className="w-full h-full flex flex-col p-3 gap-2 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 shrink-0">
        <span className="text-xs font-bold text-slate-800">
          氢氧化物沉淀溶解平衡 pM — pH 直线图 (pM = −lg c(Mⁿ⁺))
        </span>
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold">
          {allPrecipLines.map((line) => {
            const isSel = line.config.id === precipIon.id
            return (
              <span
                key={line.config.id}
                className={`inline-flex items-center gap-1 ${isSel ? 'font-bold underline' : 'opacity-80'}`}
                style={{ color: line.config.color }}
              >
                <span
                  className="w-3 h-0.5 inline-block"
                  style={{
                    borderTop: isSel ? `2px solid ${line.config.color}` : `1.5px dashed ${line.config.color}`,
                  }}
                />
                {line.config.hydroxideFormula}(n={line.config.chargeN})
              </span>
            )
          })}
        </div>
        <span
          className={`text-[11px] px-2 py-0.5 rounded font-bold ${
            precipState === 'precipitate'
              ? 'bg-rose-100 text-rose-800'
              : precipState === 'unsaturated'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {amphotericDissolved
            ? '强碱区 · Al(OH)₃ 两性溶解为 [Al(OH)₄]⁻'
            : precipState === 'precipitate'
            ? `Q > Ksp · 过饱和析出 ${precipIon.hydroxideFormula}↓`
            : precipState === 'unsaturated'
            ? 'Q < Ksp · 不饱和澄清溶液'
            : 'Q = Ksp · 沉淀溶解平衡线'}
          {!amphotericDissolved && !isEqInView ? ` (平衡 pM = ${eqPmAtPh.toFixed(1)} 超出纵轴范围)` : ''}
        </span>
      </div>

      <div className="flex-1 min-h-0 w-full relative">
        <BaseChart
          title="常见金属氢氧化物沉淀溶解平衡直线 (斜率 = +n)"
          xLabel="溶液 pH"
          yLabel="pM = −lg c(Mⁿ⁺)"
          xDomain={[0, 14]}
          yDomain={[0, 8]}
        >
          {allPrecipLines.map((line) => (
            <ChartLine
              key={line.config.id}
              points={line.points}
              color={line.config.color}
              strokeWidth={line.config.id === precipIon.id ? 3 : 1.5}
              dash={line.config.id !== precipIon.id ? [5, 4] : undefined}
            />
          ))}
          <ChartCursor x={ph} dataPoints={cursorDataPoints} />
        </BaseChart>
      </div>
    </div>
  )
}
