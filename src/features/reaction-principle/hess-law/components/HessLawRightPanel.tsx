import React from 'react'
import { ChemistryPanel } from '@/components/UI/ChemistryPanel'
import type { HessLawParams } from '../types'
import { formatDeltaH, type UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'

interface HessLawRightPanelProps {
  params: HessLawParams
  chemistry: UseHessLawChemistryReturn
}

export const HessLawRightPanel: React.FC<HessLawRightPanelProps> = ({
  params,
  chemistry,
}) => {
  const {
    currentHessGroup,
    hessCalculated,
    currentBondPreset,
    bondCalculated,
    currentThermoPreset,
    currentNeutralizationCase,
    energyProfile,
  } = chemistry

  // 1. 根据当前探究模式动态绑定化学量
  const quantities = React.useMemo(() => {
    if (params.mode === 'hess-overlay') {
      return [
        {
          label: '目标反应',
          value: currentHessGroup.targetFormula,
          unit: '',
        },
        {
          label: '理论目标 ΔH',
          symbol: 'ΔH总',
          value: formatDeltaH(currentHessGroup.targetDeltaH),
          unit: 'kJ/mol',
          highlight: currentHessGroup.targetDeltaH < 0 ? ('negative' as const) : ('positive' as const),
        },
        {
          label: '叠加推导算术值',
          symbol: '∑kᵢΔHᵢ',
          value: formatDeltaH(hessCalculated.totalDeltaH),
          unit: 'kJ/mol',
          highlight: hessCalculated.isMatchTarget ? ('equilibrium' as const) : ('extreme' as const),
        },
      ]
    }

    if (params.mode === 'bond-energy') {
      const baseList = [
        {
          label: '反应物断键吸热',
          symbol: 'Q吸',
          value: `+${bondCalculated.reactantEnergySum}`,
          unit: 'kJ/mol',
          highlight: 'positive' as const,
        },
        {
          label: '生成物成键放热',
          symbol: 'Q放',
          value: `-${bondCalculated.productEnergySum}`,
          unit: 'kJ/mol',
          highlight: 'negative' as const,
        },
        {
          label: '反应焓变',
          symbol: 'ΔH键能',
          value: formatDeltaH(bondCalculated.deltaH, 0),
          unit: 'kJ/mol',
          highlight: bondCalculated.deltaH < 0 ? ('negative' as const) : ('positive' as const),
        },
      ]
      if (params.bondSolveMode === 1) {
        return [
          ...baseList,
          {
            label: `反求 ${bondCalculated.reverseSolve.bondName}`,
            symbol: bondCalculated.reverseSolve.promptLabel,
            value: String(bondCalculated.reverseSolve.solvedBondEnergy),
            unit: 'kJ/mol',
            highlight: 'equilibrium' as const,
          },
        ]
      }
      return baseList
    }

    if (params.mode === 'thermo-compare') {
      if (currentThermoPreset.category === 'neutralization') {
        return [
          {
            label: '标准中和热基准',
            symbol: 'ΔH基准',
            value: '-57.3',
            unit: 'kJ/mol',
            highlight: 'negative' as const,
          },
          {
            label: currentNeutralizationCase.isIndicative ? '当前实测 ΔH（示意量级）' : '当前实测 ΔH',
            symbol: 'ΔH实测',
            value: formatDeltaH(currentNeutralizationCase.deltaH),
            unit: 'kJ/mol',
            highlight: currentNeutralizationCase.isBenchmark ? ('equilibrium' as const) : ('extreme' as const),
          },
          {
            label: currentNeutralizationCase.isIndicative ? '混合温升（示意量级）' : '混合温升',
            symbol: 'ΔT',
            value: `+${currentNeutralizationCase.tempRiseIndicative.toFixed(1)}`,
            unit: '℃',
          },
        ]
      }
      if (currentThermoPreset.category === 'allotrope') {
        return [
          {
            label: '石墨燃烧热',
            symbol: 'ΔH₁',
            value: '-393.5',
            unit: 'kJ/mol',
          },
          {
            label: '金刚石燃烧热',
            symbol: 'ΔH₂',
            value: '-395.4',
            unit: 'kJ/mol',
          },
          {
            label: '石墨 → 金刚石',
            symbol: 'ΔH转化',
            value: '+1.9',
            unit: 'kJ/mol',
            highlight: 'positive' as const,
          },
        ]
      }
      return currentThermoPreset.items.map((item, idx) => ({
        label: item.label,
        symbol: `ΔH${['₁', '₂', '₃', '₄'][idx] ?? idx + 1}`,
        value: formatDeltaH(item.deltaH),
        unit: 'kJ/mol',
        highlight: item.deltaH < 0 ? ('negative' as const) : ('positive' as const),
      }))
    }

    // energy-profile 模式
    return [
      {
        label: '正反应活化能（无催化）',
        symbol: 'Eₐ(正)',
        value: String(energyProfile.eaForwardUncat),
        unit: 'kJ/mol',
      },
      {
        label: '逆反应活化能（无催化）',
        symbol: 'Eₐ(逆)',
        value: String(energyProfile.eaReverseUncat),
        unit: 'kJ/mol',
      },
      {
        label: '总反应热',
        symbol: 'ΔH总',
        value: formatDeltaH(energyProfile.deltaH, 0),
        unit: 'kJ/mol',
        highlight: energyProfile.deltaH < 0 ? ('negative' as const) : ('positive' as const),
      },
      ...(params.hasCatalyst === 1
        ? [
            {
              label: `决速步能垒（第 ${energyProfile.rdsStepIndex} 步）`,
              symbol: 'Eₐ(决速)',
              value: String(energyProfile.maxCatEa),
              unit: 'kJ/mol',
              highlight: 'extreme' as const,
            },
            {
              label: '分步焓变叠加验证',
              symbol: 'ΔH₁+ΔH₂',
              value: `${formatDeltaH(energyProfile.step1DeltaH, 0)} + (${formatDeltaH(energyProfile.step2DeltaH, 0)}) = ${formatDeltaH(energyProfile.deltaH, 0)}`,
              unit: 'kJ/mol',
              highlight: 'equilibrium' as const,
            },
          ]
        : []),
    ]
  }, [
    params.mode,
    params.bondSolveMode,
    params.hasCatalyst,
    currentHessGroup,
    hessCalculated,
    bondCalculated,
    currentThermoPreset,
    currentNeutralizationCase,
    energyProfile,
  ])

  // 2. 动态 LaTeX 公式
  const formulas = React.useMemo(() => {
    if (params.mode === 'hess-overlay') {
      return [
        {
          name: '盖斯定律代数叠加公式',
          latex: '\\Delta H_{\\text{总}} = \\sum_{i} k_i \\cdot \\Delta H_i',
          condition: '反应焓变仅取决于始态与终态，与反应途径无关',
          level: 'core' as const,
        },
        {
          name: '方程式乘倍与反向法则',
          latex: '\\text{反向: } \\Delta H\' = -\\Delta H; \\quad \\text{乘倍 } k: \\Delta H\' = k \\cdot \\Delta H',
          condition: '系数 k 必须与热化学方程式化学计量数同步变换',
          level: 'important' as const,
        },
      ]
    }
    if (params.mode === 'bond-energy') {
      return [
        {
          name: '微观键能计算公式',
          latex: '\\Delta H = \\sum E_{\\text{断(反应物)}} - \\sum E_{\\text{成(生成物)}}',
          condition: '断键吸热 Q吸 > 0，成键放热 Q放 > 0；注意统计 1 mol 物质内含键数',
          level: 'core' as const,
        },
        ...(params.bondSolveMode === 1
          ? [
              {
                name: '反求未知键能移项公式',
                latex:
                  bondCalculated.reverseSolve.side === 'reactant'
                    ? 'n \\cdot E_{\\text{未知}} = \\Delta H + \\sum E_{\\text{成}} - \\sum E_{\\text{其余断}}'
                    : 'n \\cdot E_{\\text{未知}} = \\sum E_{\\text{断}} - \\sum E_{\\text{其余成}} - \\Delta H',
                condition: bondCalculated.reverseSolve.formulaStep,
                level: 'important' as const,
              },
            ]
          : [
              {
                name: '吸热与放热能阶判据',
                latex: 'Q_{\\text{吸}} < Q_{\\text{放}} \\implies \\Delta H < 0 \\text{（放热）}',
                condition: '生成物总键能越大，能量越低，物质越稳定',
                level: 'important' as const,
              },
            ]),
      ]
    }
    if (params.mode === 'thermo-compare') {
      if (currentThermoPreset.category === 'neutralization') {
        return [
          {
            name: '中和热热化学方程式',
            latex: '\\text{H}^+(aq) + \\text{OH}^-(aq) = \\text{H}_2\\text{O}(l) \\quad \\Delta H = -57.3\\text{ kJ/mol}',
            condition: '25℃、101 kPa 下稀强酸与稀强碱反应生成 1 mol H₂O(l)',
            level: 'core' as const,
          },
          {
            name: '量热计反应热计算式',
            latex: 'Q = c m \\Delta T, \\quad \\Delta H = -\\frac{c m \\Delta T \\times 10^{-3}}{n(\\text{H}_2\\text{O})} \\text{ kJ/mol}',
            condition: '取稀溶液密度 1 g/cm³、比热容 4.18 J/(g·℃) 近似计算；Q 单位为 J，换算为 kJ 需 ×10⁻³',
            level: 'important' as const,
          },
        ]
      }
      return [
        {
          name: '利用燃烧热求反应热',
          latex: '\\Delta H = \\sum \\Delta H_{\\text{燃烧(反应物)}} - \\sum \\Delta H_{\\text{燃烧(生成物)}}',
          condition: '燃烧热均以 1 mol 可燃物生成 CO₂(g)、H₂O(l)、SO₂(g)、N₂(g) 为基准',
          level: 'core' as const,
        },
        {
          name: '带符号比较 ΔH 大小',
          latex: '|\\Delta H_2| > |\\Delta H_1| \\text{ 且均为负} \\implies \\Delta H_2 < \\Delta H_1 < 0',
          condition: '放热越多，ΔH 负得越多，数值越小',
          level: 'important' as const,
        },
      ]
    }
    return [
      {
        name: '活化能与反应热关系',
        latex: '\\Delta H = E_a(\\text{正}) - E_a(\\text{逆})',
        condition: '催化剂降低正逆反应最高能垒的幅度相等，不改变 ΔH',
        level: 'core' as const,
      },
      {
        name: '分步反应焓变叠加（盖斯定律）',
        latex: '\\Delta H_{\\text{总}} = \\Delta H_1 + \\Delta H_2',
        condition: `当前分步：${formatDeltaH(energyProfile.step1DeltaH, 0)} + (${formatDeltaH(energyProfile.step2DeltaH, 0)}) = ${formatDeltaH(energyProfile.deltaH, 0)} kJ/mol`,
        level: 'important' as const,
      },
      {
        name: '多步反应决速步判定',
        latex: 'E_{a,\\text{决速}} = \\max(E_{a,1}, E_{a,2})',
        condition: '活化能最高的一步反应速率最慢，决定总反应速率',
        level: 'derived' as const,
      },
    ]
  }, [params.mode, params.bondSolveMode, bondCalculated, currentThermoPreset, energyProfile])

  // 3. 高考要点
  const gaokaoPoints = React.useMemo(() => {
    if (params.mode === 'hess-overlay') {
      return [
        {
          text: currentHessGroup.explanation,
          importance: 'core' as const,
        },
        {
          text: '多式联立时先找“仅出现一次的目标物质”定系数和方向，再通过加减消去中间产物。',
          importance: 'gaokao' as const,
        },
      ]
    }
    if (params.mode === 'bond-energy') {
      return [
        {
          text: currentBondPreset.trapWarning || '1 mol 物质中化学键的物质的量需结合晶体或分子拓扑统计。',
          importance: 'hard' as const,
        },
        {
          text: '高频键数口诀：1 mol P₄ 含 6 mol P-P 键；1 mol SiO₂ 含 4 mol Si-O 键；1 mol 金刚石含 2 mol C-C 键；1 mol 石墨含 1.5 mol C-C 键。',
          importance: 'gaokao' as const,
        },
      ]
    }
    if (params.mode === 'thermo-compare') {
      if (currentThermoPreset.category === 'neutralization') {
        return [
          {
            text: currentNeutralizationCase.deviationReason,
            importance: 'gaokao' as const,
          },
          {
            text: '测定中和热操作要点：用玻璃搅拌器上下匀速搅拌；温度计测完酸温后必须用蒸馏水洗净擦干再测碱温。',
            importance: 'core' as const,
          },
        ]
      }
      return [
        {
          text: currentThermoPreset.conclusion,
          importance: 'gaokao' as const,
        },
        {
          text: '可逆反应热化学方程式（如 N₂(g) + 3H₂(g) ⇌ 2NH₃(g) ΔH = -92.4 kJ/mol）表示完全转化 1 mol N₂ 的理论焓变；实际投料因存在限度，放热量小于 92.4 kJ。',
          importance: 'hard' as const,
        },
      ]
    }
    return [
      {
        text: '催化剂将单步高能垒路径拆分为含中间体的多步低能垒路径，从而以同等倍率加快正逆反应速率，但不改变平衡常数 K 与 ΔH。',
        importance: 'gaokao' as const,
      },
      {
        text: '【信息题素材】若信息题比较催化后“总能垒”，通常指最高过渡态相对反应物的能量差，与“决速步能垒（相对前一步中间体）”参照基准不同，读图时先看清起点。',
        importance: 'extend' as const,
      },
    ]
  }, [
    params.mode,
    currentHessGroup,
    currentBondPreset,
    currentThermoPreset,
    currentNeutralizationCase,
  ])

  // 4. 易错警示
  const warnings = React.useMemo(() => {
    if (params.mode === 'hess-overlay') {
      return [
        {
          text: '热化学方程式必须标明聚集状态（s/l/g/aq）；H₂O(g) 与 H₂O(l) 能量相差 44.0 kJ/mol，绝不能直接约去。',
          level: 'danger' as const,
        },
        {
          text: '吸热反应 ΔH 前面的“+”号必须写明，不可省略；化学计量数加倍时 ΔH 必须同步加倍。',
          level: 'warning' as const,
        },
      ]
    }
    if (params.mode === 'bond-energy') {
      return [
        {
          text: '严防公式符号颠倒：ΔH = 断键吸收总能 - 成键释放总能，切勿误写成“生成物键能 - 反应物键能”。',
          level: 'danger' as const,
        },
        ...(currentBondPreset.phaseNote
          ? [{ text: currentBondPreset.phaseNote, level: 'info' as const }]
          : [
              {
                text: '共价键键能估算仅精确适用于气态分子体系；若涉及固体或液体转化，需注意相变潜热差异。',
                level: 'warning' as const,
              },
            ]),
      ]
    }
    if (params.mode === 'thermo-compare') {
      return [
        {
          text: '稀强酸与稀强碱反应生成 1 mol H₂O(l) 放出 57.3 kJ 热量，中和反应反应热 ΔH = -57.3 kJ/mol；注意“放出热量 57.3 kJ”与“ΔH = -57.3 kJ/mol”的单位及正负号区别。',
          level: 'danger' as const,
        },
        {
          text: '用金属搅拌器（如铜棒）导热散失热量、不盖硬纸板或分批倒入碱液，都会使测得温升 ΔT 偏小、|ΔH| 偏小（ΔH 偏大）。',
          level: 'warning' as const,
        },
      ]
    }
    return [
      {
        text: '第二步反应活化能是从中间体能谷到第二过渡态峰顶的垂直高差，而非从反应物基准起算。',
        level: 'warning' as const,
      },
      {
        text: '升高温度会提高活化分子百分数从而加快反应速率，但反应本身的活化能 Eₐ 不随温度改变。',
        level: 'danger' as const,
      },
    ]
  }, [params.mode, currentBondPreset])

  const mnemonic =
    params.mode === 'hess-overlay'
      ? '口诀：方程式乘倍反向，ΔH 同步乘倍变号；状态不同勿约去，始末相同热必恒！'
      : params.mode === 'bond-energy'
        ? '口诀：断键吸热作正项，成键放热作减项；P₄ 六键金刚二，反求未知列方程！'
        : params.mode === 'thermo-compare'
          ? '口诀：放热越多 ΔH 越小，能量越低越稳定；燃烧一摩定稳态，中和 57.3 谨防偏！'
          : '口诀：催化降垒改路径，正逆同降速齐升；峰差定决速步，ΔH₁ + ΔH₂ = ΔH总！'

  return (
    <ChemistryPanel
      scrollable={false}
      title="母题七：热化学与盖斯定律理论解析"
      quantities={quantities}
      formulas={formulas}
      gaokaoPoints={gaokaoPoints}
      warnings={warnings}
      mnemonic={mnemonic}
    />
  )
}
