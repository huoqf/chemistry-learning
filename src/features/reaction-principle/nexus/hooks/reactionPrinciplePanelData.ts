import type { ChemistryQuantity, Formula, GaokaoPoint, WarningItem } from '@/components/UI'
import { CHEMISTRY_COLORS, colors } from '@/theme'
import type { NexusParams } from '../types'
import type { ReactionPrincipleChemistryResult } from './useReactionPrincipleChemistry'
import { formatKpInKpa, kpUnitLabel } from './equilibriumSolvers'

export interface RightPanelData {
  quantities: ChemistryQuantity[]
  formulas: Formula[]
  gaokaoPoints: GaokaoPoint[]
  warnings: WarningItem[]
}

export function buildRightPanelData(
  params: NexusParams,
  chemistry: ReactionPrincipleChemistryResult,
): RightPanelData {
  const {
    system,
    eaForward,
    eaReverse,
    boltzmannData,
    vantHoffData,
    alphaTpData,
    spontaneityData,
    kineticsCurvesData,
    equilibriumFlagsData,
    competitionData,
    isMultistep,
    stepBarriers,
  } = chemistry
  const { chartTab, inertGasMode } = params
  const deltaHText = `${system.deltaH > 0 ? '+' : ''}${system.deltaH}`

  const baseDeltaHQuantity: ChemistryQuantity = {
    label: '反应热 ΔH',
    value: deltaHText,
    unit: 'kJ/mol',
    highlight: system.deltaH < 0 ? 'negative' : 'positive',
  }

  const reactionFormula: Formula = {
    name: `当前探究体系：${system.name}`,
    latex: system.equation,
    note: `ΔH = ${deltaHText} kJ/mol（${system.deltaH < 0 ? '放热反应' : '吸热反应'}）`,
    level: 'core',
  }

  if (chartTab === 'spontaneity') {
    return {
      quantities: [
        { label: '反应焓变 ΔH', value: deltaHText, unit: 'kJ/mol', color: system.deltaH < 0 ? colors.danger[500] : colors.primary[500] },
        { label: '熵变项 TΔS', value: spontaneityData.tDeltaS, unit: 'kJ/mol', color: colors.secondary[500] },
        { label: '自由能判据 ΔG', value: spontaneityData.deltaG, unit: 'kJ/mol', color: spontaneityData.isSpontaneous ? colors.success[500] : colors.danger[500] },
        { label: '自发方向判定', value: spontaneityData.isSpontaneous ? 'ΔG < 0 正向自发' : 'ΔG ≥ 0 非自发', unit: '', color: spontaneityData.isSpontaneous ? colors.success[500] : colors.danger[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '化学反应方向复合判据',
          latex: '\\Delta G = \\Delta H - T\\Delta S < 0 \\; (\\text{反应自发})',
          note: `【教材主线】${spontaneityData.ruleSummary}`,
          level: 'core',
        },
        {
          name: '浓度商与平衡常数方向判据',
          latex: 'Q < K \\Rightarrow \\text{正向自发}; \\quad Q > K \\Rightarrow \\text{逆向自发}',
          note: '任意非标准状态下通过比较 Q 与 K 直接确定反应自发进行方向。',
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: '【教材主线·四象限口诀】：ΔH<0 且 ΔS>0 全温自发；ΔH>0 且 ΔS<0 任意温度均非自发；同号看温度（同负低温、同正高温）。', importance: 'gaokao' },
        { text: '【关键区分】：ΔG < 0 只说明反应在热力学上有自发趋势（方向），不代表反应速率一定快（可能因活化能 Ea 过高需催化剂）。', importance: 'core' },
      ],
      warnings: [
        { text: '【单位统一陷阱】：ΔH 单位常用 kJ/mol，而 ΔS 单位常用 J/(mol·K)，代入 ΔG = ΔH - TΔS 前必须将 ΔS 除以 1000！', level: 'danger' },
      ],
    }
  }

  if (chartTab === 'energy-profile') {
    return {
      quantities: [
        { label: '正反应活化能 Ea(正)', value: eaForward, unit: 'kJ/mol', color: CHEMISTRY_COLORS.activationEnergy },
        { label: '逆反应活化能 Ea(逆)', value: eaReverse, unit: 'kJ/mol', color: CHEMISTRY_COLORS.activationEnergy },
        ...(isMultistep && stepBarriers.length > 1
          ? [
              { label: '第 1 步能垒 ΔEa1', value: stepBarriers[0].ea, unit: 'kJ/mol', color: colors.primary[500] },
              { label: '第 2 步能垒 ΔEa2', value: stepBarriers[1].ea, unit: 'kJ/mol', color: colors.danger[500] },
            ]
          : []),
        baseDeltaHQuantity,
        { label: '活化分子占比 (示意)', value: `${boltzmannData.activatedFraction}%`, unit: '', color: colors.danger[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '活化能与反应热关系式',
          latex: '\\Delta H = E_{a(\\text{正})} - E_{a(\\text{逆})}',
          note:
            system.id === 'no2-n2o4'
              ? '【教材主线】催化剂同等降低正、逆反应活化能，故不改变 ΔH（NO₂ 体系活化能取教学示意能垒，满足 Ea(正) - Ea(逆) = ΔH）。'
              : '【教材主线】催化剂同等降低正、逆反应活化能，故不改变 ΔH。',
          level: 'core',
        },
        {
          name: '多步历程决速步判据',
          latex: 'E_a(\\text{决速步}) = \\max(\\Delta E_{a1}, \\Delta E_{a2}, \\dots)',
          note: '各基元步骤中相对能垒最大（活化能最高）的一步速率最慢，决定全反应速率。',
          level: 'important',
        },
        {
          name: '有效碰撞与能量分布（教学示意模型）',
          latex: 'E_{\\text{活化分子}} \\ge E_a',
          note: '教学示意模型，独立于定量计算：升温使高能分子数增多、曲线右移变宽变矮而 Ea 不变；催化剂使 Ea 门槛左移而能量分布曲线不变。',
          level: 'supplementary',
        },
      ],
      gaokaoPoints: [
        { text: '【教材主线·催化剂本质】：催化剂改变反应历程，同等程度降低 Ea(正) 与 Ea(逆)，同等程度增大正逆反应速率，平衡不移动，ΔH 与 K 不变。', importance: 'gaokao' },
        { text: '【决速步避坑】：多步反应中，决速步由相对能垒 ΔEa = E(TS) - E(反应物/中间体) 决定，绝非简单看最高峰绝对势能点！', importance: 'core' },
        { text: '【升温 vs 催化】：升温增大活化分子百分数（Ea 不变）；催化剂降低活化能 Ea（提高活化分子百分数）。', importance: 'hard' },
      ],
      warnings: [
        { text: '【警示 1】：严禁混淆“活化能”与“反应热”：催化剂能降低活化能 Ea，但绝对不能改变反应热 ΔH！', level: 'danger' },
        { text: '【警示 2】：升高温度加快反应速率的本质是提高了活化分子百分数，而不是降低了活化能。', level: 'warning' },
      ],
    }
  }

  if (chartTab === 'le-chatelier') {
    const pressurePoint =
      system.gasMolesDiff === 0
        ? `当前体系 Δng = 0（反应前后气体分子数相等），增大压强正逆速率同等倍数增大，平衡不移动。`
        : `当前体系气体计量数差 Δng = ${system.gasMolesDiff}，增大压强平衡向${system.gasMolesDiff < 0 ? '正向（气体分子数减小方向）' : '逆向（气体分子数减小方向）'}移动。`

    const tempPoint =
      system.deltaH < 0
        ? '【答题模板·放热升温三段论】：① 升高温度正、逆反应速率均增大；② 吸热方向（逆反应）增大幅度大于放热方向（v逆 > v正）；③ 平衡向逆反应方向移动。'
        : '【答题模板·吸热升温三段论】：① 升高温度正、逆反应速率均增大；② 吸热方向（正反应）增大幅度大于放热方向（v正 > v逆）；③ 平衡向正反应方向移动。'

    const inertPoint =
      inertGasMode === 'constant-v'
        ? '恒温恒容充入惰性气体：各反应组分浓度不变，正逆反应速率不变，平衡不移动。'
        : inertGasMode === 'constant-p'
        ? `恒温恒压充入惰性气体：容器体积扩大，各组分分压与浓度同比例减小（等效减压），${system.gasMolesDiff === 0 ? '因 Δng = 0 平衡仍不移动' : `平衡向气体分子数增大的${system.gasMolesDiff < 0 ? '逆向' : '正向'}移动`}。`
        : '恒温恒容充惰性气体平衡不移动；恒温恒压充惰性气体相当于减压。'

    return {
      quantities: [
        { label: '体系温度 T', value: String(params.temperature), unit: 'K', color: CHEMISTRY_COLORS.temperature },
        { label: '体系总压 P', value: String(params.pressure), unit: 'kPa', color: CHEMISTRY_COLORS.pressure },
        baseDeltaHQuantity,
        { label: '压强平衡常数 Kp', value: formatKpInKpa(system, vantHoffData.currentK), unit: kpUnitLabel(system.gasMolesDiff), color: colors.success[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '勒夏特列移动方向判据',
          latex: 'Q < K \\Rightarrow \\text{正向移动}; \\quad Q > K \\Rightarrow \\text{逆向移动}',
          note: '【教材主线】外界条件改变导致浓度商 Q 偏离平衡常数 K，系统自发趋向新平衡。',
          level: 'core',
        },
        {
          name: '压强对气态平衡移动规律',
          latex: '\\Delta n_g = \\sum \\nu(\\text{气态产物}) - \\sum \\nu(\\text{气态反应物})',
          note:
            system.gasMolesDiff === 0
              ? '当前反应 Δng = 0，反应前后气体分子数相等，改变压强不引起平衡移动。'
              : `当前反应 Δng = ${system.gasMolesDiff}。增大压强平衡向气体分子数减小的方向移动。`,
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: tempPoint, importance: 'gaokao' },
        { text: pressurePoint, importance: 'core' },
        { text: inertPoint, importance: 'hard' },
      ],
      warnings: [
        { text: '【警示 1】：勒夏特列原理的“减弱”含义：平衡移动只能“减弱”改变，绝对不能“消除”或“翻转”外界变化。', level: 'danger' },
        { text: '【警示 2】：固体或纯液体用量改变时，其浓度视为常数，不能改变化学反应速率与平衡。', level: 'warning' },
      ],
    }
  }

  if (chartTab === 'kinetics-curves') {
    return {
      quantities: [
        { label: kineticsCurvesData.cond1Label, value: `${kineticsCurvesData.eqAlpha1}%`, unit: '', color: colors.primary[500] },
        { label: kineticsCurvesData.cond2Label, value: `${kineticsCurvesData.eqAlpha2}%`, unit: '', color: colors.danger[500] },
        { label: '火山图拐点温度', value: String(kineticsCurvesData.turnoverTempK), unit: 'K', color: colors.secondary[500] },
        { label: '当前平衡 vs 实测 α', value: `${kineticsCurvesData.currentEqAlpha}% / ${kineticsCurvesData.currentMeasuredAlpha}%`, unit: '', color: colors.success[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '“先拐先平数值大”口诀',
          latex: 't_{\\text{拐}} \\text{ 越小} \\implies \\text{反应速率 } v \\text{ 越大} \\implies T\\text{ 或 }P\\text{ 越大}',
          note: '【教材主线】达到平衡所需时间越短（曲线先出现拐点），对应温度越高、压强越大或使用了催化剂。',
          level: 'core',
        },
        {
          name: '火山型双曲线分段解释',
          latex: '\\alpha_{\\text{实测}}(T) \\le \\alpha_{\\text{平衡}}(T)',
          note: '低温段未达平衡（动力学控制，升温速率加快使 α 升）；达拐点后处于平衡状态（热力学控制，随平衡逆移或催化剂失活而变）。',
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: '【高考必考·先拐先平】：对比两曲线拐点横坐标确定 T 或 P 大小后，再对比平衡平台高低判断 ΔH 或 Δng 符号；等体积反应加压“先拐但平台重合”。', importance: 'gaokao' },
        { text: '【高考必考·火山型曲线双降】：若高温段实测转化率低于平衡线并下降，除放热平衡逆移外，还需答出“高温导致催化剂活性降低/失活”或“发生副反应”。', importance: 'core' },
      ],
      warnings: [
        { text: '【易错陷阱】：拐点之前的点均未达到化学平衡状态，绝不能用勒夏特列平衡移动解释低温上升段！', level: 'danger' },
      ],
    }
  }

  if (chartTab === 'lnk-invt') {
    const invT1000 = vantHoffData.currentInvT1000
    return {
      quantities: [
        baseDeltaHQuantity,
        { label: '千倍倒数 1000/T', value: invT1000, unit: 'K⁻¹', color: CHEMISTRY_COLORS.temperature },
        { label: '平衡常数对数 ln K', value: vantHoffData.currentLnK, unit: '', color: colors.primary[500] },
        { label: '速率常数比 ln(k正/k逆)', value: +(vantHoffData.currentLnKf - vantHoffData.currentLnKr).toFixed(2), unit: '', color: colors.success[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '范特霍夫线性关系（信息题素材）',
          latex: '\\ln K = -\\frac{\\Delta H}{R} \\cdot \\frac{1}{T} + C',
          note: `【信息题素材】ln K 与 1/T 呈线性关系，直线斜率 = -ΔH/R（R = 8.314 J/(mol·K)，仅作信息题素材，不要求记忆推导）。${system.deltaH < 0 ? '放热反应斜率为正，向右（降温）ln K 增大。' : '吸热反应斜率为负，向右（降温）ln K 减小。'}`,
          level: 'core',
        },
        {
          name: '速率常数与平衡常数关联',
          latex: 'K = \\frac{k_{\\text{正}}}{k_{\\text{逆}}} \\implies \\ln K = \\ln k_{\\text{正}} - \\ln k_{\\text{逆}}',
          note: '【教材主线】对基元反应，平衡时 v正 = v逆，故平衡常数 K 等于正、逆反应速率常数之比（题设给出 v正、v逆 表达式时适用）；ΔH = Ea(正) - Ea(逆) 决定两线斜率差。',
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: '【读图定吸放热】：横坐标为 1/T（向右温度 T 降低）。若随 1/T 增大 ln K 增大（斜率 > 0），说明降温平衡正移，即 ΔH < 0（放热）。', importance: 'gaokao' },
        { text: '【速率常数双线交点】：ln k(正) 与 ln k(逆) 直线交点处 k正 = k逆，即 K = 1（ln K = 0）；斜率更陡（|斜率| 更大）的对应活化能 Ea 更大！', importance: 'core' },
      ],
      warnings: [
        { text: '【警示 1】：横坐标为 1000/T，向右移动代表 1/T 增大，即温度 T 实际在降低！看图切勿看反。', level: 'danger' },
        { text: '【警示 2】：平衡常数 K 与速率常数 k 均只与温度有关（k 还受催化剂影响），改变压强或浓度均不改变 K。', level: 'warning' },
      ],
    }
  }

  if (chartTab === 'alpha-tp') {
    return {
      quantities: [
        { label: '体系温度 T', value: String(params.temperature), unit: 'K', color: CHEMISTRY_COLORS.temperature },
        { label: '体系总压 P', value: String(params.pressure), unit: 'kPa', color: CHEMISTRY_COLORS.pressure },
        baseDeltaHQuantity,
        { label: '平衡转化率 α', value: `${alphaTpData.currentAlpha}%`, unit: '', color: colors.success[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '平衡转化率定义式',
          latex: '\\alpha(\\text{反应物}) = \\frac{\\Delta n(\\text{反应物})}{n_0(\\text{反应物})} \\times 100\\%',
          note: '【教材主线】转化率直接反映平衡移动限度，数值与“选择性与 Kp”图谱中的 Kp 三段式严格同源。',
          level: 'core',
        },
        {
          name: '定一议二作图判据',
          latex: 'T_1 = T_2 \\implies \\text{比较 } \\alpha(P_2) \\text{ 与 } \\alpha(P_1)',
          note: '固定同一温度作垂线，结合 Δng 正负判断压强大小；固定同一转化率作水平线判断温度与压强互相制约。',
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: '【答题模板·定一议二】：作垂直于 T 轴的虚线（固定温度），读取不同压强曲线交点，结合气体计量数差 Δng 判断 P 大小。', importance: 'gaokao' },
        { text: '【最适宜温度】：化工生产中，放热反应升温虽使平衡转化率下降，但可提高反应速率与催化剂活性，需在二者拐点选择最适宜温度。', importance: 'core' },
      ],
      warnings: [
        { text: '【警示 1】：放热反应 (ΔH < 0) 升温曲线单调向下；吸热反应 (ΔH > 0) 升温曲线单调向上。', level: 'danger' },
        { text: '【警示 2】：等体积反应 (Δng = 0，如 H₂+I₂⇌2HI) 两条压强曲线完全重合，改变压强平衡转化率不变。', level: 'warning' },
      ],
    }
  }

  if (chartTab === 'equilibrium-flags') {
    return {
      quantities: [
        { label: '容器条件', value: params.vesselMode === 'constant-v' ? '恒温恒容' : '恒温恒压', unit: '', color: colors.primary[500] },
        {
          label: '气体分子数差 Δng',
          value: system.gasMolesDiff > 0 ? `+${system.gasMolesDiff}` : String(system.gasMolesDiff),
          unit: '',
          color: colors.secondary[500],
        },
        { label: '含固体/纯液体', value: system.hasSolid ? '是 (有 C(s))' : '否 (全气相)', unit: '', color: colors.warning[500] },
        { label: equilibriumFlagsData.hasFeedRatio ? '产物百分含量' : '平衡转化率 α', value: `${equilibriumFlagsData.hasFeedRatio ? equilibriumFlagsData.currentProductFrac : equilibriumFlagsData.currentAlphaA}%`, unit: '', color: colors.success[500] },
      ],
      formulas: [
        reactionFormula,
        {
          name: '平衡标志核心口诀',
          latex: '\\text{“变量不变”} \\iff \\text{达到化学平衡}',
          note: '【教材主线】某物理量在反应未平衡前随时间变化（变量），当其不再随时间改变时，即可判定达到平衡；若自始至终恒定（恒量），则不能作标志。',
          level: 'core',
        },
        {
          name: '正逆速率等价判据',
          latex: equilibriumFlagsData.hasFeedRatio
            ? '\\frac{v_{\\text{正}}(\\text{A})}{\\nu_A} = \\frac{v_{\\text{逆}}(\\text{P})}{\\nu_P}'
            : 'v_{\\text{正}}(\\text{反应物})/\\nu_{\\text{反}} = v_{\\text{逆}}(\\text{产物})/\\nu_{\\text{产}}',
          note: `当前体系示例：${equilibriumFlagsData.rateRatioExample}。`,
          level: 'important',
        },
      ],
      gaokaoPoints: [
        { text: '【教材主线·密度与 M̄ 陷阱】：恒容全气相反应密度 ρ 永远不变（不可作标志）；一旦有固体（如 C(s)）参与，恒容下 m气 变化导致 ρ 成为变量（可作标志）！', importance: 'gaokao' },
        { text: '【投料比规律】：增大 n(B)/n(A) 可提高 A 的转化率，但 B 自身转化率下降；产物体积分数在按化学计量数比投料时取得极大值。', importance: 'core' },
      ],
      warnings: [
        { text: '【常见错判】：同向速率之比（如“每消耗 1 mol N₂ 同时生成 2 mol NH₃”）在任何时刻都成立，不能证明达到平衡！', level: 'danger' },
      ],
    }
  }

  // competition
  return {
    quantities: [
      { label: '主路径活化能 Ea1', value: competitionData.eaMain, unit: 'kJ/mol', color: colors.success[500] },
      { label: '副路径活化能 Ea2', value: competitionData.eaSide, unit: 'kJ/mol', color: colors.danger[500] },
      { label: '主产物选择性 (示意)', value: `${competitionData.currentMainSelectivity}%`, unit: '', color: colors.primary[500] },
      { label: '当前工况 Kp', value: competitionData.kpThreeLine.kpValueDisplay, unit: kpUnitLabel(system.gasMolesDiff), color: colors.secondary[500] },
    ],
    formulas: [
      {
        name: `当前体系 Kp 表达：${system.name}`,
        latex: competitionData.kpThreeLine.kpFormulaLatex,
        note: `【教材主线】平衡总气态物质的量 n总 = ${competitionData.kpThreeLine.totalMolesEq} mol（分压 pᵢ = xᵢ · P总，${competitionData.kpThreeLine.kpUnit}）。`,
        level: 'core',
      },
      {
        name: '平行竞争选择性定义（信息题素材）',
        latex: '\\text{选择性} = \\frac{\\text{生成目标产物消耗反应物的量}}{\\text{反应物总消耗量}} \\times 100\\%',
        note: '【信息题素材】低温或高选择性催化剂主要降低目标路径 Ea1（动力学控制）；过高温度有利于高活化能副反应（副产物比例显著攀升）。',
        level: 'important',
      },
    ],
    gaokaoPoints: [
      { text: '【新高考曲线双降解释】：温度高于某值后目标产物产率/选择性下降，常见双因：① 平衡逆移（放热）；② 催化剂失活或副反应占比显著上升。', importance: 'gaokao' },
      { text: '【Kp 三段式铁律】：纯固体与纯液体（如 C(s)）绝对不能计入总物质的量 n总 与 Kp 表达式中！', importance: 'core' },
    ],
    warnings: [
      { text: '【选择性 vs 转化率区分】：高效催化剂能大幅提高主产物选择性，但不能突破单步反应的热力学平衡转化率上限。', level: 'warning' },
    ],
  }
}
