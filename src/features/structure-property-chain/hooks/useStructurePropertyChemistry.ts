import { useMemo } from 'react'
import { CHEMISTRY_COLORS } from '@/theme'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '../data/structurePropertyData'
import type { StructurePropertyParams } from '../types'

export function useStructurePropertyChemistry(params: StructurePropertyParams) {
  return useMemo(() => {
    const activeCrystalGroup =
      CRYSTAL_MELTING_GROUPS.find((g) => g.id === params.crystalGroupId) || CRYSTAL_MELTING_GROUPS[0]
    const activeHbondCase =
      HYDROGEN_BOND_CASES.find((c) => c.id === params.hbondCaseId) || HYDROGEN_BOND_CASES[0]
    const activeCoord =
      COORDINATION_PRESETS.find((c) => c.id === params.coordComplexId) || COORDINATION_PRESETS[0]
    const activePi =
      DELOCALIZED_PI_PRESETS.find((p) => p.id === params.piParticleId) || DELOCALIZED_PI_PRESETS[0]
    const activeAcidityGroup =
      ACIDITY_LADDER_GROUPS.find((a) => a.id === params.acidityGroupId) || ACIDITY_LADDER_GROUPS[0]

    const quantities = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp': {
          const top = activeCrystalGroup.items[0]
          const bottom = activeCrystalGroup.items[activeCrystalGroup.items.length - 1]
          return [
            { label: '最高熔/沸点物质', value: top.formula, unit: `${top.meltingPointC} ℃`, color: CHEMISTRY_COLORS.rateForward },
            { label: '最低熔/沸点物质', value: bottom.formula, unit: `${bottom.meltingPointC} ℃`, color: CHEMISTRY_COLORS.rateReverse },
            { label: '晶体类别', value: top.crystalType, unit: '', color: CHEMISTRY_COLORS.mass },
          ]
        }
        case 'hydrogen-bond':
          return [
            { label: activeHbondCase.pairA.name, value: activeHbondCase.pairA.valueLabel, unit: activeHbondCase.pairA.bondType, color: CHEMISTRY_COLORS.rateForward },
            { label: activeHbondCase.pairB.name, value: activeHbondCase.pairB.valueLabel, unit: activeHbondCase.pairB.bondType, color: CHEMISTRY_COLORS.rateReverse },
          ]
        case 'coordination':
          return [
            { label: '中心离子与配位数', value: `${activeCoord.coordNumber} 配位`, unit: activeCoord.geometry, color: CHEMISTRY_COLORS.rateForward },
            { label: '1 mol 消耗 AgNO₃', value: `${activeCoord.agclRatioPerMol} mol`, unit: 'AgCl↓ (外界 Cl⁻)', color: CHEMISTRY_COLORS.mass },
            { label: '配位原子', value: activeCoord.donorAtom, unit: '', color: CHEMISTRY_COLORS.reactionRate },
          ]
        case 'pi-acidity':
          return [
            { label: `大 π 键 (${activePi.formula})`, value: activePi.notation, unit: `${activePi.atomCountM} 中心 ${activePi.electronCountN} 电子`, color: CHEMISTRY_COLORS.rateForward },
            { label: '杂化与构型', value: activePi.hybridization, unit: activePi.geometry, color: CHEMISTRY_COLORS.reactionRate },
            { label: '酸性强弱排序', value: `${activeAcidityGroup.items[0].formula} 最强`, unit: activeAcidityGroup.items[0].pKaDisplay, color: CHEMISTRY_COLORS.rateReverse },
          ]
      }
    })()

    const formulas = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [
            {
              name: '熔沸点总体比较判据',
              latex: '\\text{共价晶体} > \\text{离子晶体} > \\text{分子晶体 (含氢键 > 范德华力)}',
              condition: '一般规律（存在少数特例，如金属 W > NaCl，Al₂O₃ > SiO₂ 等）',
              note: activeCrystalGroup.coreRule,
            },
          ]
        case 'hydrogen-bond':
          return [
            {
              name: '氢键表达通式',
              latex: '\\mathrm{X{-}H\\cdots Y} \\quad (\\mathrm{X, Y} \\in \\{\\mathrm{N, O, F}\\})',
              condition: '方向性、饱和性；属分子间作用力',
              note: activeHbondCase.mechanismSummary,
            },
          ]
        case 'coordination':
          return [
            {
              name: activeCoord.id.startsWith('co-') ? '内外界检验反应' : '配合物形成反应',
              latex: activeCoord.formationLatex,
              condition: '配体提供孤电子对 → 中心空轨道',
              note: activeCoord.phenomenon,
            },
            {
              name: '配合物水溶液电离（内外界界线）',
              latex: activeCoord.ionizationLatex,
              condition: '内界紧固难电离，外界离子完全电离',
              note: `内界：${activeCoord.innerSphere}；外界：${activeCoord.outerSphere}。`,
            },
          ]
        case 'pi-acidity':
          return [
            {
              name: '大 π 键电子数算式【信息题素材】',
              latex: `n = \\text{总价电子数} - (\\sigma\\text{键数}\\times 2 + \\text{定域孤对电子}) = ${activePi.totalValenceElectrons} - ${activePi.sigmaAndLonePairsElectrons} = ${activePi.electronCountN}`,
              condition: `${activePi.formula} 对应 ${activePi.notation}`,
              note: activePi.calculationBreakdown,
            },
            {
              name: '含氧酸非羟基氧规则',
              latex: '(\\mathrm{HO})_m\\mathrm{RO}_n \\quad (n\\text{ 越大，} \\mathrm{O{-}H} \\text{ 越易电离，酸性越强})',
              condition: '同系列含氧酸/卤代羧酸诱导效应',
              note: activeAcidityGroup.coreRule,
            },
          ]
      }
    })()

    const gaokaoPoints = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [
            { text: '先判晶体类型：共价晶体（SiO₂/SiC/金刚石/晶体硅）看键长键能；离子晶体看电荷与核间距；分子晶体先找氢键再看相对分子质量。', importance: 'core' as const },
            { text: '易错特例：第 VA 族沸点真实顺序为 SbH₃ > NH₃ > AsH₃ > PH₃，NH₃ 并未高于 SbH₃。', importance: 'gaokao' as const },
          ]
        case 'hydrogen-bond':
          return [
            { text: '邻位取代形成“分子内氢键”反而降低熔沸点；对位形成“分子间氢键”升高熔沸点。', importance: 'gaokao' as const },
            { text: 'H₂O 沸点高于 HF 是因为平均每个 H₂O 分子形成约 2 个氢键（HF 平均 1 个），而非 O 电负性大于 F。', importance: 'core' as const },
          ]
        case 'coordination':
          return [
            { text: '配合物内界配体与中心离子以配位键结合，不易解离；外界离子可用 AgNO₃ 或 BaCl₂ 检验沉淀。', importance: 'gaokao' as const },
            { text: '1 mol [Cu(NH₃)₄]²⁺ 含 16 mol σ 键（4 个配位 σ 键 + 12 个 N—H σ 键），高考计数极高频。', importance: 'core' as const },
          ]
        case 'pi-acidity':
          return [
            { text: '【信息题素材】先判中心/环原子杂化方式（通常为 sp² 或 sp），再统计垂直于分子平面的 p 轨道数 m 与离域电子数 n。', importance: 'gaokao' as const },
            { text: '【信息题素材】吡咯 (Π₅⁶) 中 N 的孤电子对参与大 π 键而几乎无碱性；吡啶 (Π₆⁶) 中 N 孤电子对处于 sp² 杂化轨道，可结合 H⁺ 显碱性。', importance: 'hard' as const },
          ]
      }
    })()

    const warnings = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [{ text: `【易错警示】：${activeCrystalGroup.examTrap}`, level: 'warning' as const }]
        case 'hydrogen-bond':
          return [{ text: `【易错警示】：${activeHbondCase.examTrap}`, level: 'warning' as const }]
        case 'coordination':
          return [{ text: `【易错警示】：${activeCoord.examTrap}`, level: 'warning' as const }]
        case 'pi-acidity':
          return [
            { text: `【大 π 键考点】：${activePi.examNote}`, level: 'info' as const },
            { text: `【酸性对比陷阱】：${activeAcidityGroup.examTrap}`, level: 'warning' as const },
          ]
      }
    })()

    return {
      activeCrystalGroup,
      activeHbondCase,
      activeCoord,
      activePi,
      activeAcidityGroup,
      quantities,
      formulas,
      gaokaoPoints,
      warnings,
    }
  }, [params])
}
