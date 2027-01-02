/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-6.ts
 * @description 2026 年湖北卷化学第 6 题（物质结构与晶胞 · KPF₆ 立方体晶胞）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem6: FinaleProblem = {
  id: '2026-hubei-chem-6',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 6,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'KPF₆ 立方体晶胞：均摊计数、配位数与晶体密度核算',
  topic: 'structure-crystal',
  topicLabel: '物质结构与晶胞',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修二）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 2 页 / 解析第 11 页',
  stem: [
    '$\\text{KPF}_6$ 固体材料具有相变制冷效应，室温下其立方体晶胞结构示意图如下。下列说法错误的是',
    'A. 每个晶胞中有 $4$ 个 $\\text{PF}_6^-$',
    'B. 每个 $\\text{PF}_6^-$ 周围有 $12$ 个紧邻的 $\\text{K}^+$',
    'C. $\\text{K}^+$ 之间的最短距离是 $\\dfrac{\\sqrt{2}}{2}a\\,\\text{pm}$',
    'D. 晶体密度表示为 $\\rho = \\dfrac{736}{N_{\\text{A}} \\times a^3 \\times 10^{-30}}\\,\\text{g}\\cdot\\text{cm}^{-3}$',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q6-crystal.svg',
      alt: '2026 湖北卷第 6 题 KPF₆ 立方体晶胞结构示意图',
      caption: '图 1：KPF₆ 室温立方体晶胞（PF₆⁻ 位于顶点与面心，K⁺ 位于棱心与体心）',
    },
  ],
  officialAnswer: [
    '答案：B',
    '【逐项核对】',
    'A 正确：$\\text{PF}_6^-$ 位于晶胞 $8$ 个顶点和 $6$ 个面心，均摊数目为 $8 \\times \\dfrac{1}{8} + 6 \\times \\dfrac{1}{2} = 4$。',
    'B 错误：该晶胞与 $\\text{NaCl}$ 型晶胞同构（$\\text{PF}_6^-$ 占顶点与面心，$\\text{K}^+$ 占棱心与体心）。以面心 $\\text{PF}_6^-$ 为中心，同层 4 条棱心与上下相邻晶胞体心各 1 个，共 $6$ 个紧邻 $\\text{K}^+$（正八面体配位），而非 $12$ 个；$12$ 是每个 $\\text{PF}_6^-$ 周围紧邻的同类 $\\text{PF}_6^-$ 数目。',
    'C 正确：$\\text{K}^+$ 位于棱心和体心，以体心 $\\text{K}^+$ 到任一棱心 $\\text{K}^+$ 的距离为例，坐标差为 $\\left(\\dfrac{a}{2}, \\dfrac{a}{2}, 0\\right)$，最短距离为 $\\sqrt{\\left(\\dfrac{a}{2}\\right)^2 + \\left(\\dfrac{a}{2}\\right)^2} = \\dfrac{\\sqrt{2}}{2}a\\,\\text{pm}$。',
    'D 正确：$\\text{KPF}_6$ 的摩尔质量 $M = 39 + 31 + 6 \\times 19 = 184\\,\\text{g}\\cdot\\text{mol}^{-1}$，每个晶胞含 $4$ 个 $\\text{KPF}_6$，晶胞体积 $V = (a \\times 10^{-10}\\,\\text{cm})^3 = a^3 \\times 10^{-30}\\,\\text{cm}^3$，故 $\\rho = \\dfrac{4 \\times 184}{N_{\\text{A}} \\times a^3 \\times 10^{-30}} = \\dfrac{736}{N_{\\text{A}} \\times a^3 \\times 10^{-30}}\\,\\text{g}\\cdot\\text{cm}^{-3}$。',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2026 湖北卷解析版 PDF（原卷第 2 页 / 解析第 11 页）逐项验算：原 PDF 排版在选项 C、D 中存在杂乱小圆圈字符 `°`（系公式转印伪影），已净化为规范 KaTeX 单位表述。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '立方晶胞均摊法与同构迁移（NaCl 型）',
          textbookModule: '选择性必修二',
          coreIdea: '顶点 $\\times 1/8$、棱心 $\\times 1/4$、面心 $\\times 1/2$、体心 $\\times 1$；识别面心立方阴阳离子交叉排布即配位数 6:6。',
          relatedRoute: '/gaokao-tool/model-crystal-3d-split',
          relatedRouteLabel: '打开晶胞拆分母题',
        },
        {
          name: '晶胞密度公式与单位换算',
          textbookModule: '选择性必修二 / 必修一',
          coreIdea: '使用 $\\rho = \\dfrac{Z \\cdot M}{N_{\\text{A}} \\cdot V}$，严格执行 $1\\,\\text{pm} = 10^{-10}\\,\\text{cm}$，体积换算因子为 $10^{-30}$。',
          relatedRoute: '/gaokao-tool/model-avogadro-constant',
          relatedRouteLabel: '打开阿伏加德罗常数母题',
        },
      ],
      stitchingPoints: [
        '将复杂的正八面体多原子阴离子 $\\text{PF}_6^-$ 整体抽象为一个球形格点，嫁接进经典的 $\\text{NaCl}$ 型立方晶胞骨架。',
        '在同一晶胞内同时考查“异号离子配位数（6）”与“同号离子最短距离（面对角线一半）”，制造 6 与 12 的高频数字干扰。',
      ],
      disguises: [
        '用“相变制冷效应”和“正八面体 $\\text{PF}_6^-$”制造陌生材料感，掩盖其本质就是教材熟题 $\\text{NaCl}$ 晶胞结构。',
        '在 B 选项中借“周围紧邻的 $\\text{K}^+$”偷换概念，把面心立方同类微粒配位数 $12$ 安到异号离子配位数上。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{PF}_6^-$ 位于顶点与面心，$\\text{K}^+$ 位于棱心与体心',
        triggeredModel: 'NaCl 型面心立方嵌套晶胞',
        hiddenTrap: '把同类紧邻数 $12$ 误当作异类配位数',
        firstAction: '立刻分别统计两种离子均摊数：$4$ 个 $\\text{PF}_6^-$ 和 $4$ 个 $\\text{K}^+$，确认为 1:1 NaCl 型',
      },
      {
        signal: '每个 $\\text{PF}_6^-$ 周围紧邻的 $\\text{K}^+$',
        triggeredModel: '跨晶胞三维配位计数',
        hiddenTrap: '只在当前单个晶胞内数，漏看或错数相邻晶胞共享的棱心/体心',
        firstAction: '选面心 $\\text{PF}_6^-$ 为中心，沿 $x,y,z$ 三轴正负方向各找最近 $\\text{K}^+$，间距均为 $\\dfrac{a}{2}$',
      },
      {
        signal: '$\\text{K}^+$ 之间的最短距离',
        triggeredModel: '体心到棱心（或相邻棱心）几何距离',
        hiddenTrap: '误取棱长 $a$ 或体对角线一半 $\\dfrac{\\sqrt{3}}{2}a$',
        firstAction: '以体心 $(0.5,0.5,0.5)$ 到棱心 $(0.5,0,0)$ 为例直接勾股：$\\dfrac{\\sqrt{2}}{2}a$',
      },
      {
        signal: '边长 $a\\,\\text{pm}$，密度单位 $\\text{g}\\cdot\\text{cm}^{-3}$',
        triggeredModel: '晶胞密度公式与数量级转换',
        hiddenTrap: '把 $1\\,\\text{pm}$ 误作 $10^{-12}\\,\\text{cm}$ 或算错 $M(\\text{KPF}_6)$',
        firstAction: '先算 $M = 39 + 31 + 19 \\times 6 = 184$，再乘 $Z=4$ 得 $736$，体积配 $10^{-30}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '均摊法确定晶胞组成与结构原型',
        scorePoint: '晶胞均摊计数',
        derivation:
          '$\\text{PF}_6^-$ 位于 $8$ 个顶点与 $6$ 个面心：$8 \\times \\dfrac{1}{8} + 6 \\times \\dfrac{1}{2} = 4$（A 正确）。\n$\\text{K}^+$ 位于 $12$ 条棱心与 $1$ 个体心：$12 \\times \\dfrac{1}{4} + 1 = 4$。两类离子个数比为 $1:1$，整体排布与 $\\text{NaCl}$ 晶胞完全同构。',
      },
      {
        id: 's2',
        title: '锁定面心 PF₆⁻ 判别配位数',
        scorePoint: '异号离子配位数（高频陷阱）',
        isDecisiveMove: true,
        motivation:
          '用顶点离子数配位数容易漏掉相邻 8 个晶胞的贡献；改选**面心**上的 $\\text{PF}_6^-$ 作为参照，同面 4 条棱中点就在眼前，再沿垂直该面的前后方向各找 1 个体心，就能在脑海里一秒数清 $4 + 2 = 6$，彻底避开 $12$ 的混淆。',
        derivation:
          '以顶面面心 $\\text{PF}_6^-$ 为中心，距离它最近的 $\\text{K}^+$ 均相距 $\\dfrac{a}{2}$：\n- 同顶面 $4$ 条棱中点：共 $4$ 个 $\\text{K}^+$；\n- 本晶胞体心与正上方相邻晶胞体心：共 $2$ 个 $\\text{K}^+$。\n因此每个 $\\text{PF}_6^-$ 周围紧邻的 $\\text{K}^+$ 数目为 $6$（B 错误）。',
      },
      {
        id: 's3',
        title: '复核最短距离与晶体密度表达式',
        scorePoint: '几何距离与密度公式',
        derivation:
          '体心 $\\text{K}^+$ 与任一棱心 $\\text{K}^+$ 相距 $\\sqrt{(a/2)^2 + (a/2)^2} = \\dfrac{\\sqrt{2}}{2}a\\,\\text{pm}$（C 正确）。\n晶胞质量 $m = \\dfrac{4 \\times (39+31+114)}{N_{\\text{A}}} = \\dfrac{736}{N_{\\text{A}}}\\,\\text{g}$，晶胞体积 $V = (a \\times 10^{-10}\\,\\text{cm})^3 = a^3 \\times 10^{-30}\\,\\text{cm}^3$，故 $\\rho = \\dfrac{736}{N_{\\text{A}} \\times a^3 \\times 10^{-30}}\\,\\text{g}\\cdot\\text{cm}^{-3}$（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先别被“正八面体”吓住，把每个 $\\text{PF}_6^-$ 当成一个整体黑球：顶点+面心配棱心+体心，是不是我们最熟的哪种教材晶胞？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '判断 B 项时，选一个**面心**上的 $\\text{PF}_6^-$：同一面上有几个棱心 $\\text{K}^+$？垂直于这个面的上下两侧又各有几个体心 $\\text{K}^+$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '验算 C 项时，以体心白球为原点，它到前侧竖棱白球只差哪两个坐标轴分量？每个分量是多少？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对 D 项摩尔质量 $39 + 31 + 19 \\times 6$ 是否等于 $184$，以及 $4 \\times 184$ 和 $(10^{-10})^3$ 的结果。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：NaCl 型晶胞换问同类紧邻',
      statement:
        '在相同的 $\\text{KPF}_6$ 立方晶胞中，如果把 B 项的“紧邻的 $\\text{K}^+$”改为“紧邻的 $\\text{PF}_6^-$”，答案数值与对应最短距离各是多少？',
      oralRequirement:
        '只需口述：（1）每个 $\\text{PF}_6^-$ 周围等距紧邻的同类 $\\text{PF}_6^-$ 数目；（2）它们之间的最短距离表达式。',
      referenceApproach:
        '同类 $\\text{PF}_6^-$ 构成面心立方骨架，每个 $\\text{PF}_6^-$ 周围紧邻 $12$ 个同类 $\\text{PF}_6^-$，最短距离为面对角线的一半 $\\dfrac{\\sqrt{2}}{2}a\\,\\text{pm}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道题把 $\\text{PF}_6^-$ 当成一个整体黑球来看，你会发现它非常眼熟。先用均摊法算一算：一个晶胞里分别有几个 $\\text{PF}_6^-$ 和几个 $\\text{K}^+$？',
    checkpoints: [
      {
        id: 'c1',
        title: '用均摊法识别晶胞类型',
        prompt: '顶点和面心黑球（$\\text{PF}_6^-$）均摊几个？棱心和体心白球（$\\text{K}^+$）均摊几个？',
        expectedKeywords: ['4', 'NaCl', '均摊', '1:1'],
        successFeedback: '精准！4 个配 4 个，它就是典型的 NaCl 型结构。',
        diagnostics: {
          missed_condition: '再看看图例：黑球在 8 个顶点和 6 个面心，白球在 12 条棱心和 1 个体心。',
          wrong_model: '立方晶胞权重口诀：顶点 1/8，棱心 1/4，面心 1/2，体心 1。',
          tool_conversion_stuck: '分开列两个小算式：顶点加面心算黑球，棱心加体心算白球。',
          calculation_slip: '核对 12×1/4 + 1 和 8×1/8 + 6×1/2 是否都等于 4。',
        },
      },
      {
        id: 'c2',
        title: '定位中心数异号配位数',
        prompt: '选一个面心上的 $\\text{PF}_6^-$，它同一面上有几个最近 $\\text{K}^+$，垂直该面两侧又有几个？一共几个？',
        expectedKeywords: ['6', '4', '2', 'B'],
        successFeedback: '抓住破题点了！配位数是 6 不是 12，B 选项错误。',
        diagnostics: {
          missed_condition: 'B 项问的是紧邻的异号离子 $\\text{K}^+$，不是同类 $\\text{PF}_6^-$。',
          wrong_model: '12 是面心立方同类微粒的紧邻数；异号离子只沿三轴正负方向找。',
          tool_conversion_stuck: '看顶面面心黑球：同面 4 条棱中点距离 a/2，再加上下两个体心白球。',
          calculation_slip: '同面 4 个加垂直方向上下 2 个，合计 4+2=6。',
        },
      },
      {
        id: 'c3',
        title: '复核 C 与 D 的几何与密度',
        prompt: '体心 $\\text{K}^+$ 到棱心 $\\text{K}^+$ 的距离是多少？再确认 $M(\\text{KPF}_6)$ 与晶胞体积单位换算对吗？',
        expectedKeywords: ['根号2', 'sqrt', '184', '736', '10-30'],
        successFeedback: '全线通关！这 3 分稳稳到手。',
        diagnostics: {
          missed_condition: '注意晶胞边长单位是 pm，密度单位要求 cm⁻³。',
          wrong_model: '最短 K⁺ 间距是面心/棱心到体心，不是棱长 a 也不是体对角线一半。',
          tool_conversion_stuck: '1 pm = 10⁻¹⁰ cm，体积要三次方变成 10⁻³⁰ cm³。',
          calculation_slip: '重算 39+31+6×19=184，再乘 4 得 736。',
        },
      },
    ],
    closingSummary: [
      '把多原子离子 $\\text{PF}_6^-$ 抽象成单点后，顶点+面心配棱心+体心立刻还原为教材 NaCl 型晶胞。',
      '数异号离子配位数时，选面心微粒沿三维坐标轴正负方向数出 $4+2=6$，轻松识破 $12$ 的干扰。',
      '核对密度公式记住两步：$Z\\cdot M$ 算晶胞总质量，$1\\,\\text{pm}=10^{-10}\\,\\text{cm}$ 三次方得 $10^{-30}$。',
    ],
    variantQuestion: '若把本题 B 项改为“每个 $\\text{PF}_6^-$ 周围有 $12$ 个紧邻的 $\\text{PF}_6^-$”，该说法正确吗？距离是多少？',
  },
}
