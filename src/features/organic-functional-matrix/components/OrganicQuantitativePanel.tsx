import React from 'react'
import { CHEMISTRY_COLORS, PHENOMENON_COLORS, withAlpha } from '@/theme'
import type { PresetMoleculeDetail, TotalConsumptionResult } from '../types'

interface OrganicQuantitativePanelProps {
  consumption: TotalConsumptionResult
  groupCounts: Record<string, number>
  activePreset?: PresetMoleculeDetail | null
}

export const OrganicQuantitativePanel: React.FC<OrganicQuantitativePanelProps> = ({
  consumption,
  groupCounts,
  activePreset,
}) => {
  const reagents = [
    {
      key: 'Na' as const,
      label: '金属钠 (Na)',
      value: consumption.Na,
      color: CHEMISTRY_COLORS.concentration,
      extraTag: consumption.gasH2 > 0 ? `放 ${consumption.gasH2} mol H₂` : undefined,
    },
    {
      key: 'NaOH' as const,
      label: '氢氧化钠 (NaOH)',
      value: consumption.NaOH,
      color: CHEMISTRY_COLORS.indicator,
    },
    {
      key: 'NaHCO3' as const,
      label: '碳酸氢钠 (NaHCO₃)',
      value: consumption.NaHCO3,
      color: CHEMISTRY_COLORS.volume,
      extraTag: consumption.gasCO2 > 0 ? `放 ${consumption.gasCO2} mol CO₂` : undefined,
    },
    {
      key: 'Na2CO3' as const,
      label: '碳酸钠 (Na₂CO₃)',
      value: consumption.Na2CO3,
      color: CHEMISTRY_COLORS.cation,
    },
    {
      key: 'Br2' as const,
      label: '溴水 (Br₂)',
      value: consumption.Br2,
      color: PHENOMENON_COLORS.br2Water,
    },
    {
      key: 'H2' as const,
      label: '氢气 (H₂ 含苯环)',
      value: consumption.H2,
      color: CHEMISTRY_COLORS.forwardDirection,
    },
  ]

  const maxVal = Math.max(...reagents.map((r) => r.value), 4)

  const getBreakdownFormula = (key: keyof typeof consumption.breakdowns) => {
    const items = consumption.breakdowns[key]
    if (!items || items.length === 0) return '0 mol (无反应基团)'
    return items
      .map((item) => `${item.totalMol} mol [${item.groupFormula}]`)
      .join(' + ')
  }

  // 紧凑特征产物徽章列表
  const featureBadges: Array<{ label: string; value: string; color: string }> = []
  if (consumption.gasH2 > 0) {
    featureBadges.push({
      label: '放 H₂↑',
      value: `${consumption.gasH2} mol`,
      color: CHEMISTRY_COLORS.concentration,
    })
  }
  if (consumption.gasCO2 > 0) {
    featureBadges.push({
      label: '放 CO₂↑',
      value: `${consumption.gasCO2} mol`,
      color: CHEMISTRY_COLORS.entropy,
    })
  }
  if (consumption.precipitateAg > 0) {
    featureBadges.push({
      label: '银镜 Ag↓',
      value: `${consumption.precipitateAg} mol`,
      color: CHEMISTRY_COLORS.mass,
    })
  }
  if (consumption.precipitateCu2O > 0) {
    featureBadges.push({
      label: 'Cu₂O↓',
      value: `${consumption.precipitateCu2O} mol`,
      color: PHENOMENON_COLORS.cu2oPrecipitate,
    })
  }
  if ((groupCounts['phenol-oh'] || 0) > 0) {
    featureBadges.push({
      label: 'FeCl₃',
      value: '显紫罗兰色',
      color: PHENOMENON_COLORS.phenolFe3Violet,
    })
  }

  return (
    <div className="h-full overflow-y-auto px-3 py-2.5 border-l border-slate-200/80 flex flex-col justify-between gap-2.5 select-text">
      <div className="space-y-2.5">
        {/* 标题与基准说明 */}
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/80 flex-wrap">
          <h3 className="text-sm font-bold text-slate-800">试剂定量消耗与加法拆解</h3>
          <span className="text-[11px] font-medium text-slate-500">
            {activePreset?.isComparisonPair
              ? '基准：两种分子各 1 mol 合计'
              : '基准：1 mol 分子'}
          </span>
        </div>

        {/* 6 条定量消耗与自动换行拆解 */}
        <div className="space-y-2">
          {reagents.map((r) => {
            const pct = maxVal > 0 ? Math.min(100, (r.value / maxVal) * 100) : 0
            const breakdownStr = getBreakdownFormula(r.key)

            return (
              <div
                key={r.key}
                className="p-2 rounded-lg border border-slate-200/80 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-800 w-32 shrink-0">
                    {r.label}
                  </span>

                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: r.color,
                        opacity: r.value > 0 ? 0.92 : 0.25,
                      }}
                    />
                  </div>

                  <span
                    className="text-xs font-bold tabular-nums w-14 text-right shrink-0"
                    style={{ color: r.value > 0 ? r.color : undefined }}
                  >
                    {r.value} mol
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div
                    className={`text-[11.5px] leading-snug break-words ${
                      r.value > 0 ? 'text-slate-700 font-medium' : 'text-slate-400'
                    }`}
                  >
                    = {breakdownStr}
                  </div>
                  {r.extraTag && (
                    <span
                      className="text-[10.5px] font-bold px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        color: r.color,
                        backgroundColor: withAlpha(r.color, 0.1),
                      }}
                    >
                      {r.extraTag}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 底部紧凑特征产物速览 */}
      <div className="pt-2 border-t border-slate-200/80 space-y-1.5 shrink-0">
        <div className="text-[11px] font-bold text-slate-600">特征实验产物速览：</div>
        {featureBadges.length > 0 ? (
          <div className="flex items-center gap-1.5 flex-wrap">
            {featureBadges.map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border"
                style={{
                  color: b.color,
                  backgroundColor: withAlpha(b.color, 0.08),
                  borderColor: withAlpha(b.color, 0.28),
                }}
              >
                <span>{b.label}</span>
                <span className="font-bold">{b.value}</span>
              </span>
            ))}
          </div>
        ) : (
          <div className="text-[11px] text-slate-400">
            与 Na / NaHCO₃ / 银氨 / 新制 Cu(OH)₂ / FeCl₃ 均不产生特征气体、沉淀或紫色显色。
          </div>
        )}
      </div>
    </div>
  )
}
