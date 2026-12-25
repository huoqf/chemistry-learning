/**
 * src/features/industrial-flow/components/IndustrialFlowCenterView.tsx
 * 实验二：无机工艺流程与沉淀调 pH 工具 - 中屏平行视图 UI (高考标准规范版)
 * 方向 B：工序联动下钻，宏观工艺流程 ➔ 槽体微观机理深度穿透
 */

import React from 'react'
import { BaseChart } from '@/components/Chart'
import { ShieldCheck, AlertTriangle, Layers, Thermometer, Filter } from 'lucide-react'
import { AnimatedFlowchartCard } from './AnimatedFlowchartCard'
import {
  SvgCurveRenderer,
  LeachKineticRenderer,
  OxidationWindowRenderer,
  SolubilityCrystallizeRenderer,
} from './IndustrialFlowStepRenderers'
import {
  ThermalDecompositionRenderer,
  ChromateEquilibriumRenderer,
  HydrolysisDehydrationView,
  MicroTankReactionStrip,
} from './IndustrialFlowExtraRenderers'
import type { IndustrialFlowParams, IndustrialFlowChemistry } from '../types'

interface IndustrialFlowCenterViewProps {
  params: IndustrialFlowParams
  chemistry: IndustrialFlowChemistry
  updateParam: (key: keyof IndustrialFlowParams, value: any) => void
  flowPhase?: number
}

export const IndustrialFlowCenterView: React.FC<IndustrialFlowCenterViewProps> = ({
  params,
  chemistry,
  updateParam,
  flowPhase = 0,
}) => {
  const { pH, systemId, leachTemp, crushSize, oxidantAmount } = params
  const {
    ions,
    safePhRange,
    isPhInSafeRange,
    hasSafeRange,
    curveData,
    leachCurveData,
    solubilityCurveData,
    leachRate,
    isOxidized,
    activeStepInfo,
  } = chemistry

  const activeStep = params.activeStep || 3

  return (
    <div className="w-full h-full flex flex-col p-2.5 gap-2.5 overflow-hidden select-none">
      {/* 上半部分：高考标准方框工艺流程图（相位统一由父级 useGaokaoTimeline 驱动） */}
      <AnimatedFlowchartCard
        systemId={systemId}
        activeStep={activeStep}
        focusTitle={activeStepInfo.title}
        onSelectStep={(step) => updateParam('activeStep', step)}
        chemistry={chemistry}
        pH={pH}
        flowPhase={flowPhase}
      />

      {/* 下半部分：当前选定反应槽的微观机理放大镜 */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 p-3 flex flex-col min-h-0 relative shadow-xs">
        {/* 微观下钻头部导航 */}
        <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200 flex items-center gap-1">
              <Layers className="w-3 h-3 text-indigo-600" />
              槽体微观机理下钻
            </span>
            <h4 className="font-bold text-xs text-slate-800 truncate">
              {activeStepInfo.title}
            </h4>
          </div>

          <span className="text-[10px] text-slate-400 font-mono hidden sm:inline-block">
            {activeStepInfo.focusSubject}
          </span>
        </div>

        {/* 槽内溶液显色与沉淀物相实时演示带 */}
        <MicroTankReactionStrip
          systemId={systemId}
          activeStep={activeStep}
          pH={pH}
          isOxidized={isOxidized}
          flowPhase={flowPhase}
          dehydrationAtmosphere={params.dehydrationAtmosphere ?? 'hcl'}
        />

        {/* 核心微观可视化区域：根据 activeStep 动态呈现 */}
        <div className="flex-1 w-full min-h-0 relative">
          {activeStep === 3 && systemId === 'cr-fe' && chemistry.chromateCurveData ? (
            <BaseChart
              xDomain={[0, 14]}
              yDomain={[0, 100]}
              xLabel="溶液 pH"
              yLabel="Cr(VI) 分布占比 (%)"
              showGrid={true}
            >
              <ChromateEquilibriumRenderer
                chromateCurveData={chemistry.chromateCurveData}
                pH={pH}
                safePhRange={safePhRange}
              />
            </BaseChart>
          ) : activeStep === 3 ? (
            <BaseChart
              xDomain={[0, 14]}
              yDomain={[-12, 0]}
              xLabel="溶液 pH"
              yLabel=""
              showGrid={true}
            >
              <SvgCurveRenderer
                curveData={curveData}
                ions={ions}
                pH={pH}
                safePhRange={safePhRange}
              />
            </BaseChart>
          ) : activeStep === 1 && systemId === 'cr-fe' && chemistry.roastCurveData ? (
            <BaseChart
              xDomain={[500, 1000]}
              yDomain={[0, 100]}
              xLabel="碱熔焙烧温度 (℃)"
              yLabel="Cr(III) 氧化转化率 (%)"
              showGrid={true}
            >
              <LeachKineticRenderer
                leachCurveData={chemistry.roastCurveData.map((pt) => ({
                  temp: pt.temp,
                  leachRate: pt.conversionRate,
                }))}
                currentTemp={params.roastTemp ?? 800}
                currentLeachRate={leachRate}
                crushSize={crushSize}
              />
            </BaseChart>
          ) : activeStep === 1 ? (
            <BaseChart
              xDomain={[20, 90]}
              yDomain={[0, 100]}
              xLabel="浸出温度 (℃)"
              yLabel="浸出率 (%)"
              showGrid={true}
            >
              <LeachKineticRenderer
                leachCurveData={leachCurveData}
                currentTemp={leachTemp}
                currentLeachRate={leachRate}
                crushSize={crushSize}
              />
            </BaseChart>
          ) : activeStep === 2 ? (
            <OxidationWindowRenderer
              systemId={systemId}
              isOxidized={isOxidized}
              oxidantAmount={oxidantAmount}
              hasSafeRange={hasSafeRange}
              safeRangeWidth={Math.max(0, safePhRange[1] - safePhRange[0])}
              targetPrecipPh={ions.find((i) => chemistry.targetIon.includes(i.symbol))?.pHStart ?? safePhRange[1]}
            />
          ) : activeStep === 4 && systemId === 'cu-ni-ext' ? (
            <HydrolysisDehydrationView atmosphere={params.dehydrationAtmosphere ?? 'hcl'} />
          ) : (systemId === 'al-fe-si' || systemId === 'mg-ca') && chemistry.tgCurveData && chemistry.tgSummary ? (
            <BaseChart
              xDomain={[100, 1200]}
              yDomain={[50, 105]}
              xLabel="煅烧温度 (℃)"
              yLabel="固体残留质量分数 (%)"
              showGrid={true}
            >
              <ThermalDecompositionRenderer
                tgCurveData={chemistry.tgCurveData}
                tgSummary={chemistry.tgSummary}
              />
            </BaseChart>
          ) : (
            <BaseChart
              xDomain={[0, 100]}
              yDomain={systemId === 'li-fe-p' ? [0, 2.5] : [0, 120]}
              xLabel="溶液温度 (℃)"
              yLabel="溶解度 (g / 100g 水)"
              showGrid={true}
            >
              <SolubilityCrystallizeRenderer
                solubilityCurveData={solubilityCurveData}
                systemId={systemId}
                crystallizeMethod={params.crystallizeMethod}
              />
            </BaseChart>
          )}
        </div>

        {/* 底部状态条与考点提示 */}
        <div className="mt-1 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">工序设问焦点:</span>
            <span className="text-slate-800 font-medium truncate max-w-[480px]">
              {activeStepInfo.coreQuestion}
            </span>
          </div>

          {activeStep === 3 && (
            <div
              className={`font-semibold flex items-center gap-1 px-2 py-0.5 rounded text-[10px] ${
                isPhInSafeRange
                  ? 'bg-emerald-100 text-emerald-800'
                  : !hasSafeRange
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {isPhInSafeRange ? (
                <>
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  最佳分离 pH [{safePhRange[0]} ~ {safePhRange[1]}]
                </>
              ) : !hasSafeRange ? (
                <>
                  <AlertTriangle className="w-3 h-3 text-rose-600" />
                  无安全分离区间 (曲线重叠共沉淀)
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3 text-amber-600" />
                  偏离分离 pH [{safePhRange[0]} ~ {safePhRange[1]}]
                </>
              )}
            </div>
          )}

          {activeStep === 1 && (
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200">
              <Thermometer className="w-3 h-3 text-indigo-600" />
              {systemId === 'cr-fe'
                ? `焙烧温度: ${params.roastTemp ?? 800}℃ · 转化率: ${leachRate.toFixed(1)}%`
                : `当前温度: ${leachTemp}℃ · 浸出率: ${leachRate.toFixed(1)}%`}
            </div>
          )}

          {activeStep === 4 && (
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
              <Filter className="w-3 h-3 text-amber-600" />
              {systemId === 'li-fe-p'
                ? '推荐操作：90℃ 高温沉淀 Li₂CO₃ ➔ 趁热过滤并用热水洗涤'
                : systemId === 'fe-al-mn'
                ? '推荐操作：蒸发浓缩 (>80℃) 结晶 MnSO₄·H₂O ➔ 趁热过滤并用无水乙醇洗涤'
                : systemId === 'al-fe-si'
                ? '推荐操作：过滤洗涤 Al(OH)₃ ➔ 高温煅烧脱水得 Al₂O₃ (TG残留 65.4%)'
                : systemId === 'mg-ca'
                ? '推荐操作：加碱沉镁过滤洗涤 ➔ 高温煅烧得 MgO (TG残留 69.1%)'
                : systemId === 'cr-fe'
                ? '推荐操作：加 KCl 蒸发趁热过滤除 NaCl ➔ 冷却结晶析出 K₂Cr₂O₇'
                : systemId === 'cu-ni-ext'
                ? '推荐操作：干燥 HCl 气流中加热 NiCl₂·6H₂O 抑制水解制无水盐'
                : '推荐操作：趁热过滤除去高溶解度/不溶杂质 ➔ 冷却结晶析出主产品'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
