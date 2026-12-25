import { useMemo } from 'react'
import { CHEMISTRY_COLORS } from '@/theme'
import type { AnimationStage } from '@/components/UI'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDRIDE_PERIOD_SERIES,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '../data/structurePropertyData'
import type { CrystalMeltingGroup, StructurePropertyParams } from '../types'

const MODE_TIMELINE_CONFIG = {
  'crystal-mp': { maxTime: 12, controlsMode: 'timed' as const },
  'hydrogen-bond': { maxTime: 12, controlsMode: 'timed' as const },
  coordination: { maxTime: 15, controlsMode: 'timed' as const },
  'pi-acidity': { maxTime: 12, controlsMode: 'timed' as const },
}

export function getStructurePropertyTimelineConfig(mode: StructurePropertyParams['exploreMode']) {
  return MODE_TIMELINE_CONFIG[mode]
}

/**
 * 分段温度映射：确保 Stage 1 (0~1/3) 严格低于最低熔/沸点、Stage 2 (1/3~2/3) 跨过低/中项、
 * Stage 3 (2/3~1) 跨过最高项，彻底消除线性扫描导致的提前熔化失步。
 */
export function computeStagedScanTemp(group: CrystalMeltingGroup, progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress))
  const temps = group.items.map((x) => x.meltingPointC)
  const lowest = Math.min(...temps)
  const highest = Math.max(...temps)
  const span = Math.max(10, highest - lowest)
  const isBoiling = group.metricType === 'boiling'
  const padLow = isBoiling ? Math.max(4, span * 0.25) : Math.max(15, span * 0.12)

  const t0 = lowest - padLow
  const t1 = lowest - Math.max(isBoiling ? 1.5 : 4, padLow * 0.25)
  const t2 = highest - Math.max(isBoiling ? 2.5 : 8, span * 0.12)
  const t3 = highest + Math.max(isBoiling ? 5 : 15, span * 0.1)

  let raw: number
  if (clamped <= 1 / 3) {
    raw = t0 + (clamped / (1 / 3)) * (t1 - t0)
  } else if (clamped <= 2 / 3) {
    raw = t1 + ((clamped - 1 / 3) / (1 / 3)) * (t2 - t1)
  } else {
    raw = t2 + ((clamped - 2 / 3) / (1 / 3)) * (t3 - t2)
  }

  return isBoiling ? Number(raw.toFixed(1)) : Math.round(raw)
}

export function useStructurePropertyChemistry(
  params: StructurePropertyParams,
  animTime: number,
) {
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

    const { maxTime, controlsMode } = getStructurePropertyTimelineConfig(params.exploreMode)
    const progress = maxTime > 0 ? Math.min(1, Math.max(0, animTime / maxTime)) : 0

    // 晶体模式：分段温度映射，保证三阶段与实际相变严格同步
    const scanTempC = computeStagedScanTemp(activeCrystalGroup, progress)

    // 四族氢化物周期游标：离散吸附到整数周期 (2 / 3 / 4 / 5)，杜绝虚假连续插值
    const hydridePeriodCursor = Math.min(5, Math.max(2, Math.floor(2 + progress * 3.99)))

    const stages: AnimationStage[] = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return activeCrystalGroup.isHydrideChart
            ? [
                { time: 0, label: '第 2 周期氢键峰', hint: 'H₂O、HF、NH₃ 因分子间氢键显著高于同族后续氢化物' },
                { time: 4, label: '第 3 周期低谷', hint: '无氢键且相对分子质量小，范德华力最弱' },
                { time: 8, label: '第 4~5 周期回升', hint: '相对分子质量增大，范德华力增强（VA 族 SbH₃ > NH₃）' },
              ]
            : activeCrystalGroup.metricType === 'boiling'
            ? [
                { time: 0, label: '低温液态分子', hint: '液态烷烃分子在范德华力束缚下相对滑动' },
                { time: 4, label: '升温先破弱作用', hint: '支链多接触面积小的异构体率先汽化' },
                { time: 8, label: '高温直链汽化', hint: '直链分子接触面积大、范德华力更强，最后汽化' },
              ]
            : [
                { time: 0, label: '低温固态点阵', hint: '微粒在平衡位置热振动，作用力维持结构稳定' },
                { time: 4, label: '升温先破弱作用', hint: '作用力较弱的晶体率先熔化/升华' },
                { time: 8, label: '高温高熔点对照', hint: '共价键或高电荷离子键维持点阵直至极高温' },
              ]
        case 'hydrogen-bond':
          return [
            { time: 0, label: '微观结构识别', hint: '识别氢键供体/受体位点或分子极性与空腔尺寸' },
            { time: 4, label: '作用力形成', hint: '观察分子间/内氢键虚线或静电识别作用的建立' },
            { time: 8, label: '宏观性质响应', hint: '对比聚集力、密度、溶解性、热稳定性或识别差异' },
          ]
        case 'coordination':
          return [
            { time: 0, label: '孤对成配位键', hint: '配体提供孤电子对指向中心金属离子空轨道' },
            { time: 5, label: '内外界解离', hint: '内界方括号锁定难电离，外界离子在水中自由解离' },
            { time: 10, label: '特征检验响应', hint: '外界游离离子可与检测试剂产生定量反应' },
          ]
        case 'pi-acidity':
          return [
            { time: 0, label: '杂化与 p 轨道', hint: '确认共平面杂化骨架与未杂化 p 轨道排布' },
            { time: 4, label: '大 π 键离域', hint: '肩并肩重叠形成离域 π 电子云并完成电子计数' },
            { time: 8, label: '电子效应与酸性', hint: '对比吸/推电子效应与非羟基氧数对酸性的影响' },
          ]
      }
    })()

    const progressText = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return activeCrystalGroup.isHydrideChart
            ? `周期递变扫描 · 当前约第 ${Math.round(hydridePeriodCursor)} 周期`
            : `模拟升温 T = ${scanTempC} ℃`
        case 'hydrogen-bond':
          if (progress < 0.34) return '阶段 1/3 · 微观结构识别'
          if (progress < 0.67) return '阶段 2/3 · 作用力形成'
          return '阶段 3/3 · 宏观性质响应'
        case 'coordination':
          if (progress < 0.34) return '阶段 1/3 · 孤对成配位键'
          if (progress < 0.67) return '阶段 2/3 · 内外界解离'
          return `阶段 3/3 · ${activeCoord.testReagentLabel}`
        case 'pi-acidity':
          if (progress < 0.34) return '阶段 1/3 · 杂化与 p 轨道'
          if (progress < 0.67) return `阶段 2/3 · ${activePi.formula} 大 π 键离域`
          return '阶段 3/3 · 电子效应与酸性'
      }
    })()

    const quantities = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp': {
          const top = activeCrystalGroup.items[0]
          const bottom = activeCrystalGroup.items[activeCrystalGroup.items.length - 1]
          return [
            {
              label: `最高${top.phaseLabel}物质`,
              value: top.formula,
              unit: top.displayValue,
              color: CHEMISTRY_COLORS.rateForward,
            },
            {
              label: `最低${bottom.phaseLabel}物质`,
              value: bottom.formula,
              unit: bottom.displayValue,
              color: CHEMISTRY_COLORS.rateReverse,
            },
            {
              label: '晶体类别',
              value: top.crystalType,
              unit: activeCrystalGroup.isHydrideChart ? 'IVA~VIIA 对照' : '',
              color: CHEMISTRY_COLORS.mass,
            },
          ]
        }
        case 'hydrogen-bond':
          return [
            {
              label: activeHbondCase.pairA.name,
              value: activeHbondCase.pairA.valueLabel,
              unit: activeHbondCase.pairA.bondType,
              color: CHEMISTRY_COLORS.rateForward,
            },
            {
              label: activeHbondCase.pairB.name,
              value: activeHbondCase.pairB.valueLabel,
              unit: activeHbondCase.pairB.bondType,
              color: CHEMISTRY_COLORS.rateReverse,
            },
          ]
        case 'coordination': {
          const base: Array<{ label: string; value: string; unit: string; color: string }> = [
            {
              label: '中心离子与配位数',
              value: `${activeCoord.coordNumber} 配位`,
              unit: activeCoord.geometry,
              color: CHEMISTRY_COLORS.rateForward,
            },
            {
              label: activeCoord.hasOuterChloride ? '1 mol 消耗 AgNO₃' : activeCoord.testReagentLabel,
              value: activeCoord.hasOuterChloride ? `${activeCoord.agclRatioPerMol} mol` : activeCoord.testResultSummary,
              unit: activeCoord.hasOuterChloride ? 'AgCl↓ (外界 Cl⁻)' : '',
              color: CHEMISTRY_COLORS.mass,
            },
            {
              label: '配位原子',
              value: activeCoord.donorAtom,
              unit: '',
              color: CHEMISTRY_COLORS.reactionRate,
            },
          ]
          if (activeCoord.sigmaBondCount !== undefined) {
            base.push({
              label: '内界 σ 键数',
              value: `${activeCoord.sigmaBondCount} mol/mol`,
              unit: activeCoord.innerFormula,
              color: CHEMISTRY_COLORS.electron,
            })
          }
          return base
        }
        case 'pi-acidity':
          return [
            {
              label: `大 π 键 (${activePi.formula})`,
              value: activePi.piSystemCount > 1 ? `${activePi.piSystemCount}×${activePi.notation}` : activePi.notation,
              unit: `${activePi.atomCountM} 中心 ${activePi.electronCountN} 电子`,
              color: CHEMISTRY_COLORS.rateForward,
            },
            {
              label: '杂化与构型',
              value: activePi.hybridization,
              unit: activePi.geometry,
              color: CHEMISTRY_COLORS.reactionRate,
            },
            {
              label: '酸性最强物质',
              value: activeAcidityGroup.items[0].formula,
              unit: activeAcidityGroup.items[0].pKaDisplay,
              color: CHEMISTRY_COLORS.rateReverse,
            },
          ]
      }
    })()

    const formulas = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [
            {
              name: '熔沸点总体比较判据',
              latex: '\\text{共价晶体} > \\text{离子晶体} > \\text{分子晶体 (氢键 > 范德华力)}',
              condition: '一般规律（特例：石墨 > 金刚石，Al₂O₃ > SiO₂，AlCl₃ 为分子晶体）',
              note: activeCrystalGroup.coreRule,
            },
          ]
        case 'hydrogen-bond':
          return [
            {
              name: activeHbondCase.diagramKind === 'supramolecule-crown' ? '超分子识别核心关系' : '氢键表达通式',
              latex:
                activeHbondCase.diagramKind === 'supramolecule-crown'
                  ? '\\mathrm{K^+} + \\text{18-冠-6} \\rightleftharpoons [\\mathrm{K^+@18\\text{-}crown\\text{-}6}]'
                  : '\\mathrm{X{-}H\\cdots Y} \\quad (\\mathrm{X, Y} \\in \\{\\mathrm{N, O, F}\\})',
              condition:
                activeHbondCase.diagramKind === 'supramolecule-crown'
                  ? '空腔尺寸匹配（教学示意量级）'
                  : '方向性、饱和性；属分子间作用力',
              note: activeHbondCase.mechanismSummary,
            },
          ]
        case 'coordination':
          return [
            {
              name: activeCoord.hasOuterChloride ? '内外界检验反应' : '配合物形成 / 特征反应',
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
        case 'pi-acidity': {
          const totalPi = activePi.piSystemCount * activePi.electronCountN
          const piTex =
            activePi.piSystemCount > 1
              ? `${activePi.piSystemCount}\\times\\Pi_{${activePi.atomCountM}}^{${activePi.electronCountN}}`
              : `\\Pi_{${activePi.atomCountM}}^{${activePi.electronCountN}}`
          return [
            {
              name: '大 π 键电子数算式【信息题素材】',
              latex: `n_{\\text{总}\\pi} = ${activePi.totalValenceElectrons} - ${activePi.sigmaAndLonePairsElectrons} = ${totalPi}`,
              condition: `${activePi.formula} 对应 $${piTex}$`,
              note: activePi.calculationBreakdown,
            },
            {
              name: '含氧酸非羟基氧与酸性度量',
              latex: '(\\mathrm{HO})_m\\mathrm{RO}_n \\quad (\\mathrm{p}K_a = -\\lg K_a)',
              condition: '非羟基氧数 $n$ 越大或 $\\mathrm{p}K_a$ 越小，酸性越强',
              note: activeAcidityGroup.coreRule,
            },
          ]
        }
      }
    })()

    const gaokaoPoints = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [
            {
              text: '先判晶体类型：共价晶体看共价键键长/键能；离子晶体看电荷与离子半径（决定离子键强弱）；分子晶体先找氢键再看范德华力。',
              importance: 'core' as const,
            },
            {
              text: '高频特例：VA 族沸点 SbH₃ > NH₃ > AsH₃ > PH₃；AlCl₃ 是分子晶体（易升华）；离子液体因大体积离子键弱呈室温液态。',
              importance: 'gaokao' as const,
            },
          ]
        case 'hydrogen-bond':
          return [
            {
              text: '邻位取代形成“分子内氢键”降低熔沸点；对位形成“分子间氢键”升高熔沸点。',
              importance: 'gaokao' as const,
            },
            {
              text: '沸点 H₂O > HF 看平均氢键数目（2 vs 1）；热稳定性 HF > H₂O 看共价键键能，切勿混淆！',
              importance: 'core' as const,
            },
            {
              text: '超分子具有“分子识别”（如 18-冠-6 识别 K⁺）与“自组装”两大特征。',
              importance: 'basic' as const,
            },
          ]
        case 'coordination':
          return [
            {
              text: '内外界推断：仅外界游离 Cl⁻ 可与 AgNO₃ 沉淀；数配位数必须数“配位原子总数”（如双齿 en 配体 [Cu(en)₂]²⁺ 为 4 配位）。',
              importance: 'gaokao' as const,
            },
            {
              text: '配位能力比较：电负性 N < O 故 NH₃ 易置换 H₂O；F 强吸电子拉偏孤对故配位能力 NH₃ > NF₃；CN⁻ 由 C 端提供孤对。',
              importance: 'core' as const,
            },
          ]
        case 'pi-acidity':
          return [
            {
              text: '【信息题素材】先判杂化方式（sp² 或 sp），再数垂直平面的未杂化 p 轨道数 m 与离域电子数 n（CO₂ 含两组正交 $\\Pi_3^4$）。',
              importance: 'gaokao' as const,
            },
            {
              text: '【信息题素材】吡咯 ($\\Pi_5^6$) 中 N 孤电子对并入大 π 键而几乎无碱性；吡啶 ($\\Pi_6^6$) 中 N 孤对位于 sp² 轨道，可结合 H⁺ 显碱性。',
              importance: 'hard' as const,
            },
          ]
      }
    })()

    const warnings = (() => {
      switch (params.exploreMode) {
        case 'crystal-mp':
          return [{ text: `【易错警示】：${activeCrystalGroup.examTrap}`, level: 'warning' as const }]
        case 'hydrogen-bond':
          return [{ text: `【易错警示】：${activeHbondCase.examTrap}`, level: 'warning' as const }]
        case 'coordination': {
          const list: Array<{ text: string; level: 'warning' | 'info' }> = [
            { text: `【易错警示】：${activeCoord.examTrap}`, level: 'warning' },
          ]
          if (activeCoord.ligandCompareNote) {
            list.push({ text: `【配位能力与构型】：${activeCoord.ligandCompareNote}`, level: 'info' })
          }
          return list
        }
        case 'pi-acidity': {
          const list: Array<{ text: string; level: 'warning' | 'info' }> = [
            { text: `【大 π 键考点】：${activePi.examNote}`, level: 'info' },
          ]
          if (activePi.basicityNote) {
            list.push({ text: `【杂环碱性对比】：${activePi.basicityNote}`, level: 'info' })
          }
          list.push({ text: `【酸性对比陷阱】：${activeAcidityGroup.examTrap}`, level: 'warning' })
          return list
        }
      }
    })()

    return {
      activeCrystalGroup,
      hydridePeriodSeries: HYDRIDE_PERIOD_SERIES,
      activeHbondCase,
      activeCoord,
      activePi,
      activeAcidityGroup,
      maxTime,
      controlsMode,
      progress,
      scanTempC,
      hydridePeriodCursor,
      stages,
      progressText,
      quantities,
      formulas,
      gaokaoPoints,
      warnings,
    }
  }, [params, animTime])
}
