import type { AvogadroResult, StateTrapItem } from '../types'

/**
 * 1. 标况状态、气体摩尔体积与混合气最简式守恒陷阱计算逻辑
 */
export function calculateStateVolumeTrap(
  item: StateTrapItem,
  val: number,
  unit: 'mol' | 'L' | 'g',
  cond: 'standard' | 'ambient',
  vm: number,
): AvogadroResult {
  const isStd = cond === 'standard'
  const envLabel = isStd ? '标况 (0℃, 101 kPa)' : '常温 (25℃, 101 kPa)'
  const envShort = isStd ? '标况 0℃' : '常温 25℃'

  switch (item) {
    case 'SO3': {
      // 标况 0℃ 下 SO3 熔点 16.8℃，为固态晶体；常温 25℃ 下（沸点 44.8℃）为液态
      const physState = isStd ? '固态' : '液态'
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 80
      const actualMoles = unit === 'L' ? (val * 1920) / 80 : molesGiven

      return {
        title: `SO₃ (三氧化硫) ${isStd ? '标况' : '常温'}非气态陷阱`,
        subtitle: isStd
          ? '标准状况 (0℃, 101 kPa) 下 SO₃ 为固态晶体 (熔点 16.8℃)'
          : '常温 (25℃, 101 kPa) 下 SO₃ 为液态 (沸点 44.8℃)，同样不可用气体摩尔体积',
        isStateGas: false,
        physicalState: physState,
        vmValue: vm,
        particleStats: [
          {
            label: 'SO₃ 分子数',
            theoreticalMoles: unit === 'L' ? val / vm : molesGiven,
            actualMoles: unit === 'L' ? actualMoles : molesGiven,
            unit: '$N_{\\text{A}}$',
            isTrap: unit === 'L',
            trapExplanation: unit === 'L'
              ? `错按气体摩尔体积 Vₘ = ${vm} L/mol 计算！${envShort}下 ${physState} SO₃ 的 ${val} L 体积下物质的量约 ${actualMoles.toFixed(0)} $N_{\\text{A}}$，远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$。`
              : undefined,
          },
        ],
        trapType: '非气态物质状态陷阱',
        trapBadge: isStd ? '标况固态晶体' : '常温液态非气体',
        trapLevel: 'high',
        keyPointAnalysis: [
          '标况下 (0℃, 101 kPa) SO₃ 熔点 16.8℃，呈固态晶体；常温 25℃ 时沸点 44.8℃，呈液态。',
          `若题目给出“${isStd ? '标况' : '常温'}下 ${val} L SO₃”，分子数远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$，不可套用 ${vm} L/mol！`,
        ],
        substanceWarnings: [
          {
            text: `【致命状态陷阱】SO₃ 在${envLabel}下属于${physState}（非气体），绝对禁止使用 Vₘ = ${vm} L/mol 盲目除算！`,
            level: 'danger',
          },
          {
            text: `1 mol 凝聚态 SO₃ 体积仅约 42 mL（远小于 ${vm} L）。`,
            level: 'warning',
          },
        ],
        formulaLatex: isStd
          ? '\\text{标况 (0}^\\circ\\text{C)} \\implies \\text{SO}_3 \\text{ 为固态晶体，} V_m = 22.4 \\text{ L/mol 不适用}'
          : '\\text{常温 (25}^\\circ\\text{C)} \\implies \\text{SO}_3 \\text{ 为液态 (沸点 44.8}^\\circ\\text{C)，} V_m = 24.5 \\text{ L/mol 不适用}',
        correctAnswerSummary: unit === 'L'
          ? `${envShort}下 ${val} L SO₃ 为${physState}非气体，分子数远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$`
          : `${val} ${unit} SO₃ 含有 ${molesGiven.toFixed(2)} $N_{\\text{A}}$ 个分子`,
        teachingPrompt: {
          condition: `${envLabel}，SO₃ 熔点 16.8℃，沸点 44.8℃。`,
          question: '为何 22.4 L 标况 SO₃ 所含分子数远大于 1 $N_{\\text{A}}$？',
          observation: '观察左侧晶格/凝聚态颗粒与右侧 1 mol 真实体积（~42 mL）对比管的数量级差异。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'SO₃ 状态判定', pass: false, finding: isStd ? '0℃ 时为固态晶体！非气体！' : '25℃ 时为液态！非气体！' },
          { stepName: '三审结构', checkTarget: '分子构成', pass: true, finding: '1 个 SO₃ 含有 4 个原子' },
          { stepName: '四审过程', checkTarget: '物理/化学过程', pass: true, finding: '纯净物' },
          { stepName: '五审电子', checkTarget: '氧化还原', pass: true, finding: 'S 为最高价 +6' },
        ],
      }
    }

    case 'H2O': {
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 18
      const actualMoles = unit === 'L' ? (val * 1000) / 18 : molesGiven
      return {
        title: `H₂O (水) ${isStd ? '标况' : '常温'}物理状态致命陷阱`,
        subtitle: isStd
          ? '标况 (0℃) 下 H₂O 为冰水混合物 (固/液态)，不可套用 Vₘ = 22.4 L/mol'
          : '常温 (25℃) 下 H₂O 为液态，不可套用 Vₘ = 24.5 L/mol',
        isStateGas: false,
        physicalState: isStd ? '固/液态' : '液态',
        vmValue: vm,
        particleStats: [
          {
            label: 'H₂O 分子数',
            theoreticalMoles: unit === 'L' ? val / vm : molesGiven,
            actualMoles: unit === 'L' ? actualMoles : molesGiven,
            unit: '$N_{\\text{A}}$',
            isTrap: unit === 'L',
            trapExplanation: `H₂O 在${envLabel}下为${isStd ? '冰水混合物' : '液态'}，绝对禁止套用 Vₘ = ${vm} L/mol！`,
          },
        ],
        trapType: '水物理状态致命陷阱',
        trapBadge: isStd ? '标况固/液态' : '常温液态',
        trapLevel: 'high',
        keyPointAnalysis: [
          '标况下 (0℃, 101 kPa) 水为冰水混合物 (固态/液态)，密度 ≈ 1 g/cm³。',
          `常温下 (25℃) 水为液态，1 mol 水体积仅约 18 mL，远小于 ${vm} L。`,
          `“${envShort}下 ${val} L H₂O 含有 ${(val / vm).toFixed(2)} $N_{\\text{A}}$ 个分子”是致命错误！`,
        ],
        substanceWarnings: [
          {
            text: `【致命状态陷阱】H₂O 在${envLabel}下绝非气态，严禁套用 Vₘ = ${vm} L/mol！`,
            level: 'danger',
          },
          {
            text: '1 mol 液态水体积仅约 18 mL（22.4 L 水重 22.4 kg，约 1244 $N_{\\text{A}}$ 分子）。',
            level: 'warning',
          },
        ],
        formulaLatex: isStd
          ? '\\text{H}_2\\text{O (0}^\\circ\\text{C)} \\implies \\text{固/液态，} V_m = 22.4 \\text{ L/mol 禁用}'
          : '\\text{H}_2\\text{O (25}^\\circ\\text{C)} \\implies \\text{液态，} V_m = 24.5 \\text{ L/mol 禁用}',
        correctAnswerSummary: unit === 'L'
          ? `${envShort}下 ${val} L H₂O 为非气体，分子数约 ${actualMoles.toFixed(0)} $N_{\\text{A}}$，远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$`
          : `${val} ${unit} H₂O 含有 ${molesGiven.toFixed(2)} $N_{\\text{A}}$ 个分子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'H₂O 状态判定', pass: false, finding: isStd ? '0℃ 下为冰水混合物，非气体！' : '25℃ 下为液态，非气体！' },
          { stepName: '三审结构', checkTarget: '分子构成', pass: true, finding: '1 个 H₂O 含 2 个 O-H 键' },
          { stepName: '四审过程', checkTarget: '物理形态', pass: false, finding: '凝聚态！' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '1 mol H₂O 含 10 mol 电子' },
        ],
      }
    }

    case 'CH3OH': {
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 32
      const actualMoles = unit === 'L' ? (val * 792) / 32 : molesGiven
      return {
        title: `CH₃OH (甲醇) ${isStd ? '标况' : '常温'}状态陷阱`,
        subtitle: `甲醇沸点为 64.7℃，在${envLabel}下均为无色液体`,
        isStateGas: false,
        physicalState: '液态',
        vmValue: vm,
        particleStats: [
          {
            label: 'CH₃OH 分子数',
            theoreticalMoles: unit === 'L' ? val / vm : molesGiven,
            actualMoles: unit === 'L' ? actualMoles : molesGiven,
            unit: '$N_{\\text{A}}$',
            isTrap: unit === 'L',
            trapExplanation: `甲醇在${envLabel}下为液体，绝对不能套用 Vₘ = ${vm} L/mol！`,
          },
        ],
        trapType: '液体有机物陷阱',
        trapBadge: isStd ? '标况液态' : '常温液态',
        trapLevel: 'high',
        keyPointAnalysis: [
          'CH₃OH 沸点 64.7℃，标况 (0℃) 及常温 (25℃) 下均为无色液体。',
          `同类的标况液态有机物还有乙醇、苯、CCl₄、CHCl₃、CH₂Cl₂、己烷等，均不可套用 Vₘ = ${vm} L/mol！`,
        ],
        substanceWarnings: [
          {
            text: `【致命状态陷阱】CH₃OH（沸点 64.7℃）在${envLabel}下为液态，严禁套用 Vₘ = ${vm} L/mol！`,
            level: 'danger',
          },
        ],
        formulaLatex: `\\text{CH}_3\\text{OH (沸点 64.7}^\\circ\\text{C)} \\implies ${isStd ? '\\text{标况 (0}^\\circ\\text{C)}\\text{ 下为液体，}' : '\\text{常温 (25}^\\circ\\text{C)}\\text{ 下为液体，}'} V_m = ${vm} \\text{ L/mol 禁用}`,
        correctAnswerSummary: unit === 'L'
          ? `${envShort}下甲醇为液体，${val} L 含约 ${actualMoles.toFixed(0)} $N_{\\text{A}}$ 分子，远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$`
          : `${val} ${unit} CH₃OH 含有 ${molesGiven.toFixed(2)} $N_{\\text{A}}$ 分子（${(molesGiven * 5).toFixed(2)} $N_{\\text{A}}$ 共价键）`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'CH₃OH 状态', pass: false, finding: '无色液体！不可套用 Vₘ！' },
          { stepName: '三审结构', checkTarget: '共价键', pass: true, finding: '1 mol CH₃OH 含 5 mol 共价键' },
          { stepName: '四审过程', checkTarget: '物理', pass: true, finding: '纯净物' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '1 mol CH₃OH 含 18 mol 电子' },
        ],
      }
    }

    case 'neopentane': {
      // 新戊烷 C(CH3)4，M = 72 g/mol，沸点 9.5℃，ρ(液) ≈ 0.613 g/cm³ (613 g/L)
      // 标况 (0℃) 下为液态；常温 (25℃) 下为气态！
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 72
      const actualMoles = isStd && unit === 'L' ? (val * 613) / 72 : molesGiven
      return {
        title: `新戊烷 C(CH₃)₄ ${isStd ? '标况液态' : '常温气态'}温度反转陷阱`,
        subtitle: isStd
          ? '新戊烷沸点 9.5℃：标况 (0℃) 下为液态，禁用 22.4 L/mol'
          : '新戊烷沸点 9.5℃：常温 (25℃) 下已气化，可用 Vₘ ≈ 24.5 L/mol',
        isStateGas: !isStd,
        physicalState: isStd ? '液态' : '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '新戊烷分子数',
            theoreticalMoles: unit === 'L' ? val / vm : molesGiven,
            actualMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: isStd && unit === 'L',
            trapExplanation: isStd && unit === 'L'
              ? `新戊烷沸点 9.5℃ > 0℃，标况下为液态！${val} L 约含 ${actualMoles.toFixed(0)} $N_{\\text{A}}$ 分子，远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$。`
              : undefined,
          },
        ],
        trapType: '烃类沸点临界状态陷阱',
        trapBadge: isStd ? '沸点 9.5℃ · 标况液态' : '常温气态',
        trapLevel: isStd ? 'high' : 'medium',
        keyPointAnalysis: [
          '碳原子数 ≤ 4 的烃常温常压呈气态；新戊烷含 5 个碳，沸点为 9.5℃。',
          '在标况 (0℃) 下新戊烷为液体，不可套用 22.4 L/mol；在常温 (25℃) 下呈气态。',
        ],
        substanceWarnings: [
          isStd
            ? {
                text: '【高频临界沸点陷阱】新戊烷沸点 9.5℃，0℃ 标况下呈液态，严禁套用 22.4 L/mol！',
                level: 'danger',
              }
            : {
                text: '常温 (25℃) 下新戊烷沸点低于室温，呈气态，可按 Vₘ ≈ 24.5 L/mol 换算体积。',
                level: 'info',
              },
        ],
        formulaLatex: isStd
          ? '\\text{新戊烷 (沸点 9.5}^\\circ\\text{C)} \\implies \\text{0}^\\circ\\text{C 下为液态，} V_m = 22.4 \\text{ L/mol 禁用}'
          : `\\text{新戊烷 (25}^\\circ\\text{C)} \\implies \\text{气态，} n = \\frac{V}{24.5} = ${molesGiven.toFixed(2)} \\text{ mol}`,
        correctAnswerSummary: isStd && unit === 'L'
          ? `标况 (0℃) 下新戊烷为液态，${val} L 含约 ${actualMoles.toFixed(0)} $N_{\\text{A}}$ 分子`
          : `${envShort}下 ${val} ${unit} 新戊烷为 ${actualMoles.toFixed(2)} mol（含 ${(actualMoles * 16).toFixed(2)} $N_{\\text{A}}$ 共价键）`,
        teachingPrompt: {
          condition: `${envLabel}，新戊烷沸点 9.5℃。`,
          question: '为什么碳数为 5 的新戊烷“常温是气态，标况反而是液态”？',
          observation: '切换左屏“标况 0℃ / 常温 25℃”，对比新戊烷液相与气相的突变。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度比较', pass: !isStd, finding: `${envLabel} vs 沸点 9.5℃` },
          { stepName: '二审状态', checkTarget: '聚集态判定', pass: !isStd, finding: isStd ? '0℃ < 9.5℃ ➔ 液态！' : '25℃ > 9.5℃ ➔ 气态' },
          { stepName: '三审结构', checkTarget: '共价键', pass: true, finding: '1 mol C₅H₁₂ 含 16 mol 共价键' },
          { stepName: '四审过程', checkTarget: '纯净物', pass: true, finding: '无反应' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '42 mol 电子/mol' },
        ],
      }
    }

    case 'HF': {
      // 氟化氢沸点 19.5℃：0℃ 标况下为液态；25℃ 常温下为气态但分子间存在 F-H…F 强氢键缔合 (HF)n
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 20
      const isUnitVolume = unit === 'L'
      const theoreticalMoles = isUnitVolume ? val / vm : molesGiven
      const actualMoles = isStd
        ? isUnitVolume
          ? (val * 1000) / 20
          : molesGiven * 0.65
        : isUnitVolume
        ? (val / vm) * 1.35
        : molesGiven * 0.65

      const statLabel = isStd
        ? isUnitVolume
          ? 'HF 化学式单元数 (标况液态)'
          : '独立缔合分子数 (示意)'
        : isUnitVolume
        ? 'HF 化学式单元数 (示意)'
        : '独立缔合分子数 (示意)'

      const trapExplanation = isStd
        ? isUnitVolume
          ? `HF 沸点 19.5℃，标况 (0℃) 下为无色发烟液体（ρ≈1.0 g/cm³，${val} L 约含 ${actualMoles.toFixed(0)} mol HF，远大于 ${(val / vm).toFixed(2)} mol）；且分子间形成 (HF)ₙ 缔合！`
          : `HF 分子间存在 F-H…F 强氢键缔合为 (HF)ₙ，${molesGiven.toFixed(2)} mol HF 化学式单元聚合后的实际独立分子数显著小于 ${molesGiven.toFixed(2)} $N_{\\text{A}}$（按缔合度作数量级示意）！`
        : isUnitVolume
        ? `25℃ 常温下 HF 呈气态，由阿伏加德罗定律 ${val} L 中独立气态微粒总数约为 ${(val / vm).toFixed(2)} $N_{\\text{A}}$；但因存在 (HF)ₙ 氢键缔合，其中含有的 HF 化学式单元（及 H/F 原子数）显著大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$（按缔合度作数量级示意）！`
        : `25℃ 常温下 HF 仍存在强氢键缔合 (HF)ₙ，${molesGiven.toFixed(2)} mol HF 分子聚集后，实际独立分子总数显著小于 ${molesGiven.toFixed(2)} $N_{\\text{A}}$（按缔合度作数量级示意）！`

      return {
        title: `HF (氟化氢) ${isStd ? '标况液态' : '常温气态'}与分子缔合陷阱`,
        subtitle: isStd
          ? 'HF 在标况 (0℃) 下为液体 (沸点 19.5℃)，且分子间形成 (HF)ₙ 氢键缔合'
          : 'HF 在常温 (25℃) 下为气态，因存在 (HF)ₙ 缔合：定体积气态含 HF 单元 > V/Vₘ；定质量/mol 独立分子 < n',
        isStateGas: !isStd,
        physicalState: isStd ? '液态' : '气态',
        vmValue: vm,
        particleStats: [
          {
            label: statLabel,
            theoreticalMoles,
            actualMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: !isStd || !isUnitVolume,
            trapExplanation,
          },
        ],
        trapType: isStd ? '标况液体与氢键缔合陷阱' : '气态氢键缔合双向陷阱',
        trapBadge: isStd ? 'HF 标况液态' : 'HF 氢键缔合',
        trapLevel: 'high',
        keyPointAnalysis: [
          'HF 沸点 19.5℃：标况 (0℃) 下呈无色发烟液体，不可用 Vₘ = 22.4 L/mol 计算。',
          '常温 (25℃) 下 HF 虽为气态但强氢键缔合为 (HF)ₙ：给定体积 V 时独立微粒数 ≈ V/Vₘ，但所含 HF 化学式单元数大于 V/Vₘ；给定质量或物质的量时，独立分子数小于理论摩尔数。',
        ],
        substanceWarnings: [
          {
            text: isStd
              ? '【双重陷阱】HF 沸点 19.5℃，标况下为液态；且存在 (HF)ₙ 强氢键缔合，严禁直接套用 22.4 L/mol！'
              : '【氢键缔合陷阱】25℃ 气态 HF 存在 (HF)ₙ 缔合：定体积看单元偏多，定质量看独立分子偏少。',
            level: 'danger',
          },
        ],
        formulaLatex: isStd
          ? '\\text{HF (沸点 19.5}^\\circ\\text{C)} \\implies \\text{标况下为液体及 (HF)}_n \\text{ 缔合分子}'
          : isUnitVolume
          ? '\\text{常温定体积 HF(g)} \\implies n_{\\text{独立微粒}} \\approx \\frac{V}{V_m},\\ n(\\text{HF}) > \\frac{V}{V_m}'
          : '\\text{常温定量 HF(g)} \\implies n_{\\text{独立分子}} < n(\\text{HF})',
        correctAnswerSummary: isUnitVolume
          ? isStd
            ? `标况下 ${val} L HF 为液体（约含 ${actualMoles.toFixed(0)} mol HF 单元），远大于按气体算出的 ${(val / vm).toFixed(2)} $N_{\\text{A}}$，不可套用 22.4 L/mol`
            : `常温下 ${val} L 缔合 HF(g) 的独立微粒数约 ${(val / vm).toFixed(2)} $N_{\\text{A}}$，因形成 (HF)ₙ 缔合，所含 HF 单元数显著大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$`
          : `由于 (HF)ₙ 强氢键缔合，${molesGiven.toFixed(2)} mol HF 对应的实际独立分子数显著小于 ${molesGiven.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: isStd, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'HF 状态判定', pass: !isStd, finding: isStd ? '沸点 19.5℃ ➔ 标况下为液体！' : '沸点 19.5℃ ➔ 25℃ 呈气态，但发生缔合！' },
          { stepName: '三审结构', checkTarget: '氢键缔合', pass: false, finding: '分子间形成 F-H…F 强氢键缔合！' },
          { stepName: '四审过程', checkTarget: '变化', pass: true, finding: '缔合可逆过程' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '1 mol HF 含 10 mol 电子' },
        ],
      }
    }

    case 'CCl4': {
      const molesGiven = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 154
      const actualMoles = unit === 'L' ? (val * 1590) / 154 : molesGiven
      return {
        title: `CCl₄ (四氯化碳) ${isStd ? '标况' : '常温'}状态陷阱`,
        subtitle: `CCl₄ 沸点 76.8℃，在${envLabel}下均属于无色液体`,
        isStateGas: false,
        physicalState: '液态',
        vmValue: vm,
        particleStats: [
          {
            label: 'CCl₄ 分子数',
            theoreticalMoles: unit === 'L' ? val / vm : molesGiven,
            actualMoles: unit === 'L' ? actualMoles : molesGiven,
            unit: '$N_{\\text{A}}$',
            isTrap: unit === 'L',
            trapExplanation: unit === 'L'
              ? `错把液体 CCl₄ 当作气体使用 Vₘ = ${vm} L/mol，实际 ${val} L CCl₄ 约为 ${actualMoles.toFixed(0)} mol！`
              : undefined,
          },
        ],
        trapType: '非气体液态陷阱',
        trapBadge: isStd ? '标况液态' : '常温液态',
        trapLevel: 'high',
        keyPointAnalysis: [
          'CCl₄ 沸点 76.8℃，标况 (0℃) 及常温 (25℃) 下均为液体。',
          `高考常设陷阱：“${envShort}下 22.4 L CCl₄ 中含 C-Cl 键数为 4 $N_{\\text{A}}$”（错误！）。`,
        ],
        substanceWarnings: [
          {
            text: `【致命状态陷阱】CCl₄ 在${envLabel}下为无色液体，绝对禁止套用 Vₘ = ${vm} L/mol！`,
            level: 'danger',
          },
        ],
        formulaLatex: `\\text{CCl}_4 \\text{ 为液体 } \\implies n \\neq \\frac{V}{${vm}}`,
        correctAnswerSummary: unit === 'L'
          ? `${envShort}下 CCl₄ 为液体，${val} L 约含 ${actualMoles.toFixed(0)} $N_{\\text{A}}$ 分子，远大于 ${(val / vm).toFixed(2)} $N_{\\text{A}}$`
          : `${val} ${unit} CCl₄ 含 ${(molesGiven * 4).toFixed(2)} $N_{\\text{A}}$ 个 C-Cl 键`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'CCl₄ 物理状态', pass: false, finding: `无色液体！不能使用 ${vm} L/mol！` },
          { stepName: '三审结构', checkTarget: '正四面体', pass: true, finding: '1 个 CCl₄ 含有 4 个 C-Cl 单键' },
          { stepName: '四审过程', checkTarget: '物料', pass: true, finding: '纯净物' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '非氧化还原' },
        ],
      }
    }

    case 'O2-O3-mix': {
      // O2 和 O3 混合气体：最简式均为 O (M = 16 g/mol per O atom)
      // 仅给定质量 m (g) 时，O 原子物质的量恒为 m / 16 mol；若仅知混合气总物质的量 n (mol) 而不知比例，则无法定值 (2n~3n)！
      const isMass = unit === 'g'
      const oAtomMoles = isMass ? val / 16 : 0
      return {
        title: 'O₂ / O₃ 混合气体最简式守恒陷阱',
        subtitle: '最简式均为 O：定质量 O₂ 与 O₃ 混合气体中氧原子数与比例、温度压强无关',
        isStateGas: true,
        physicalState: '混合气态',
        vmValue: vm,
        particleStats: [
          {
            label: '氧原子总数 N(O)',
            theoreticalMoles: isMass ? oAtomMoles : val * 2,
            actualMoles: oAtomMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: !isMass,
            isIndeterminate: !isMass,
            trapExplanation: isMass
              ? `最简式相同即可按整体最简式 O (M=16 g/mol) 计算：${val} g 混合气含 ${oAtomMoles.toFixed(2)} $N_{\\text{A}}$ 氧原子！`
              : `仅知混合气总物质的量 ${val} mol 而不知 O₂/O₃ 比例，氧原子数介于 ${(val * 2).toFixed(2)}~${(val * 3).toFixed(2)} $N_{\\text{A}}$ 之间无法定值；仅给定质量 (g) 时恒为 m/16！`,
          },
          {
            label: '混合气体总分子数',
            theoreticalMoles: isMass ? oAtomMoles / 2 : val,
            actualMoles: isMass ? 0 : val,
            unit: '$N_{\\text{A}}$',
            isTrap: isMass,
            isIndeterminate: isMass,
            trapExplanation: isMass
              ? '仅知总质量而不知 O₂/O₃ 比例时，分子总数介于 m/48 ~ m/32 之间，无法定值！'
              : undefined,
          },
        ],
        trapType: '最简式同素异形体质量守恒',
        trapBadge: '最简式相同 · 定质量守恒',
        trapLevel: 'medium',
        keyPointAnalysis: [
          'O₂ 和 O₃ 均由氧元素组成，最简式同为 O：m g O₂ 与 O₃ 混合气体中，n(O) = m / 16 mol（恒为定值）。',
          '若题目仅给出“1 mol O₂ 和 O₃ 混合气体”（未给质量与比例），则所含氧原子数在 2~3 $N_{\\text{A}}$ 之间无法确定！',
          '同理适用于：NO₂ 与 N₂O₄ 混合气（最简式 NO₂）、烯烃混合物 CₙH₂ₙ（最简式 CH₂）。',
        ],
        substanceWarnings: [
          {
            text: '【正向必考结论】定质量 O₂/O₃ 混合气中，氧原子数与混合比例、是否标况均无关！',
            level: 'info',
          },
          {
            text: '【反向陷阱】若题干只给“总物质的量 (mol)”而未给总质量与比例，则氧原子数在 2n~3n 间无法定值；定质量时分子总数亦无法定值。',
            level: 'warning',
          },
        ],
        formulaLatex: 'n(\\text{O}) = \\frac{m(\\text{O}_2 + \\text{O}_3)}{16\\text{ g/mol}} \\implies N(\\text{O}) = \\frac{m}{16} N_{\\text{A}} \\text{ (与比例无关)}',
        correctAnswerSummary: isMass
          ? `${val} g O₂ 与 O₃ 混合气体中氧原子总数恒为 ${oAtomMoles.toFixed(2)} $N_{\\text{A}}$（电子总数为 ${(oAtomMoles * 8).toFixed(2)} $N_{\\text{A}}$）`
          : `${val} ${unit} O₂/O₃ 混合气未给比例时氧原子数无法定值；仅给定质量 (g) 时恒为 (m/16) $N_{\\text{A}}$`,
        teachingPrompt: {
          condition: '任意温度压强下，O₂ 与 O₃ 按任意比例混合（给定总质量 m）。',
          question: '为什么不知道 O₂ 和 O₃ 的混合比例，却能精确算出氧原子数和电子总数？',
          observation: '观察左侧不同比例气体分子分解为等量氧原子单元的过程。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '是否依赖标况', pass: true, finding: '质量与温度压强无关' },
          { stepName: '二审状态', checkTarget: '混合气体', pass: true, finding: '同素异形体混合' },
          { stepName: '三审结构', checkTarget: '最简式相同', pass: true, finding: 'O₂ 与 O₃ 最简式均为 O' },
          { stepName: '四审过程', checkTarget: '比例变化', pass: true, finding: '原子数与分子比例无关' },
          { stepName: '五审电子', checkTarget: '核外电子', pass: true, finding: '质子/电子数亦与比例无关' },
        ],
      }
    }

    case 'CO-N2-mix': {
      // CO 和 N2 混合气体：M 均为 28 g/mol，均为双原子分子，14 电子等电子体！
      const moles = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 28
      return {
        title: 'CO / N₂ (或 C₂H₄) 等摩尔质量混合气体陷阱',
        subtitle: 'M 均为 28 g/mol：28 g 混合气恒为 1 mol 分子、含 2 $N_{\\text{A}}$ 原子、14 $N_{\\text{A}}$ 电子',
        isStateGas: true,
        physicalState: '混合气态',
        vmValue: vm,
        particleStats: [
          {
            label: '混合气体总分子数',
            theoreticalMoles: moles,
            actualMoles: moles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
          {
            label: '混合气体总原子数',
            theoreticalMoles: moles * 2,
            actualMoles: moles * 2,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
        ],
        trapType: '等摩尔质量混合气守恒',
        trapBadge: 'M = 28 g/mol 恒定',
        trapLevel: 'low',
        keyPointAnalysis: [
          'CO 和 N₂ 摩尔质量均为 28 g/mol，且同为双原子、14 电子分子。',
          '给定总质量 m 时，分子数 (m/28) $N_{\\text{A}}$、原子数 (2m/28) $N_{\\text{A}}$、电子数 (14m/28) $N_{\\text{A}}$ 均与混合比例无关。',
          '高考常见等摩尔质量组合还有：CO₂/N₂O/C₃H₈ (M=44，注意原子数不同！)。',
        ],
        substanceWarnings: [
          {
            text: '【正向必考结论】CO 与 N₂ 的 M、原子数/分子、电子数完全相同，28 g 混合气恒为 1 mol、2 $N_{\\text{A}}$ 原子。',
            level: 'info',
          },
          {
            text: '【迁移注意】若是 CO₂ 与 N₂O (均为 M=44、3 原子、22 电子) 同样原子数恒定；但若混入 C₃H₈ (M=44、11 原子) 则原子数不恒定！',
            level: 'warning',
          },
        ],
        formulaLatex: 'M(\\text{CO}) = M(\\text{N}_2) = 28\\text{ g/mol} \\implies n_{\\text{总}} = \\frac{m}{28}\\text{ mol},\\ n_{\\text{原子}} = 2n_{\\text{总}}',
        correctAnswerSummary: `${val} ${unit} CO/N₂ 混合气共 ${moles.toFixed(2)} mol，含 ${(moles * 2).toFixed(2)} $N_{\\text{A}}$ 个原子、${(moles * 14).toFixed(2)} $N_{\\text{A}}$ 个电子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度与压强', pass: true, finding: unit === 'g' ? '按质量计与温压无关' : envLabel },
          { stepName: '二审状态', checkTarget: '气态', pass: true, finding: 'CO 与 N₂ 均为气体' },
          { stepName: '三审结构', checkTarget: '摩尔质量与原子数', pass: true, finding: 'M=28，双原子分子' },
          { stepName: '四审过程', checkTarget: '物理混合', pass: true, finding: '不发生反应' },
          { stepName: '五审电子', checkTarget: '等电子体', pass: true, finding: '均含 14 个电子/分子' },
        ],
      }
    }

    case 'He': {
      // 稀有气体 He 为单原子分子，M = 4 g/mol，含 0 个共价键，1 mol He 含 1 mol 原子和 2 mol 电子
      const moles = unit === 'L' ? val / vm : unit === 'mol' ? val : val / 4
      const formulaLatex = '\\text{He (单原子分子)} \\implies N(\\text{原子}) = N(\\text{分子}) = n \\cdot N_{\\text{A}} \\quad (\\text{不含共价键})'

      return {
        title: `He (稀有气体) 单原子分子${isStd ? '标况' : '常温'}陷阱`,
        subtitle: `He、Ne、Ar 等稀有气体均为单原子分子，1 mol 仅含 1 $N_{\\text{A}}$ 原子、0 个共价键`,
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: 'He 原子总数',
            theoreticalMoles: moles * 2,
            actualMoles: moles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把稀有气体当作双原子分子（如 O₂、Cl₂）乘以 2！He、Ne、Ar 等稀有气体均为单原子分子，1 mol 仅含 1 mol 原子，且不含共价键。',
          },
          {
            label: 'He 分子数 (= 原子数)',
            theoreticalMoles: moles,
            actualMoles: moles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
        ],
        trapType: '单原子分子原子数与键数陷阱',
        trapBadge: '单原子 · 0 共价键',
        trapLevel: 'high',
        keyPointAnalysis: [
          '稀有气体（He、Ne、Ar 等）均为单原子分子，分子中不含任何共价键（共价键数为 0）。',
          `标况下 22.4 L He（或 4 g He）为 1 mol，含 1 $N_{\\text{A}}$ 个 He 分子、1 $N_{\\text{A}}$ 个 He 原子（非 2 $N_{\\text{A}}$！）、2 $N_{\\text{A}}$ 个电子。`,
          !isStd
            ? '当前为常温 (25℃)，气体摩尔体积 Vₘ ≈ 24.5 L/mol，不可误用标况 22.4 L/mol！'
            : '注意与常见双原子气体（O₂、N₂、Cl₂、H₂）区分：双原子气体 1 mol 含 2 $N_{\\text{A}}$ 原子，稀有气体仅含 1 $N_{\\text{A}}$ 原子。',
        ],
        substanceWarnings: [
          {
            text: '【稀有气体单原子陷阱】He、Ne、Ar 为单原子分子：1 mol 含 1 $N_{\\text{A}}$ 个原子（不是 2 $N_{\\text{A}}$），且分子内不含共价键！',
            level: 'danger',
          },
          ...(!isStd
            ? [
                {
                  text: '【非标况温度陷阱】当前为常温 (25℃)，Vₘ ≈ 24.5 L/mol，不可直接套用 22.4 L/mol！',
                  level: 'warning' as const,
                },
              ]
            : []),
        ],
        formulaLatex,
        correctAnswerSummary: `${val} ${unit} He (${moles.toFixed(2)} mol) 含 ${moles.toFixed(2)} $N_{\\text{A}}$ 个原子（0 个共价键，${(moles * 2).toFixed(2)} $N_{\\text{A}}$ 个电子）`,
        teachingPrompt: {
          condition: `${envLabel}，单原子稀有气体 He (M = 4 g/mol)。`,
          question: '为什么标况下 22.4 L He 与 22.4 L Cl₂ 所含分子数相同，但原子数和共价键数却不同？',
          observation: '观察左侧容器内单个球体独立运动（无成对共价键），对比双原子气体的成键结构。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度压强', pass: isStd, finding: `${envLabel} (Vₘ=${vm})` },
          { stepName: '二审状态', checkTarget: '气体判定', pass: true, finding: 'He 为气体（沸点 -268.9℃）' },
          { stepName: '三审结构', checkTarget: '单原子分子', pass: false, finding: '单原子分子！1 分子 = 1 原子，0 共价键！' },
          { stepName: '四审过程', checkTarget: '物理变动', pass: true, finding: '纯净物' },
          { stepName: '五审电子', checkTarget: '核外电子', pass: true, finding: '1 mol He 含 2 mol 电子' },
        ],
      }
    }

    default: {
      const molarMass = item === 'O2' ? 32 : 71
      const moles = unit === 'L' ? val / vm : unit === 'mol' ? val : val / molarMass
      const formulaLatex = unit === 'L'
        ? isStd
          ? `n = \\frac{V}{22.4 \\text{ L/mol}} = ${moles.toFixed(2)} \\text{ mol}`
          : `\\text{常温 (25}^\\circ\\text{C)} \\implies n = \\frac{V}{24.5 \\text{ L/mol}} = ${moles.toFixed(2)} \\text{ mol}`
        : unit === 'g'
        ? `n = \\frac{m}{M} = \\frac{${val}}{${molarMass}} = ${moles.toFixed(2)} \\text{ mol}`
        : `N = n \\cdot N_{\\text{A}} = ${moles.toFixed(2)} N_{\\text{A}}`

      return {
        title: `${item} ${isStd ? '标况' : '常温'}气体计算`,
        subtitle: `${item} 在${envLabel}下为气体，适用 Vₘ = ${vm} L/mol`,
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: `${item} 分子数`,
            theoreticalMoles: moles,
            actualMoles: moles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
        ],
        trapType: isStd ? '正常气体 (无状态陷阱)' : '非标况温度联动',
        trapBadge: isStd ? '合规气体' : '常温 Vₘ=24.5',
        trapLevel: isStd ? 'low' : 'medium',
        keyPointAnalysis: [
          `${item} 在${envLabel}下为气体，按体积计算时适用 Vₘ = ${vm} L/mol。`,
          !isStd
            ? '常温常压 (25℃) 下气体摩尔体积 Vₘ ≈ 24.5 L/mol，不可误用标况 22.4 L/mol！'
            : '标况 22.4 L 气体即为 1 mol；按质量/摩尔数计算时不受温压影响。',
        ],
        substanceWarnings: [
          isStd
            ? {
                text: `${item} 属于正常气体，在标况 (0℃, 101 kPa) 下可正常套用 Vₘ = 22.4 L/mol。`,
                level: 'info',
              }
            : {
                text: `【非标况温度陷阱】当前为常温 (25℃)，Vₘ ≈ 24.5 L/mol，若题干给“常温下 22.4 L ${item}”则不足 1 $N_{\\text{A}}$！`,
                level: 'warning',
              },
        ],
        formulaLatex,
        correctAnswerSummary: `${val} ${unit} ${item} 含有 ${moles.toFixed(2)} $N_{\\text{A}}$ 个分子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度压强', pass: isStd, finding: `${envLabel} (Vₘ=${vm})` },
          { stepName: '二审状态', checkTarget: '气体判定', pass: true, finding: `${item} 为正常气体` },
          { stepName: '三审结构', checkTarget: '双原子分子', pass: true, finding: `1 mol ${item} 含 2 mol 原子` },
          { stepName: '四审过程', checkTarget: '物理变动', pass: true, finding: '无' },
          { stepName: '五审电子', checkTarget: '电子', pass: true, finding: '无' },
        ],
      }
    }
  }
}
