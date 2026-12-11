import React, { useMemo } from 'react'
import { BaseChart, ChartLine, ChartCursor, useChartContext } from '@/components/Chart'
import { CANVAS_COLORS, CHART_COLORS, CHEMISTRY_COLORS, identityFontScaler } from '@/theme'
import { formatIonizationSymbol } from '../hooks/useElementPeriodicChemistry'
import type { ElementInfo, RadiusCompareGroup, TrendMetric } from '../types'

interface PeriodTrendPoint {
  symbol: string
  name: string
  z: number
  group: string
  value: number
  ionization: number
  electronegativity: number | null
  isAnomaly: boolean
  isIonizationAnomaly: boolean
  reason: string
}

interface TrendOverlayProps {
  points: Array<{ x: number; y: number; z: number; symbol: string; isAnomaly: boolean; isSelected: boolean }>
  onSelectAtomicNumber?: (z: number) => void
}

const TrendPointsOverlay: React.FC<TrendOverlayProps> = ({
  points,
  onSelectAtomicNumber,
}) => {
  const ctx = useChartContext()
  if (!ctx) return null
  const { toSvgX, toSvgY, plotOrigin, plotSize, font } = ctx
  const axisY = plotOrigin.y + plotSize.height

  return (
    <g>
      {points.map((pt) => {
        const sx = toSvgX(pt.x)
        const sy = toSvgY(pt.y)
        return (
          <g
            key={pt.symbol}
            onClick={() => onSelectAtomicNumber?.(pt.z)}
            style={{ cursor: onSelectAtomicNumber ? 'pointer' : 'default' }}
          >
            {/* 精准对齐 X 轴正下方的元素符号刻度 */}
            <line
              x1={sx}
              y1={axisY}
              x2={sx}
              y2={axisY - 5}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={1.4}
            />
            <text
              x={sx}
              y={axisY + font(13) + 4}
              textAnchor="middle"
              fill={pt.isSelected ? CHART_COLORS.primary : CANVAS_COLORS.labelTextLight}
              fontSize={font(13)}
              fontWeight={pt.isSelected ? 'bold' : 'normal'}
            >
              {pt.symbol}
            </text>

            {/* 数据点与透明扩大点击区 */}
            <circle cx={sx} cy={sy} r={15} fill="transparent" />
            {pt.isAnomaly && (
              <circle
                cx={sx}
                cy={sy}
                r={8.5}
                fill="none"
                stroke={CHEMISTRY_COLORS.equilibrium}
                strokeWidth={1.5}
                opacity={0.75}
              />
            )}
            <circle
              cx={sx}
              cy={sy}
              r={pt.isSelected ? 6.5 : pt.isAnomaly ? 5.2 : 4.5}
              fill={pt.isAnomaly ? CHEMISTRY_COLORS.temperature : CHART_COLORS.primary}
              stroke={CANVAS_COLORS.white}
              strokeWidth={1.8}
            />
            <text
              x={sx}
              y={sy - 12}
              textAnchor="middle"
              fill={pt.isAnomaly ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.labelText}
              fontSize={font(13)}
              fontWeight="bold"
            >
              {pt.symbol}
            </text>
          </g>
        )
      })}
    </g>
  )
}

interface PeriodTrendSectionProps {
  currentElement: ElementInfo
  periodFilter: 2 | 3 | 4
  trendMetric: TrendMetric
  periodTrendData: PeriodTrendPoint[]
  onSelectAtomicNumber?: (z: number) => void
}

export const PeriodTrendSection: React.FC<PeriodTrendSectionProps> = ({
  currentElement,
  periodFilter,
  trendMetric,
  periodTrendData,
  onSelectAtomicNumber,
}) => {
  const isIonization = trendMetric === 'ionization'

  const validPoints = useMemo(() => {
    const filtered = isIonization
      ? periodTrendData
      : periodTrendData.filter((d) => d.electronegativity !== null)

    return filtered.map((d, i) => ({
      x: i + 1,
      y: isIonization ? d.ionization : (d.electronegativity as number),
      z: d.z,
      symbol: d.symbol,
      isAnomaly: isIonization ? d.isIonizationAnomaly : false,
      isSelected: d.z === currentElement.z,
    }))
  }, [periodTrendData, isIonization, currentElement.z])

  const yDomain: [number, number] = useMemo(() => {
    if (!isIonization) return [0.5, 4.6]
    if (periodFilter === 2) return [380, 2650]
    if (periodFilter === 3) return [380, 1880]
    return [440, 1650]
  }, [isIonization, periodFilter])

  const selectedPt = validPoints.find((p) => p.z === currentElement.z)
  const inPeriodList = periodTrendData.some((d) => d.z === currentElement.z)
  const periodTitle = periodFilter === 4 ? '第 4 周期 (Zn~Kr)' : `第 ${periodFilter} 周期`

  const anomalySummary = isIonization
    ? periodFilter === 2
      ? '反常实测：I₁(Be)=899 > I₁(B)=801；I₁(N)=1402 > I₁(O)=1314 kJ/mol'
      : periodFilter === 3
      ? '反常实测：I₁(Mg)=738 > I₁(Al)=578；I₁(P)=1012 > I₁(S)=1000 kJ/mol'
      : '反常实测：I₁(Zn)=906 > I₁(Ga)=579；I₁(As)=944 > I₁(Se)=941 kJ/mol'
    : periodFilter === 2
    ? '单调递增：Li(1.0) < Be(1.5) < B(2.0) < C(2.5) < N(3.0) < O(3.5) < F(4.0)'
    : periodFilter === 3
    ? '单调递增：Na(0.9) < Mg(1.2) < Al(1.5) < Si(1.8) < P(2.1) < S(2.5) < Cl(3.0)'
    : '递变区间：Zn(1.6) ~ Ga(1.6) < Ge(1.8) < As(2.0) < Se(2.4) < Br(2.8)'

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="border-b border-slate-200 pb-2 shrink-0">
        <h3 className="font-bold text-slate-800 text-sm">
          {periodTitle} {isIonization ? '第一电离能 (I₁) 趋势与反常' : '鲍林电负性 (χ) 单调递变'}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          点击曲线上任意元素点可切换游标与左侧原子结构
        </p>
        {!inPeriodList && (
          <p className="text-xs text-amber-700 mt-0.5">
            当前元素 {currentElement.symbol} (Z={currentElement.z}) 不在{periodTitle}对比序列内
          </p>
        )}
        {inPeriodList && !isIonization && currentElement.electronegativity === null && (
          <p className="text-xs text-slate-500 mt-0.5">
            {currentElement.symbol} 为 0 族稀有气体，鲍林电负性不标定
          </p>
        )}
      </div>

      <div className="flex-1 min-h-[340px] w-full p-2 rounded-lg border border-slate-200">
        <BaseChart
          xDomain={[0.5, validPoints.length + 0.5]}
          yDomain={yDomain}
          gridCount={{ x: Math.max(2, validPoints.length - 1), y: 4 }}
          formatX={() => ''}
          formatY={(v) => (isIonization ? String(Math.round(v)) : v.toFixed(1))}
          xLabel={`${periodTitle}元素`}
          yLabel={isIonization ? 'I₁ (kJ/mol)' : '电负性 χ'}
        >
          <ChartLine points={validPoints} series="primary" color={CHART_COLORS.primary} strokeWidth={2.4} />
          <TrendPointsOverlay
            points={validPoints}
            onSelectAtomicNumber={onSelectAtomicNumber}
          />
          {selectedPt && (
            <ChartCursor
              x={selectedPt.x}
              formatValue={(v) => (isIonization ? `${Math.round(v)} kJ/mol` : v.toFixed(1))}
              dataPoints={[
                {
                  y: selectedPt.y,
                  label: selectedPt.symbol,
                  series: selectedPt.isAnomaly ? 'warm' : 'primary',
                },
              ]}
            />
          )}
        </BaseChart>
      </div>

      <div className="shrink-0 px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-700 font-mono">
        {anomalySummary}
      </div>
    </div>
  )
}

interface StepIonizationSectionProps {
  currentElement: ElementInfo
  steps: number[]
  ratios: number[]
  maxJumpIndex: number
  hasCredibleJump: boolean
  jumpDescription: string
  activeStepIndex?: number
  font?: (size: number) => number
}

export const StepIonizationSection: React.FC<StepIonizationSectionProps> = ({
  currentElement,
  steps,
  ratios,
  maxJumpIndex,
  hasCredibleJump,
  jumpDescription,
  activeStepIndex = -1,
  font = identityFontScaler,
}) => {
  const maxStepVal = Math.max(...steps, 1000)
  const logMax = Math.log10(maxStepVal)
  const logMin = Math.log10(Math.min(...steps, 350) * 0.65)
  const logSpan = Math.max(0.5, logMax - logMin)

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="border-b border-slate-200 pb-2 shrink-0">
        <h3 className="font-bold text-slate-800 text-sm">
          {currentElement.symbol} ({currentElement.name}) 逐级电离能 (
          {steps.length > 1 ? `${formatIonizationSymbol(1)} ~ ${formatIonizationSymbol(steps.length)}` : formatIonizationSymbol(1)}
          ) 突跃分析
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          纵轴按对数比例展示；可通过下方播放栏分步演示剥离电子与跨层突跃
        </p>
      </div>

      <div className="flex-1 min-h-[300px] p-3 rounded-lg border border-slate-200 flex items-center">
        <svg viewBox="0 0 420 290" className="w-full h-full">
          <text x={24} y={20} fill={CANVAS_COLORS.textMuted} fontSize={font(12)} fontWeight="bold">
            Iₙ (kJ/mol，对数比例)
          </text>

          {/* 3 条淡灰对数参考线 */}
          {[0.25, 0.55, 0.85].map((frac, gIdx) => {
            const gy = 240 - frac * 185
            return (
              <line
                key={gIdx}
                x1={24}
                y1={gy}
                x2={396}
                y2={gy}
                stroke={CANVAS_COLORS.grid}
                strokeWidth={1}
                strokeDasharray="4 4"
              />
            )
          })}

          <line x1={24} y1={240} x2={396} y2={240} stroke={CANVAS_COLORS.axis} strokeWidth={1.6} />
          {steps.map((val, idx) => {
            const totalSteps = steps.length
            const stepSpan = totalSteps > 0 ? 356 / totalSteps : 85
            const barWidth = Math.min(44, stepSpan * 0.52)
            const x = 32 + idx * stepSpan + (stepSpan - barWidth) / 2
            const norm = (Math.log10(Math.max(val, 1)) - logMin) / logSpan
            const h = Math.max(24, Math.min(185, norm * 185))
            const y = 240 - h
            const ratio = ratios[idx]
            const isJumpEdge = hasCredibleJump && idx + 1 === maxJumpIndex
            const isCurrentActive = activeStepIndex === idx

            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={h}
                  rx={5}
                  fill={
                    isJumpEdge
                      ? CHEMISTRY_COLORS.equilibrium
                      : isCurrentActive
                      ? CHEMISTRY_COLORS.temperature
                      : CHEMISTRY_COLORS.concentration
                  }
                  stroke={isCurrentActive ? CANVAS_COLORS.labelText : 'none'}
                  strokeWidth={isCurrentActive ? 1.8 : 0}
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 8}
                  textAnchor="middle"
                  fill={CANVAS_COLORS.labelText}
                  fontSize={font(13)}
                  fontWeight="bold"
                >
                  {formatIonizationSymbol(idx + 1)}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={264}
                  textAnchor="middle"
                  fill={CANVAS_COLORS.labelTextLight}
                  fontSize={font(12)}
                  fontWeight="bold"
                >
                  {val}
                </text>

                {ratio !== undefined && (
                  <g>
                    {isJumpEdge && (
                      <rect
                        x={x + barWidth / 2 + stepSpan / 2 - 26}
                        y={114}
                        width={52}
                        height={22}
                        rx={11}
                        fill={CANVAS_COLORS.dangerBg}
                        stroke={CANVAS_COLORS.dangerBorder}
                      />
                    )}
                    <text
                      x={x + barWidth / 2 + stepSpan / 2}
                      y={129}
                      textAnchor="middle"
                      fill={isJumpEdge ? CANVAS_COLORS.dangerText : CANVAS_COLORS.labelTextLight}
                      fontSize={font(12)}
                      fontWeight="bold"
                    >
                      ×{ratio}
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="shrink-0 px-3 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed">
        {jumpDescription}
      </div>
    </div>
  )
}

interface RadiusComparisonSectionProps {
  group: RadiusCompareGroup
  selectedZ?: number
  selectedCharge?: number | null
  onSelectParticle?: (z: number, charge: number) => void
}

export const RadiusComparisonSection: React.FC<RadiusComparisonSectionProps> = ({
  group,
  selectedZ,
  selectedCharge,
  onSelectParticle,
}) => {
  const maxRadius = Math.max(...group.particles.map((p) => p.radius), 1)
  const normalizedSelectedCharge = selectedCharge ?? 0

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="border-b border-slate-200 pb-2 shrink-0">
        <h3 className="font-bold text-slate-800 text-sm">{group.title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          {group.subtitle}（点击微粒联动左侧能层半径缩放）
        </p>
      </div>

      {/* 上半部：微粒球径直观对比 */}
      <div className="p-3 rounded-lg border border-slate-200 flex flex-wrap items-end justify-center gap-2.5 shrink-0">
        {group.particles.map((p) => {
          const diameter = Math.round(36 + (p.radius / maxRadius) * 40)
          const isAnion = p.charge < 0
          const isCation = p.charge > 0
          const isSelected = selectedZ === p.z && normalizedSelectedCharge === p.charge

          return (
            <button
              key={p.symbol}
              type="button"
              onClick={() => onSelectParticle?.(p.z, p.charge)}
              className={`flex flex-col items-center gap-1 min-w-[54px] p-1.5 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary-600 bg-primary-50/70 shadow-2xs'
                  : 'border-transparent hover:border-neutral-200 hover:bg-neutral-50'
              }`}
            >
              <div
                style={{ width: diameter, height: diameter }}
                className={`rounded-full border-2 flex items-center justify-center shadow-2xs ${
                  isAnion
                    ? 'bg-amber-50 border-amber-500 text-amber-900'
                    : isCation
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-blue-50 border-blue-500 text-blue-900'
                }`}
              >
                <span className="text-xs font-bold leading-none">{p.symbol}</span>
              </div>
              <span className="text-xs font-bold text-slate-700">{p.radius} pm</span>
            </button>
          )
        })}
      </div>

      {/* 下半部：定量比例条对照表（充分利用剩余空间，清晰展示层数与核电荷数关系） */}
      <div className="flex-1 min-h-[160px] p-3 rounded-lg border border-slate-200 flex flex-col justify-center gap-2 overflow-y-auto">
        {group.particles.map((p) => {
          const pct = Math.max(12, Math.round((p.radius / maxRadius) * 100))
          const isSelected = selectedZ === p.z && normalizedSelectedCharge === p.charge
          return (
            <button
              key={p.symbol}
              type="button"
              onClick={() => onSelectParticle?.(p.z, p.charge)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border text-xs transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary-500 bg-primary-50/60 font-semibold'
                  : 'border-transparent hover:bg-neutral-50'
              }`}
            >
              <span className="w-10 text-left font-mono font-bold text-slate-800 shrink-0">
                {p.symbol}
              </span>
              <span className="w-20 text-left text-slate-500 shrink-0 font-mono">
                Z={p.z} · {p.shellCount}层
              </span>
              <div className="flex-1 h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    p.charge < 0 ? 'bg-amber-500' : p.charge > 0 ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-16 text-right font-mono font-bold text-slate-700 shrink-0">
                {p.radius} pm
              </span>
            </button>
          )
        })}
      </div>

      <div className="shrink-0 px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-700">
        {group.ruleSummary}
      </div>
    </div>
  )
}
