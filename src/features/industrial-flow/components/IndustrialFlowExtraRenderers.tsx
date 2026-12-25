/**
 * src/features/industrial-flow/components/IndustrialFlowExtraRenderers.tsx
 * 实验二：热重失重 (TG) 曲线渲染器 + 反应槽微观显色/沉淀动态演示带
 * 遵循 AGENTS.md：SVG 字号统一通过 font(N) 且 N >= 11，颜色统一从 '@/theme' 导入
 */

import React from 'react'
import { ChartContext } from '@/components/Chart'
import { CANVAS_COLORS, CHART_COLORS, CHEMISTRY_COLORS, colors, withAlpha } from '@/theme'
import { CHROMATE_MIDPOINT_PH } from '../hooks/useIndustrialFlowChemistry'
import type { IndustrialFlowSystemId, TgSummary } from '../types'

/**
 * 工序四热重失重 (TG) 曲线渲染器（适用于 al-fe-si 与 mg-ca 煅烧脱水）
 */
export function ThermalDecompositionRenderer({
  tgCurveData,
  tgSummary,
}: {
  tgCurveData: Array<{ temp: number; massRatio: number }>
  tgSummary: TgSummary
}) {
  const ctx = React.useContext(ChartContext)
  if (!ctx || tgCurveData.length === 0) return null

  const { toSvgX, toSvgY, plotOrigin, plotSize, font } = ctx

  let dStr = ''
  tgCurveData.forEach((pt, idx) => {
    const sx = toSvgX(pt.temp)
    const sy = toSvgY(pt.massRatio)
    if (idx === 0) dStr += `M ${sx} ${sy}`
    else dStr += ` L ${sx} ${sy}`
  })

  const resY = toSvgY(tgSummary.theoreticalResidual)

  return (
    <g>
      <line
        x1={plotOrigin.x}
        y1={resY}
        x2={plotOrigin.x + plotSize.width}
        y2={resY}
        stroke={CHEMISTRY_COLORS.equilibrium}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <text
        x={plotOrigin.x + plotSize.width - 6}
        y={resY - 6}
        fontSize={font(11)}
        fill={CHEMISTRY_COLORS.equilibrium}
        textAnchor="end"
        fontWeight="bold"
      >
        理论残留平台：{tgSummary.theoreticalResidual.toFixed(1)}% ({tgSummary.product})
      </text>

      <path
        d={dStr}
        fill="none"
        stroke={CHART_COLORS.compareA}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx={toSvgX(100)}
        cy={toSvgY(100)}
        r={4}
        fill={CHART_COLORS.compareA}
        stroke={CANVAS_COLORS.white}
        strokeWidth={1.5}
      />
      <text
        x={toSvgX(120)}
        y={toSvgY(100) + 14}
        fontSize={font(11)}
        fill={CHART_COLORS.labelText}
        fontWeight="bold"
      >
        100% ({tgSummary.reactant})
      </text>

      <circle
        cx={toSvgX(900)}
        cy={resY}
        r={4}
        fill={CHEMISTRY_COLORS.equilibrium}
        stroke={CANVAS_COLORS.white}
        strokeWidth={1.5}
      />

      <rect
        x={plotOrigin.x + 14}
        y={plotOrigin.y + plotSize.height - 34}
        width={Math.min(plotSize.width - 28, 390)}
        height={24}
        rx={4}
        fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.1)}
        stroke={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.3)}
        strokeWidth={1}
      />
      <text
        x={plotOrigin.x + 22}
        y={plotOrigin.y + plotSize.height - 18}
        fontSize={font(11)}
        fill={CHEMISTRY_COLORS.equilibrium}
        fontWeight="bold"
      >
        失重计算：{tgSummary.lossDesc}
      </text>
    </g>
  )
}

/**
 * Cr-Fe 工序三专属：CrO₄²⁻ / Cr₂O₇²⁻ 酸碱平衡转化物种分布图（纵轴 0~100%，非沉淀曲线）
 */
export function ChromateEquilibriumRenderer({
  chromateCurveData,
  pH,
  safePhRange,
}: {
  chromateCurveData: Array<{ pH: number; chromatePct: number; dichromatePct: number }>
  pH: number
  safePhRange: [number, number]
}) {
  const ctx = React.useContext(ChartContext)
  if (!ctx || chromateCurveData.length === 0) return null

  const { toSvgX, toSvgY, plotOrigin, plotSize, font } = ctx

  let dCh = ''
  let dDi = ''
  chromateCurveData.forEach((pt, idx) => {
    const sx = toSvgX(pt.pH)
    const syCh = toSvgY(pt.chromatePct)
    const syDi = toSvgY(pt.dichromatePct)
    if (idx === 0) {
      dCh += `M ${sx} ${syCh}`
      dDi += `M ${sx} ${syDi}`
    } else {
      dCh += ` L ${sx} ${syCh}`
      dDi += ` L ${sx} ${syDi}`
    }
  })

  const safeX1 = toSvgX(safePhRange[0])
  const safeX2 = toSvgX(safePhRange[1])
  const curX = toSvgX(pH)
  const curDiPct = 100 / (1 + Math.pow(10, pH - CHROMATE_MIDPOINT_PH))
  const curChPct = 100 - curDiPct

  return (
    <g>
      <rect
        x={safeX1}
        y={plotOrigin.y}
        width={Math.max(0, safeX2 - safeX1)}
        height={plotSize.height}
        fill={withAlpha(colors.warning[500], 0.12)}
        stroke={colors.warning[600]}
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      <text
        x={(safeX1 + safeX2) / 2}
        y={plotOrigin.y + plotSize.height - 8}
        fontSize={font(11)}
        fill={colors.warning[700]}
        textAnchor="middle"
        fontWeight="bold"
      >
        酸化转化窗口 [{safePhRange[0]}~{safePhRange[1]}]
      </text>

      <path d={dDi} fill="none" stroke={colors.warning[600]} strokeWidth={2.8} strokeLinecap="round" />
      <path d={dCh} fill="none" stroke={colors.warning[400]} strokeWidth={2.5} strokeDasharray="5 3" strokeLinecap="round" />

      <text x={toSvgX(2.2)} y={toSvgY(86)} fontSize={font(11)} fill={colors.warning[700]} fontWeight="bold">
        Cr₂O₇²⁻ (橙红)
      </text>
      <text x={toSvgX(9.2)} y={toSvgY(86)} fontSize={font(11)} fill={colors.warning[600]} fontWeight="bold">
        CrO₄²⁻ (黄)
      </text>
      <text
        x={plotOrigin.x + plotSize.width - 4}
        y={plotOrigin.y + 14}
        fontSize={font(11)}
        fill={CHART_COLORS.labelText}
        textAnchor="end"
        fontWeight="bold"
      >
        2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (教学示意，非沉淀曲线)
      </text>

      <line
        x1={curX}
        y1={plotOrigin.y}
        x2={curX}
        y2={plotOrigin.y + plotSize.height}
        stroke={CHART_COLORS.primary}
        strokeWidth={1.5}
        strokeDasharray="3 3"
      />
      <circle cx={curX} cy={toSvgY(curDiPct)} r={4.5} fill={colors.warning[600]} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
      <circle cx={curX} cy={toSvgY(curChPct)} r={4.5} fill={colors.warning[400]} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
      <g transform={`translate(${curX}, ${plotOrigin.y - 4})`}>
        <rect x={-26} y={-15} width={52} height={16} rx={3} fill={CHART_COLORS.primary} />
        <text x={0} y={-4} fontSize={font(11)} fill={CANVAS_COLORS.white} fontWeight="bold" textAnchor="middle">
          pH {pH.toFixed(1)}
        </text>
      </g>
    </g>
  )
}

/**
 * Cu-Ni-Ext 工序四专属：干燥 HCl 气流脱水 vs 空气直接加热水解对比视图
 */
export function HydrolysisDehydrationView({
  atmosphere,
}: {
  atmosphere: 'hcl' | 'air'
}) {
  const isHcl = atmosphere === 'hcl'
  return (
    <div className="w-full h-full flex flex-col justify-center items-center p-4 bg-slate-50/70 rounded-lg">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3 text-xs">
        <div className="flex items-center justify-between font-bold text-slate-800">
          <span>工序四核心机理：NiCl₂·6H₂O 控水解脱水（平衡移动对比）</span>
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              isHcl ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
            }`}
          >
            {isHcl ? '当前：干燥 HCl 气流（推荐）' : '当前：空气直接加热（发生水解）'}
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-center text-slate-800 font-semibold">
          NiCl₂ + 2H₂O ⇌ Ni(OH)₂ + 2HCl↑
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div
            className={`p-3 rounded-lg border transition-all ${
              isHcl
                ? 'bg-emerald-50 border-emerald-400 ring-1 ring-emerald-200'
                : 'bg-white border-slate-200 opacity-70'
            }`}
          >
            <div className="font-bold text-emerald-900 mb-1">干燥 HCl 气流中加热</div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              增大 c(HCl) 使水解平衡<strong>左移</strong>，同时气流及时带走水蒸气，抑制 Ni²⁺ 水解，得到纯净<strong>黄色无水 NiCl₂</strong>。
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border transition-all ${
              !isHcl
                ? 'bg-rose-50 border-rose-400 ring-1 ring-rose-200'
                : 'bg-white border-slate-200 opacity-70'
            }`}
          >
            <div className="font-bold text-rose-900 mb-1">空气中直接加热（反例）</div>
            <p className="text-[11px] text-rose-800 leading-relaxed">
              生成的 HCl 随加热逸出，水解平衡<strong>右移</strong>，最终得到灰绿色碱式盐 Ni(OH)Cl 或 NiO 杂质，无法获得无水 NiCl₂！
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * 紧凑微观反应槽实时演示条：随 flowPhase、activeStep、pH 与氧化状态展示溶液显色与沉淀沉降
 */
export function MicroTankReactionStrip({
  systemId,
  activeStep,
  pH,
  isOxidized,
  flowPhase,
  dehydrationAtmosphere = 'hcl',
}: {
  systemId: IndustrialFlowSystemId
  activeStep: number
  pH: number
  isOxidized: boolean
  flowPhase: number
  dehydrationAtmosphere?: 'hcl' | 'air'
}) {
  // 按体系与工序推演溶液色泽与底部沉淀
  let liquidBg = 'bg-sky-100 border-sky-200'
  let liquidDesc = '浅色浸出液'
  let precipitateColor = ''
  let precipitateLabel = ''

  if (systemId === 'cr-fe') {
    if (activeStep === 1) {
      liquidBg = 'bg-amber-200 border-amber-300'
      liquidDesc = '高温碱熔熟料 (黄色 Na₂CrO₄)'
      precipitateColor = 'bg-amber-800'
      precipitateLabel = 'Fe₂O₃'
    } else if (activeStep === 3) {
      if (pH <= 4.5) {
        liquidBg = 'bg-orange-300 border-orange-400'
        liquidDesc = '橙红色 Cr₂O₇²⁻ 主导'
      } else {
        liquidBg = 'bg-yellow-200 border-yellow-300'
        liquidDesc = '黄色 CrO₄²⁻ 主导'
      }
    } else if (activeStep === 4) {
      liquidBg = 'bg-orange-200 border-orange-300'
      liquidDesc = '复分解结晶析出'
      precipitateColor = 'bg-orange-600'
      precipitateLabel = 'K₂Cr₂O₇'
    } else {
      liquidBg = 'bg-yellow-100 border-yellow-200'
      liquidDesc = '微调 pH 除铝硅'
      precipitateColor = 'bg-slate-200'
      precipitateLabel = 'Al(OH)₃/H₂SiO₃'
    }
  } else if (systemId === 'cu-fe' || systemId === 'cu-ni-ext') {
    if (activeStep === 4 && systemId === 'cu-ni-ext') {
      if (dehydrationAtmosphere === 'air') {
        liquidBg = 'bg-slate-200 border-slate-300'
        liquidDesc = '空气直接加热（HCl 逸出，水解变质）'
        precipitateColor = 'bg-emerald-800'
        precipitateLabel = 'Ni(OH)Cl / NiO 杂质'
      } else {
        liquidBg = 'bg-amber-50 border-amber-200'
        liquidDesc = '干燥 HCl 气流加热脱水（抑制水解）'
        precipitateColor = 'bg-amber-400'
        precipitateLabel = '黄色无水 NiCl₂ 固体'
      }
    } else if (activeStep === 3 && systemId === 'cu-ni-ext') {
      liquidBg = 'bg-emerald-100 border-emerald-200'
      liquidDesc = '绿色 Ni²⁺ 留水相'
      precipitateColor = 'bg-slate-900'
      precipitateLabel = '黑色 CuS↓'
    } else if (activeStep === 3 && pH >= 3.2) {
      liquidBg = 'bg-sky-200 border-sky-300'
      liquidDesc = '蓝色 Cu²⁺ 滤液'
      precipitateColor = 'bg-amber-700'
      precipitateLabel = '红褐色 Fe(OH)₃'
    } else {
      liquidBg = 'bg-sky-100 border-sky-200'
      liquidDesc = systemId === 'cu-ni-ext' ? 'Cu²⁺/Ni²⁺ 蓝绿色混合液' : '蓝色 CuSO₄ 溶液'
    }
  } else if (systemId === 'al-fe-si') {
    if (activeStep === 1 || activeStep === 2) {
      liquidBg = 'bg-slate-100 border-slate-200'
      liquidDesc = '无色 [Al(OH)₄]⁻ 碱液'
      precipitateColor = 'bg-red-800'
      precipitateLabel = '赤泥 Fe₂O₃'
    } else if (activeStep === 3) {
      liquidBg = 'bg-slate-50 border-slate-200'
      liquidDesc = pH <= 8.5 ? 'NaHCO₃ 溶液' : '弱碱混合液'
      precipitateColor = 'bg-white border border-slate-300'
      precipitateLabel = '白色 Al(OH)₃'
    } else {
      liquidBg = 'bg-orange-50 border-orange-200'
      liquidDesc = '高温煅烧脱水'
      precipitateColor = 'bg-slate-100 border border-slate-300'
      precipitateLabel = 'Al₂O₃ 固体'
    }
  } else if (systemId === 'li-fe-p') {
    if (activeStep === 4) {
      liquidBg = 'bg-amber-50 border-amber-200'
      liquidDesc = '90℃ 高温 Na₂SO₄ 母液'
      precipitateColor = 'bg-white border border-slate-300'
      precipitateLabel = '白色 Li₂CO₃↓'
    } else {
      liquidBg = 'bg-slate-100 border-slate-200'
      liquidDesc = '富锂清液 (Li⁺)'
      precipitateColor = 'bg-amber-100 border border-amber-300'
      precipitateLabel = 'FePO₄ 滤饼'
    }
  } else {
    // 含铁常规体系（fe-al-mn, fe-cu-zn, ti-fe, ni-co-li, mg-ca）
    if (activeStep === 2) {
      if (systemId === 'ti-fe') {
        liquidBg = isOxidized ? 'bg-emerald-100 border-emerald-200' : 'bg-amber-200 border-amber-300'
        liquidDesc = isOxidized ? '浅绿 Fe²⁺ (已还原防发黄)' : '棕黄 Fe³⁺ (易水解混杂)'
      } else {
        liquidBg = isOxidized ? 'bg-amber-200 border-amber-300' : 'bg-emerald-100 border-emerald-200'
        liquidDesc = isOxidized ? '棕黄 Fe³⁺ (低 pH 易除)' : '浅绿 Fe²⁺ (需高 pH 易共沉)'
      }
    } else if (activeStep === 3) {
      liquidBg = pH >= 4.7 ? 'bg-sky-50 border-sky-200' : 'bg-amber-100 border-amber-200'
      liquidDesc = pH >= 4.7 ? '净化主盐溶液' : '含未除尽 Fe³⁺/Al³⁺'
      if (pH >= 3.2) {
        precipitateColor = 'bg-amber-700'
        precipitateLabel = pH >= 4.7 ? 'Fe(OH)₃ + Al(OH)₃' : 'Fe(OH)₃'
      }
    } else if (activeStep === 4) {
      liquidBg = 'bg-indigo-50 border-indigo-200'
      liquidDesc = '浓缩/结晶/置换提取'
      precipitateColor = 'bg-white border border-indigo-300'
      precipitateLabel = '目标晶体'
    }
  }

  const shimmerOffset = Math.round(((flowPhase * 100) % 100))

  return (
    <div className="mb-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-3 text-[11px] shrink-0">
      <div className={`relative w-20 h-7 rounded border overflow-hidden shrink-0 ${liquidBg}`}>
        <div
          className="absolute inset-0 opacity-25 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
          style={{ transform: `translateX(${shimmerOffset - 50}%)` }}
        />
        {precipitateColor && (
          <div className={`absolute bottom-0 left-0 right-0 h-2 ${precipitateColor}`} />
        )}
      </div>
      <div className="flex items-center gap-2 min-w-0 flex-wrap">
        <span className="font-bold text-slate-700 shrink-0">槽内显色/物相：</span>
        <span className="text-slate-800 font-medium">{liquidDesc}</span>
        {precipitateLabel && (
          <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 text-[10px] font-mono">
            底相：{precipitateLabel}
          </span>
        )}
      </div>
    </div>
  )
}
