import { PHENOMENON_COLORS, SCENE_COLORS } from '@/theme'
import type { QualitativeTestReagentId, TotalConsumptionResult } from '../types'

export interface QualitativeSimResult {
  reagent: QualitativeTestReagentId
  reagentLabel: string
  additionMode: 'dropper-reagent' | 'dropper-sample' | 'solid-sodium'
  operationText: string
  heatingMode: 'none' | 'water-bath' | 'alcohol-lamp'
  hasReaction: boolean
  isExtractionOnly: boolean
  requiresWaterBath: boolean
  requiresBoiling: boolean
  initialLiquidColor: string
  finalLiquidColor: string
  dropColor: string
  hasBubbles: boolean
  gasFormula?: 'H₂' | 'CO₂'
  gasMol?: number
  hasSilverMirror: boolean
  agMol?: number
  precipitateType:
    | 'none'
    | 'white-tribromophenol'
    | 'brick-red-cu2o'
    | 'blue-cuoh2-dissolve'
  shortResultTag: string
  conditionTag: string
}

export interface ExperimentStageInfo {
  stageIndex: 1 | 2 | 3
  totalStages: 3
  label: string
}

/**
 * 根据归一化进度 progress ∈ [0, 1] 计算当前定性实验所处的三段式操作阶段
 */
export function getExperimentStageInfo(
  simResult: QualitativeSimResult,
  progress: number
): ExperimentStageInfo {
  if (progress < 0.30) {
    const label =
      simResult.additionMode === 'solid-sodium'
        ? '投入金属 Na 块'
        : simResult.additionMode === 'dropper-sample'
          ? simResult.reagent === 'silver-mirror'
            ? '向新制银氨溶液滴加待测液'
            : '向新制 Cu(OH)₂ 滴加待测液'
          : `滴加 ${simResult.reagentLabel}`
    return { stageIndex: 1, totalStages: 3, label }
  }

  if (progress < 0.60) {
    let label = '充分接触，观察宏观变化'
    if (simResult.heatingMode === 'water-bath') {
      label = '60℃ 水浴均匀加热'
    } else if (simResult.heatingMode === 'alcohol-lamp') {
      label = '酒精灯加热至沸腾'
    } else if (simResult.isExtractionOnly) {
      label = '振荡混匀并静置分层'
    } else if (simResult.reagent === 'br2-water' && simResult.hasReaction) {
      label = '溴水扩散并发生反应'
    }
    return { stageIndex: 2, totalStages: 3, label }
  }

  return {
    stageIndex: 3,
    totalStages: 3,
    label: simResult.shortResultTag,
  }
}

export const QUALITATIVE_REAGENTS: Array<{
  id: QualitativeTestReagentId
  label: string
}> = [
  { id: 'na', label: '金属 Na' },
  { id: 'nahco3', label: 'NaHCO₃ 溶液' },
  { id: 'fecl3', label: 'FeCl₃ 溶液' },
  { id: 'br2-water', label: '浓溴水' },
  { id: 'silver-mirror', label: '银氨溶液' },
  { id: 'cuoh2', label: '新制 Cu(OH)₂' },
]

/**
 * 纯逻辑计算给定分子官能团组合与选定定性检验试剂的宏观实验现象
 */
export function evaluateQualitativeExperiment(
  reagent: QualitativeTestReagentId,
  groupCounts: Record<string, number>,
  consumption: TotalConsumptionResult,
  activePresetId?: string
): QualitativeSimResult {
  const hasPhenolOh = (groupCounts['phenol-oh'] || 0) > 0
  const hasPhenolEster = (groupCounts['phenol-ester'] || 0) > 0
  const hasCarboxyl = (groupCounts['carboxyl-cooh'] || 0) > 0
  const hasBenzene = (groupCounts['benzene-ring'] || 0) > 0
  const hasAlcohol = (groupCounts['alcohol-oh'] || 0) > 0
  const hasEther = (groupCounts['ether-bond'] || 0) > 0

  switch (reagent) {
    case 'na': {
      const hasReaction = consumption.Na > 0
      return {
        reagent,
        reagentLabel: '金属 Na',
        additionMode: 'solid-sodium',
        operationText: '投入金属钠块 (Na，吸干煤油)',
        heatingMode: 'none',
        hasReaction,
        isExtractionOnly: false,
        requiresWaterBath: false,
        requiresBoiling: false,
        initialLiquidColor: SCENE_COLORS.reagent.solution,
        finalLiquidColor: SCENE_COLORS.reagent.solution,
        dropColor: SCENE_COLORS.reagent.solution,
        hasBubbles: consumption.gasH2 > 0,
        gasFormula: consumption.gasH2 > 0 ? 'H₂' : undefined,
        gasMol: consumption.gasH2,
        hasSilverMirror: false,
        precipitateType: 'none',
        shortResultTag: hasReaction
          ? `放 ${consumption.gasH2} mol H₂↑`
          : hasEther
            ? '醚键惰性无气泡'
            : '无活泼氢不反应',
        conditionTag: '常温 (无水)',
      }
    }

    case 'nahco3': {
      const hasReaction = consumption.NaHCO3 > 0
      return {
        reagent,
        reagentLabel: 'NaHCO₃ 溶液',
        additionMode: 'dropper-reagent',
        operationText: '向待测液滴加 NaHCO₃ 溶液',
        heatingMode: 'none',
        hasReaction,
        isExtractionOnly: false,
        requiresWaterBath: false,
        requiresBoiling: false,
        initialLiquidColor: SCENE_COLORS.reagent.solution,
        finalLiquidColor: SCENE_COLORS.reagent.solution,
        dropColor: SCENE_COLORS.reagent.solution,
        hasBubbles: consumption.gasCO2 > 0,
        gasFormula: consumption.gasCO2 > 0 ? 'CO₂' : undefined,
        gasMol: consumption.gasCO2,
        hasSilverMirror: false,
        precipitateType: 'none',
        shortResultTag: hasReaction
          ? `放 ${consumption.gasCO2} mol CO₂↑`
          : hasPhenolOh
            ? '酚羟基不与 NaHCO₃ 放气'
            : '无羧基无气泡',
        conditionTag: '常温',
      }
    }

    case 'fecl3': {
      const hasReaction = hasPhenolOh
      const blockedByEster = !hasPhenolOh && hasPhenolEster
      return {
        reagent,
        reagentLabel: 'FeCl₃ 溶液',
        additionMode: 'dropper-reagent',
        operationText: '向待测液滴加 FeCl₃ 溶液',
        heatingMode: 'none',
        hasReaction,
        isExtractionOnly: false,
        requiresWaterBath: false,
        requiresBoiling: false,
        initialLiquidColor: SCENE_COLORS.reagent.solution,
        finalLiquidColor: hasReaction
          ? PHENOMENON_COLORS.phenolFe3Violet
          : SCENE_COLORS.reagent.salt,
        dropColor: PHENOMENON_COLORS.fe3Plus,
        hasBubbles: false,
        hasSilverMirror: false,
        precipitateType: 'none',
        shortResultTag: hasReaction
          ? '显紫罗兰色 (Fe³⁺-酚)'
          : blockedByEster
            ? '未水解不显紫色 (酚羟基已酯化)'
            : '无游离酚-OH (不变紫)',
        conditionTag: '常温',
      }
    }

    case 'br2-water': {
      const hasChemicalReaction = consumption.Br2 > 0
      const hasNonBenzeneGroup = Object.entries(groupCounts).some(
        ([id, c]) => id !== 'benzene-ring' && c > 0
      )
      const isExtractionOnly = !hasChemicalReaction && hasBenzene && !hasNonBenzeneGroup
      const hasTribromophenol = hasPhenolOh

      return {
        reagent,
        reagentLabel: '浓溴水',
        additionMode: 'dropper-reagent',
        operationText: '向待测液滴加浓溴水',
        heatingMode: 'none',
        hasReaction: hasChemicalReaction,
        isExtractionOnly,
        requiresWaterBath: false,
        requiresBoiling: false,
        initialLiquidColor: SCENE_COLORS.reagent.solution,
        finalLiquidColor: hasChemicalReaction
          ? SCENE_COLORS.reagent.solution
          : isExtractionOnly
            ? SCENE_COLORS.reagent.solution
            : PHENOMENON_COLORS.br2Water,
        dropColor: PHENOMENON_COLORS.br2Water,
        hasBubbles: false,
        hasSilverMirror: false,
        precipitateType: hasTribromophenol ? 'white-tribromophenol' : 'none',
        shortResultTag: hasTribromophenol
          ? `白沉 + 褪色 (耗 ${consumption.Br2} mol Br₂)`
          : hasChemicalReaction
            ? `溴水褪色 (耗 ${consumption.Br2} mol Br₂)`
            : isExtractionOnly
              ? '溴水萃取分层 (上橙下无)'
              : '溴水不褪色',
        conditionTag: isExtractionOnly ? '振荡静置' : '常温',
      }
    }

    case 'silver-mirror': {
      const hasReaction = consumption.precipitateAg > 0
      return {
        reagent,
        reagentLabel: '银氨溶液',
        additionMode: 'dropper-sample',
        operationText: '向新制银氨溶液滴加待测液',
        heatingMode: 'water-bath',
        hasReaction,
        isExtractionOnly: false,
        requiresWaterBath: true,
        requiresBoiling: false,
        initialLiquidColor: SCENE_COLORS.reagent.solution,
        finalLiquidColor: SCENE_COLORS.reagent.solution,
        dropColor: SCENE_COLORS.reagent.solution,
        hasBubbles: false,
        hasSilverMirror: hasReaction,
        agMol: consumption.precipitateAg,
        precipitateType: 'none',
        shortResultTag: hasReaction
          ? `析出 ${consumption.precipitateAg} mol Ag 银镜`
          : activePresetId === 'ester-vs-phenol-ester' || hasAlcohol
            ? '无醛基结构 (无银镜)'
            : '无银镜析出',
        conditionTag: '60℃ 水浴',
      }
    }

    case 'cuoh2': {
      const hasRedOxide = consumption.precipitateCu2O > 0
      const hasAcidDissolve = !hasRedOxide && hasCarboxyl
      return {
        reagent,
        reagentLabel: '新制 Cu(OH)₂',
        additionMode: 'dropper-sample',
        operationText: '向新制 Cu(OH)₂ 悬浊液滴加待测液',
        heatingMode: hasRedOxide ? 'alcohol-lamp' : 'none',
        hasReaction: hasRedOxide || hasAcidDissolve,
        isExtractionOnly: false,
        requiresWaterBath: false,
        requiresBoiling: hasRedOxide,
        initialLiquidColor: PHENOMENON_COLORS.cuOh2Precipitate,
        finalLiquidColor: hasRedOxide
          ? SCENE_COLORS.reagent.solution
          : hasAcidDissolve
            ? PHENOMENON_COLORS.cu2Plus
            : PHENOMENON_COLORS.cuOh2Precipitate,
        dropColor: SCENE_COLORS.reagent.solution,
        hasBubbles: false,
        hasSilverMirror: false,
        precipitateType: hasRedOxide
          ? 'brick-red-cu2o'
          : hasAcidDissolve
            ? 'blue-cuoh2-dissolve'
            : 'none',
        shortResultTag: hasRedOxide
          ? `砖红沉淀 ${consumption.precipitateCu2O} mol Cu₂O`
          : hasAcidDissolve
            ? '蓝色絮沉中和溶解成蓝液'
            : '无砖红沉淀',
        conditionTag: hasRedOxide ? '酒精灯煮沸' : '常温',
      }
    }
  }
}

/**
 * 根据当前母题或选中官能团自动推荐最具代表性的定性检验试剂
 */
export function pickRecommendedReagent(
  groupCounts: Record<string, number>,
  activePresetId?: string,
  selectedGroupId?: string
): QualitativeTestReagentId {
  if (activePresetId === 'aspirin' || activePresetId === 'comprehensive') return 'nahco3'
  if (activePresetId === 'formic-phenyl-ester' || activePresetId === 'salicylaldehyde') {
    return 'silver-mirror'
  }
  if (activePresetId === 'methyl-salicylate' || activePresetId === 'alcohol-vs-phenol') {
    return 'fecl3'
  }
  if (activePresetId === 'alcohol-vs-ether') return 'na'

  if (selectedGroupId === 'carboxyl-cooh') return 'nahco3'
  if (selectedGroupId === 'phenol-oh') return 'fecl3'
  if (selectedGroupId === 'aldehyde-cho') return 'silver-mirror'
  if (
    selectedGroupId === 'alkene-c=c' ||
    selectedGroupId === 'alkyne-c#c' ||
    selectedGroupId === 'benzene-ring'
  ) {
    return 'br2-water'
  }
  if (selectedGroupId === 'alcohol-oh' || selectedGroupId === 'ether-bond') return 'na'

  if ((groupCounts['aldehyde-cho'] || 0) > 0) return 'silver-mirror'
  if ((groupCounts['phenol-oh'] || 0) > 0) return 'fecl3'
  if ((groupCounts['carboxyl-cooh'] || 0) > 0) return 'nahco3'
  if ((groupCounts['alkene-c=c'] || 0) > 0 || (groupCounts['alkyne-c#c'] || 0) > 0) {
    return 'br2-water'
  }
  if ((groupCounts['alcohol-oh'] || 0) > 0) return 'na'
  return 'br2-water'
}
