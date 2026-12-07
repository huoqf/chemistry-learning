import React from 'react'
import { EquilibriumChart, RelationChart } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import { EnergyProfileChart } from './EnergyProfileChart'
import { BoltzmannDistributionChart } from './BoltzmannDistributionChart'
import { LnkInvTChart } from './LnkInvTChart'
import { AlphaTpChart } from './AlphaTpChart'
import { SpontaneityChart } from './SpontaneityChart'
import { CompetitionControlChart } from './CompetitionControlChart'
import { KineticsCurvesChart } from './KineticsCurvesChart'
import { EquilibriumFlagsView } from './EquilibriumFlagsView'
import type { NexusParams } from '../types'
import type { ReactionPrincipleChemistryResult } from '../hooks/useReactionPrincipleChemistry'

interface ReactionPrincipleCenterViewProps {
  params: NexusParams
  chemistry: ReactionPrincipleChemistryResult
  animTime: number
  energyProgress: number
}

const DUAL_CHART_INITIAL_SIZE = { width: 620, height: 235 }

export const ReactionPrincipleCenterView: React.FC<ReactionPrincipleCenterViewProps> = ({
  params,
  chemistry,
  animTime,
  energyProgress,
}) => {
  const fullHistory = chemistry.history
  const visibleHistory = fullHistory.filter((p) => p.time <= Math.max(0.2, animTime))
  const forwardPoints = visibleHistory.map((p) => ({ x: p.time, y: p.vForward }))
  const reversePoints = visibleHistory.map((p) => ({ x: p.time, y: p.vReverse }))
  const reactantConcPoints = visibleHistory.map((p) => ({ x: p.time, y: p.cReactant }))
  const productConcPoints = visibleHistory.map((p) => ({ x: p.time, y: p.cProduct }))

  const maxV = Math.max(
    2.4,
    ...fullHistory.map((p) => p.vForward),
    ...fullHistory.map((p) => p.vReverse),
  )
  const maxC = Math.max(
    2.8,
    ...fullHistory.map((p) => p.cReactant),
    ...fullHistory.map((p) => p.cProduct),
  )
  const currentCursorTime = visibleHistory[visibleHistory.length - 1]?.time ?? 0

  const perturbPoint = fullHistory.find((p) => p.time === 4.0)
  const leChatelierBadge = (() => {
    if (!perturbPoint) return null
    const diff = perturbPoint.vForward - perturbPoint.vReverse
    if (Math.abs(diff) < 1e-3) {
      const hasCat = params.catalyst !== 'none'
      const hasInertV = params.inertGasMode === 'constant-v'
      const hasChange =
        hasCat ||
        hasInertV ||
        params.temperature !== chemistry.system.defaultTemp ||
        params.pressure !== chemistry.system.defaultPressure ||
        params.addedReactant > 0 ||
        params.inertGasMode !== 'none'
      return {
        text: hasChange ? 'v(正) = v(逆)，平衡不移动' : '当前无扰动（请调节左屏温度/压强/浓度）',
        cls: hasChange ? 'bg-slate-100 text-slate-700' : 'bg-amber-50 text-amber-800',
      }
    }
    return diff > 0
      ? { text: 'v(正) > v(逆)，平衡正向移动', cls: 'bg-emerald-100 text-emerald-800' }
      : { text: 'v(逆) > v(正)，平衡逆向移动', cls: 'bg-rose-100 text-rose-800' }
  })()

  const perturbMarker = [
    {
      x: 4.0,
      axis: 'vertical' as const,
      label: 't₁ 改变条件',
      color: CHART_COLORS.compareB,
    },
  ]

  const chartTitle =
    params.chartTab === 'spontaneity'
      ? '方向维度：ΔG = ΔH − TΔS 自发判据'
      : params.chartTab === 'energy-profile'
      ? '速率维度：活化能与玻尔兹曼分布'
      : params.chartTab === 'le-chatelier'
      ? '限度维度：勒夏特列平衡移动'
      : params.chartTab === 'kinetics-curves'
      ? '速率×限度：先拐先平与火山曲线'
      : params.chartTab === 'lnk-invt'
      ? '定量维度：范特霍夫与速率常数'
      : params.chartTab === 'alpha-tp'
      ? '限度维度：平衡转化率 α-T-P'
      : params.chartTab === 'equilibrium-flags'
      ? '平衡标志判别与投料比规律'
      : '耦合维度：竞争选择性与 Kp 三段式'

  const baselineTemp = chemistry.boltzmannData.baselineTemp ?? 298
  const isCatalystApplied = params.catalyst !== 'none'
  const energyHeaderHint =
    params.catalyst === 'catalyst-b'
      ? `决速步为第 ${chemistry.rdsIndex} 步 (相对能垒 ΔEa${chemistry.rdsIndex} 最大)`
      : '催化剂同等降低 Ea(正) 与 Ea(逆)，ΔH 恒定'
  const boltzmannHeaderHint = isCatalystApplied
    ? '能量分布不变，Ea 门槛向左降低'
    : params.temperature > baselineTemp
    ? '升温：曲线右移变宽变矮，Ea 不变'
    : params.temperature < baselineTemp
    ? '降温：曲线左移变窄变高，活化分子减少'
    : `实线为当前 ${params.temperature} K`

  return (
    <div className="w-full h-full flex flex-col overflow-hidden p-3">
      {/* 顶部探究图谱 Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">{chartTitle}</span>
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
            {chemistry.system.name}
          </span>
        </div>
        {params.chartTab === 'le-chatelier' && leChatelierBadge && (
          <span className={`text-xs px-2.5 py-0.5 rounded font-bold ${leChatelierBadge.cls}`}>
            {leChatelierBadge.text}
          </span>
        )}
      </div>

      {/* 主视图 Chart 区域 */}
      <div className="flex-1 w-full min-h-0 relative overflow-hidden flex items-center justify-center">
        {params.chartTab === 'energy-profile' && (
          <div className="w-full h-full flex flex-col gap-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
              <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  反应势能历程与过渡态
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold ${
                    params.catalyst === 'catalyst-b'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-indigo-50 text-indigo-700'
                  }`}
                >
                  {energyHeaderHint}
                </span>
              </div>
              <div className="flex-1 min-h-0 w-full relative">
                <EnergyProfileChart
                  tsPoints={chemistry.tsPoints}
                  eaForward={chemistry.eaForward}
                  eaReverse={chemistry.eaReverse}
                  deltaH={chemistry.system.deltaH}
                  catalyst={params.catalyst}
                  baseEaForward={chemistry.system.baseEaForward}
                  stepBarriers={chemistry.stepBarriers}
                  rdsIndex={chemistry.rdsIndex}
                  animPhase={energyProgress}
                />
              </div>
            </div>

            <div className="h-px w-full bg-slate-200 shrink-0" />

            <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
              <div className="text-xs font-bold text-slate-700 mb-1 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  玻尔兹曼能量分布 ({boltzmannHeaderHint})
                </span>
                <div className="flex items-center gap-3 font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-3.5 h-0.5 inline-block" style={{ backgroundColor: CHART_COLORS.primary }} />
                    当前 {params.temperature} K
                  </span>
                  {(params.temperature !== baselineTemp || isCatalystApplied) && (
                    <span className="inline-flex items-center gap-1">
                      <span className="w-3.5 h-0.5 inline-block border-t-2 border-dashed border-slate-400" />
                      基准 {baselineTemp} K
                    </span>
                  )}
                </div>
              </div>
              <div className="flex-1 min-h-0 w-full relative">
                <BoltzmannDistributionChart
                  boltzmannData={chemistry.boltzmannData}
                  eaForward={chemistry.eaForward}
                  temperature={params.temperature}
                />
              </div>
            </div>
          </div>
        )}

        {params.chartTab === 'le-chatelier' && (
          <div className="w-full h-full flex flex-col gap-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
              <div className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                反应速率 - 时间 (v - t) 突变图谱
              </div>
              <div className="flex-1 min-h-0 w-full relative">
                <EquilibriumChart
                  forwardPoints={forwardPoints}
                  reversePoints={reversePoints}
                  xDomain={[0, 10]}
                  yDomain={[0, Math.ceil(maxV * 10) / 10]}
                  currentTime={currentCursorTime}
                  markers={perturbMarker}
                  xLabel="时间 t / s"
                  yLabel="反应速率 v / (mol·L⁻¹·s⁻¹)"
                  title=""
                  initialSize={DUAL_CHART_INITIAL_SIZE}
                />
              </div>
            </div>

            <div className="h-px w-full bg-slate-200 shrink-0" />

            <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden">
              <div className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                物质浓度 - 时间 (c - t) 演化图谱
              </div>
              <div className="flex-1 min-h-0 w-full relative">
                <RelationChart
                  points={reactantConcPoints}
                  additionalSeries={[
                    {
                      points: productConcPoints,
                      label: `c(${chemistry.system.productLabel})`,
                      color: CHART_COLORS.compareA,
                      strokeWidth: 2,
                    },
                  ]}
                  xDomain={[0, 10]}
                  yDomain={[0, Math.ceil(maxC * 10) / 10]}
                  cursorX={currentCursorTime}
                  markers={perturbMarker}
                  mainLabel={`c(${chemistry.system.reactantLabel.split(/[, ]/)[0]})`}
                  color={CHART_COLORS.primary}
                  xLabel="时间 t / s"
                  yLabel="物质浓度 c / (mol·L⁻¹)"
                  initialSize={DUAL_CHART_INITIAL_SIZE}
                />
              </div>
            </div>
          </div>
        )}

        {params.chartTab === 'kinetics-curves' && (
          <KineticsCurvesChart
            kineticsCurvesData={chemistry.kineticsCurvesData}
            temperature={params.temperature}
            animTime={animTime}
          />
        )}

        {params.chartTab === 'lnk-invt' && (
          <LnkInvTChart
            vantHoffData={chemistry.vantHoffData}
            temperature={params.temperature}
            deltaH={chemistry.system.deltaH}
          />
        )}

        {params.chartTab === 'alpha-tp' && (
          <div className="w-full h-full min-h-0 relative flex items-center justify-center p-1">
            <AlphaTpChart
              alphaTpData={chemistry.alphaTpData}
              temperature={params.temperature}
              pressure={params.pressure}
              deltaH={chemistry.system.deltaH}
              gasMolesDiff={chemistry.system.gasMolesDiff}
            />
          </div>
        )}

        {params.chartTab === 'spontaneity' && (
          <SpontaneityChart
            spontaneityData={chemistry.spontaneityData}
            temperature={params.temperature}
            deltaH={chemistry.system.deltaH}
            deltaS={chemistry.system.deltaS}
          />
        )}

        {params.chartTab === 'equilibrium-flags' && (
          <EquilibriumFlagsView
            equilibriumFlagsData={chemistry.equilibriumFlagsData}
            systemName={chemistry.system.name}
          />
        )}

        {params.chartTab === 'competition' && (
          <CompetitionControlChart
            competitionData={chemistry.competitionData}
            temperature={params.temperature}
            pressure={params.pressure}
            systemName={chemistry.system.name}
          />
        )}
      </div>
    </div>
  )
}
