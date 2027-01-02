/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-15.ts
 * @description 2026 年湖北卷化学第 15 题（水溶液离子平衡 · Zn²⁺–HL 配位分布系数曲线）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem15: FinaleProblem = {
  id: '2026-hubei-chem-15',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'Zn²⁺–HL 分布系数曲线：配位平衡常数 lg K 与物料守恒联立',
  topic: 'aqueous-equilibrium',
  topicLabel: '水溶液离子平衡',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 5–6 页 / 解析第 13 页',
  stem: [
    '某溶液含有初始浓度为 $2.5 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{Zn}^{2+}$ 和 $5.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$ 配体酸 $\\text{HL}$。溶液中的部分物种分布系数 $\\delta(x) = \\dfrac{c(x)}{5.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}}$ 随 $\\text{pH}$ 变化如图所示，除了 $\\text{Zn}^{2+}$、$\\text{ZnL}_2$ 外不考虑其他含 $\\text{Zn}$ 物种。已知 $25\\,^\\circ\\text{C}$ 时，$\\text{HL}$ 电离常数的 $\\lg K_{\\text{a}} = -9.32$，$\\lg 2.5 = 0.40$。下列说法错误的是',
    'A. $\\text{pH} = 2.10$ 时，溶液中有 $\\text{ZnL}_2$ 生成',
    'B. $\\text{pH} = 3.25$ 时，$c(\\text{HL}) > c(\\text{ZnL}_2) > c(\\text{L}^-)$',
    'C. $\\text{Zn}^{2+} + 2\\text{L}^- \\rightleftharpoons \\text{ZnL}_2$ 平衡常数的 $\\lg K = 17.34$',
    'D. $\\text{c}$ 点对应的溶液中，$c(\\text{ZnL}_2) = 2c(\\text{Zn}^{2+}) + c(\\text{L}^-)$',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q15-curve.svg',
      alt: '2026 湖北卷第 15 题 Zn²⁺–HL 体系物种分布系数 δ(x) 随 pH 变化曲线',
      caption: '图 1：HL、Zn²⁺、ZnL₂ 的分布系数 δ(x) 随 pH 变化曲线（标注关键点 a、b(3.25, 0.50)、c）',
    },
  ],
  officialAnswer: [
    '答案：D',
    '【逐项核对】',
    'A 正确：由图可知，在 $\\text{pH} = 2.10$ 附近，$\\text{ZnL}_2$ 的分布系数曲线已离开横轴（$\\delta(\\text{ZnL}_2) > 0$），说明已有 $\\text{ZnL}_2$ 生成。',
    'B 正确：$\\text{pH} = 3.25$ 时，点 $\\text{b}$ 处 $\\delta(\\text{HL}) = 0.50$，故 $c(\\text{HL}) = 2.5 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$；交点 $\\text{a}$ 处 $\\delta(\\text{Zn}^{2+}) = \\delta(\\text{ZnL}_2) = 0.25$，故 $c(\\text{ZnL}_2) = 1.25 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$。由 $K_{\\text{a}} = \\dfrac{c(\\text{H}^+)c(\\text{L}^-)}{c(\\text{HL})}$ 得 $c(\\text{L}^-) = \\dfrac{10^{-9.32} \\times 2.5 \\times 10^{-3}}{10^{-3.25}} = 2.5 \\times 10^{-9.07}\\,\\text{mol}\\cdot\\text{L}^{-1}$。因此 $c(\\text{HL}) > c(\\text{ZnL}_2) > c(\\text{L}^-)$。',
    'C 正确：$\\text{Zn}^{2+} + 2\\text{L}^- \\rightleftharpoons \\text{ZnL}_2$ 的平衡常数 $K = \\dfrac{c(\\text{ZnL}_2)}{c(\\text{Zn}^{2+}) \\cdot c^2(\\text{L}^-)}$。在 $\\text{pH} = 3.25$ 时 $c(\\text{Zn}^{2+}) = c(\\text{ZnL}_2)$，分子分母约去得 $K = \\dfrac{1}{c^2(\\text{L}^-)}$，取对数：$\\lg K = -2\\lg c(\\text{L}^-) = -2(\\lg 2.5 - 9.07) = -2(0.40 - 9.07) = 17.34$。',
    'D 错误：根据初始物料守恒：总 $\\text{L}$ 为 $c(\\text{HL}) + c(\\text{L}^-) + 2c(\\text{ZnL}_2) = 5.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$；总 $\\text{Zn}$ 的 $2$ 倍为 $2c(\\text{Zn}^{2+}) + 2c(\\text{ZnL}_2) = 5.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$。两式相减消去 $2c(\\text{ZnL}_2)$ 得：$c(\\text{HL}) + c(\\text{L}^-) = 2c(\\text{Zn}^{2+})$。$\\text{c}$ 点处 $\\delta(\\text{HL}) = \\delta(\\text{ZnL}_2)$，即 $c(\\text{HL}) = c(\\text{ZnL}_2)$，代入得 $c(\\text{ZnL}_2) + c(\\text{L}^-) = 2c(\\text{Zn}^{2+})$，即 $c(\\text{ZnL}_2) = 2c(\\text{Zn}^{2+}) - c(\\text{L}^-)$，D 把减号误写为加号。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖北卷解析版 PDF（原卷第 5–6 页 / 解析第 13 页）独立验算全部数值：b 点在 pH=3.25 处确实满足 δ(HL)=0.50 且 δ(Zn²⁺)=δ(ZnL₂)=0.25，lg K = 17.34；配图依据精确平衡方程二分法采样绘制。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '物料守恒与分布系数曲线读图',
          textbookModule: '选择性必修一',
          coreIdea: '利用初始投料比例 $n_0(\\text{HL}):n_0(\\text{Zn}^{2+}) = 2:1$ 写出双元素物料守恒，并结合曲线交点等量关系代换消元。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开水溶液守恒母题',
        },
        {
          name: '多重平衡常数耦合与对数运算',
          textbookModule: '选择性必修一',
          coreIdea: '抓住 $c(\\text{Zn}^{2+})=c(\\text{ZnL}_2)$ 的特殊交点消去金属浓度，再借 $K_{\\text{a}}$ 算出极微量的 $c(\\text{L}^-)$ 求解 $\\lg K$。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡常数耦合母题',
        },
      ],
      stitchingPoints: [
        '将“金属配位平衡”与“弱酸电离平衡”通过共同物种 $\\text{L}^-$ 焊接在一起，在 $\\text{pH}=3.25$ 竖直线上同时读取 $\\text{a}$、$\\text{b}$ 两点完成常数求解。',
        '利用题干“$c_0(\\text{HL}) = 2 c_0(\\text{Zn}^{2+})$”这一恰好整倍关系，把两张物料守恒方程相减消去右侧常数和 $2c(\\text{ZnL}_2)$。',
      ],
      disguises: [
        '分母统一用配体总浓度 $5.0 \\times 10^{-3}$ 定义 $\\delta(x)$，导致 $\\text{Zn}^{2+}$ 与 $\\text{ZnL}_2$ 的曲线上限是 $0.50$ 而不是 $1.00$，干扰习惯了单物种归一化读图的考生。',
        'D 选项外形极像正确答案，只把 $+c(\\text{L}^-)$ 与 $-c(\\text{L}^-)$ 的符号悄悄反转，专门打击凭直觉移项不写完整守恒式的做法。',
      ],
    },
    conditionTable: [
      {
        signal: '初始 $c_0(\\text{Zn}^{2+}) = 2.5 \\times 10^{-3}$，$c_0(\\text{HL}) = 5.0 \\times 10^{-3}$',
        triggeredModel: '2:1 物料守恒方程建立',
        hiddenTrap: '写物料守恒漏掉 $\\text{ZnL}_2$ 前的化学计量系数 $2$',
        firstAction: '写双式：$c(\\text{HL})+c(\\text{L}^-)+2c(\\text{ZnL}_2)=5.0\\times 10^{-3}$ 与 $2[c(\\text{Zn}^{2+})+c(\\text{ZnL}_2)]=5.0\\times 10^{-3}$',
      },
      {
        signal: '$\\text{pH} = 3.25$，点 $\\text{b}(3.25, 0.50)$ 与交点 $\\text{a}$',
        triggeredModel: '同 pH 垂线联动求解 $c(\\text{L}^-)$ 与 $K$',
        hiddenTrap: '在算 $K$ 时忘记给 $c(\\text{L}^-)$ 平方或漏算 $\\lg 2.5 = 0.40$',
        firstAction: '先由 $K_{\\text{a}}$ 求 $c(\\text{L}^-)$，再利用点 a 处 $c(\\text{Zn}^{2+})=c(\\text{ZnL}_2)$ 直接化简 $K=1/c^2(\\text{L}^-)$',
      },
      {
        signal: '点 $\\text{c}$ 是 $\\text{HL}$ 与 $\\text{ZnL}_2$ 的交点',
        triggeredModel: '等浓度条件代入物料守恒',
        hiddenTrap: '移项时正负号写反，把 $2c(\\text{Zn}^{2+}) - c(\\text{L}^-)$ 看成加号',
        firstAction: '先写 $c(\\text{HL})+c(\\text{L}^-)=2c(\\text{Zn}^{2+})$，把 $c(\\text{HL})$ 替换为 $c(\\text{ZnL}_2)$ 再移项',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '从 pH = 3.25 垂线读值计算 c(L⁻) 与 lg K',
        scorePoint: '多重平衡常数耦合',
        isDecisiveMove: true,
        motivation:
          '配位平衡常数表达式里同时出现 $\\text{Zn}^{2+}$、$\\text{ZnL}_2$ 和极微量的 $\\text{L}^-$，直接代入会算到怀疑人生。先盯住交点 $\\text{a}$ 的“等浓度白送约分”，再用点 $\\text{b}$ 的 $\\text{HL}$ 浓度反解 $c(\\text{L}^-)$，整道计算瞬间压缩成一行心算。',
        derivation:
          '$\\text{pH}=3.25$ 时，$\\delta(\\text{HL})=0.50 \\implies c(\\text{HL})=2.5 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$；$\\delta(\\text{Zn}^{2+})=\\delta(\\text{ZnL}_2)=0.25 \\implies c(\\text{Zn}^{2+})=c(\\text{ZnL}_2)=1.25 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$。\n由 $K_{\\text{a}} = \\dfrac{c(\\text{H}^+)c(\\text{L}^-)}{c(\\text{HL})}$ 得：\n$$c(\\text{L}^-) = \\frac{10^{-9.32} \\times 2.5 \\times 10^{-3}}{10^{-3.25}} = 2.5 \\times 10^{-9.07}\\,\\text{mol}\\cdot\\text{L}^{-1}$$\n故 $c(\\text{HL}) > c(\\text{ZnL}_2) > c(\\text{L}^-)$（B 正确）。\n代入配位平衡式并约去相等的 $c(\\text{Zn}^{2+})$ 与 $c(\\text{ZnL}_2)$：\n$$\\lg K = \\lg\\frac{1}{c^2(\\text{L}^-)} = -2(\\lg 2.5 - 9.07) = -2(0.40 - 9.07) = 17.34$$\n（C 正确）。',
      },
      {
        id: 's2',
        title: '联立双物料守恒验算 c 点等式',
        scorePoint: '物料守恒精准消元',
        isDecisiveMove: true,
        motivation:
          '看到选项里出现不带电荷的 $\\text{ZnL}_2$ 和 $\\text{HL}$ 关系，第一反应应该是**物料守恒**而非电荷守恒。因为初始 $c_0(\\text{HL})$ 恰好是 $c_0(\\text{Zn}^{2+})$ 的 $2$ 倍，把总 $\\text{Zn}$ 守恒乘 $2$ 后相减，$2c(\\text{ZnL}_2)$ 直接抵消，谁正谁负一目了然。',
        derivation:
          '总 $\\text{L}$ 物料守恒：$c(\\text{HL}) + c(\\text{L}^-) + 2c(\\text{ZnL}_2) = 5.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$\n总 $\\text{Zn}$ 物料守恒：$c(\\text{Zn}^{2+}) + c(\\text{ZnL}_2) = 2.5 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$\n第二式两边乘 $2$ 后两式相减：\n$$c(\\text{HL}) + c(\\text{L}^-) = 2c(\\text{Zn}^{2+})$$\n在交点 $\\text{c}$ 处有 $c(\\text{HL}) = c(\\text{ZnL}_2)$，代入得：\n$$c(\\text{ZnL}_2) + c(\\text{L}^-) = 2c(\\text{Zn}^{2+}) \\implies c(\\text{ZnL}_2) = 2c(\\text{Zn}^{2+}) - c(\\text{L}^-)$$\nD 项将减号误写为加号，故 D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看分母定义：$\\text{Zn}^{2+}$ 和 $\\text{ZnL}_2$ 都是除以 $5.0 \\times 10^{-3}$，所以它们的 $\\delta$ 之和恒等于多少？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '在 $\\text{pH}=3.25$ 处，利用点 a（$c(\\text{Zn}^{2+})=c(\\text{ZnL}_2)$）怎么化简 $K$？还需要从点 b 算出哪个离子的浓度？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '检查 D 项时，先分别写出总 L 守恒和总 Zn 守恒，把总 Zn 守恒乘 2 后相减，看看 $c(\\text{L}^-)$ 和 $c(\\text{HL})$ 站在等式哪一边？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '把 $\\text{c}$ 点的 $c(\\text{HL}) = c(\\text{ZnL}_2)$ 代入相减后的守恒式，移项时务必盯着 $c(\\text{L}^-)$ 前面的正负号！',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：反推 pH = 3.25 时未画出的 δ(L⁻)',
      statement:
        '沿用本题条件，问 $\\text{pH}=3.25$ 时，图上没有画出来的 $\\text{L}^-$ 的分布系数 $\\delta(\\text{L}^-)$ 大约是 $10$ 的几次方量级？',
      oralRequirement:
        '只需口述计算思路（不必算精确小数），说明 $\\delta(\\text{HL})$ 与 $\\delta(\\text{L}^-)$ 之间的简单倍数关系。',
      referenceApproach:
        '由 $\\dfrac{\\delta(\\text{L}^-)}{\\delta(\\text{HL})} = \\dfrac{c(\\text{L}^-)}{c(\\text{HL})} = \\dfrac{K_{\\text{a}}}{c(\\text{H}^+)} = \\dfrac{10^{-9.32}}{10^{-3.25}} = 10^{-6.07}$，且 $\\delta(\\text{HL})=0.50$，故 $\\delta(\\text{L}^-) \\approx 0.5 \\times 10^{-6.07} \\approx 4.3 \\times 10^{-7}$（约 $10^{-7}$ 量级）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道压轴选择题把弱酸电离和配位平衡焊在了一起。我们先看最划算的突破口：在 $\\text{pH}=3.25$ 时，怎么用点 a 和点 b 算出 $c(\\text{L}^-)$ 和 $\\lg K$？',
    checkpoints: [
      {
        id: 'c1',
        title: '由点 b 与 Ka 反算 c(L⁻)',
        prompt: 'pH=3.25 时点 b 给出 δ(HL)=0.50，所以 c(HL) 是多少？再用 Ka=10⁻⁹·³² 写出 c(L⁻) 的表达式。',
        expectedKeywords: ['2.5', '10-3', '10-9.07', 'Ka'],
        successFeedback: '漂亮！c(HL)=2.5×10⁻³ mol/L，c(L⁻)=2.5×10⁻⁹·⁰⁷ mol/L，B 项正确。',
        diagnostics: {
          missed_condition: 'δ(x) 的分母是初始总配体浓度 5.0×10⁻³ mol/L。',
          wrong_model: 'HL 是一元弱酸，Ka = c(H⁺)·c(L⁻)/c(HL)，移项即可求 c(L⁻)。',
          tool_conversion_stuck: '把 pH=3.25 写成 c(H⁺)=10⁻³·²⁵，直接代入 Ka 公式。',
          calculation_slip: '核对指数：-9.32 + (-3) - (-3.25) = -9.07。',
        },
      },
      {
        id: 'c2',
        title: '借点 a 约分化简 lg K',
        prompt: '点 a 是 Zn²⁺ 和 ZnL₂ 的交点，代入 K 表达式约分后得到什么？再结合 lg 2.5=0.40 算出 lg K。',
        expectedKeywords: ['1/c(L-)', '17.34', '平方', 'C'],
        successFeedback: '心算神速！lg K = -2(0.40 - 9.07) = 17.34，C 项也正确。',
        diagnostics: {
          missed_condition: '题目给出了 lg 2.5=0.40，正是用来算 lg c(L⁻) 的。',
          wrong_model: '反应式中 L⁻ 的化学计量数是 2，平衡常数分母里的 c(L⁻) 必须平方。',
          tool_conversion_stuck: '先约掉相等的 c(Zn²⁺) 和 c(ZnL₂)，只剩 K = 1/c²(L⁻)。',
          calculation_slip: '检查符号：lg c(L⁻) = 0.40 - 9.07 = -8.67，乘 -2 得 +17.34。',
        },
      },
      {
        id: 'c3',
        title: '联立双物料守恒判别 D 项',
        prompt: '总 L 守恒和 2 倍总 Zn 守恒相减得什么式子？把 c 点 c(HL)=c(ZnL₂) 代入后，D 项哪里写错了？',
        expectedKeywords: ['减', '-', '2c(Zn2+)', 'D'],
        successFeedback: '完美收官！移项正负号错漏被你抓得死死的。',
        diagnostics: {
          missed_condition: '注意 1 个 ZnL₂ 含有 2 个 L，总 L 守恒中系数是 2。',
          wrong_model: '这里各物种都在同一溶液中，应该用物料守恒消去 2c(ZnL₂)，而不是电荷守恒。',
          tool_conversion_stuck: '相减得 c(HL)+c(L⁻)=2c(Zn²⁺)，再把 c(HL) 换成 c(ZnL₂)。',
          calculation_slip: '把 +c(L⁻) 移到等式右边时，应该变成减号 -c(L⁻)。',
        },
      },
    ],
    closingSummary: [
      '抓住 $\\text{pH}=3.25$ 垂线上的交点 $\\text{a}$ 约去 $c(\\text{Zn}^{2+})$ 与 $c(\\text{ZnL}_2)$，再用点 $\\text{b}$ 和 $K_{\\text{a}}$ 秒求 $\\lg K=17.34$。',
      '遇到 $2:1$ 投料关系且含中性配合物 $\\text{ZnL}_2$，优先联立双物料守恒相减消去 $2c(\\text{ZnL}_2)$。',
      '最后把交点 $\\text{c}$ 代入移项，盯牢 $c(\\text{L}^-)$ 的正负号，一眼识别 D 项错在把减号写成加号。',
    ],
    variantQuestion: '若 c 点之后继续升高 pH，体系中 $c(\\text{L}^-)$ 持续增大而 $c(\\text{Zn}^{2+})$ 趋近于 0，此时 $c(\\text{ZnL}_2)$ 曲线为什么停在 $0.50$ 而不是 $1.00$？',
  },
}
