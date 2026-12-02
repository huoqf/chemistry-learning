import type { NexusParams, ReactionSystemConfig } from '../types'

export function buildExtendedPanelSections(
  params: NexusParams,
  system: ReactionSystemConfig,
  spontaneityData: any,
  competitionData: any
) {
  const { chartTab } = params

  if (chartTab === 'spontaneity') {
    return {
      quantities: [
        { label: '反应焓变 ΔH', value: system.deltaH, unit: 'kJ/mol', color: system.deltaH < 0 ? '#EF4444' : '#3B82F6' },
        { label: '熵变项 TΔS', value: spontaneityData.tDeltaS, unit: 'kJ/mol', color: '#8B5CF6' },
        { label: '自由能判据 ΔG', value: spontaneityData.deltaG, unit: 'kJ/mol', color: spontaneityData.isSpontaneous ? '#10B981' : '#EF4444' },
        { label: '自发方向判定', value: spontaneityData.isSpontaneous ? 'ΔG < 0 正向自发' : 'ΔG ≥ 0 非自发', unit: '', color: spontaneityData.isSpontaneous ? '#10B981' : '#EF4444' },
      ],
      formulas: [
        {
          name: `当前体系：${system.name}`,
          latex: system.equation,
          note: spontaneityData.quadrantLabel,
          level: 'core' as const,
        },
        {
          name: '化学反应方向复合判据',
          latex: '\\Delta G = \\Delta H - T\\Delta S < 0 \\; (\\text{反应自发})',
          note: spontaneityData.ruleSummary,
          level: 'core' as const,
        },
        {
          name: '浓度商与平衡常数方向判据',
          latex: 'Q < K \\Rightarrow \\text{正向自发}; \\quad Q > K \\Rightarrow \\text{逆向自发}',
          note: '任意非标准状态下通过比较 Q 与 K 直接确定反应自发进行方向。',
          level: 'important' as const,
        },
      ],
      gaokaoPoints: [
        { text: '【自发四象限口诀】：ΔH<0 且 ΔS>0 全温自发；ΔH>0 且 ΔS<0 永不自发；同号看温度（同负低温、同正高温）。', importance: 'gaokao' as const },
        { text: '【关键区分】：ΔG < 0 只说明反应在热力学上有自发趋势（方向），不代表反应速率一定快（可能因 Ea 过高需催化剂）。', importance: 'core' as const },
      ],
      warnings: [
        { text: '【单位统一陷阱】：ΔH 单位常用 kJ/mol，而 ΔS 单位常用 J/(mol·K)，代入 ΔG = ΔH - TΔS 前必须将 ΔS 除以 1000！', level: 'danger' as const },
      ],
    }
  }

  return {
    quantities: [
      { label: '主路径活化能 Ea1', value: competitionData.eaMain, unit: 'kJ/mol', color: '#10B981' },
      { label: '副路径活化能 Ea2', value: competitionData.eaSide, unit: 'kJ/mol', color: '#EF4444' },
      { label: '主产物选择性', value: `${competitionData.currentMainSelectivity}%`, unit: '', color: '#3B82F6' },
      { label: '当前工况 Kp', value: competitionData.kpThreeLine.kpValueDisplay, unit: '', color: '#8B5CF6' },
    ],
    formulas: [
      {
        name: `当前体系 Kp 表达：${system.name}`,
        latex: competitionData.kpThreeLine.kpFormulaLatex,
        note: `平衡总气态物质的量 n总 = ${competitionData.kpThreeLine.totalMolesEq} mol（分压 pᵢ = xᵢ · P总）。`,
        level: 'core' as const,
      },
      {
        name: '平行竞争选择性原理',
        latex: '\\text{选择性} = \\frac{n(\\text{目标产物})}{\\Delta n(\\text{消耗反应物})\\cdot \\nu} \\times 100\\%',
        note: '低温或高选择性催化剂主要降低目标路径 Ea1（动力学控制）；过高温度有利于高活化能副反应（热力学/副反应占优）。',
        level: 'important' as const,
      },
    ],
    gaokaoPoints: [
      { text: '【新高考曲线双降解释】：温度高于某值后目标产物产率/选择性下降，常见双因：① 平衡逆移（放热）；② 催化剂失活或副反应速率反超。', importance: 'gaokao' as const },
      { text: '【Kp 三段式铁律】：纯固体与纯液体（如 C(s)）绝对不能计入总物质的量 n总 与 Kp 表达式中！', importance: 'core' as const },
    ],
    warnings: [
      { text: '【选择性 vs 转化率区分】：高效催化剂能大幅提高主产物选择性，但不能突破单步反应的热力学平衡转化率上限。', level: 'warning' as const },
    ],
  }
}
