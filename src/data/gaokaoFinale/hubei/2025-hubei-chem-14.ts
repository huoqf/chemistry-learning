/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-14.ts
 * @description 2025 年湖北卷化学第 14 题（水溶液离子平衡 · Cu(I)–乙腈逐级配位分布曲线）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem14: FinaleProblem = {
  id: '2025-hubei-chem-14',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'Cu(I)–乙腈逐级配位分布曲线：lg K 读图、交点差值与浓度不等式',
  topic: 'aqueous-equilibrium',
  topicLabel: '水溶液离子平衡',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '第 9–10 页',
  stem: [
    '铜（$\\text{I}$）、乙腈（简写为 $\\text{L}$）的某水溶液体系中含铜物种的分布曲线如图。纵坐标（$\\delta$）为含铜物种占总铜的物质的量分数，总铜浓度为 $1.0 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$。下列描述正确的是',
    'A. $\\text{Cu}^+ + 3\\text{L} \\rightleftharpoons [\\text{CuL}_3]^+$ 的 $\\lg K = 0.27$',
    'B. 当 $c(\\text{Cu}^+) = c\\{[\\text{CuL}]^+\\}$ 时，$c\\{[\\text{CuL}_2]^+\\} = 2.0 \\times 10^{-4}\\,\\text{mol}\\cdot\\text{L}^{-1}$',
    'C. $n$ 从 $0$ 增加到 $2$，$[\\text{CuL}_n]^+$ 结合 $\\text{L}$ 的能力随之减小',
    'D. 若 $c\\{[\\text{CuL}]^+\\} = c\\{[\\text{CuL}_3]^+\\}$，则 $2c\\{[\\text{CuL}_2]^+\\} < c\\{[\\text{CuL}]^+\\} + 3c\\{[\\text{CuL}_3]^+\\}$',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q14-curve.svg',
      alt: '2025 湖北卷第 14 题 Cu(I)–乙腈体系含铜物种分布曲线',
      caption: '图 1：Cu⁺、[CuL]⁺、[CuL₂]⁺、[CuL₃]⁺ 分布分数 δ 随 lg c(L) 变化曲线',
    },
  ],
  officialAnswer: [
    '答案：C',
    '【逐项核对】',
    '三个相邻物种交点分别对应逐级配位平衡 $[\\text{CuL}_n]^+ + \\text{L} \\rightleftharpoons [\\text{CuL}_{n+1}]^+$（$n=0,1,2$）：交点处 $c([\\text{CuL}_n]^+) = c([\\text{CuL}_{n+1}]^+)$，故 $K_{n+1} = \\dfrac{1}{c(\\text{L})}$，$\\lg K_{n+1} = -\\lg c(\\text{L})$。由图直接读出：$\\lg K_1 = 2.63$、$\\lg K_2 = 1.39$、$\\lg K_3 = 0.27$。',
    'A 错误：总平衡 $\\text{Cu}^+ + 3\\text{L} \\rightleftharpoons [\\text{CuL}_3]^+$ 的平衡常数 $K = K_1 \\cdot K_2 \\cdot K_3$，故 $\\lg K = \\lg K_1 + \\lg K_2 + \\lg K_3 = 2.63 + 1.39 + 0.27 = 4.29 \\neq 0.27$（$0.27$ 只是第三步 $\\lg K_3$）。',
    'B 错误：当 $c(\\text{Cu}^+) = c([\\text{CuL}]^+)$ 时，由交点坐标 $(-2.63, 0.48)$ 知 $\\delta(\\text{Cu}^+) = \\delta([\\text{CuL}]^+) = 0.48$。总分布分数之和为 $1$，且此时 $\\delta([\\text{CuL}_3]^+)$ 几乎为 $0$，故 $\\delta([\\text{CuL}_2]^+) \\approx 1 - 0.48 - 0.48 = 0.04$，$c([\\text{CuL}_2]^+) \\approx 0.04 \\times 1.0 \\times 10^{-3} = 4.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$，而非 $2.0 \\times 10^{-4}\\,\\text{mol}\\cdot\\text{L}^{-1}$。',
    'C 正确：随着 $n$ 从 $0$ 增至 $2$，交点横坐标 $\\lg c(\\text{L})$ 依次增大（$-2.63 < -1.39 < -0.27$），即逐级平衡常数 $\\lg K_1 = 2.63 > \\lg K_2 = 1.39 > \\lg K_3 = 0.27$，说明 $[\\text{CuL}_n]^+$ 结合 $\\text{L}$ 的能力随之减小。',
    'D 错误：找到 $[\\text{CuL}]^+$ 与 $[\\text{CuL}_3]^+$ 曲线的交点（约在 $\\lg c(\\text{L}) \\approx -0.83$），该处 $\\delta([\\text{CuL}]^+) = \\delta([\\text{CuL}_3]^+) < 0.2$，而 $\\delta([\\text{CuL}_2]^+) > 0.6$。比较两侧：$2c([\\text{CuL}_2]^+) > 1.2 \\times 10^{-3}$ 而 $c([\\text{CuL}]^+) + 3c([\\text{CuL}_3]^+) < 0.8 \\times 10^{-3}$，故应为 $2c([\\text{CuL}_2]^+) > c([\\text{CuL}]^+) + 3c([\\text{CuL}_3]^+)$。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷（第 9–10 页）逐项验算：配图依据逐级平衡常数 lg K₁=2.63、lg K₂=1.39、lg K₃=0.27 精确采样绘制（三交点纵坐标理论值 0.486/0.469/0.482，原图标注约值 0.48/0.46/0.47，与选项判定完全一致）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '多级分布曲线交点读常数',
          textbookModule: '选择性必修一',
          coreIdea: '在以 $\\lg c(\\text{L})$ 为横轴的逐级配位/电离分布图中，相邻两物种交点横坐标的相反数即对应逐级平衡常数的对数 $\\lg K_i$。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开分布曲线母题',
        },
        {
          name: '多重平衡常数相加（盖斯乘积）与归一化守恒',
          textbookModule: '选择性必修一',
          coreIdea: '总平衡式等于各分步之和，则总 $K$ 等于各分步 $K$ 相乘、$\\lg K$ 等于各分步 $\\lg K$ 相加；任意垂线上 $\\sum \\delta_i = 1$。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡常数耦合母题',
        },
      ],
      stitchingPoints: [
        '把“配体 $\\lg c(\\text{L})$ 分布图”直接迁移自学生熟悉的多元弱酸 $\\delta\\text{-pH}$ 图，考的是同一套交点读常数模型。',
        'A 项考“分步 vs 总反应常数”、B 项考“$\\sum \\delta = 1$”、C 项考“交点顺序定趋势”、D 项考“非相邻交点读高度比不等式”，一题测全四大读图技。',
      ],
      disguises: [
        '把酸碱题常见的 $\\text{pH} = -\\lg c(\\text{H}^+)$ 换成了正向的 $\\lg c(\\text{L})$（注意没有负号！），容易让惯性思维的学生把符号搞反。',
        'A 项把第三步的 $\\lg K_3 = 0.27$ 冒充成总反应 $\\text{Cu}^+ + 3\\text{L}$ 的 $\\lg K$，非常具有迷惑性。',
      ],
    },
    conditionTable: [
      {
        signal: '横坐标为 $\\lg c(\\text{L})$，三处相邻交点分别为 $-2.63, -1.39, -0.27$',
        triggeredModel: '逐级配位平衡常数直接读数',
        hiddenTrap: '把第 3 个交点 $0.27$ 当成总反应 $\\text{Cu}^++3\\text{L}$ 的 $\\lg K$',
        firstAction: '立刻写出三步常数：$\\lg K_1=2.63$、$\\lg K_2=1.39$、$\\lg K_3=0.27$',
      },
      {
        signal: '$c(\\text{Cu}^+) = c([\\text{CuL}]^+)$，纵坐标读数 $0.48$',
        triggeredModel: '分布分数归一化 $\\sum \\delta_i = 1$',
        hiddenTrap: '把剩下的 $0.04$ 盲猜成 $0.20$，忘记 $\\delta$ 之和恒为 $1$',
        firstAction: '直接算 $1 - 0.48 - 0.48 = 0.04$，乘总浓度得 $4.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$',
      },
      {
        signal: '非相邻物种交点 $c([\\text{CuL}]^+) = c([\\text{CuL}_3]^+)$',
        triggeredModel: '垂线读图比较加权和',
        hiddenTrap: '不看图直接瞎套守恒式，没注意到交点处 $[\\text{CuL}_2]^+$ 占据超过 $60\\%$ 绝对优势',
        firstAction: '在图上标出 $[\\text{CuL}]^+$ 与 $[\\text{CuL}_3]^+$ 交点：两低谷 $<0.2$、中间峰 $>0.6$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由三处相邻交点提取逐级配位常数',
        scorePoint: '交点读 lg K（核心突破）',
        isDecisiveMove: true,
        motivation:
          '横坐标是 $\\lg c(\\text{L})$ 而反应物里 $\\text{L}$ 在左边，所以交点处 $c([\\text{CuL}_n]^+) = c([\\text{CuL}_{n+1}]^+)$ 约去后，立刻得到 $K_{n+1} = 1/c(\\text{L})$，也就是 $\\lg K_{n+1} = -\\lg c(\\text{L})$。把三个交点横坐标直接变号，A 与 C 两项当场秒杀。',
        derivation:
          '对 $[\\text{CuL}_n]^+ + \\text{L} \\rightleftharpoons [\\text{CuL}_{n+1}]^+$，交点处 $K_{n+1} = \\dfrac{1}{c(\\text{L})} \\implies \\lg K_{n+1} = -\\lg c(\\text{L})$：\n- $\\lg K_1 = 2.63$（$\\text{Cu}^+$ 与 $[\\text{CuL}]^+$ 交点）；\n- $\\lg K_2 = 1.39$（$[\\text{CuL}]^+$ 与 $[\\text{CuL}_2]^+$ 交点）；\n- $\\lg K_3 = 0.27$（$[\\text{CuL}_2]^+$ 与 $[\\text{CuL}_3]^+$ 交点）。\n故总反应 $\\text{Cu}^++3\\text{L} \\rightleftharpoons [\\text{CuL}_3]^+$ 的 $\\lg K = 2.63+1.39+0.27 = 4.29$（A 错误）；且 $\\lg K_1 > \\lg K_2 > \\lg K_3$，结合能力依次减弱（C 正确）。',
      },
      {
        id: 's2',
        title: '利用 ∑δ = 1 与垂线读高排除 B、D',
        scorePoint: '归一化守恒与不等式估计',
        derivation:
          'B 项：交点 $(-2.63, 0.48)$ 处 $\\delta(\\text{Cu}^+)=\\delta([\\text{CuL}]^+)=0.48$，而 $\\delta([\\text{CuL}_3]^+) \\approx 0$，由 $\\sum \\delta = 1$ 得 $\\delta([\\text{CuL}_2]^+) \\approx 0.04$，$c([\\text{CuL}_2]^+) \\approx 4.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$（B 错误）。\nD 项：在 $[\\text{CuL}]^+$ 与 $[\\text{CuL}_3]^+$ 交点处，读图知 $\\delta([\\text{CuL}]^+)=\\delta([\\text{CuL}_3]^+) < 0.2$，而 $\\delta([\\text{CuL}_2]^+) > 0.6$，故 $2\\delta([\\text{CuL}_2]^+) > 1.2 > 4 \\times 0.2 > \\delta([\\text{CuL}]^+)+3\\delta([\\text{CuL}_3]^+)$（D 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '把任意相邻两曲线的交点（如 $\\text{Cu}^+$ 与 $[\\text{CuL}]^+$）代入该步配位平衡常数表达式，看看 $K$ 只剩下了哪个变量？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: 'A 项是“加 3 个 L 的总反应”，它的 $K$ 应该是三个分步 $K$ 怎么运算？取对数 $\\lg K$ 又怎么运算？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '验算 B 项时别忘了四物种分布分数加起来恒等于 $1$：两个 $0.48$ 占掉了多少？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '在图上找 $[\\text{CuL}]^+$ 与 $[\\text{CuL}_3]^+$ 的交点（横坐标约 $-0.83$），把各自纵坐标估个数代进 D 项左右两边比大小。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：反查 [CuL₂]⁺ 占绝对优势时的 lg c(L) 区间',
      statement:
        '沿用本题分布曲线，如果要让溶液中 $[\\text{CuL}_2]^+$ 的分布分数高于其他任意一种含铜物种（成为优势物种），$\\lg c(\\text{L})$ 应控制在什么区间？',
      oralRequirement:
        '只需口述区间左右端点数值，并说明端点的物理意义。',
      referenceApproach:
        '应控制在 $-1.39 < \\lg c(\\text{L}) < -0.27$。左端点是 $[\\text{CuL}]^+$ 与 $[\\text{CuL}_2]^+$ 相等处，右端点是 $[\\text{CuL}_2]^+$ 与 $[\\text{CuL}_3]^+$ 相等处。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多级配位图和多元弱酸分布图是同卵双胞胎。先从三个黑圆交点入手：它们分别对应的逐级 $\\lg K_1$、$\\lg K_2$、$\\lg K_3$ 各是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '提取三级逐级配位常数',
        prompt: '在相邻交点处 c([CuLₙ]⁺)=c([CuLₙ₊₁]⁺)，所以 lg K = -lg c(L)。请报出 lg K₁、lg K₂、lg K₃ 的数值，并判断 A、C 谁对？',
        expectedKeywords: ['2.63', '1.39', '0.27', 'C'],
        successFeedback: '精准秒杀！lg K₁>lg K₂>lg K₃，C 正确，而总反应的 lg K=4.29 不是 0.27。',
        diagnostics: {
          missed_condition: '横坐标标的是 lg c(L)，三个黑圆点坐标直接就是读数来源。',
          wrong_model: '总反应常数是各分步常数的乘积，取对数后应相加：2.63+1.39+0.27。',
          tool_conversion_stuck: '把交点处相等的配离子分子分母约掉，得 K = 1/c(L)，两边取 lg 变负号。',
          calculation_slip: '核对变号后的大小：2.63 > 1.39 > 0.27，说明结合 L 能力逐步减小。',
        },
      },
      {
        id: 'c2',
        title: '用归一化排除 B 项',
        prompt: '交点 (-2.63, 0.48) 处，Cu⁺ 和 [CuL]⁺ 各占 0.48，剩下的 [CuL₂]⁺ 分布分数约多少？浓度是多少？',
        expectedKeywords: ['0.04', '4', '10-5', 'B'],
        successFeedback: '心算过关！0.04×10⁻³=4.0×10⁻⁵ mol/L，确实远小于 B 项的 2.0×10⁻⁴。',
        diagnostics: {
          missed_condition: '总铜浓度是 1.0×10⁻³ mol/L，不是 1.0×10⁻² mol/L。',
          wrong_model: '同一溶液所有含铜物种的分布分数之和恒等于 1。',
          tool_conversion_stuck: '用 1 减去两个 0.48 得 0.04，再乘总铜浓度 1.0×10⁻³。',
          calculation_slip: '0.04 × 10⁻³ = 4.0 × 10⁻⁵，注意小数点移动了两位。',
        },
      },
      {
        id: 'c3',
        title: '估读非相邻交点排除 D 项',
        prompt: '找 [CuL]⁺ 与 [CuL₃]⁺ 的交点（横坐标约 -0.83），两交点高度不到 0.2，而 [CuL₂]⁺ 超过 0.6，不等号方向对吗？',
        expectedKeywords: ['>', '大于', '错', 'D'],
        successFeedback: '完美收官！估读比值法比硬算快十倍。',
        diagnostics: {
          missed_condition: '先在图上定位 [CuL]⁺（右降）和 [CuL₃]⁺（右升）的交叉点，不要看错曲线。',
          wrong_model: '选择题比较大小时，直接在交点处读出粗略数值代入比左右两边最稳。',
          tool_conversion_stuck: '右边是 (1+3)×δ交点 < 4×0.2=0.8；左边是 2×δ₂ > 2×0.6=1.2。',
          calculation_slip: '1.2 > 0.8，所以实际应该是大于号，D 项写反成了小于号。',
        },
      },
    ],
    closingSummary: [
      '相邻交点横坐标直接变号就是 $\\lg K_1=2.63$、$\\lg K_2=1.39$、$\\lg K_3=0.27$，总反应 $\\lg K$ 必须三者相加得 $4.29$。',
      '算某物种浓度先用 $\\sum \\delta = 1$：两个 $0.48$ 之后只剩 $0.04$，即 $4.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$。',
      '判断非相邻交点的加权不等式直接估读纵坐标代值，左侧 $>1.2$ 右侧 $<0.8$，秒杀 D 项。',
    ],
    variantQuestion: '如果体系里加入了某种能与 $\\text{L}$ 结合得更强的干扰离子，相当于把自由 $c(\\text{L})$ 拉低到 $\\lg c(\\text{L}) = -2.0$，此时溶液中浓度最高的含铜物种是谁？',
  },
}
