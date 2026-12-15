import React, { useMemo } from 'react'
import { ChemistryPanel, type ChemistryQuantity, type Formula } from '@/components/UI'
import { colors } from '@/theme'
import { renderNaText } from '@/utils'
import type { AvogadroParams, AvogadroResult } from '../types'

interface AvogadroRightPanelProps {
  params: AvogadroParams
  chemistry: AvogadroResult
}

export const AvogadroRightPanel: React.FC<AvogadroRightPanelProps> = ({
  params,
  chemistry,
}) => {
  const {
    trapCategory,
    electrolyteItem,
    redoxItem,
    amountValue,
    amountUnit,
    temperatureCondition,
    solutionVolume,
    solutionConcentration,
    matrixStepIndex,
  } = params

  // 1. 输入条件物理量与输出微粒统计量双向联动（严格条件守卫）
  const quantities = useMemo<ChemistryQuantity[]>(() => {
    const list: ChemistryQuantity[] = []

    if (trapCategory === '5-step-matrix') {
      const curStep = chemistry.stepByStepMatrix[matrixStepIndex]
      list.push({
        label: '当前排查步骤',
        value: `第 ${matrixStepIndex + 1} 步`,
        unit: curStep?.stepName ?? '',
        color: colors.primary[600],
      })
      list.push({
        label: '核心核查靶点',
        value: curStep?.checkTarget ?? '',
        unit: '',
        color: colors.success[600],
      })
      return list
    }

    // A. 题设输入参数（按模式过滤无效占位）
    if (trapCategory === 'electrolyte-hydrolysis') {
      if (electrolyteItem === 'NaHSO4-molten') {
        list.push({
          label: '熔融物用量',
          value: `${amountValue}`,
          unit: amountUnit === 'L' ? 'mol' : amountUnit,
          color: colors.primary[600],
        })
      } else if (electrolyteItem === 'solvent-oxygen') {
        list.push({
          label: '46% 乙醇水溶液质量',
          value: `${amountValue}`,
          unit: 'g',
          color: colors.primary[600],
        })
      } else if (electrolyteItem === 'pureH2O') {
        list.push({
          label: '纯水体积 V',
          value: `${solutionVolume.toFixed(1)}`,
          unit: 'L',
          color: colors.primary[600],
        })
      } else if (electrolyteItem === 'missing-volume') {
        list.push({
          label: '已知溶液浓度 c',
          value: `${solutionConcentration.toFixed(2)}`,
          unit: 'mol/L',
          color: colors.primary[600],
        })
        list.push({
          label: '溶液体积 V',
          value: '未给定',
          unit: '',
          color: colors.danger[600],
          highlight: 'negative',
        })
      } else {
        list.push({
          label: '输入溶液体积 V',
          value: `${solutionVolume.toFixed(1)}`,
          unit: 'L',
          color: colors.primary[600],
        })
        list.push({
          label: '输入溶液浓度 c',
          value: `${solutionConcentration.toFixed(2)}`,
          unit: 'mol/L',
          color: colors.primary[600],
        })
        list.push({
          label: '溶质总物质的量 n',
          value: `${(solutionVolume * solutionConcentration).toFixed(2)}`,
          unit: 'mol',
          color: colors.success[600],
        })
      }
    } else {
      list.push({
        label: '题设条件用量',
        value: `${amountValue}`,
        unit: trapCategory === 'structure-bonds' && amountUnit === 'L' ? 'mol' : amountUnit,
        color: colors.primary[600],
      })
      if (trapCategory === 'state-volume' || (trapCategory === 'redox-electron' && amountUnit === 'L')) {
        list.push({
          label: '温度与压强环境',
          value: temperatureCondition === 'standard' ? '标况 (0℃)' : '常温 (25℃)',
          unit: chemistry.isStateGas ? `Vₘ=${chemistry.vmValue} L/mol` : '非气体',
          color: chemistry.isStateGas ? colors.success[600] : colors.danger[600],
        })
      }
    }

    // B. 输出微粒统计量（真实值 vs 错预估陷阱值）
    chemistry.particleStats.forEach((stat) => {
      const formattedVal = stat.isIndeterminate
        ? '无法定值'
        : `${stat.isIndicative ? '≈' : ''}${
            stat.actualMoles >= 100
              ? `${stat.actualMoles.toFixed(0)}+`
              : stat.actualMoles > 0 && stat.actualMoles < 0.001
              ? stat.actualMoles.toExponential(1)
              : stat.actualMoles.toFixed(2)
          }`

      list.push({
        label: renderNaText(stat.label),
        value: formattedVal,
        unit: stat.isIndeterminate ? (
          <span className="text-[11px] font-normal text-rose-600 ml-1">
            {trapCategory === 'electrolyte-hydrolysis' && electrolyteItem === 'missing-volume'
              ? '(缺体积 V)'
              : trapCategory === 'redox-electron' && redoxItem === 'electrolysis-Cu'
              ? '(粗铜含杂质/阳极泥)'
              : '(缺比例/质量)'}
          </span>
        ) : (
          <span className="inline-flex items-baseline gap-1">
            {renderNaText(stat.unit)}
            {stat.isIndicative && (
              <span className="text-[11px] font-normal text-slate-500 ml-1">(示意量级)</span>
            )}
            {stat.isTrap && (
              <span className="text-[11px] font-normal text-rose-600 ml-1">
                {renderNaText(`(错预估 ${stat.theoreticalMoles.toFixed(2)} N_A)`)}
              </span>
            )}
          </span>
        ),
        color: stat.isTrap ? colors.danger[600] : colors.success[600],
        highlight: stat.isTrap ? 'negative' : 'positive',
      })
    })

    return list
  }, [
    trapCategory,
    electrolyteItem,
    redoxItem,
    solutionVolume,
    solutionConcentration,
    amountValue,
    amountUnit,
    temperatureCondition,
    matrixStepIndex,
    chemistry,
  ])

  // 2. 动态公式与反应方程式
  const dynamicFormulas = useMemo<Formula[]>(() => {
    const list: Formula[] = [
      {
        name: '当前考点核心状态/成键/守恒式',
        latex: chemistry.formulaLatex,
        note: chemistry.correctAnswerSummary,
      },
    ]

    if (trapCategory === 'state-volume') {
      list.push({
        name: '气体摩尔体积定义式',
        latex: 'n = \\frac{V}{V_m} \\quad (V_m = 22.4 \\text{ L/mol 仅适用于标况气体})',
        note: '非标况或标况下为固/液态的物质不能直接套用 22.4 L/mol',
      })
    } else if (trapCategory === 'structure-bonds') {
      list.push({
        name: '阿伏加德罗微粒数换算式',
        latex: 'N = n \\cdot N_{\\text{A}} = \\frac{m}{M} \\cdot N_{\\text{A}}',
        note: '注意区分微粒为分子、离子、原子还是 σ/π 键、配位键或中子',
      })
    } else if (trapCategory === 'electrolyte-hydrolysis') {
      list.push({
        name: '物质的量浓度定义式与守恒',
        latex: 'n = c \\cdot V \\implies \\text{元素/物料守恒在电离与水解中恒成立}',
        note: '弱电解质部分电离，盐类微弱水解，缺体积或漏算溶剂水均会出错',
      })
    } else if (trapCategory === 'redox-electron') {
      list.push({
        name: '氧化还原电子转移数求和式',
        latex: 'n_e = n(\\text{变价元素}) \\cdot |\\Delta \\text{化合价}|',
        note: '歧化反应中同种元素升价与降价电子数相等，切勿重复累加',
      })
    } else {
      list.push({
        name: '五步秒杀解题思维链',
        latex: '\\text{审环境} \\to \\text{审状态} \\to \\text{审结构} \\to \\text{审限度} \\to \\text{审电子}',
        note: '遵循排查链，全面避开高考 $N_{\\text{A}}$ 选择题各类设陷',
      })
    }

    return list
  }, [chemistry.formulaLatex, chemistry.correctAnswerSummary, trapCategory])

  return (
    <div className="w-full p-2">
      <ChemistryPanel
        scrollable={false}
        title={renderNaText('阿伏加德罗常数 (N_A) 解题秘籍与粒子统计面板')}
        quantities={quantities}
        formulas={dynamicFormulas}
        gaokaoPoints={chemistry.keyPointAnalysis.map((text) => ({
          text,
          importance: 'gaokao' as const,
        }))}
        warnings={chemistry.substanceWarnings}
      />
    </div>
  )
}
