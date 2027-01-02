/**
 * @file src/data/gaokaoFinale/zhejiang/2026-zhejiang-jun-chem-15.ts
 * @description 2026 年浙江 6 月选考化学第 15 题（水溶液离子平衡单选压轴 · 双一元弱酸混合 pH 曲线）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ZhejiangJunChem15: FinaleProblem = {
  id: '2026-zhejiang-jun-chem-15',
  subject: 'chemistry',
  province: 'zhejiang',
  provinceLabel: '浙江卷',
  year: 2026,
  paper: '浙江6月卷',
  questionNumber: 15,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双一元弱酸 HX–HY 混合液 pH 曲线：主酸控氢与三点精确定位',
  topic: 'aqueous-equilibrium',
  topicLabel: '水溶液离子平衡',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_浙江6月_含参考答案.pdf',
  sourcePages: '原卷第 3 页 / 参考答案第 10 页',
  stem: [
    '某水溶液仅含两种一元弱酸 $\\text{HX}$、$\\text{HY}$，且 $c(\\text{HX}) + c(\\text{HY}) = 1.0\\,\\text{mol}\\cdot\\text{L}^{-1}$。',
    '已知：$25\\,^\\circ\\text{C}$ 时，$K_{\\text{a}}(\\text{HX}) = 1.6 \\times 10^{-7}$，$K_{\\text{a}}(\\text{HY}) = 1.6 \\times 10^{-5}$；$\\lg 2 = 0.3$。',
    '$25\\,^\\circ\\text{C}$ 时，下图中，该溶液的 $\\text{pH}$ 与 $c(\\text{HX})$、$c(\\text{HY})$ 之间关系曲线正确的是',
    'A. 曲线 I　　B. 曲线 II　　C. 曲线 III　　D. 曲线 IV',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/zhejiang/2026-jun/q15-acid-mix.svg',
      alt: '2026 浙江 6 月卷第 15 题 HX 与 HY 混合水溶液 pH 变化曲线',
      caption: '图 1：c(HX) + c(HY) = 1.0 mol·L⁻¹ 时溶液 pH 随组成变化的四条候选曲线',
    },
  ],
  officialAnswer: [
    '答案：B（曲线 II）',
    '【定量推导】',
    '由电荷守恒：$c(\\text{H}^+) = c(\\text{X}^-) + c(\\text{Y}^-) + c(\\text{OH}^-) \\approx c(\\text{X}^-) + c(\\text{Y}^-)$。',
    '代入各自电离常数表达式并忽略微量电离（$c_{\\text{平衡}} \\approx c_0$）：',
    '$$c^2(\\text{H}^+) \\approx K_{\\text{a}}(\\text{HX})\\cdot c(\\text{HX}) + K_{\\text{a}}(\\text{HY})\\cdot c(\\text{HY})$$',
    '分别代入三组关键投料：',
    '- $c(\\text{HX})=0.2,\\,c(\\text{HY})=0.8$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-7}(0.2 + 80) \\approx 1.28\\times 10^{-5} = 2^7\\times 10^{-7}$，故 $\\text{pH} = -\\frac{1}{2}(7\\lg 2 - 7) = 2.45$（排除 III、IV）；',
    '- $c(\\text{HX})=0.6,\\,c(\\text{HY})=0.4$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-7}(0.6 + 40) \\approx 6.50\\times 10^{-6}$，故 $\\text{pH} \\approx 2.60$（锁定曲线 II，排除曲线 I 的 2.51）；',
    '- $c(\\text{HX})=0.8,\\,c(\\text{HY})=0.2$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-7}(0.8 + 20) \\approx 3.33\\times 10^{-6}$，故 $\\text{pH} \\approx 2.74$（与曲线 II 完美吻合）。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_浙江6月_含参考答案.pdf（原卷第 3 页 / 参考答案第 10 页）核验，官方答案 B。曲线 II 严格按精确公式 pH = -0.5*lg(Ka(HX)*c(HX)+Ka(HY)*c(HY)) 采样绘制（(0.2,2.445)、(0.4,2.507)、(0.6,2.596)、(0.8,2.742)）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双弱酸混合体系电荷守恒近似推导',
          textbookModule: '选择性必修一',
          coreIdea: '利用 $c^2(\\text{H}^+) \\approx K_{\\text{a1}}c_1 + K_{\\text{a2}}c_2$ 快速建立 pH 与组成的函数关系，并借 $K_{\\text{a}}(\\text{HY}) = 100K_{\\text{a}}(\\text{HX})$ 简化计算。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开水溶液守恒母题',
        },
        {
          name: '多重平衡定量取点排错',
          textbookModule: '选择性必修一',
          coreIdea: '只需算出左端（0.2/0.8）、中点（0.6/0.4）、右端（0.8/0.2）三个整数幂对数点，即可无争议击穿所有候选曲线。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡定量母题',
        },
      ],
      stitchingPoints: [
        '将两元弱酸电离公式与对数估算（$\\lg 2 = 0.3$）结合，考查学生在无计算器环境下把 $1.28\\times 10^{-5}$ 拆成 $2^7\\times 10^{-7}$ 的数感。',
      ],
      disguises: [
        '曲线 I 和曲线 II 起点完全相同（都在 $\\text{pH}=2.45$），逼迫学生必须继续算第二个关键点 $c(\\text{HY})=0.4$ 才能分胜负。',
      ],
    },
    conditionTable: [
      {
        signal: '$K_{\\text{a}}(\\text{HY}) = 1.6\\times 10^{-5}$ 远大于 $K_{\\text{a}}(\\text{HX}) = 1.6\\times 10^{-7}$',
        triggeredModel: '主酸控制氢离子浓度近似',
        hiddenTrap: '把两酸的 pH 简单按浓度加权平均（会误选近乎直线的 III 或 IV）',
        firstAction: '写 $c^2(\\text{H}^+) \\approx K_{\\text{a}}(\\text{HX})c(\\text{HX}) + K_{\\text{a}}(\\text{HY})c(\\text{HY}) \\approx K_{\\text{a}}(\\text{HY})c(\\text{HY})$',
      },
      {
        signal: '题干给出 $\\lg 2 = 0.3$',
        triggeredModel: '利用 $2^n$ 幂次估算 pH',
        hiddenTrap: '算错开平方系数 $\\frac{1}{2}$',
        firstAction: '当 $c(\\text{HY})=0.8$ 时凑出 $128\\times 10^{-7} = 2^7\\times 10^{-7}$；当 $c(\\text{HY})=0.4$ 时凑出 $64\\times 10^{-7} = 2^6\\times 10^{-7}$',
      },
      {
        signal: '曲线 I 与曲线 II 左起点重合',
        triggeredModel: '多点交叉验证',
        hiddenTrap: '算完起点 2.45 就急着蒙 A',
        firstAction: '代入 $c(\\text{HY})=0.4$ 得 $\\text{pH}\\approx 2.60$，核对纵轴直接锁定曲线 II',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由电荷守恒导出混合弱酸 $c^2(\\text{H}^+)$ 公式',
        scorePoint: '电荷守恒与电离近似',
        isDecisiveMove: true,
        motivation:
          '两种弱酸共存时不能分别算 pH 再加权！写下电荷守恒 $c(\\text{H}^+) \\approx c(\\text{X}^-) + c(\\text{Y}^-)$，把两个电离常数通分乘上 $c(\\text{H}^+)$，就能立刻得到一击必杀的 $c^2(\\text{H}^+) = K_{\\text{a}}(\\text{HX})c(\\text{HX}) + K_{\\text{a}}(\\text{HY})c(\\text{HY})$。',
        derivation:
          '酸性条件下忽略 $c(\\text{OH}^-)$：\n$$c(\\text{H}^+) \\approx c(\\text{X}^-) + c(\\text{Y}^-) = \\frac{K_{\\text{a}}(\\text{HX})c(\\text{HX}) + K_{\\text{a}}(\\text{HY})c(\\text{HY})}{c(\\text{H}^+)}$$\n整理得：\n$$c^2(\\text{H}^+) \\approx K_{\\text{a}}(\\text{HX})c(\\text{HX}) + K_{\\text{a}}(\\text{HY})c(\\text{HY})$$',
      },
      {
        id: 's2',
        title: '代入三组 $2^n$ 幂次点锁定曲线 II',
        scorePoint: '对数精确估算',
        derivation:
          '因 $K_{\\text{a}}(\\text{HY}) = 100 K_{\\text{a}}(\\text{HX})$，主酸 HY 贡献绝大部分 $\\text{H}^+$：\n- $c(\\text{HY})=0.8$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-5}\\times 0.8 = 2^7\\times 10^{-7} \\implies \\text{pH} = \\frac{7 - 7\\times 0.3}{2} = 2.45$（排除 III、IV）；\n- $c(\\text{HY})=0.4$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-5}\\times 0.4 = 2^6\\times 10^{-7} \\implies \\text{pH} = \\frac{7 - 6\\times 0.3}{2} = 2.60$（锁定 II，排除 I）；\n- $c(\\text{HY})=0.2$：$c^2(\\text{H}^+) \\approx 1.6\\times 10^{-5}\\times 0.2 = 2^5\\times 10^{-7} \\implies \\text{pH} = \\frac{7 - 5\\times 0.3}{2} = 2.75$（曲线 II 完全一致）。\n故选 **B（曲线 II）**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '比较 $K_{\\text{a}}(\\text{HY}) = 1.6\\times 10^{-5}$ 和 $K_{\\text{a}}(\\text{HX}) = 1.6\\times 10^{-7}$：谁对溶液的 $\\text{H}^+$ 起绝对主导作用？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出电荷守恒 $c(\\text{H}^+) \\approx c(\\text{X}^-) + c(\\text{Y}^-)$ 并代入 $K_{\\text{a}}$ 表达式，得到 $c^2(\\text{H}^+)$ 的公式。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '算完起点 $c(\\text{HY})=0.8$ 得 $\\text{pH}=2.45$ 后别急！继续算 $c(\\text{HY})=0.4$ 才能区分重合起点的曲线 I 和 II。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '复核对数计算：$\\lg(2^6\\times 10^{-7}) = 6\\times 0.3 - 7 = -5.2$，除以 2 取负号等于多少？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：HY 浓度减半时 pH 如何变化？',
      statement:
        '在上述体系中，当 $c(\\text{HY})$ 从 $0.8\\,\\text{mol}\\cdot\\text{L}^{-1}$ 降到 $0.4\\,\\text{mol}\\cdot\\text{L}^{-1}$、再降到 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}$ 时，溶液 pH 每次约增大多少个单位？（已知 $\\lg 2 = 0.3$）',
      oralRequirement:
        '只需口述每减半一次对应的 $\\Delta\\text{pH}$ 近似值，并说明为何该曲线呈“越来越陡”的上凹形状。',
      referenceApproach:
        '因为 $c(\\text{H}^+) \\approx \\sqrt{K_{\\text{a}}(\\text{HY})c(\\text{HY})}$，$c(\\text{HY})$ 每减半一次，$\\Delta\\text{pH} \\approx \\frac{1}{2}\\lg 2 = 0.15$。由于横坐标是等差递减（0.8→0.6→0.4→0.2），越往右“相对减半”发生得越快，因此曲线斜率越往右越陡（上凹）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道浙江压轴题不用怕！先比较 $K_{\\text{a}}(\\text{HY})$ 和 $K_{\\text{a}}(\\text{HX})$，哪个是控制溶液 pH 的主酸？算出起点 $c(\\text{HY})=0.8$ 时的 pH。',
    checkpoints: [
      {
        id: 'c1',
        title: '锁定主酸并算出起点 pH',
        prompt: '写出双弱酸混合体系 $c^2(\\text{H}^+)$ 近似公式，并算出 $c(\\text{HY})=0.8\\,\\text{mol}\\cdot\\text{L}^{-1}$ 时的 pH（用 $\\lg 2=0.3$）。',
        expectedKeywords: ['2.45', 'HY'],
        successFeedback: '非常精准！起点 2.45 直接排除了曲线 III 和 IV。',
        diagnostics: {
          missed_condition: '题干给出 $\\lg 2 = 0.3$，记得把 $1.6\\times 10^{-5}\\times 0.8 = 128\\times 10^{-7}$ 拆成 $2^7\\times 10^{-7}$。',
          wrong_model: '不能直接取两酸各自 pH 的平均值，必须用电荷守恒 $c^2(\\text{H}^+) \\approx K_1c_1+K_2c_2$。',
          tool_conversion_stuck: '忽略仅占 1/400 的 HX 项，$c^2(\\text{H}^+) \\approx 2^7\\times 10^{-7}$，开方后取负对数。',
          calculation_slip: '核对：$-(7\\times 0.3 - 7)/2 = 4.9/2 = 2.45$。',
        },
      },
      {
        id: 'c2',
        title: '算中点区分曲线 I 与 II',
        prompt: '当 $c(\\text{HX})=0.6,\\,c(\\text{HY})=0.4$ 时，算出近似 pH。对比图中曲线 I 和 II 应选哪条？',
        expectedKeywords: ['2.6', 'II', 'B'],
        successFeedback: '漂亮！抓准中点 2.60 直接击穿双曲线起点重合陷阱。',
        diagnostics: {
          missed_condition: '曲线 I 和 II 在左端重合，必须再算至少一个中间点才能定案。',
          wrong_model: '$c(\\text{HY})$ 从 0.8 减半到 0.4，$c(\\text{H}^+)$ 变为原来的 $1/\\sqrt{2}$，pH 应增大 $0.15$。',
          tool_conversion_stuck: '$2.45 + \\frac{1}{2}\\lg 2 = 2.45 + 0.15 = 2.60$。',
          calculation_slip: '看图横坐标 0.6/0.4 处：曲线 II 恰好穿过 pH=2.6，曲线 I 在 2.51 附近。',
        },
      },
      {
        id: 'c3',
        title: '验证右端并说明上凹趋势',
        prompt: '复核 $c(\\text{HY})=0.2$ 时的 pH 近似值，并最终确认答案字母（A/B/C/D）。',
        expectedKeywords: ['2.75', 'B'],
        successFeedback: '全部通关！三点连线严丝合缝，选 B 满分。',
        diagnostics: {
          missed_condition: '继续按“减半一次 +0.15”的规律往右推一步即可。',
          wrong_model: '因为 $c(\\text{HY})$ 越小等差变化引起的相对倍数越大，所以斜率越往右越陡。',
          tool_conversion_stuck: '$2.60 + 0.15 = 2.75$（计入微弱 HX 后约 2.74）。',
          calculation_slip: '确认曲线 II 对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '双弱酸混合体系先写电荷守恒得 $c^2(\\text{H}^+) \\approx K_1c_1+K_2c_2$，当 $K_a$ 相差百倍时主酸直接掌控 pH。',
      '遇 $\\lg 2=0.3$ 立刻把系数往 $2^n$ 幂次上凑，能免去一切复杂开方。',
      '起点重合的候选曲线（I 与 II）必须再算中点（0.4）与终点（0.2），利用“每减半一次 $\\Delta\\text{pH} \\approx 0.15$”轻松定案。',
    ],
    variantQuestion:
      '如果将题目条件中的 $K_{\\text{a}}(\\text{HX})$ 增大到与 $K_{\\text{a}}(\\text{HY})$ 相等（均为 $1.6\\times 10^{-5}$），保持 $c(\\text{HX})+c(\\text{HY})=1.0\\,\\text{mol}\\cdot\\text{L}^{-1}$，图像曲线会变成什么形状？',
  },
}
