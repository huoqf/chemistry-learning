import React, { useMemo } from 'react'
import type { FunctionalGroupItem, TotalConsumptionResult } from '../types'
import { PRESET_MOLECULES, FUNCTIONAL_GROUPS } from '../constants'
import type { QualitativeSimResult } from '../hooks/useOrganicExperimentSim'
import { OrganicExperimentLabScene } from './OrganicExperimentLabScene'
import {
  SCENE_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  PHENOMENON_COLORS,
  FONT,
  withAlpha,
} from '@/theme'

interface OrganicMatrixSceneProps {
  selectedGroup?: FunctionalGroupItem
  groupCounts: Record<string, number>
  consumption: TotalConsumptionResult
  activePresetId?: string
  simResult: QualitativeSimResult
  animProgress: number
  font: (size: number) => number
}

export const OrganicMatrixScene: React.FC<OrganicMatrixSceneProps> = ({
  groupCounts,
  consumption,
  activePresetId,
  simResult,
  animProgress,
  font,
}) => {
  const reagents = [
    { key: 'Na' as const, label: '金属钠 (Na)', value: consumption.Na, unit: 'mol', color: CHEMISTRY_COLORS.concentration },
    { key: 'NaOH' as const, label: '氢氧化钠 (NaOH)', value: consumption.NaOH, unit: 'mol', color: CHEMISTRY_COLORS.indicator },
    { key: 'NaHCO3' as const, label: '碳酸氢钠 (NaHCO₃)', value: consumption.NaHCO3, unit: 'mol', color: CHEMISTRY_COLORS.volume },
    { key: 'Na2CO3' as const, label: '碳酸钠 (Na₂CO₃)', value: consumption.Na2CO3, unit: 'mol', color: CHEMISTRY_COLORS.cation },
    { key: 'Br2' as const, label: '溴水 (Br₂)', value: consumption.Br2, unit: 'mol', color: PHENOMENON_COLORS.br2Water },
    { key: 'H2' as const, label: '氢气 (H₂ 含苯环)', value: consumption.H2, unit: 'mol', color: CHEMISTRY_COLORS.forwardDirection },
  ]

  const maxVal = Math.max(...reagents.map((r) => r.value), 4)

  const activePreset = useMemo(() => {
    if (!activePresetId) return null
    return PRESET_MOLECULES.find((preset) => preset.id === activePresetId) ?? null
  }, [activePresetId])

  const activeGroups = useMemo(() => {
    return Object.entries(groupCounts)
      .filter(([, count]) => count > 0)
      .map(([id, count]) => {
        const group = FUNCTIONAL_GROUPS.find((g) => g.id === id)
        return { group, count }
      })
      .filter((item): item is { group: FunctionalGroupItem; count: number } => Boolean(item.group))
  }, [groupCounts])

  const getBreakdownFormula = (key: keyof typeof consumption.breakdowns) => {
    const items = consumption.breakdowns[key]
    if (!items || items.length === 0) return '0 mol (无反应基团)'
    return items
      .map((item) => `${item.totalMol} mol [${item.groupFormula}]`)
      .join(' + ')
  }

  return (
    <g className="organic-scene">
      <defs>
        <clipPath id="organic-breakdown-clip">
          <rect x={0} y={0} width={388} height={24} rx={5} />
        </clipPath>
      </defs>
      {/* 1. 顶部：当前目标分子核心档案视窗 */}
      <g transform="translate(24, 12)">
        <rect
          x={0}
          y={0}
          width={792}
          height={80}
          rx={14}
          fill={withAlpha(SCENE_COLORS.materials.glass, 0.85)}
          stroke={SCENE_COLORS.materials.glassBorder}
          strokeWidth={1.5}
        />

        <text
          x={20}
          y={26}
          fontSize={font(FONT.label)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
        >
          {activePreset ? activePreset.title : '目标分子模型'}
          <tspan fontSize={font(FONT.annotation)} fill={CANVAS_COLORS.annotation} fontWeight="normal">
            {' '}
            {activePreset ? `(${activePreset.chemicalName})` : '(自定义组合分子体系)'}
          </tspan>
        </text>

        <g transform="translate(20, 40)">
          {activeGroups.length > 0 ? (
            <g>
              <text x={0} y={16} fontSize={font(FONT.small)} fill={CANVAS_COLORS.labelTextLight} fontWeight="medium">
                构成：
              </text>
              {(activeGroups.length > 5 ? activeGroups.slice(0, 4) : activeGroups).map((item, idx) => {
                const posX = 48 + idx * 140
                return (
                  <g key={item.group.id} transform={`translate(${posX}, 0)`}>
                    <rect
                      x={0}
                      y={0}
                      width={132}
                      height={22}
                      rx={5}
                      fill={CANVAS_COLORS.objectFill}
                      stroke={CANVAS_COLORS.axis}
                    />
                    <text
                      x={8}
                      y={15}
                      fontSize={font(FONT.annotation)}
                      fontWeight="bold"
                      fill={CANVAS_COLORS.objectStroke}
                    >
                      {item.group.structureSvg}{' '}
                      <tspan fill={CHEMISTRY_COLORS.concentration}>× {item.count}</tspan>
                    </text>
                  </g>
                )
              })}
              {activeGroups.length > 5 && (
                <g transform="translate(608, 0)">
                  <rect
                    x={0}
                    y={0}
                    width={132}
                    height={22}
                    rx={5}
                    fill={CANVAS_COLORS.objectFillNeutral}
                    stroke={CANVAS_COLORS.axis}
                  />
                  <text
                    x={66}
                    y={15}
                    textAnchor="middle"
                    fontSize={font(FONT.annotation)}
                    fontWeight="bold"
                    fill={CANVAS_COLORS.labelText}
                  >
                    +{activeGroups.length - 4} 项基团
                  </text>
                </g>
              )}
            </g>
          ) : (
            <text x={0} y={16} fontSize={font(FONT.small)} fill={CANVAS_COLORS.textMuted}>
              暂未添加官能团，请在左侧选择经典母题或增加基团数量
            </text>
          )}
        </g>
      </g>

      {/* 2. 中左：定性鉴别实验现象交互动画 */}
      <OrganicExperimentLabScene
        simResult={simResult}
        progress={animProgress}
        font={font}
      />

      {/* 3. 中右：试剂定量消耗与完整加法拆解 */}
      <g transform="translate(392, 104)">
        <rect
          x={0}
          y={0}
          width={424}
          height={432}
          rx={14}
          fill={withAlpha(SCENE_COLORS.materials.glass, 0.58)}
          stroke={SCENE_COLORS.materials.glassBorder}
          strokeWidth={1.2}
        />

        <text
          x={18}
          y={26}
          fontSize={font(FONT.label)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
        >
          {activePreset?.isComparisonPair
            ? '定量对比 (基准：两种分子各 1 mol 合计)'
            : '试剂定量消耗与加法拆解 (基准：1 mol 分子)'}
        </text>

        <g transform="translate(18, 42)">
          {reagents.map((r, idx) => {
            const barWidth = maxVal > 0 ? (r.value / maxVal) * 165 : 0
            const posY = idx * 62
            const breakdownStr = getBreakdownFormula(r.key)
            const displayBreakdown =
              breakdownStr.length > 48 ? `${breakdownStr.slice(0, 46)}…` : breakdownStr

            return (
              <g key={r.label} transform={`translate(0, ${posY})`}>
                {/* 第一行：试剂名 + 进度条 + 消耗摩尔数 */}
                <text
                  x={0}
                  y={16}
                  fontSize={font(FONT.small)}
                  fill={CANVAS_COLORS.labelText}
                  fontWeight="bold"
                >
                  {r.label}
                </text>

                <rect x={146} y={3} width={165} height={16} rx={5} fill={CANVAS_COLORS.gridSubtle} />

                <rect
                  x={146}
                  y={3}
                  width={Math.max(barWidth, 0)}
                  height={16}
                  rx={5}
                  fill={r.color}
                  opacity={r.value > 0 ? 0.95 : 0.25}
                />

                <text
                  x={320}
                  y={16}
                  fontSize={font(FONT.label)}
                  fontWeight="bold"
                  fill={r.value > 0 ? r.color : CANVAS_COLORS.textMuted}
                >
                  {r.value} {r.unit}
                </text>

                {/* 第二行：整行宽完整拆解公式（带裁切与安全省略，纯 Unicode） */}
                <g transform="translate(0, 24)" clipPath="url(#organic-breakdown-clip)">
                  <title>{breakdownStr}</title>
                  <rect
                    x={0}
                    y={0}
                    width={388}
                    height={24}
                    rx={5}
                    fill={r.value > 0 ? CANVAS_COLORS.objectFillNeutral : CANVAS_COLORS.gridSubtle}
                    stroke={r.value > 0 ? CANVAS_COLORS.grid : 'transparent'}
                  />
                  <text
                    x={10}
                    y={16}
                    fontSize={font(FONT.annotation)}
                    fill={r.value > 0 ? CANVAS_COLORS.objectStroke : CANVAS_COLORS.textMuted}
                  >
                    = {displayBreakdown}
                  </text>
                </g>
              </g>
            )
          })}
        </g>
      </g>

      {/* 4. 底部：宏观实验特征产物监控看板 */}
      <g transform="translate(24, 548)">
        <rect
          x={0}
          y={0}
          width={792}
          height={88}
          rx={12}
          fill={withAlpha(SCENE_COLORS.materials.glass, 0.72)}
          stroke={SCENE_COLORS.materials.glassBorder}
          strokeWidth={1}
        />

        <text
          x={18}
          y={22}
          fontSize={font(FONT.small)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
        >
          宏观实验特征产物实时监控看板
        </text>

        <g transform="translate(18, 34)">
          {(() => {
            const productCards: Array<{
              label: string
              valStr: string
              bg: string
              border: string
              textColor: string
              valColor: string
            }> = []

            if (consumption.gasH2 > 0) {
              productCards.push({
                label: '与 Na 反应放 H₂',
                valStr: `${consumption.gasH2} mol`,
                bg: CANVAS_COLORS.objectFill,
                border: CANVAS_COLORS.axis,
                textColor: CANVAS_COLORS.objectStroke,
                valColor: CHEMISTRY_COLORS.concentration,
              })
            }
            if (consumption.gasCO2 > 0) {
              productCards.push({
                label: '与 NaHCO₃ 放 CO₂',
                valStr: `${consumption.gasCO2} mol`,
                bg: withAlpha(CHEMISTRY_COLORS.entropy, 0.08),
                border: withAlpha(CHEMISTRY_COLORS.entropy, 0.3),
                textColor: CHEMISTRY_COLORS.entropy,
                valColor: CHEMISTRY_COLORS.entropy,
              })
            }
            if (consumption.precipitateAg > 0) {
              productCards.push({
                label: '银镜析出 (Ag↓)',
                valStr: `${consumption.precipitateAg} mol`,
                bg: CANVAS_COLORS.objectFillNeutral,
                border: CANVAS_COLORS.axis,
                textColor: CANVAS_COLORS.labelTextLight,
                valColor: CANVAS_COLORS.labelText,
              })
            }
            if (consumption.precipitateCu2O > 0) {
              productCards.push({
                label: '砖红沉淀 (Cu₂O↓)',
                valStr: `${consumption.precipitateCu2O} mol`,
                bg: CANVAS_COLORS.dangerBg,
                border: CANVAS_COLORS.dangerBorder,
                textColor: CANVAS_COLORS.dangerText,
                valColor: PHENOMENON_COLORS.cu2oPrecipitate,
              })
            }
            if ((groupCounts['phenol-oh'] || 0) > 0) {
              productCards.push({
                label: '遇 FeCl₃ 显色',
                valStr: '紫罗兰色',
                bg: withAlpha(PHENOMENON_COLORS.phenolFe3Violet, 0.08),
                border: withAlpha(PHENOMENON_COLORS.phenolFe3Violet, 0.3),
                textColor: PHENOMENON_COLORS.phenolFe3Violet,
                valColor: PHENOMENON_COLORS.phenolFe3Violet,
              })
            }

            if (productCards.length === 0) {
              return (
                <text x={0} y={24} fontSize={font(FONT.small)} fill={CANVAS_COLORS.textMuted}>
                  当前分子体系与 Na/NaHCO₃/银氨/FeCl₃ 不产生上述特征气体、沉淀或紫色显色。
                </text>
              )
            }

            const visibleCards = productCards.slice(0, 5)
            const cardWidth = Math.min(
              180,
              (756 - (visibleCards.length - 1) * 12) / visibleCards.length
            )

            return visibleCards.map((card, idx) => (
              <g key={card.label} transform={`translate(${idx * (cardWidth + 12)}, 0)`}>
                <rect
                  x={0}
                  y={0}
                  width={cardWidth}
                  height={42}
                  rx={6}
                  fill={card.bg}
                  stroke={card.border}
                />
                <text
                  x={10}
                  y={17}
                  fontSize={font(FONT.annotation)}
                  fill={card.textColor}
                >
                  {card.label}
                </text>
                <text
                  x={10}
                  y={35}
                  fontSize={font(FONT.label)}
                  fontWeight="bold"
                  fill={card.valColor}
                >
                  {card.valStr}
                </text>
              </g>
            ))
          })()}
        </g>
      </g>
    </g>
  )
}
