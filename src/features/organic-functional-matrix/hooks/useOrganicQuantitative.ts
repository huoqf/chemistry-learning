import { useMemo } from 'react'
import { FUNCTIONAL_GROUPS } from '../constants'
import type { TotalConsumptionResult } from '../types'

/**
 * useOrganicQuantitative — 计算任意官能团组合与高考核心试剂反应的摩尔消耗比与来源拆解
 *
 * @param groupCounts 官能团 ID -> 数量的键值对
 */
export function useOrganicQuantitative(
  groupCounts: Record<string, number>,
  presetId?: string
): TotalConsumptionResult {
  return useMemo(() => {
    let totalNa = 0
    let totalNaOH = 0
    let totalNaHCO3 = 0
    let totalNa2CO3 = 0
    let totalBr2 = 0
    let totalH2 = 0
    let gasH2 = 0
    let gasCO2 = 0
    let precipitateAg = 0
    let precipitateCu2O = 0

    const breakdowns: TotalConsumptionResult['breakdowns'] = {
      Na: [],
      NaOH: [],
      NaHCO3: [],
      Na2CO3: [],
      Br2: [],
      H2: [],
    }

    // 检查是否为水杨醛/水杨酸甲酯（邻位被取代占据，酚环浓溴水仅发生 2 处取代）
    const nonBenzeneCount = Object.entries(groupCounts).filter(
      ([id, c]) => id !== 'benzene-ring' && c > 0
    ).length
    const isSalicylaldehyde =
      presetId === 'salicylaldehyde' ||
      (groupCounts['aldehyde-cho'] === 1 &&
        groupCounts['phenol-oh'] === 1 &&
        nonBenzeneCount === 2 &&
        presetId !== undefined)
    const isMethylSalicylate = presetId === 'methyl-salicylate'
    const isOrthoSubstitutedPhenol = isSalicylaldehyde || isMethylSalicylate
    // 检查是否为甲酸苯酯母题（只有 1 个酚酯基，无独立醛基官能团，但结构含甲酰基能发生银镜/新制 Cu(OH)₂ 反应）
    const isFormicPhenylEster = presetId === 'formic-phenyl-ester'

    Object.entries(groupCounts).forEach(([groupId, count]) => {
      if (count <= 0) return
      const group = FUNCTIONAL_GROUPS.find((g) => g.id === groupId)
      if (!group) return

      // Na
      if (group.consumptions.Na > 0) {
        const mol = group.consumptions.Na * count
        totalNa += mol
        breakdowns.Na.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup: group.consumptions.Na,
          totalMol: mol,
          reason: groupId === 'carboxyl-cooh' ? '羧基活泼氢置换' : '羟基活泼氢置换',
        })
      }

      // NaOH
      if (group.consumptions.NaOH > 0) {
        const mol = group.consumptions.NaOH * count
        totalNaOH += mol
        let reason = '酸碱中和'
        if (groupId === 'phenol-ester') {
          reason = '酚酯水解（1 羧酸盐 + 1 酚钠，消耗 2 NaOH）'
        } else if (groupId === 'ester-coor') {
          reason = '普通酯水解（1 羧酸盐 + 1 醇）'
        } else if (groupId === 'halo-halogen') {
          reason = '卤代烃水解（生成醇和 NaX）'
        } else if (groupId === 'peptide-amide') {
          reason = '酰胺键碱性水解'
        } else if (groupId === 'cyano-cn') {
          reason = '氰基碱性水解生成羧酸盐（释放 NH₃）'
        } else if (groupId === 'carbonate-ester') {
          reason = '碳酸酯基水解（生成碳酸盐与醇，消耗 2 NaOH）'
        }
        breakdowns.NaOH.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup: group.consumptions.NaOH,
          totalMol: mol,
          reason,
        })
      }

      // NaHCO3
      if (group.consumptions.NaHCO3 > 0) {
        const mol = group.consumptions.NaHCO3 * count
        totalNaHCO3 += mol
        breakdowns.NaHCO3.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup: group.consumptions.NaHCO3,
          totalMol: mol,
          reason: '强酸制弱酸，释放 CO₂ 气体',
        })
      }

      // Na2CO3
      if (group.consumptions.Na2CO3 > 0) {
        const mol = group.consumptions.Na2CO3 * count
        totalNa2CO3 += mol
        breakdowns.Na2CO3.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup: group.consumptions.Na2CO3,
          totalMol: mol,
          reason: groupId === 'phenol-oh' ? '酚羟基弱酸性转化为 NaHCO₃（不出气）' : '羧酸反应生成 CO₂',
        })
      }

      // Br2
      if (group.consumptions.Br2 > 0) {
        // 邻位被取代的酚类母题校正：苯环仅剩 2 处邻对位空位可发生溴代取代
        const molPerGroup = isOrthoSubstitutedPhenol && groupId === 'phenol-oh' ? 2 : group.consumptions.Br2
        const mol = molPerGroup * count
        totalBr2 += mol
        let brReason = '碳碳不饱和键加成反应（溴水 / Br₂-CCl₄ 均褪色）'
        if (groupId === 'phenol-oh') {
          if (isSalicylaldehyde) {
            brReason = '水杨醛中醛基占据1个邻位，苯环仅在4,6位发生2处溴代取代'
          } else if (isMethylSalicylate) {
            brReason = '水杨酸甲酯中酯基占据1个邻位，苯环仅剩1邻1对共2处溴代取代'
          } else {
            brReason = '苯酚邻对位 3 处取代反应（浓溴水生成白色沉淀）'
          }
        } else if (groupId === 'aldehyde-cho') {
          brReason = '醛基仅被溴水氧化为羧基（不与 Br₂/CCl₄ 反应）'
        }
        breakdowns.Br2.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup,
          totalMol: mol,
          reason: brReason,
        })
      }

      // H2
      if (group.consumptions.H2 > 0) {
        const mol = group.consumptions.H2 * count
        totalH2 += mol
        let h2Reason = '碳碳不饱和键催化加氢'
        if (groupId === 'benzene-ring') {
          h2Reason = '苯环完全催化加氢（生成环己烷环，消耗 3 H₂）'
        } else if (groupId === 'aldehyde-cho') {
          h2Reason = '醛基加氢还原为伯醇'
        } else if (groupId === 'ketone-co') {
          h2Reason = '酮羰基加氢还原为仲醇'
        } else if (groupId === 'nitro-no2') {
          h2Reason = '硝基催化还原为氨基（消耗 3 H₂）'
        } else if (groupId === 'cyano-cn') {
          h2Reason = '氰基催化加氢还原为伯胺（消耗 2 H₂）'
        }
        breakdowns.H2.push({
          groupId: group.id,
          groupName: group.name,
          groupFormula: group.formula,
          count,
          molPerGroup: group.consumptions.H2,
          totalMol: mol,
          reason: h2Reason,
        })
      }

      // 气体生成计算
      if (groupId === 'alcohol-oh' || groupId === 'phenol-oh' || groupId === 'carboxyl-cooh') {
        gasH2 += 0.5 * count
      }
      if (groupId === 'carboxyl-cooh') {
        gasCO2 += 1.0 * count
      }

      // 沉淀与特殊反应产物
      if (groupId === 'aldehyde-cho') {
        precipitateAg += 2.0 * count
        precipitateCu2O += 1.0 * count
      }
      if (isFormicPhenylEster && groupId === 'phenol-ester') {
        precipitateAg += 2.0 * count
        precipitateCu2O += 1.0 * count
      }
    })

    return {
      Na: totalNa,
      NaOH: totalNaOH,
      NaHCO3: totalNaHCO3,
      Na2CO3: totalNa2CO3,
      Br2: totalBr2,
      H2: totalH2,
      gasH2,
      gasCO2,
      precipitateAg,
      precipitateCu2O,
      breakdowns,
    }
  }, [groupCounts, presetId])
}
