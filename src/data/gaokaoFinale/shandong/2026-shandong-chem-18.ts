/**
 * @file src/data/gaokaoFinale/shandong/2026-shandong-chem-18.ts
 * @description 2026 年山东卷化学第 18 题（有机推断与合成 · 螺环哌啶酮药物中间体）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ShandongChem18: FinaleProblem = {
  id: '2026-shandong-chem-18',
  subject: 'chemistry',
  province: 'shandong',
  provinceLabel: '山东卷',
  year: 2026,
  paper: '山东卷',
  questionNumber: 18,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '螺环哌啶酮药物中间体合成：活泼亚甲基烷基化、关环缩合与逆合成迁移',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/2026/2026_化学_山东_解析版.pdf',
  sourcePages: '原卷第 3–4 页 / 解析第 10–12 页',
  stem: [
    '一种药物中间体（$\\text{H}$）的合成路线及已知信息（$\\text{I}$、$\\text{II}$）如下图所示：',
    '回答下列问题：',
    '（1）$\\text{B}$ 的结构简式为 _______。',
    '（2）$\\text{C}$ 中含氧官能团的名称为 _______；$\\text{C} \\to \\text{D}$ 的反应类型为 _______。',
    '（3）$\\text{E} \\to \\text{F}$ 的化学方程式为 _______。',
    '（4）$\\text{C}$ 的同分异构体中，同时满足下列条件的结构简式为 _______（写出一种即可）。',
    '① 遇 $\\text{FeCl}_3$ 溶液显色；② 含 $-\\text{NH}_2$；③ 苯环上仅含 1 种化学环境的氢原子。',
    '（5）以庚二酸二甲酯和 1,2-二溴乙烷为主要原料合成下图所示目标产物，利用上述信息补全合成路线：',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/shandong/2026/q18-route.svg',
      alt: '2026 山东卷第 18 题药物中间体 H 的合成路线及已知信息 I、II',
      caption: '图 1：药物中间体 H 的合成路线及已知信息 I、II',
    },
    {
      src: 'gaokao-papers/shandong/2026/q18-q5-target.svg',
      alt: '2026 山东卷第 18 题第（5）问目标产物与起始反应',
      caption: '图 2：第（5）问目标产物与起始反应示意',
    },
  ],
  officialAnswer: [
    '（1）$\\text{NC}-\\text{CH}_2-\\text{COOC}_2\\text{H}_5$（见答案配图 1）',
    '（2）酯基；还原反应（或加成反应）',
    '（3）$\\text{E} + \\text{ClCOOCH}_2\\text{Ph} \\xrightarrow{\\text{Et}_3\\text{N},\\,\\text{CH}_2\\text{Cl}_2} \\text{F} + \\text{HCl}$（完整结构简式见答案配图 1）',
    '（4）2-氨基-5-甲基苯-1,3-二醇 或 5-氨基-2-甲基苯-1,3-二醇（任写一种，结构简式见答案配图 1）',
    '（5）庚二酸二甲酯经 $\\text{NaH/DMF}$ 分子内关环得 2-氧代环己烷甲酸甲酯，再与 1,2-二溴乙烷在 $\\text{C}_2\\text{H}_5\\text{ONa}/\\text{C}_2\\text{H}_5\\text{OH}$ 条件下发生双烷基化桥联，最后在 $\\text{NaCl},\\text{H}_2\\text{O/DMSO}$ 下脱酯基得目标产物（完整路线见答案配图 2）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/shandong/2026/q18-ans-structures.svg',
      alt: '2026 山东卷第 18 题第（1）（3）（4）问参考答案结构图',
      caption: '答案配图 1：B 的结构简式、E→F 化学方程式与 C 的两种对称四取代同分异构体',
    },
    {
      src: 'gaokao-papers/shandong/2026/q18-ans-route.svg',
      alt: '2026 山东卷第 18 题第（5）问补全合成路线',
      caption: '答案配图 2：第（5）问补全合成路线',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_山东_解析版.pdf（原卷第 3–4 页 / 解析第 10–12 页）核验全部 5 问结构与方程式：B 分子式 C₅H₇NO₂，C 分子式 C₇H₉NO₂（三元环顶角 C 同时连 —CN 与 —COOC₂H₅），D 分子式 C₇H₁₃NO₂（—CN 氢化还原为 —CH₂NH₂），F 分子式 C₁₉H₂₅NO₆；第(4)问两种异构体均满足 C₇H₉NO₂（苯环 4 取代、仅 1 种等效 H）；第(5)问串联已知 II（分子内成环）、已知 I（二溴乙烷桥联）与 G→H 同款脱酯反应（NaCl/H₂O/DMSO）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '酯化、氰基还原与氨基酰基化断键',
          textbookModule: '选择性必修三',
          coreIdea: '利用分子式差异（$\\text{C}_5 \\to \\text{C}_7$、$\\text{H}_9 \\to \\text{H}_{13}$、$\\text{E} \\to \\text{F}$）锁定酯化、$-\\text{CN} \\to -\\text{CH}_2\\text{NH}_2$ 氢化与仲胺酰基化取代。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机断键母题',
        },
        {
          name: '已知信息迁移与逆合成闭环',
          textbookModule: '选择性必修三',
          coreIdea: '将已知 I（活泼亚甲基双烷基化成环/桥联）、已知 II（二元酯分子内关环）与主路线 G→H（脱酯）原封不动迁移至第（5）问。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
        {
          name: '限定条件同分异构体对称组合',
          textbookModule: '选择性必修三',
          coreIdea: '先算不饱和度锁定苯环，再扣去固定官能团残基，利用“苯环仅 1 种等效 H”强对称约束直接锁定四取代排列。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团定量矩阵',
        },
      ],
      stitchingPoints: [
        '主路线中 `G → H` 的脱酯反应条件（$\\text{NaCl},\\text{H}_2\\text{O/DMSO}$）并不写在已知信息 I、II 里，而是直接藏在主线中供第（5）问“偷师”复用。',
        '用三元环同时挂接强吸电子基 $-\\text{CN}$ 和 $-\\text{COOC}_2\\text{H}_5$ 串联已知 I，构造出第（5）问的桥联双酮结构。',
      ],
      disguises: [
        '用复杂的“螺环哌啶酮”三维骨架吓唬学生，其实拆开看全是酯化、氢化、取代和题目明牌给的 I、II 两步信息反应。',
        '第（4）问要求“苯环上仅 1 种化学环境的氢”，一旦想到“双酚羟基间位对称、氨基甲基对位占轴”，瞬间得出答案。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{NC}-\\text{CH}_2-\\text{COOH} + \\text{A} \\xrightarrow{\\text{H}_2\\text{SO}_4/\\Delta} \\text{B}(\\text{C}_5\\text{H}_7\\text{NO}_2)$',
        triggeredModel: '分子式差量反推酯化醇 A',
        hiddenTrap: '忽略后续 B→C 用了 $\\text{C}_2\\text{H}_5\\text{ONa}/\\text{C}_2\\text{H}_5\\text{OH}$ 防酯交换，误把 A 猜成甲醇',
        firstAction: '算 $\\text{B} - \\text{NCCH}_2\\text{COOH} + \\text{H}_2\\text{O} = \\text{C}_2\\text{H}_6\\text{O}$，锁定乙醇与乙酯 B',
      },
      {
        signal: '$\\text{C}(\\text{C}_7\\text{H}_9\\text{NO}_2) \\xrightarrow{\\text{H}_2,\\text{Pd/C}} \\text{D}(\\text{C}_7\\text{H}_{13}\\text{NO}_2)$',
        triggeredModel: '不饱和度差量判断氰基加氢',
        hiddenTrap: '误把酯基也氢化还原了，导致 D 分子式与后续 E 不匹配',
        firstAction: '净增 4 个 H，锁定 $-\\text{C}\\equiv\\text{N} + 2\\text{H}_2 \\to -\\text{CH}_2\\text{NH}_2$',
      },
      {
        signal: 'C 的异构体：遇 $\\text{FeCl}_3$ 显色、含 $-\\text{NH}_2$、苯环 1 种 H',
        triggeredModel: '对称苯环四取代枚举',
        hiddenTrap: '误写成 1 个 $-\\text{OH}$ 的三取代结构，忘记 C 有 2 个 O 原子',
        firstAction: '扣除苯环($\\text{C}_6$)、2 个 $-\\text{OH}$、1 个 $-\\text{NH}_2$ 后只剩 1 个 $-\\text{CH}_3$，按镜面对称排布',
      },
      {
        signal: '第（5）问目标产物含两座环己酮，中间用 $-\\text{CH}_2\\text{CH}_2-$ 桥联',
        triggeredModel: '逆合成切断乙撑桥与已知 I/II 复用',
        hiddenTrap: '只想到已知 I、II，忘了直接照抄主线的 `NaCl, H₂O / DMSO` 脱掉多余酯基',
        firstAction: '从目标产物逆推：先挂回两个 $-\\text{COOCH}_3$ → 断开 $-\\text{CH}_2\\text{CH}_2-$ → 得到 2-氧代环己烷甲酸甲酯',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由分子式与已知 I 推出 B、C、D 与官能团',
        scorePoint: '结构推导 + 官能团名称与反应类型',
        derivation:
          '氰乙酸（$\\text{C}_3\\text{H}_3\\text{NO}_2$）与 A 发生酯化生成 B（$\\text{C}_5\\text{H}_7\\text{NO}_2$），差量对应乙醇 $\\text{C}_2\\text{H}_5\\text{OH}$，故 B 为 $\\text{NC}-\\text{CH}_2-\\text{COOC}_2\\text{H}_5$。\n套用已知 I，B 中活泼 $-\\text{CH}_2-$ 与 $\\text{BrCH}_2\\text{CH}_2\\text{Br}$ 两次取代成环得 C（1-氰基环丙烷甲酸乙酯），含氧官能团为**酯基**。\n$\\text{C} \\to \\text{D}$ 增加 4 个 H，$-\\text{CN}$ 被催化氢化为 $-\\text{CH}_2\\text{NH}_2$，反应类型为**还原反应**（或加成反应）。',
      },
      {
        id: 's2',
        title: '书写 E→F 酰基化取代方程式并构造对称异构体',
        scorePoint: '有机方程式配平 + 限定条件同分异构体',
        isDecisiveMove: true,
        motivation:
          '第（4）问最容易卡在“苯环只有 1 种氢”。记住对称法则：2 个相同基团（$-\\text{OH}$）必须放间位，另外 2 个不同基团（$-\\text{NH}_2$ 与 $-\\text{CH}_3$）必须放在对称轴的两端（互为对位），剩下的 2 个空位天然镜像对称！',
        derivation:
          '① $\\text{E} \\to \\text{F}$ 为仲胺 N—H 上的酰基化取代反应，另一产物为 $\\text{HCl}$（见答案配图 1）。\n② C（$\\text{C}_7\\text{H}_9\\text{NO}_2$）扣除苯环后剩 1 个 C、1 个 N、2 个 O；遇 $\\text{FeCl}_3$ 显色必含酚羟基，含 $-\\text{NH}_2$，且仅剩 1 个 $-\\text{CH}_3$，故必含 2 个 $-\\text{OH}$。按间位双酚对称轴摆放 $-\\text{NH}_2$ 与 $-\\text{CH}_3$，得 **2-氨基-5-甲基苯-1,3-二醇** 或 **5-氨基-2-甲基苯-1,3-二醇**。',
      },
      {
        id: 's3',
        title: '第（5）问三步逆合成桥联关环与脱酯',
        scorePoint: '信息迁移合成路线设计',
        isDecisiveMove: true,
        motivation:
          '看到目标产物是“左右对称的双环己酮通过乙撑桥相连”，且起始反应已经帮你用 `NaH/DMF` 做了已知 II 关环，马上反应过来：用 2 分子环己酮酯夹住 1 分子 `BrCH₂CH₂Br` 发生两次已知 I，再直接抄主线 `G → H` 的 `NaCl, H₂O / DMSO` 把两个甲酯基脱掉即可。',
        derivation:
          '1. **关环（已知 II）**：庚二酸二甲酯 $\\xrightarrow{\\text{NaH/DMF}}$ 2-氧代环己烷甲酸甲酯；\n2. **双烷基化桥联（已知 I）**：与 1,2-二溴乙烷在 $\\text{C}_2\\text{H}_5\\text{ONa}/\\text{C}_2\\text{H}_5\\text{OH}$ 条件下反应生成乙撑桥联双(2-氧代环己烷甲酸甲酯)；\n3. **脱酯（复用主线 G→H）**：在 $\\text{NaCl},\\text{H}_2\\text{O/DMSO}$ 条件下加热脱去两个 $-\\text{COOCH}_3$ 得目标产物（见答案配图 2）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '对比 A 的起点氰乙酸（$\\text{C}_3\\text{H}_3\\text{NO}_2$）与 B（$\\text{C}_5\\text{H}_7\\text{NO}_2$），在浓硫酸加热下发生了什么反应？多了几个碳？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写第（3）问 $\\text{E} \\to \\text{F}$ 时，千万别漏写伴生的小分子产物（看一眼试剂 $\\text{ClCOOCH}_2\\text{Ph}$ 掉下来的氯去哪了）。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '构造第（4）问同分异构体时，两个 $-\\text{OH}$ 要放在对称位置，另外两个不同基团（$-\\text{NH}_2$ 和 $-\\text{CH}_3$）必须放在同一条对称轴上。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查第（5）问最后一步：目标产物上没有 $-\\text{COOCH}_3$ 了，主线哪一步的试剂恰好能帮我们脱掉这个酯基？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：将 1,2-二溴乙烷替换为 1,3-二溴丙烷',
      statement:
        '若在第（1）步 B→C 中将 $\\text{BrCH}_2\\text{CH}_2\\text{Br}$ 替换为 $\\text{BrCH}_2\\text{CH}_2\\text{CH}_2\\text{Br}$，其余流程按相同机理顺延，则最终产物 H 中的螺环结构会发生什么变化？',
      oralRequirement:
        '只需口述：（1）C 中原本的三元环变为几元环；（2）最终螺环 H 中“六元环—三元环”变为什么组合？',
      referenceApproach:
        '链长增加 1 个 $\\text{CH}_2$ 后，C 中的环丙烷三元环变为环丁烷四元环；其余成环与脱酯步骤不变，因此最终螺环 H 由“六元哌啶酮螺三元环”变为“六元哌啶酮螺四元环”。',
    },
  },
  coachScript: {
    openingMessage:
      '这道山东有机压轴题看起来环系吓人，但其实全靠分子式差量和两步已知信息。我们先推 B 和 C：B 变成了 C（$\\text{C}_7\\text{H}_9\\text{NO}_2$），C 里含有什么含氧官能团？',
    checkpoints: [
      {
        id: 'c1',
        title: '推导 B 结构、C 官能团与 C→D 反应类型',
        prompt: '写出 B 的结构简式，说出 C 的含氧官能团名称以及 C→D（$\\text{H}_2,\\text{Pd/C}$）的反应类型。',
        expectedKeywords: ['COOC2H5', 'CN', '酯基', '还原'],
        successFeedback: '起手非常稳！分子式差量抓得很准。',
        diagnostics: {
          missed_condition: '注意 B（$\\text{C}_5\\text{H}_7\\text{NO}_2$）比氰乙酸多 2 个 C，且条件为浓硫酸加热酯化。',
          wrong_model: '$-\\text{CN}$ 在 $\\text{H}_2,\\text{Pd/C}$ 下转化为 $-\\text{CH}_2\\text{NH}_2$，是还原（或加成）反应，不是取代。',
          tool_conversion_stuck: '先算 $\\text{C}_5\\text{H}_7\\text{NO}_2 - \\text{C}_3\\text{H}_3\\text{NO}_2 + \\text{H}_2\\text{O} = \\text{C}_2\\text{H}_6\\text{O}$。',
          calculation_slip: '核对乙酯基团写法为 $-\\text{COOC}_2\\text{H}_5$，别误写成甲酯。',
        },
      },
      {
        id: 'c2',
        title: '构造 C 的高对称四取代同分异构体',
        prompt: 'C（$\\text{C}_7\\text{H}_9\\text{NO}_2$）的异构体遇 $\\text{FeCl}_3$ 显色、含 $-\\text{NH}_2$、苯环只有 1 种 H，请说出四个取代基及相对位置。',
        expectedKeywords: ['OH', 'NH2', 'CH3', '间位', '对位'],
        successFeedback: '对称排布抓得一针见血！2-氨基-5-甲基苯-1,3-二醇或 5-氨基-2-甲基苯-1,3-二醇都正确。',
        diagnostics: {
          missed_condition: '别漏掉 C 含有 2 个 O 原子，结合遇 $\\text{FeCl}_3$ 显色说明有 2 个酚羟基。',
          wrong_model: '只有把 2 个 $-\\text{OH}$ 放间位（1,3 位），把 $-\\text{NH}_2$ 和 $-\\text{CH}_3$ 放 2,5 对位，剩的 2 个 H 才完全等效。',
          tool_conversion_stuck: '先画正六边形对称轴：轴上两头放 $-\\text{NH}_2$ 与 $-\\text{CH}_3$，两侧对称位放 $-\\text{OH}$。',
          calculation_slip: '数一下总碳数：苯环 6 个 + 甲基 1 个 = 7 个，氢数 $2+2+2+3=9$，完全吻合。',
        },
      },
      {
        id: 'c3',
        title: '梳理第（5）问三步信息迁移合成策略',
        prompt: '庚二酸二甲酯经 `NaH/DMF` 关环后，接下来两步各要用哪组试剂（直接借用题干已知 I 与主线 G→H）？',
        expectedKeywords: ['二溴乙烷', 'C2H5ONa', 'NaCl', 'DMSO'],
        successFeedback: '通关完成！把主线条件迁移到合成路线设计里，满分思路已经打通。',
        diagnostics: {
          missed_condition: '目标产物里已经没有甲酯基 $-\\text{COOCH}_3$ 了，必须多加一步主线 G→H 的脱酯反应。',
          wrong_model: '桥联两座六元环需要用到已知 I 的碱性醇体系（$\\text{C}_2\\text{H}_5\\text{ONa}/\\text{C}_2\\text{H}_5\\text{OH}$），不是 $\\text{NaOH}$ 水溶液。',
          tool_conversion_stuck: '第二步连乙撑桥抄已知 I 试剂；第三步脱酯直接抄主线 G→H 的 `NaCl, H₂O / DMSO`。',
          calculation_slip: '无需计算，确认两步的反应溶剂与试剂配对无误即可。',
        },
      },
    ],
    closingSummary: [
      '复杂多环有机题先抓“分子式差量”和“已知信息反应”，再把目标产物里的酯基和碳桥逆向切开。',
      '限定“苯环仅 1 种等效 H”的多取代同分异构体，优先用“对称轴两头放不同基、两侧对称位放相同基”秒杀。',
      '有机合成压轴问除了借用题末“已知 I、II”，一定要留心主路线里未写进已知的隐藏工具（如本题 `NaCl, H₂O / DMSO` 脱酯）。',
    ],
    variantQuestion:
      '如果第（3）问 $\\text{E} \\to \\text{F}$ 反应中忘记加入 $\\text{Et}_3\\text{N}$（三乙胺），你觉得对反应产率会有什么影响？先口述原因。',
  },
}
