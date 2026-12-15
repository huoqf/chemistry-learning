import type { AvogadroResult, StructureTrapItem } from '../types'

/**
 * 2. 结构化学与化学键 / σ-π键 / 同位素中子数 / 电子数统计陷阱计算逻辑
 */
export function calculateStructureBondsTrap(
  item: StructureTrapItem,
  val: number,
  unit: 'mol' | 'L' | 'g',
): AvogadroResult {
  // 安全算理兜底：固态晶体/非气体若被误选 L 单位，兜底按 mol 计
  const effectiveUnit = unit === 'L' ? 'mol' : unit

  switch (item) {
    case 'P4': {
      const molesP4 = effectiveUnit === 'g' ? val / 124 : val
      const bondsMoles = molesP4 * 6
      return {
        title: 'P₄ (白磷正四面体) 共价键统计陷阱',
        subtitle: '1 mol P₄ 正四面体结构中含有 6 mol P-P 单键（非 4 mol！）',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          { label: 'P₄ 分子数', theoreticalMoles: molesP4, actualMoles: molesP4, unit: '$N_{\\text{A}}$', isTrap: false },
          {
            label: 'P-P 共价键数',
            theoreticalMoles: molesP4 * 4,
            actualMoles: bondsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 4 个顶点误按 4 条键计算！正四面体有 6 条棱，即 1 mol P₄ 含有 6 mol P-P 键。',
          },
        ],
        trapType: '晶体/分子结构键数陷阱',
        trapBadge: '正四面体 6 键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '白磷 (P₄) 分子为正四面体构型，4 个 P 原子占据 4 个顶点，6 条棱对应 6 个 P-P 共价键（键角 60°）。',
          '1 mol P₄ 含有 6 mol P-P 键。31 g 白磷为 0.25 mol P₄，含 1.5 $N_{\\text{A}}$ P-P 键！',
        ],
        substanceWarnings: [
          { text: '【正四面体键数】白磷 (P₄) 为正四面体构型，4 个 P 顶点，6 条 P-P 棱键。', level: 'danger' },
          { text: '1 mol P₄ 含有 6 mol P-P 共价键（31 g 白磷为 0.25 mol，含 1.5 $N_{\\text{A}}$ 键）。', level: 'warning' },
        ],
        formulaLatex: '1 \\text{ mol P}_4 \\implies 6 \\text{ mol P-P 键 (正四面体 6 条棱)}',
        correctAnswerSummary: `${val} ${effectiveUnit} 白磷 P₄ 含有 ${bondsMoles.toFixed(2)} $N_{\\text{A}}$ 个 P-P 共价键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态纯净物' },
          { stepName: '二审状态', checkTarget: '状态', pass: true, finding: '分子晶体' },
          { stepName: '三审结构', checkTarget: '正四面体棱数', pass: false, finding: '4 个顶点 6 条棱 ➔ 6 mol 共价键！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '价电子', pass: true, finding: '每个 P 保留 1 对孤电子对' },
        ],
      }
    }

    case 'S8': {
      const molesS8 = effectiveUnit === 'g' ? val / 256 : val
      const bondsMoles = molesS8 * 8
      return {
        title: 'S₈ (单质硫皇冠分子) 共价键数',
        subtitle: '1 mol S₈ 含有 8 mol S-S 单键；1 mol S 原子形成 1 mol S-S 键',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'S-S 共价键数',
            theoreticalMoles: molesS8 * 2,
            actualMoles: bondsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 S₈ 八元环误按 S₂ 计算！1 mol S₈ 含有 8 mol S-S 键。',
          },
        ],
        trapType: '单质硫环状结构键数',
        trapBadge: 'S₈ 环状 8 键',
        trapLevel: 'medium',
        keyPointAnalysis: [
          '斜方硫/单质硫是由 S₈ 皇冠状八元环分子组成的分子晶体。',
          '1 mol S₈ 含有 8 mol S-S 共价键；32 g S 单质为 1 mol S 原子，形成 1 mol S-S 键。',
        ],
        substanceWarnings: [
          { text: '【单质硫 8 元环】单质硫为 S₈ 皇冠状环，1 mol S₈ 分子含有 8 mol S-S 键；32 g 单质硫 (1 mol S) 含 1 $N_{\\text{A}}$ 键。', level: 'warning' },
        ],
        formulaLatex: '1 \\text{ mol S}_8 \\implies 8 \\text{ mol S-S 键} \\quad | \\quad 32 \\text{ g S } (1 \\text{ mol S}) \\implies 1 \\text{ mol S-S 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} S₈ 含有 ${bondsMoles.toFixed(2)} $N_{\\text{A}}$ 个 S-S 共价键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '分子晶体' },
          { stepName: '三审结构', checkTarget: '环状 S₈', pass: true, finding: '8 元环含 8 条单键' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '8 电子稳定' },
        ],
      }
    }

    case 'ice': {
      const molesH2O = effectiveUnit === 'g' ? val / 18 : val
      const hBondsMoles = molesH2O * 2
      return {
        title: '冰 (H₂O) 分子间氢键统计',
        subtitle: '1 mol 冰 (18 g H₂O) 晶体中含有 2 mol 氢键 (均摊法 4 × 1/2)',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          { label: 'O-H 极性共价键数', theoreticalMoles: molesH2O * 2, actualMoles: molesH2O * 2, unit: '$N_{\\text{A}}$', isTrap: false },
          {
            label: '分子间氢键数',
            theoreticalMoles: molesH2O * 4,
            actualMoles: hBondsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 4 个氢键方向误认为 4 mol 独立键！每个氢键由 2 水共用 ➔ 均摊 2 mol 氢键。',
          },
        ],
        trapType: '冰晶体氢键均摊陷阱',
        trapBadge: '1 mol 冰 = 2 mol 氢键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '在冰晶体中，每个 H₂O 分子与 4 个相邻 H₂O 形成四面体定向氢键。',
          '根据均摊法：每个氢键被 2 个 H₂O 分子共享，故 1 mol 冰中含 2 mol 氢键（18 g 冰含 2 $N_{\\text{A}}$ 个氢键）。',
        ],
        substanceWarnings: [
          { text: '【冰氢键均摊】冰晶体中每个水分子形成 4 个氢键方向，由 2 水共享 ➔ 均摊后 1 mol 冰 (18 g) 含 2 mol 氢键。', level: 'danger' },
        ],
        formulaLatex: '1 \\text{ mol 冰 } (18 \\text{ g}) \\implies 2 \\text{ mol 氢键 } (4 \\times \\frac{1}{2})',
        correctAnswerSummary: `${val} ${effectiveUnit} 冰 (${molesH2O.toFixed(2)} mol H₂O) 含有 ${hBondsMoles.toFixed(2)} $N_{\\text{A}}$ 个分子间氢键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态冰' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '分子晶体' },
          { stepName: '三审结构', checkTarget: '氢键均摊', pass: false, finding: '4 个方向 × 1/2 共享 ➔ 2 mol 氢键！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '10 mol 电子/mol' },
        ],
      }
    }

    case 'T2O': {
      const molesT2O = effectiveUnit === 'g' ? val / 22 : val
      const neutronsMoles = molesT2O * 12
      return {
        title: 'T₂O (氚水) 摩尔质量与中子数陷阱',
        subtitle: 'T₂O 摩尔质量为 22 g/mol，1 mol T₂O (22 g) 含有 12 mol 中子',
        isStateGas: false,
        physicalState: '液态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'T₂O 分子数',
            theoreticalMoles: effectiveUnit === 'g' ? val / 18 : molesT2O,
            actualMoles: molesT2O,
            unit: '$N_{\\text{A}}$',
            isTrap: effectiveUnit === 'g',
            trapExplanation: effectiveUnit === 'g' ? '错用 H₂O 摩尔质量 18 g/mol！22 g T₂O 才为 1 mol！' : undefined,
          },
          {
            label: '中子数',
            theoreticalMoles: effectiveUnit === 'g' ? (val / 18) * 8 : molesT2O * 8,
            actualMoles: neutronsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错用普通水中子数 8！1 个 T₂O 含 12 个中子 (22 g 含 12 $N_{\\text{A}}$ 中子)。',
          },
        ],
        trapType: '氚水同位素中子数陷阱',
        trapBadge: 'M(T₂O) = 22 g/mol',
        trapLevel: 'high',
        keyPointAnalysis: [
          'T 代表 ³H (氚)，含有 1 个质子和 2 个中子，T₂O 摩尔质量为 3×2 + 16 = 22 g/mol。',
          '1 个 T₂O 分子含有 10 个质子和 12 个中子；22 g T₂O 含有 12 $N_{\\text{A}}$ 中子和 10 $N_{\\text{A}}$ 质子。',
        ],
        substanceWarnings: [
          { text: '【氚水同位素】T₂O 摩尔质量为 22 g/mol（非 18 g/mol）；1 个 T₂O 含有 10 质子和 12 中子。', level: 'danger' },
        ],
        formulaLatex: 'M(\\text{T}_2\\text{O}) = 22 \\text{ g/mol} \\implies 1 \\text{ mol T}_2\\text{O} (22 \\text{ g}) \\implies 12 \\text{ mol 中子}',
        correctAnswerSummary: `${val} ${effectiveUnit} T₂O 含有 ${neutronsMoles.toFixed(2)} $N_{\\text{A}}$ 个中子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '液态' },
          { stepName: '二审状态', checkTarget: '状态', pass: true, finding: '液体' },
          { stepName: '三审结构', checkTarget: '氚原子核构成', pass: false, finding: '1 个 T 含 2 个中子 ➔ 1 个 T₂O 含 12 个中子！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '10 mol 电子/mol' },
        ],
      }
    }

    case 'D2O': {
      const molesD2O = effectiveUnit === 'g' ? val / 20 : val
      const neutronsMoles = molesD2O * 10
      return {
        title: 'D₂O (重水) 摩尔质量与中子数陷阱',
        subtitle: 'D₂O 摩尔质量为 20 g/mol，1 mol D₂O (20 g) 含有 10 mol 中子',
        isStateGas: false,
        physicalState: '液态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'D₂O 分子数',
            theoreticalMoles: effectiveUnit === 'g' ? val / 18 : molesD2O,
            actualMoles: molesD2O,
            unit: '$N_{\\text{A}}$',
            isTrap: effectiveUnit === 'g',
            trapExplanation: effectiveUnit === 'g' ? '错用普通水 H₂O 摩尔质量 18 g/mol！20 g D₂O 才为 1 mol！' : undefined,
          },
          {
            label: '中子数',
            theoreticalMoles: effectiveUnit === 'g' ? (val / 18) * 8 : molesD2O * 8,
            actualMoles: neutronsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错用普通水中子数 8 (忽略 D 中含 1 个中子)！1 个 D₂O 含 10 个中子 (20 g 含 10 $N_{\\text{A}}$ 中子)。',
          },
        ],
        trapType: '重水同位素中子数陷阱',
        trapBadge: 'M(D₂O) = 20 g/mol',
        trapLevel: 'high',
        keyPointAnalysis: [
          'D 代表 ²H (氘)，含有 1 个质子和 1 个中子，D₂O 摩尔质量为 2×2 + 16 = 20 g/mol。',
          '1 个 D₂O 分子含有 10 个质子和 10 个中子 (O 8 个中子 + 2 个 D 各 1 个中子)。',
        ],
        substanceWarnings: [
          { text: '【重水同位素】D₂O 摩尔质量为 20 g/mol；1 个 D₂O 含有 10 个中子和 10 个质子。', level: 'danger' },
        ],
        formulaLatex: 'M(\\text{D}_2\\text{O}) = 20 \\text{ g/mol} \\implies 1 \\text{ mol D}_2\\text{O} (20 \\text{ g}) \\implies 10 \\text{ mol 中子}',
        correctAnswerSummary: `${val} ${effectiveUnit} D₂O 含有 ${neutronsMoles.toFixed(2)} $N_{\\text{A}}$ 个中子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '液态' },
          { stepName: '二审状态', checkTarget: '状态', pass: true, finding: '液体' },
          { stepName: '三审结构', checkTarget: '氘原子核构成', pass: false, finding: '1 个 D 含 1 个中子 ➔ 1 个 D₂O 含 10 个中子！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '10 mol 电子/mol' },
        ],
      }
    }

    case 'SiO2': {
      const molesSiO2 = effectiveUnit === 'g' ? val / 60 : val
      const bondsMoles = molesSiO2 * 4
      return {
        title: 'SiO₂ (二氧化硅) 晶体共价键统计陷阱',
        subtitle: '1 mol SiO₂ (60 g) 晶体中含有 4 mol Si-O 共价键（非 2 mol！）',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          { label: 'SiO₂ 化学式单元数', theoreticalMoles: molesSiO2, actualMoles: molesSiO2, unit: '$N_{\\text{A}}$', isTrap: false },
          {
            label: 'Si-O 共价键数',
            theoreticalMoles: molesSiO2 * 2,
            actualMoles: bondsMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错按分子式中氧原子数 2 误以为只有 2 mol Si-O 键！SiO₂ 是立体网状共价晶体，每个 Si 连 4 个 O ➔ 4 mol Si-O 键。',
          },
        ],
        trapType: '共价晶体网状结构键数陷阱',
        trapBadge: '1 mol SiO₂ = 4 mol 键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '二氧化硅 (SiO₂) 属于共价晶体，无独立 SiO₂ 分子。',
          '每个 Si 原子与 4 个 O 原子形成 4 个 Si-O 单键；每个 O 原子与 2 个 Si 原子相连，故 1 mol SiO₂ (60 g) 含 4 mol Si-O 共价键。',
        ],
        substanceWarnings: [
          { text: '【立体网状共价晶体】SiO₂ 中无独立分子！1 mol SiO₂ (60 g) 含 4 mol Si-O 共价键（非 2 mol！）。', level: 'danger' },
        ],
        formulaLatex: '1 \\text{ mol SiO}_2 (60 \\text{ g}) \\implies 4 \\text{ mol Si-O 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} SiO₂ 晶体中含有 ${bondsMoles.toFixed(2)} $N_{\\text{A}}$ 个 Si-O 共价键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态晶体' },
          { stepName: '二审状态', checkTarget: '状态', pass: true, finding: '共价晶体' },
          { stepName: '三审结构', checkTarget: '网状结构', pass: false, finding: '每个 Si 形成 4 个 Si-O 键 ➔ 4 mol 共价键！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '30 mol 电子/mol SiO₂' },
        ],
      }
    }

    case 'Na2O2': {
      const molesNa2O2 = effectiveUnit === 'g' ? val / 78 : val
      return {
        title: 'Na₂O₂ (过氧化钠) 离子与共价键统计陷阱',
        subtitle: '1 mol Na₂O₂ (78 g) 含有 2 mol Na⁺、1 mol O₂²⁻ 阴离子及 1 mol O-O 共价键',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          {
            label: '阴离子数 (O₂²⁻)',
            theoreticalMoles: molesNa2O2 * 2,
            actualMoles: molesNa2O2,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 O₂²⁻ 拆成 2 个 O⁻ 阴离子！1 mol Na₂O₂ 仅含 1 mol O₂²⁻ 阴离子 (阳:阴 = 2:1，阴:阳 = 1:2)。',
          },
          { label: 'O-O 共价键数', theoreticalMoles: molesNa2O2 * 2, actualMoles: molesNa2O2, unit: '$N_{\\text{A}}$', isTrap: false },
          { label: '阳离子数 (Na⁺)', theoreticalMoles: molesNa2O2 * 2, actualMoles: molesNa2O2 * 2, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '过氧化物阴阳离子配比与键数陷阱',
        trapBadge: '阳:阴 2:1 (阴:阳 1:2)',
        trapLevel: 'high',
        keyPointAnalysis: [
          'Na₂O₂ 是离子晶体，由 Na⁺ 和 O₂²⁻ 构成，阳离子与阴离子个数比为 2:1（阴:阳 = 1:2）。',
          'O₂²⁻ 过氧根离子内部存在 1 mol O-O 非极性共价键。',
          '离子晶体（如 NaCl、Na₂O₂、NH₄Cl）中不存在独立分子：58.5 g NaCl 固体不含 NaCl 分子，仅含 1 $N_{\\text{A}}$ 个 Na⁺ 和 1 $N_{\\text{A}}$ 个 Cl⁻。',
        ],
        substanceWarnings: [
          { text: '【离子晶体陷阱】Na₂O₂ 由 Na⁺ 和 O₂²⁻ 构成，阳离子与阴离子个数比为 2:1（阴:阳 = 1:2，非 2:2！）。', level: 'danger' },
          { text: '1 mol Na₂O₂ 含有 2 mol Na⁺、1 mol O₂²⁻ 阴离子及 1 mol O-O 非极性共价键。', level: 'warning' },
        ],
        formulaLatex: '1 \\text{ mol Na}_2\\text{O}_2 \\implies 2 \\text{ mol Na}^+ + 1 \\text{ mol O}_2^{2-} \\text{ (含 1 mol O-O 键)}',
        correctAnswerSummary: `${val} ${effectiveUnit} Na₂O₂ 含有 ${molesNa2O2.toFixed(2)} $N_{\\text{A}}$ 个 O₂²⁻ 阴离子和 ${molesNa2O2.toFixed(2)} $N_{\\text{A}}$ 个 O-O 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '离子晶体' },
          { stepName: '三审结构', checkTarget: '过氧根离子整体性', pass: false, finding: 'O₂²⁻ 为整体阴离子 ➔ 阳:阴=2:1（阴:阳=1:2）！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '38 mol 电子/mol Na₂O₂' },
        ],
      }
    }

    case 'NH4Cl': {
      const molesNH4Cl = effectiveUnit === 'g' ? val / 53.5 : val
      return {
        title: 'NH₄Cl (氯化铵) 化学键类型与离子数拆解',
        subtitle: '1 mol NH₄Cl 含有 4 mol 共价键 (含 1 mol 配位键)，并由 1 mol NH₄⁺ 与 1 mol Cl⁻ 构成',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          { label: 'N-H 共价键总数', theoreticalMoles: molesNH4Cl * 4, actualMoles: molesNH4Cl * 4, unit: '$N_{\\text{A}}$', isTrap: false },
          { label: '配位键数', theoreticalMoles: molesNH4Cl, actualMoles: molesNH4Cl, unit: '$N_{\\text{A}}$', isTrap: false },
          { label: 'NH₄⁺ 与 Cl⁻ 离子总数', theoreticalMoles: molesNH4Cl * 2, actualMoles: molesNH4Cl * 2, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '配合物/铵盐键型分类',
        trapBadge: '含 1 mol 配位键',
        trapLevel: 'medium',
        keyPointAnalysis: [
          'NH₄Cl 是离子晶体，由 NH₄⁺ 和 Cl⁻ 通过离子键结合（共含 2 mol 阴阳离子），既有离子键又有共价键（离子晶体中不存在独立分子，如 NaCl 也不含分子）。',
          'NH₄⁺ 内部含有 3 个 N-H 普通极性共价键和 1 个 N→H 配位键（4 个 N-H 键键长与性质完全等效，共价键总数为 4 $N_{\\text{A}}$）。',
        ],
        substanceWarnings: [
          { text: '【离子晶体键型】NH₄Cl 含离子键与共价键；离子键是静电作用，高考不称“1 mol 离子键”；NH₄⁺ 含 4 mol N-H σ 键（其中 1 mol 为配位键）。', level: 'warning' },
        ],
        formulaLatex: '1 \\text{ mol NH}_4\\text{Cl} \\implies 4 \\text{ mol 共价键 (含 1 mol 配位键)} + \\text{NH}_4^+/\\text{Cl}^-',
        correctAnswerSummary: `${val} ${effectiveUnit} NH₄Cl 含有 ${(molesNH4Cl * 4).toFixed(2)} $N_{\\text{A}}$ 个共价键 (含 ${molesNH4Cl.toFixed(2)} $N_{\\text{A}}$ 配位键)，共 ${(molesNH4Cl * 2).toFixed(2)} $N_{\\text{A}}$ 个阴阳离子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '离子晶体' },
          { stepName: '三审结构', checkTarget: '配位键识别', pass: true, finding: 'NH₄⁺ 含有 1 个配位键（四键完全等效）' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '28 mol 电子/mol' },
        ],
      }
    }

    case 'diamond': {
      const moles = effectiveUnit === 'g' ? val / 12 : val
      return {
        title: '金刚石 (C) 晶体均摊键数统计',
        subtitle: '1 mol C (12 g 金刚石) 形成 2 mol C-C 单键（sp³ 正四面体网状）',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'C-C 共价键数 (金刚石)',
            theoreticalMoles: moles * 4,
            actualMoles: moles * 2,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '每个 C 原子与 4 个 C 相连，每条 C-C 键由 2 个 C 共用 ➔ 4 × 1/2 = 2 mol 键！',
          },
        ],
        trapType: '共价晶体均摊键数陷阱',
        trapBadge: '1 mol C = 2 mol 键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '金刚石为三维正四面体共价晶体，碳原子采用 sp³ 杂化，每个 C 形成 4 个 C-C 单键。',
          '均摊法：1 mol C (12 g 金刚石) 含 4 × 1/2 = 2 mol C-C 键。',
        ],
        substanceWarnings: [
          { text: '【均摊法陷阱】金刚石每个 C 连 4 个键，但每条 C-C 键由 2 个 C 共用 ➔ 12 g (1 mol) 金刚石含 2 $N_{\\text{A}}$ 个 C-C 键（非 4 $N_{\\text{A}}$）。', level: 'danger' },
        ],
        formulaLatex: '\\text{金刚石: } 1 \\text{ mol C } (12 \\text{ g}) \\implies 4 \\times \\frac{1}{2} = 2 \\text{ mol C-C 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} 金刚石含有 ${(moles * 2).toFixed(2)} $N_{\\text{A}}$ 个 C-C 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '共价晶体' },
          { stepName: '三审结构', checkTarget: '均摊计算', pass: false, finding: '每个 C 连 4 键，均摊系数 1/2 ➔ 2 mol 键！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '价电子', pass: true, finding: 'sp³ 杂化无自由移动电子' },
        ],
      }
    }

    case 'benzene': {
      // 苯 C6H6，M = 78 g/mol：无独立碳碳双键，1 mol 含 12 mol σ 键 (6 C-C + 6 C-H)，6 个 C 的 p 电子形成离域大 π 键
      const moles = effectiveUnit === 'g' ? val / 78 : val
      return {
        title: '苯 (C₆H₆) σ 键与离域大 π 键统计陷阱',
        subtitle: '苯环不含独立 C=C 双键！1 mol 苯 (78 g) 含 12 mol σ 键，6 个 C 的 p 电子形成离域大 π 键',
        isStateGas: false,
        physicalState: '液态',
        vmValue: 22.4,
        particleStats: [
          {
            label: '碳碳双键数 (C=C)',
            theoreticalMoles: moles * 3,
            actualMoles: 0,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '凯库勒式易误导！苯分子中 6 个碳碳键完全等同（介于单键和双键之间的独特键），碳碳双键数为 0！',
          },
          { label: 'σ 键总数 (6 C-C + 6 C-H)', theoreticalMoles: moles * 12, actualMoles: moles * 12, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '共轭大 π 键与 σ 键陷阱',
        trapBadge: '0 个 C=C · 12 mol σ 键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '苯分子呈平面正六边形，碳原子采取 sp² 杂化，不含碳碳双键（0 个 C=C）。',
          '苯环含 6 mol C-C σ 键 + 6 mol C-H σ 键 = 12 mol σ 键，6 个 C 原子的未杂化 p 电子形成离域大 π 键（新教材选必二只作定性介绍，不要求大 π 键符号与定量计数）。',
        ],
        substanceWarnings: [
          { text: '【有机结构高频坑】“1 mol 苯中含有 3 $N_{\\text{A}}$ 个碳碳双键”必错！苯环碳碳键完全等同，含 0 个独立双键。', level: 'danger' },
          { text: '1 mol 苯含有 12 $N_{\\text{A}}$ 个 σ 键，6 个 C 的 p 电子形成离域大 π 键。', level: 'warning' },
        ],
        formulaLatex: '1 \\text{ mol C}_6\\text{H}_6 \\implies 12 \\text{ mol } \\sigma \\text{ 键 (含 0 个独立 C=C，存在离域大 } \\pi \\text{ 键)}',
        correctAnswerSummary: `${val} ${effectiveUnit} 苯含有 0 个独立碳碳双键、${(moles * 12).toFixed(2)} $N_{\\text{A}}$ 个 σ 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '标况状态', pass: false, finding: '常温/标况下苯均为液态（沸点 80.1℃）' },
          { stepName: '二审状态', checkTarget: '分子晶体', pass: true, finding: '无独立双键' },
          { stepName: '三审结构', checkTarget: 'σ 键与离域大 π 键', pass: false, finding: '12 mol σ 键，0 个 C=C 双键！' },
          { stepName: '四审过程', checkTarget: '加成反应', pass: true, finding: '1 mol 苯最多与 3 mol H₂ 加成' },
          { stepName: '五审电子', checkTarget: '离域大 π 键电子', pass: true, finding: '6 个 C 的 p 电子形成离域大 π 键' },
        ],
      }
    }

    case 'ethylene': {
      // 乙烯 C2H4，M = 28 g/mol：1 mol 含 5 mol σ 键 (1 C-C + 4 C-H) 与 1 mol π 键（共 6 mol 共价键）
      const moles = effectiveUnit === 'g' ? val / 28 : val
      return {
        title: '乙烯 (C₂H₄) σ 键与 π 键计数',
        subtitle: '双键 = 1 σ + 1 π：1 mol C₂H₄ (28 g) 含 5 mol σ 键与 1 mol π 键',
        isStateGas: true,
        physicalState: '气态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'σ 键总数',
            theoreticalMoles: moles * 6,
            actualMoles: moles * 5,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 6 条共价键全算作 σ 键！C=C 中 1 条是 σ 键、1 条是 π 键，故 σ 键为 5 $N_{\\text{A}}$。',
          },
          { label: 'π 键数', theoreticalMoles: moles, actualMoles: moles, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '选必二 σ 键与 π 键拆分',
        trapBadge: '5 σ + 1 π (共 6 键)',
        trapLevel: 'high',
        keyPointAnalysis: [
          '共价单键全为 σ 键；共价双键含 1 个 σ 键和 1 个 π 键；三键含 1 个 σ 键和 2 个 π 键。',
          '1 mol C₂H₄ 含 4 mol C-H σ 键 + 1 mol C-C σ 键 = 5 mol σ 键，以及 1 mol π 键（共 6 mol 共价键）。',
          '对比烷烃 CₙH₂ₙ₊₂：全为 σ 键，1 mol 烷烃含 (n-1) mol C-C 键、(2n+2) mol C-H 键，共价键总数为 (3n+1) mol（如 1 mol C₂H₆ 含 7 mol 共价键）。',
        ],
        substanceWarnings: [
          { text: '【选必二高频考点】区分“共价键总数 (6 $N_{\\text{A}}$)”与“σ 键总数 (5 $N_{\\text{A}}$)”，切勿漏掉或重复计入 π 键！', level: 'danger' },
        ],
        formulaLatex: '1 \\text{ mol C}_2\\text{H}_4 \\implies 5 \\text{ mol } \\sigma \\text{ 键} + 1 \\text{ mol } \\pi \\text{ 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} 乙烯含有 ${(moles * 5).toFixed(2)} $N_{\\text{A}}$ 个 σ 键和 ${moles.toFixed(2)} $N_{\\text{A}}$ 个 π 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '标况气体', pass: true, finding: '气态分子' },
          { stepName: '二审状态', checkTarget: 'M=28', pass: true, finding: '与 N₂/CO 等摩尔质量' },
          { stepName: '三审结构', checkTarget: 'σ/π 拆分', pass: false, finding: '5 mol σ 键 + 1 mol π 键！' },
          { stepName: '四审过程', checkTarget: '杂化', pass: true, finding: 'C 为 sp² 杂化，6 原子共面' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '16 mol 电子/mol' },
        ],
      }
    }

    case 'Cu-NH3-4': {
      // [Cu(NH3)4]2+ 配离子：M = 131.5 g/mol (Cu 64 + 4×17 = 132)
      // 1 mol [Cu(NH3)4]2+ 含 4 mol Cu←N 配位 σ 键 + 4×3 = 12 mol N-H σ 键 = 16 mol σ 键！
      const moles = effectiveUnit === 'g' ? val / 132 : val
      return {
        title: '[Cu(NH₃)₄]²⁺ 配合物 σ 键计数陷阱',
        subtitle: '配位键属于 σ 键！1 mol [Cu(NH₃)₄]²⁺ 含 16 mol σ 键 (4 配位 + 12 N-H)',
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'σ 键总数',
            theoreticalMoles: moles * 12,
            actualMoles: moles * 16,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错漏掉 4 条 Cu←N 配位键！配位键本质上是 σ 键，总 σ 键数 = 4 + 4×3 = 16 $N_{\\text{A}}$。',
          },
          { label: '配位键数 (Cu←N)', theoreticalMoles: moles * 4, actualMoles: moles * 4, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '配合物配位键计入 σ 键',
        trapBadge: '16 mol σ 键/mol',
        trapLevel: 'high',
        keyPointAnalysis: [
          '配位键由配体提供孤电子对与中心离子空轨道“头碰头”重叠形成，属于 σ 键。',
          '1 mol [Cu(NH₃)₄]²⁺ 含 4 mol Cu←N 配位 σ 键与 12 mol N-H σ 键，共 16 mol σ 键。',
        ],
        substanceWarnings: [
          { text: '【新高考极高频】计算配合物 σ 键时，必须把配位键计入 σ 键总数（4 + 12 = 16 $N_{\\text{A}}$）！', level: 'danger' },
        ],
        formulaLatex: '1 \\text{ mol [Cu(NH}_3)_4]^{2+} \\implies 4 \\text{ (配位 } \\sigma) + 12 \\text{ (N-H } \\sigma) = 16 \\text{ mol } \\sigma \\text{ 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} [Cu(NH₃)₄]²⁺ 含有 ${(moles * 16).toFixed(2)} $N_{\\text{A}}$ 个 σ 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '配离子状态', pass: true, finding: '深蓝色铜氨络离子' },
          { stepName: '二审状态', checkTarget: '平面正方形', pass: true, finding: '配位数为 4' },
          { stepName: '三审结构', checkTarget: '配位键归属', pass: false, finding: '配位键计入 σ 键 ➔ 共 16 mol！' },
          { stepName: '四审过程', checkTarget: '配位平衡', pass: true, finding: '配体 NH₃ 为极性分子' },
          { stepName: '五审电子', checkTarget: '孤电子对', pass: true, finding: 'NH₃ 的 N 孤电子对已参与配位' },
        ],
      }
    }

    case 'OH-radical': {
      // 羟基 -OH (M=17, 9个电子) vs 氢氧根 OH- (M=17, 10个电子)
      const moles = effectiveUnit === 'g' ? val / 17 : val
      return {
        title: '羟基 (-OH) vs 氢氧根 (OH⁻) 电子数辨析',
        subtitle: '摩尔质量均为 17 g/mol，但 1 mol -OH 含 9 mol 电子，1 mol OH⁻ 含 10 mol 电子',
        isStateGas: false,
        physicalState: '基团',
        vmValue: 22.4,
        particleStats: [
          {
            label: '-OH 羟基含电子数',
            theoreticalMoles: moles * 10,
            actualMoles: moles * 9,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把电中性基团 -OH 当成带负电的 OH⁻！-OH 呈电中性，仅含 8+1 = 9 个电子。',
          },
          { label: 'OH⁻ 离子含电子数', theoreticalMoles: moles * 10, actualMoles: moles * 10, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '基团与离子电子数对比',
        trapBadge: '-OH 9e⁻ vs OH⁻ 10e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          '电中性原子团（如 -OH、-CH₃、-NH₂）的质子数 = 电子数：-OH 含 9 个质子、9 个电子。',
          '阴离子（如 OH⁻、NH₂⁻）额外得到 1 个电子：OH⁻ 含 9 个质子、10 个电子。',
        ],
        substanceWarnings: [
          { text: '【基团电荷陷阱】17 g 羟基 (-OH) 含 9 $N_{\\text{A}}$ 电子；17 g OH⁻ 才含 10 $N_{\\text{A}}$ 电子！', level: 'danger' },
        ],
        formulaLatex: '1 \\text{ mol (-OH)} \\implies 9\\text{ mol } e^- \\quad | \\quad 1 \\text{ mol OH}^- \\implies 10\\text{ mol } e^-',
        correctAnswerSummary: `${val} ${effectiveUnit} -OH 含 ${(moles * 9).toFixed(2)} $N_{\\text{A}}$ 电子（同物质的量 OH⁻ 含 ${(moles * 10).toFixed(2)} $N_{\\text{A}}$ 电子）`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '摩尔质量', pass: true, finding: 'M(-OH) ≈ M(OH⁻) = 17 g/mol' },
          { stepName: '二审状态', checkTarget: '微粒电性', pass: false, finding: '-OH 电中性，OH⁻ 带 1 个负电荷！' },
          { stepName: '三审结构', checkTarget: '核外电子', pass: false, finding: '9e⁻ vs 10e⁻！' },
          { stepName: '四审过程', checkTarget: '存在形式', pass: true, finding: '-OH 为基团，OH⁻ 为离子' },
          { stepName: '五审电子', checkTarget: '质子数', pass: true, finding: '两者质子数均为 9' },
        ],
      }
    }

    case 'graphite':
    default: {
      const moles = effectiveUnit === 'g' ? val / 12 : val
      return {
        title: '石墨 (C) 层状晶体均摊键数统计',
        subtitle: '1 mol C (12 g 石墨) 层内形成 1.5 mol C-C 键（sp² 层状混合晶体）',
        isStateGas: false,
        physicalState: '固态',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'C-C 共价键数 (石墨)',
            theoreticalMoles: moles * 3,
            actualMoles: moles * 1.5,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '石墨层内每个 C 与 3 个 C 相连，每条键由 2 个 C 共用 ➔ 3 × 1/2 = 1.5 mol 键！',
          },
        ],
        trapType: '混合晶体均摊键数陷阱',
        trapBadge: '1 mol C = 1.5 mol 键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '石墨呈平面六元环网状，碳原子采用 sp² 杂化，每个 C 与 3 个相邻 C 成键。',
          '均摊法：1 mol C (12 g 石墨) 含 3 × 1/2 = 1.5 mol C-C 键（同时每个六元环平均占 2 个 C 原子、3 条 C-C 键）。',
        ],
        substanceWarnings: [
          { text: '【石墨平面六元环均摊】石墨每个 C 与 3 个 C 成键，每条键由 2 个碳共享 ➔ 1 mol C 对应 1.5 mol C-C 键。', level: 'danger' },
          { text: '每个六元环实际占有碳原子数：6 × 1/3 = 2 个 C 原子。', level: 'warning' },
        ],
        formulaLatex: '\\text{石墨: } 1 \\text{ mol C } (12 \\text{ g}) \\implies 3 \\times \\frac{1}{2} = 1.5 \\text{ mol C-C 键}',
        correctAnswerSummary: `${val} ${effectiveUnit} 石墨含有 ${(moles * 1.5).toFixed(2)} $N_{\\text{A}}$ 个 C-C 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态' },
          { stepName: '二审状态', checkTarget: '晶体', pass: true, finding: '混合晶体（层状晶体）' },
          { stepName: '三审结构', checkTarget: '均摊计算', pass: false, finding: '每个 C 连 3 键，均摊系数 1/2 ➔ 1.5 mol 键！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '价电子', pass: true, finding: 'sp² 杂化含层内离域大 π 键自由电子（可导电）' },
        ],
      }
    }
  }
}
