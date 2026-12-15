import type { AvogadroResult, ElectrolyteTrapItem } from '../types'

/**
 * 3. 弱电解质电离、盐类水解、胶体、熔融态、缺体积与溶剂含氧陷阱计算逻辑
 */
export function calculateElectrolyteHydrolysisTrap(
  item: ElectrolyteTrapItem,
  vol: number,
  conc: number,
  amountValue = 1,
  amountUnit: 'mol' | 'L' | 'g' = 'mol',
): AvogadroResult {
  const totalMoles = vol * conc

  switch (item) {
    case 'NaHSO4-molten': {
      const moltenMoles = amountUnit === 'g' ? amountValue / 120 : amountValue
      const ionActual = moltenMoles * 2
      const ionTrap = moltenMoles * 3
      return {
        title: 'NaHSO₄ (硫酸氢钠) 熔融 vs 溶液电离离子数陷阱',
        subtitle: `熔融状态下电离为 Na⁺ 和 HSO₄⁻ (${moltenMoles.toFixed(2)} mol 熔融 NaHSO₄ 含 ${ionActual.toFixed(2)} mol 离子)`,
        isStateGas: false,
        physicalState: '熔融态',
        vmValue: 22.4,
        particleStats: [
          {
            label: '熔融态 阴阳离子总数',
            theoreticalMoles: ionTrap,
            actualMoles: ionActual,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: `错把熔融态误认为水溶液！熔融时 HSO₄⁻ 内共价键不断裂，仅电离出 Na⁺ 和 HSO₄⁻ (${ionActual.toFixed(2)} $N_{\\text{A}}$ 离子)！`,
          },
          {
            label: '水溶液 离子总数',
            theoreticalMoles: ionTrap,
            actualMoles: ionTrap,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: `在水溶液中受水分子作用 HSO₄⁻ 完全电离为 H⁺ 和 SO₄²⁻，离子总数为 ${ionTrap.toFixed(2)} $N_{\\text{A}}$！`,
          },
        ],
        trapType: '熔融态与水溶液电离陷阱',
        trapBadge: '熔融 2 mol 离子/mol',
        trapLevel: 'high',
        keyPointAnalysis: [
          '熔融状态下：NaHSO₄ = Na⁺ + HSO₄⁻（仅破坏离子键，O-H 共价键不断裂，1 mol 生成 2 mol 离子）。',
          '水溶液状态下：NaHSO₄ = Na⁺ + H⁺ + SO₄²⁻（1 mol 生成 3 mol 离子）。',
          `当前 ${moltenMoles.toFixed(2)} mol 熔融 NaHSO₄ 中含有 ${ionActual.toFixed(2)} $N_{\\text{A}}$ 个离子（水溶液中为 ${ionTrap.toFixed(2)} $N_{\\text{A}}$）。`,
        ],
        substanceWarnings: [
          {
            text: '【熔融态离解陷阱】NaHSO₄ 熔融状态下仅电离为 Na⁺ 和 HSO₄⁻（1 mol 仅得 2 mol 离子，非 3 mol！）。',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{熔融: NaHSO}_4 = \\text{Na}^+ + \\text{HSO}_4^- \\quad | \\quad \\text{水溶液: NaHSO}_4 = \\text{Na}^+ + \\text{H}^+ + \\text{SO}_4^{2-}',
        correctAnswerSummary: `${moltenMoles.toFixed(2)} mol 熔融 NaHSO₄ 含有 ${ionActual.toFixed(2)} $N_{\\text{A}}$ 个离子；水溶液中为 ${ionTrap.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '熔融态环境', pass: false, finding: '熔融态！无水分子作用！' },
          { stepName: '二审状态', checkTarget: '熔融液体', pass: true, finding: '熔融态' },
          { stepName: '三审结构', checkTarget: 'HSO₄⁻ 共价键', pass: false, finding: 'HSO₄⁻ 保持整体，不拆解出 H⁺！' },
          { stepName: '四审过程', checkTarget: '电离过程', pass: true, finding: '生成 Na⁺ 和 HSO₄⁻' },
          { stepName: '五审守恒', checkTarget: '电荷守恒', pass: true, finding: '电荷守恒' },
        ],
      }
    }

    case 'CH3COOH': {
      // 25℃ 下 CH3COOH 电离平衡常数 Ka = 1.75×10^-5，由 Ka = c·α²/(1-α) 求解电离度
      const ka = 1.75e-5
      const alpha = conc > 0 ? (-ka + Math.sqrt(ka * ka + 4 * ka * conc)) / (2 * conc) : 0
      const hMoles = totalMoles * alpha

      return {
        title: 'CH₃COOH (弱酸电离) 粒子数与守恒陷阱',
        subtitle: `${vol} L ${conc} mol/L CH₃COOH 溶液中弱酸部分电离`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'H⁺ 离子数',
            theoreticalMoles: totalMoles,
            actualMoles: hMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `25℃ 下 Kₐ ≈ 1.75×10⁻⁵（当前电离度 α ≈ ${(alpha * 100).toFixed(2)}%），CH₃COOH 为弱酸仅微弱电离，H⁺ 粒子数远小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$！`,
          },
          {
            label: 'n(CH₃COOH) + n(CH₃COO⁻)',
            theoreticalMoles: totalMoles,
            actualMoles: totalMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: `根据物料守恒，C 元素总数保持不变，刚好为 ${totalMoles.toFixed(2)} $N_{\\text{A}}$！`,
          },
        ],
        trapType: '弱电解质电离陷阱',
        trapBadge: '物料守恒成立',
        trapLevel: 'high',
        keyPointAnalysis: [
          `当前设定：${vol} L ${conc} mol/L CH₃COOH 溶液（总投料 ${totalMoles.toFixed(2)} mol）。`,
          'CH₃COOH 属于弱电解质，在水溶液中仅部分电离，故 H⁺ 数远小于 c·V·$N_{\\text{A}}$。',
          `根据物料守恒：n(CH₃COOH) + n(CH₃COO⁻) = c·V = ${totalMoles.toFixed(2)} mol 恒成立。`,
        ],
        substanceWarnings: [
          {
            text: '【弱电解质微弱电离】醋酸在水溶液中微弱电离，H⁺ 数目远小于 c·V·$N_{\\text{A}}$；但物料守恒 n(CH₃COOH) + n(CH₃COO⁻) = c·V 恒成立！',
            level: 'danger',
          },
        ],
        formulaLatex: `\\text{物料守恒: } n(\\text{CH}_3\\text{COOH}) + n(\\text{CH}_3\\text{COO}^-) = c \\cdot V = ${totalMoles.toFixed(2)} \\text{ mol}`,
        correctAnswerSummary: `n(CH₃COOH) + n(CH₃COO⁻) = ${totalMoles.toFixed(2)} $N_{\\text{A}}$；H⁺ 数远小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '溶液体积/浓度', pass: true, finding: `V = ${vol} L, c = ${conc} mol/L` },
          { stepName: '二审状态', checkTarget: '水溶液状态', pass: true, finding: '水溶液' },
          { stepName: '三审结构', checkTarget: '分子组成', pass: true, finding: 'CH₃COOH 分子' },
          { stepName: '四审过程', checkTarget: '弱酸电离平衡', pass: false, finding: `弱电解质部分电离！H⁺ 不等于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$！` },
          { stepName: '五审守恒', checkTarget: '物料守恒', pass: true, finding: '物料守恒必然成立！' },
        ],
      }
    }

    case 'FeCl3': {
      // 聚焦沸水制备 Fe(OH)3 胶体：胶粒是许多 Fe(OH)3 的聚集体，胶粒数 << 投料 Fe(III) 总物质的量
      const feMoles = totalMoles
      return {
        title: 'FeCl₃ 沸水制备 Fe(OH)₃ 胶体粒子数陷阱',
        subtitle: `向沸水中滴加含 ${feMoles.toFixed(2)} mol FeCl₃ 的饱和溶液，制得胶粒数远小于 ${feMoles.toFixed(2)} $N_{\\text{A}}$`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'Fe(OH)₃ 胶体粒子数',
            theoreticalMoles: feMoles,
            // 数量级依据：1 个胶粒约由 1000 个 Fe(OH)3 聚集而成，随制备条件浮动，标注为示意量
            actualMoles: feMoles * 0.001,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `1 个胶粒是由许多（成百上千个）Fe(OH)₃ 聚集而成的聚集体（按 ~1000 个/胶粒作数量级示意），因此胶体粒子数远小于 ${feMoles.toFixed(2)} $N_{\\text{A}}$！`,
          },
          {
            label: 'Fe 元素守恒总量',
            theoreticalMoles: feMoles,
            actualMoles: feMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: `无论水解或聚集成胶粒，体系中 Fe 原子/微粒总量恒等于投料 ${feMoles.toFixed(2)} $N_{\\text{A}}$。`,
          },
        ],
        trapType: '胶体粒子多单元聚集陷阱',
        trapBadge: '胶粒数 ≪ n(Fe³⁺)',
        trapLevel: 'high',
        keyPointAnalysis: [
          '向沸水中滴加饱和 FeCl₃ 溶液制备 Fe(OH)₃ 胶体（加热条件下水解趋于完全，教材写等号并标 Δ）：FeCl₃ + 3H₂O =Δ= Fe(OH)₃(胶体) + 3HCl。',
          '一个胶体粒子是许多（成百上千个）Fe(OH)₃ 聚集而成的聚集体，因此胶粒数远小于投料的 Fe³⁺ 离子数。',
          '区分：若是常温下 FeCl₃ 稀溶液（未煮沸制胶体），则发生微弱可逆水解 Fe³⁺ + 3H₂O ⇌ Fe(OH)₃ + 3H⁺，溶液中剩余 Fe³⁺ 数同样小于 c·V·$N_{\\text{A}}$。',
        ],
        substanceWarnings: [
          {
            text: '【胶粒多单元聚集陷阱】Fe(OH)₃ 胶体粒子是许多 Fe(OH)₃ 的聚集体，胶粒数远小于 c·V·$N_{\\text{A}}$！',
            level: 'danger',
          },
          {
            text: '注意区分：沸水加热制胶体写等号标 Δ；常温稀溶液盐类水解写可逆号 ⇌。',
            level: 'warning',
          },
        ],
        formulaLatex: '\\text{FeCl}_3 + 3\\text{H}_2\\text{O} \\xlongequal{\\Delta} \\text{Fe(OH)}_3\\text{(胶体)} + 3\\text{HCl} \\implies N(\\text{胶粒}) \\ll n(\\text{Fe}^{3+}) \\cdot N_{\\text{A}}',
        correctAnswerSummary: `沸水制备的 Fe(OH)₃ 胶体粒子数远小于 ${feMoles.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '沸水加热制备', pass: true, finding: `含 ${feMoles.toFixed(2)} mol FeCl₃ 沸水制胶体` },
          { stepName: '二审状态', checkTarget: '胶体分散系', pass: true, finding: '胶粒直径 1~100 nm' },
          { stepName: '三审结构', checkTarget: '胶粒聚集态', pass: false, finding: '胶粒为许多 Fe(OH)₃ 聚集体！' },
          { stepName: '四审过程', checkTarget: '加热促水解', pass: true, finding: '加热使水解趋于完全并聚集' },
          { stepName: '五审守恒', checkTarget: 'Fe 元素守恒', pass: true, finding: 'Fe 元素总数恒为 c·V' },
        ],
      }
    }

    case 'pureH2O': {
      const waterMoles = vol * (1000 / 18)
      const hMoles = vol * 1e-7
      return {
        title: '纯水电离微粒数陷阱',
        subtitle: `${vol} L 纯水中 H₂O 发生极微弱电离，水电离出的 H⁺ 仅为 ${hMoles.toExponential(2)} $N_{\\text{A}}$`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: '水电离产生的 H⁺ 数',
            theoreticalMoles: vol * 1,
            actualMoles: hMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: `常温下水极微弱电离 (c(H⁺) = 10⁻⁷ mol/L)，${vol} L 纯水电离出的 H⁺ 仅为 ${hMoles.toExponential(1)} $N_{\\text{A}}$！`,
          },
          { label: 'H₂O 分子数', theoreticalMoles: waterMoles, actualMoles: waterMoles, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '水的微弱电离陷阱',
        trapBadge: '水电离极微弱',
        trapLevel: 'high',
        keyPointAnalysis: [
          '水是极弱电解质：H₂O ⇌ H⁺ + OH⁻。',
          '常温 (25℃) 下，纯水中 c(H⁺) = c(OH⁻) = 1.0 × 10⁻⁷ mol/L。',
          `${vol} L 纯水含约 ${waterMoles.toFixed(1)} mol H₂O 分子，但电离出的 H⁺ 和 OH⁻ 各仅有 ${hMoles.toExponential(1)} mol。`,
        ],
        substanceWarnings: [
          {
            text: `【极弱电解质陷阱】25℃ 纯水中 c(H⁺) = 10⁻⁷ mol/L，${vol} L 纯水电离出的 H⁺ 数仅为 ${hMoles.toExponential(1)} $N_{\\text{A}}$！`,
            level: 'danger',
          },
        ],
        formulaLatex: 'K_w = c(\\text{H}^+) \\cdot c(\\text{OH}^-) = 10^{-14} \\implies c(\\text{H}^+) = 10^{-7} \\text{ mol/L (25}^\\circ\\text{C)}',
        correctAnswerSummary: `${vol} L 纯水电离出的 H⁺ 仅为 ${hMoles.toExponential(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '常温纯水', pass: true, finding: '25℃ 纯水' },
          { stepName: '二审状态', checkTarget: '液态水', pass: true, finding: '液态' },
          { stepName: '三审结构', checkTarget: '水分子', pass: true, finding: '极性共价键' },
          { stepName: '四审过程', checkTarget: '弱电离平衡', pass: false, finding: '水分子极微弱电离！' },
          { stepName: '五审守恒', checkTarget: '电荷守恒', pass: true, finding: 'c(H⁺) = c(OH⁻)' },
        ],
      }
    }

    case 'missing-volume': {
      return {
        title: '溶液“缺体积 V”无法定值陷阱',
        subtitle: `已知 c(H⁺) = ${conc.toFixed(2)} mol/L（或 pH），但未给定溶液体积 V，无法计算离子数目`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: '溶液中 H⁺ 离子数',
            theoreticalMoles: conc * 1.0,
            actualMoles: 0,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndeterminate: true,
            trapExplanation: `只给出浓度 c = ${conc.toFixed(2)} mol/L（或 pH），缺少溶液体积 V，N = c·V·$N_{\\text{A}}$ 无法求解！`,
          },
        ],
        trapType: '溶液缺条件（无体积）陷阱',
        trapBadge: '缺体积 V · 无法计算',
        trapLevel: 'high',
        keyPointAnalysis: [
          '计算溶液中微粒数必须同时具备浓度 c 和体积 V（n = c·V）。',
          '高考经典错句：“pH = 1 的 H₂SO₄ 溶液中含有 H⁺ 数为 0.1 $N_{\\text{A}}$”（错！未告知溶液体积）。',
          '同理：“1 mol/L NaCl 溶液中含有 Na⁺ 数为 $N_{\\text{A}}$”也因缺体积而错误。',
        ],
        substanceWarnings: [
          {
            text: '【第一眼秒杀陷阱】凡只给“pH = X”或“c = X mol/L”而未给溶液体积 V 的选项，一律无法计算微粒数！',
            level: 'danger',
          },
        ],
        formulaLatex: 'N = c \\cdot V \\cdot N_{\\text{A}} \\quad (\\text{缺少体积 } V \\implies \\text{微粒数无法确定})',
        correctAnswerSummary: `已知浓度 c = ${conc.toFixed(2)} mol/L 但缺少体积 V，无法确定溶液中离子数`,
        teachingPrompt: {
          condition: `仅已知溶液浓度 c = ${conc.toFixed(2)} mol/L（或 pH 值），未给出体积 V。`,
          question: '为什么在浓度确定时，依然不能得出“含 0.1 $N_{\\text{A}}$ 个离子”？',
          observation: '观察右侧三条不同体积斜率直线，同一浓度可对应无数种微粒总数。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '体积 V 是否给定', pass: false, finding: '缺少溶液体积 V！' },
          { stepName: '二审状态', checkTarget: '溶液状态', pass: true, finding: '水溶液' },
          { stepName: '三审结构', checkTarget: '电解质', pass: true, finding: '离子数取决于 n = c·V' },
          { stepName: '四审过程', checkTarget: '电离', pass: true, finding: '浓度已知但总量未知' },
          { stepName: '五审守恒', checkTarget: '守恒条件', pass: false, finding: '无守恒总量基准' },
        ],
      }
    }

    case 'solvent-oxygen': {
      // 100 g 46% 乙醇水溶液中氧原子数：溶质 C2H5OH (46 g = 1 mol -> 1 mol O) + 溶剂 H2O (54 g = 3 mol -> 3 mol O) = 4 mol O！
      const massG = amountUnit === 'g' ? amountValue : 100
      const ethanolMoles = (massG * 0.46) / 46
      const waterMoles = (massG * 0.54) / 18
      const totalOxygenMoles = ethanolMoles + waterMoles
      return {
        title: '水溶液“溶剂水含氧/氢原子”漏算陷阱',
        subtitle: `${massG} g 46% 乙醇水溶液中，溶剂水也含氧原子，总氧原子数远大于溶质单独所含氧`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: '溶液中总氧原子数 N(O)',
            theoreticalMoles: ethanolMoles,
            actualMoles: totalOxygenMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: `只算了溶质乙醇的 ${ethanolMoles.toFixed(2)} $N_{\\text{A}}$ 氧原子，漏算了溶剂水 (${(massG * 0.54).toFixed(1)} g = ${waterMoles.toFixed(2)} mol H₂O) 的 ${waterMoles.toFixed(2)} $N_{\\text{A}}$ 氧原子！`,
          },
          {
            label: '仅溶质乙醇含氧原子数',
            theoreticalMoles: ethanolMoles,
            actualMoles: ethanolMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
        ],
        trapType: '溶剂水隐含原子漏算陷阱',
        trapBadge: '勿忘溶剂 H₂O 含氧',
        trapLevel: 'high',
        keyPointAnalysis: [
          '以 100 g 46% 乙醇水溶液为例：n(C₂H₅OH) = 46 / 46 = 1 mol（含 1 mol O）；n(H₂O) = 54 / 18 = 3 mol（含 3 mol O）。',
          '因此 100 g 46% 乙醇水溶液中总氧原子数为 1 + 3 = 4 $N_{\\text{A}}$！',
          '同类坑：1 L 1 mol/L NaOH 或 H₂SO₄ 水溶液中问“氧原子总数”或“氢原子总数”，均必须计入溶剂水！',
        ],
        substanceWarnings: [
          {
            text: '【溶剂水隐藏陷阱】问“水溶液中 O/H 原子总数”时，溶剂 H₂O 贡献了绝大多数 O 和 H，严禁只算溶质！',
            level: 'danger',
          },
        ],
        formulaLatex: 'N(\\text{O})_{\\text{总}} = \\left[n(\\text{溶质}) + n(\\text{H}_2\\text{O})\\right] \\cdot N_{\\text{A}}',
        correctAnswerSummary: `${massG} g 46% 乙醇水溶液中含氧原子总数 = ${ethanolMoles.toFixed(2)} + ${waterMoles.toFixed(2)} = ${totalOxygenMoles.toFixed(2)} $N_{\\text{A}}$`,
        teachingPrompt: {
          condition: `${massG} g 质量分数 46% 的乙醇 (M=46) 水溶液。`,
          question: '为什么 100 g 46% 乙醇水溶液中不是只含 1 $N_{\\text{A}}$ 个氧原子？',
          observation: '观察左侧烧杯中红色溶剂水分子（氧原子标红）与橙色乙醇分子对氧原子的共同贡献。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '溶液质量与分数', pass: true, finding: `${massG} g 46% 乙醇水溶液` },
          { stepName: '二审状态', checkTarget: '混合溶液', pass: false, finding: '溶质与溶剂水均含 O 原子！' },
          { stepName: '三审结构', checkTarget: '分子含氧量', pass: true, finding: '1 C₂H₅OH 与 1 H₂O 均含 1 个 O' },
          { stepName: '四审过程', checkTarget: '加和统计', pass: true, finding: 'n(O) = n(乙醇) + n(水)' },
          { stepName: '五审守恒', checkTarget: '质量守恒', pass: true, finding: 'm(水) = 54% × m(总)' },
        ],
      }
    }

    case 'NH4Cl': {
      // 弱碱强酸盐 NH4Cl 水解：NH4+ + H2O ⇌ NH3·H2O + H+，故 NH4+ 数目 < c·V·NA（按约 8% 水解作示意）
      const nh4Actual = totalMoles * 0.92
      return {
        title: 'NH₄Cl (弱碱盐水解) 阳离子数目减少与守恒陷阱',
        subtitle: `${vol} L ${conc} mol/L NH₄Cl 溶液中 NH₄⁺ 部分水解，NH₄⁺ 数目小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: 'NH₄⁺ 离子数',
            theoreticalMoles: totalMoles,
            actualMoles: nh4Actual,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `NH₄⁺ 发生水解 NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺，消耗部分 NH₄⁺，因此溶液中 NH₄⁺ 数目小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$（图中按示意比例放大微弱水解差异）！`,
          },
          {
            label: 'n(NH₄⁺) + n(NH₃·H₂O)',
            theoreticalMoles: totalMoles,
            actualMoles: totalMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: `根据氮元素物料守恒（及不水解的 Cl⁻ 数目），总量为 ${totalMoles.toFixed(2)} $N_{\\text{A}}$ 恒成立！`,
          },
        ],
        trapType: '盐类水解目标离子数减少陷阱',
        trapBadge: 'NH₄⁺ / ClO⁻ < c·V',
        trapLevel: 'high',
        keyPointAnalysis: [
          `当前设定：${vol} L ${conc} mol/L NH₄Cl 溶液（溶质 ${totalMoles.toFixed(2)} mol）。`,
          'NH₄⁺ 发生微弱水解：NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺，故 NH₄⁺ 数目小于 c·V·$N_{\\text{A}}$；Cl⁻ 不水解，数目恒等于 c·V·$N_{\\text{A}}$。',
          '同类高频考点：NaClO 溶液中 ClO⁻ + H₂O ⇌ HClO + OH⁻，故 ClO⁻ 数目小于 c·V·$N_{\\text{A}}$，但物料守恒 n(ClO⁻) + n(HClO) = c·V 恒成立。',
        ],
        substanceWarnings: [
          {
            text: '【弱离子水解减量陷阱】凡含可水解弱离子（NH₄⁺、ClO⁻、CH₃COO⁻、Fe³⁺ 等）的溶液，该离子实际数目必小于 c·V·$N_{\\text{A}}$！',
            level: 'danger',
          },
        ],
        formulaLatex: `\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3\\cdot\\text{H}_2\\text{O} + \\text{H}^+ \\implies N(\\text{NH}_4^+) < c \\cdot V \\cdot N_{\\text{A}}`,
        correctAnswerSummary: `${vol} L ${conc} mol/L NH₄Cl 溶液中 NH₄⁺ 数目小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$；n(NH₄⁺) + n(NH₃·H₂O) = ${totalMoles.toFixed(2)} $N_{\\text{A}}$`,
        teachingPrompt: {
          condition: `${vol} L ${conc} mol/L NH₄Cl 水溶液，NH₄⁺ 发生可逆水解。`,
          question: '为什么同一杯 NH₄Cl 溶液中 Cl⁻ 刚好等于 c·V·$N_{\\text{A}}$，而 NH₄⁺ 却小于 c·V·$N_{\\text{A}}$？',
          observation: '观察左侧烧杯中 Cl⁻ 保持完整，而部分 NH₄⁺ 结合水转化为 NH₃·H₂O 与 H⁺。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '溶液体积/浓度', pass: true, finding: `V = ${vol} L, c = ${conc} mol/L` },
          { stepName: '二审状态', checkTarget: '水溶液', pass: true, finding: '强酸弱碱盐溶液' },
          { stepName: '三审结构', checkTarget: '离子组成', pass: true, finding: 'NH₄⁺ 与 Cl⁻' },
          { stepName: '四审过程', checkTarget: '盐类水解', pass: false, finding: 'NH₄⁺ 水解消耗（同理 ClO⁻ 水解），离子数减少！' },
          { stepName: '五审守恒', checkTarget: '物料守恒', pass: true, finding: 'n(NH₄⁺) + n(NH₃·H₂O) = c·V 恒成立' },
        ],
      }
    }

    default: {
      // Na2CO3 水解：阴离子总数 > c·V·NA 放第一项作主对比项
      return {
        title: 'Na₂CO₃ 水解与阴离子总数变动陷阱',
        subtitle: `${vol} L ${conc} mol/L Na₂CO₃ 溶液中 CO₃²⁻ 水解生成 HCO₃⁻ 和 OH⁻`,
        isStateGas: false,
        physicalState: '溶液',
        vmValue: 22.4,
        particleStats: [
          {
            label: '溶液中阴离子总数',
            theoreticalMoles: totalMoles,
            actualMoles: totalMoles * 1.1,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `水解反应 CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻，1 个阴离子水解变成 2 个阴离子，阴离子总数大于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$（图中按约 10% 水解作示意）！`,
          },
          {
            label: 'CO₃²⁻ 离子数',
            theoreticalMoles: totalMoles,
            actualMoles: totalMoles * 0.9,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `CO₃²⁻ 部分水解为 HCO₃⁻ 和 H₂CO₃，CO₃²⁻ 数小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$（按水解程度作数量级示意）。`,
          },
        ],
        trapType: '盐类水解阴阳离子总数陷阱',
        trapBadge: '阴离子数增加',
        trapLevel: 'high',
        keyPointAnalysis: [
          `当前设定：${vol} L ${conc} mol/L Na₂CO₃ 溶液（溶质 ${totalMoles.toFixed(2)} mol）。`,
          'CO₃²⁻ 水解第一步：CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻，每消耗 1 个 CO₃²⁻ 生成 2 个阴离子。',
          `因此，${vol} L ${conc} mol/L Na₂CO₃ 溶液中阴离子总数大于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$，而 CO₃²⁻ 数小于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$！`,
        ],
        substanceWarnings: [
          {
            text: '【分步水解阴离子增多】CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻，1 个阴离子水解产生 2 个阴离子，使溶液中阴离子总数大于原溶质物质的量！',
            level: 'warning',
          },
        ],
        formulaLatex: `\\text{CO}_3^{2-} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCO}_3^- + \\text{OH}^- \\implies \\text{阴离子总数} > ${totalMoles.toFixed(2)} N_{\\text{A}}`,
        correctAnswerSummary: `CO₃²⁻ 水解使阴离子总数增加，大于 ${totalMoles.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '溶液体积', pass: true, finding: `V = ${vol} L, c = ${conc} mol/L` },
          { stepName: '二审状态', checkTarget: '水溶液', pass: true, finding: '弱酸强碱盐溶液' },
          { stepName: '三审结构', checkTarget: '离子构成', pass: true, finding: 'Na⁺ 与 CO₃²⁻' },
          { stepName: '四审过程', checkTarget: '分步水解', pass: false, finding: '1 个 CO₃²⁻ 水解产生 2 个阴离子！' },
          { stepName: '五审守恒', checkTarget: '电荷守恒', pass: true, finding: '电荷守恒' },
        ],
      }
    }
  }
}
