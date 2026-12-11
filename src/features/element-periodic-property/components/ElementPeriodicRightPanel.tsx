import React, { useMemo } from 'react'
import { ChemistryPanel } from '@/components/UI'
import type { ElementPeriodicParams } from '../types'
import { useElementPeriodicChemistry, formatIonizationSymbol } from '../hooks/useElementPeriodicChemistry'

interface ElementPeriodicRightPanelProps {
  params: ElementPeriodicParams
  chemistry: ReturnType<typeof useElementPeriodicChemistry>
}

export const ElementPeriodicRightPanel: React.FC<ElementPeriodicRightPanelProps> = ({
  params,
  chemistry,
}) => {
  const { currentElement, activeIon, displayStateType, activeConfigSummary, stepIonizationAnalysis, activeRadiusGroup } =
    chemistry

  const dynamicFormulas = useMemo(() => {
    switch (params.exploreMode) {
      case 'orbital-config':
        return [
          {
            name: '核外电子能层与能级容量',
            latex: 'N_{\\max} = 2n^2,\\quad \\text{能级容量: }\\mathrm{s}(2),\\ \\mathrm{p}(6),\\ \\mathrm{d}(10),\\ \\mathrm{f}(14)',
            condition: '泡利原理：每个原子轨道最多容纳 2 个自旋相反的电子',
          },
          {
            name: '洪特规则特例（全充满/半充满）',
            latex:
              'E(3\\mathrm{d}^5 4\\mathrm{s}^1) < E(3\\mathrm{d}^4 4\\mathrm{s}^2),\\quad E(3\\mathrm{d}^{10} 4\\mathrm{s}^1) < E(3\\mathrm{d}^9 4\\mathrm{s}^2)',
            condition: '等价轨道全充满或半充满时能量较低，如 Cr: 3d⁵ 4s¹, Cu: 3d¹⁰ 4s¹',
          },
        ]
      case 'ion-energy':
        if (params.trendMetric === 'electronegativity') {
          return [
            {
              name: '同周期电负性单调递变（无反常）',
              latex:
                '\\chi(\\text{Li}) < \\chi(\\text{Be}) < \\dots < \\chi(\\text{N}) < \\chi(\\text{O}) < \\chi(\\text{F})',
              condition: '电负性衡量成键原子吸引电子能力：χ(O)=3.5 > χ(N)=3.0，无半充满反常；0 族不标定',
            },
            {
              name: '电负性差值与化学键经验判据',
              latex: '\\Delta\\chi > 1.7 \\implies \\text{常为离子键},\\quad \\Delta\\chi < 1.7 \\implies \\text{常为共价键}',
              condition: '对角线规则：Li/Mg、Be/Al、B/Si 电负性相近，化合物性质相似',
            },
          ]
        }
        return [
          {
            name: '第一电离能反常排序 (IIA>IIIA, VA>VIA)',
            latex:
              '\\begin{aligned} &\\text{第2周期: } I_1(\\text{Be}) > I_1(\\text{B}),\\; I_1(\\text{N}) > I_1(\\text{O}) \\\\ &\\text{第3/4周期: } I_1(\\text{Mg}) > I_1(\\text{Al}),\\; I_1(\\text{P}) > I_1(\\text{S}),\\; I_1(\\text{As}) > I_1(\\text{Se}) \\end{aligned}',
            condition: '同周期第一电离能总体增大，但 ns²/np³ 全满或半充满稳定态出现反常折角',
          },
        ]
      case 'step-ion-energy':
        return [
          {
            name: '逐级电离能突跃与价电子数关系',
            latex: 'I_1 < I_2 < \\dots < I_n \\ll I_{n+1}',
            condition: '剥离第 n+1 个电子时跨越内层，需克服更大有效核电荷，突跃倍率揭示价电子数为 n',
          },
        ]
      case 'radius-matrix':
        return [
          {
            name: activeRadiusGroup.title,
            latex: activeRadiusGroup.formulaLatex,
            condition: activeRadiusGroup.ruleSummary,
          },
        ]
      case 'inference-nexus':
        return [
          {
            name: '位-构-性三角演绎关系',
            latex:
              '\\begin{aligned} &\\text{位置 (周期/族/区)} \\iff \\text{结构 (价层排布/成键数)} \\\\ &\\text{结构} \\iff \\text{性质 (电离能/电负性/半径/酸碱性)} \\end{aligned}',
            condition: '高考压轴逻辑核心：由排布特征或结构式成键数锁定元素，再演绎递变性质',
          },
        ]
      default:
        return []
    }
  }, [params.exploreMode, params.trendMetric, activeRadiusGroup])

  const dynamicGaokaoPoints = useMemo(() => {
    switch (params.exploreMode) {
      case 'orbital-config':
        return [
          {
            text: '高考压轴点 1：能量交错与失电子顺序——填充时先填 4s 再填 3d，形成阳离子时先失 4s 再失 3d（如 Fe³⁺ 为 3d⁵）。',
            importance: 'gaokao' as const,
          },
          {
            text: '高考压轴点 2：洪特规则特例 (Cr: 3d⁵4s¹, Cu: 3d¹⁰4s¹) 与常见离子 (Fe³⁺/Mn²⁺ 3d⁵, Cu⁺/Zn²⁺ 3d¹⁰) 极高频考查。',
            importance: 'core' as const,
          },
        ]
      case 'ion-energy':
        return [
          {
            text: '高考压轴点 1：同周期第一电离能呈增大趋势，但 Be>B, Mg>Al, N>O, P>S, As>Se 反常必考！',
            importance: 'gaokao' as const,
          },
          {
            text: '高考压轴点 2：第一电离能反常 vs 电负性单调递增辨析——同周期 χ(O) > χ(N)，而 I₁(N) > I₁(O)，切忌混淆！',
            importance: 'hard' as const,
          },
        ]
      case 'step-ion-energy':
        return [
          {
            text: '高考压轴点：通过 $I_n$ 相邻比值突跃（如 $I_2/I_1 \\approx 9.2$）判定主族元素最外层电子数与最高正价。',
            importance: 'gaokao' as const,
          },
        ]
      case 'radius-matrix':
        return [
          {
            text: '高考压轴点：微粒半径三看口诀——一看电子层数、二看核电荷数、三看核外电子数（同周期原子半径不含 0 族）。',
            importance: 'core' as const,
          },
        ]
      case 'inference-nexus':
      default:
        return [
          {
            text: '高考压轴点 1：结构式成键数速断——中性分子中 1 键常为 H/F/Cl，2 键为 O/S，3 键为 N/P，4 键为 C/Si（带 -1 电荷 4 键常为 B⁻）。',
            importance: 'gaokao' as const,
          },
          {
            text: '高考压轴点 2：由电子排布特征反推元素需逐层核对总数（如 Ar 的 s 轨共 6 电子、p 轨共 12 电子，“p=s”仅是 O/Mg 的巧合）。',
            importance: 'core' as const,
          },
        ]
    }
  }, [params.exploreMode])

  const dynamicWarnings = useMemo(() => {
    switch (params.exploreMode) {
      case 'orbital-config':
        return [
          {
            text: '易错坑点：写价电子排布式时，过渡元素须包含 3d 与 4s（如 Fe 为 3d⁶4s²）；但 3d 满且有 4p 电子的 p 区元素（如 Ga 4s²4p¹）价层只写 4s 与 4p。',
            level: 'danger' as const,
          },
          {
            text: '易错坑点：核外电子排布式、简化排布式、价层排布式与轨道表示图（连框图）四类表述严禁混写。',
            level: 'warning' as const,
          },
        ]
      case 'ion-energy':
        return [
          {
            text: '进阶易错：第二电离能 I₂ 反常位置会发生平移（如 I₂(Na) > I₂(Mg)、I₂(O) > I₂(F)、I₂(Cu) > I₂(Zn)），不可僵化套用 I₁ 规律。',
            level: 'danger' as const,
          },
        ]
      case 'step-ion-energy':
        return [
          {
            text: '易错坑点：判断逐级电离能突跃看相邻两级“比值（倍率）”而非绝对差值，倍率骤增（通常 ≥ 3.5~5 倍且远高于其余相邻倍率）且非过渡/第 4 周期 p 区/稀有气体即为跨层标志。',
            level: 'info' as const,
          },
        ]
      case 'radius-matrix':
        return [
          {
            text: '易错坑点：比较同周期元素原子半径时不含 0 族稀有气体（Ne/Ar 测得为范德华半径，数据显著偏大）；阳离子半径恒小于对应原子。',
            level: 'warning' as const,
          },
        ]
      case 'inference-nexus':
      default:
        return [
          {
            text: '易错坑点：审清题干是“短周期元素（1~18号）”还是“前四周期元素（1~36号）”，注意 H、B、过渡金属及 As/Se/Br。',
            level: 'danger' as const,
          },
        ]
    }
  }, [params.exploreMode])

  const quantities = useMemo(() => {
    const isIon = displayStateType === 'ion' && activeIon !== null
    const isExcited = displayStateType === 'excited'
    const stateLabel = isIon && activeIon
      ? `${activeIon.symbol} (${activeIon.name})`
      : isExcited
      ? `${currentElement.symbol}* (激发态)`
      : `${currentElement.symbol} (${currentElement.name})`

    const chiValue =
      currentElement.electronegativity !== null ? currentElement.electronegativity.toFixed(1) : '—'
    const chiUnit = currentElement.electronegativity !== null ? '' : '(0族不标定)'

    switch (params.exploreMode) {
      case 'orbital-config':
        return [
          { label: '当前微粒', value: stateLabel, unit: `Z = ${currentElement.z}` },
          {
            label: '价电子排布式',
            value: activeConfigSummary.outerConfig,
            unit: `${currentElement.block} 区`,
          },
          {
            label: '未成对电子数',
            value: String(activeConfigSummary.unpairedElectrons),
            unit: '个',
          },
          {
            label: '周期与族位置',
            value: `第 ${currentElement.period} 周期`,
            unit: `${currentElement.group} 族`,
          },
        ]

      case 'ion-energy': {
        const isAnomaly =
          currentElement.symbol === 'Be' ||
          currentElement.symbol === 'N' ||
          currentElement.symbol === 'Mg' ||
          currentElement.symbol === 'P' ||
          currentElement.symbol === 'Zn' ||
          currentElement.symbol === 'As'
        return [
          {
            label: '当前选中元素',
            value: `${currentElement.symbol} (${currentElement.name})`,
            unit: `Z = ${currentElement.z}`,
          },
          {
            label: `第一电离能 ${formatIonizationSymbol(1)}`,
            value: String(currentElement.firstIonization),
            unit: 'kJ/mol',
          },
          { label: '鲍林电负性 χ', value: chiValue, unit: chiUnit },
          {
            label: '周期与族位置',
            value: `第 ${currentElement.period} 周期`,
            unit: `${currentElement.group} 族`,
          },
          {
            label: '电离能位点特征',
            value: isAnomaly ? '半/全充满反常峰' : '常规递变点',
            unit: '',
          },
        ]
      }

      case 'step-ion-energy':
        return [
          {
            label: '当前选中元素',
            value: `${currentElement.symbol} (${currentElement.name})`,
            unit: `Z = ${currentElement.z}`,
          },
          {
            label: `第一电离能 ${formatIonizationSymbol(1)}`,
            value: String(currentElement.firstIonization),
            unit: 'kJ/mol',
          },
          {
            label: '最大相邻倍率',
            value: stepIonizationAnalysis.hasCredibleJump
              ? `×${stepIonizationAnalysis.maxJumpRatio.toFixed(1)}`
              : '窗口内无突跃',
            unit: stepIonizationAnalysis.isPeriod4P
              ? '(4周期p区不适用)'
              : stepIonizationAnalysis.isTransition
              ? `(${currentElement.block} 区不适用)`
              : '',
          },
          {
            label: '价电子数判定',
            value: stepIonizationAnalysis.hasCredibleJump
              ? `${stepIonizationAnalysis.valenceCountPredicted} 个`
              : '数据不足/不适用',
            unit: '',
          },
        ]

      case 'radius-matrix': {
        const sortedByRadius = [...activeRadiusGroup.particles].sort((a, b) => b.radius - a.radius)
        const largest = sortedByRadius[0]
        const smallest = sortedByRadius[sortedByRadius.length - 1]
        return [
          { label: '当前对比组', value: activeRadiusGroup.title.replace('比较', ''), unit: '' },
          { label: '对比微粒数', value: String(activeRadiusGroup.particles.length), unit: '种' },
          {
            label: '半径最大微粒',
            value: largest ? largest.symbol : '—',
            unit: largest ? `(${largest.radius} pm)` : '',
          },
          {
            label: '半径最小微粒',
            value: smallest ? smallest.symbol : '—',
            unit: smallest ? `(${smallest.radius} pm)` : '',
          },
        ]
      }

      case 'inference-nexus':
      default:
        return [
          {
            label: '当前联动元素',
            value: `${currentElement.symbol} (${currentElement.name})`,
            unit: `Z = ${currentElement.z}`,
          },
          {
            label: '价电子排布式',
            value: currentElement.outerConfig,
            unit: `${currentElement.block} 区`,
          },
          {
            label: '基态未成对电子',
            value: String(currentElement.unpairedElectrons),
            unit: '个',
          },
          { label: '鲍林电负性 χ', value: chiValue, unit: chiUnit },
          {
            label: `第一电离能 ${formatIonizationSymbol(1)}`,
            value: String(currentElement.firstIonization),
            unit: 'kJ/mol',
          },
        ]
    }
  }, [
    params.exploreMode,
    displayStateType,
    currentElement,
    activeIon,
    activeConfigSummary,
    stepIonizationAnalysis,
    activeRadiusGroup,
  ])

  return (
    <div className="w-full p-2">
      <ChemistryPanel
        scrollable={false}
        title="位-构-性与电子排布剖析"
        formulas={dynamicFormulas}
        gaokaoPoints={dynamicGaokaoPoints}
        warnings={dynamicWarnings}
        quantities={quantities}
      />
    </div>
  )
}
