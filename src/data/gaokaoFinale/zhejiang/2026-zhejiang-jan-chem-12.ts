/**
 * @file src/data/gaokaoFinale/zhejiang/2026-zhejiang-jan-chem-12.ts
 * @description 2026 年浙江 1 月选考化学第 12 题（电化学单选压轴 · 电解葡萄糖制葡萄糖二酸钾）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ZhejiangJanChem12: FinaleProblem = {
  id: '2026-zhejiang-jan-chem-12',
  subject: 'chemistry',
  province: 'zhejiang',
  provinceLabel: '浙江卷',
  year: 2026,
  paper: '浙江1月卷',
  questionNumber: 12,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '电解葡萄糖制葡萄糖二酸钾：有机氧化电子计数与离子膜选型',
  topic: 'electrochemistry',
  topicLabel: '电化学双池与膜',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一/三）',
  sourceDoc: '高考真题/2026/2026_化学_浙江1月_含参考答案.pdf',
  sourcePages: '原卷第 3 页 / 参考答案第 8 页',
  stem: [
    '一种电解葡萄糖（$\\text{C}_6\\text{H}_{12}\\text{O}_6$）制取葡萄糖二酸钾（$\\text{C}_6\\text{H}_8\\text{O}_8\\text{K}_2$）的装置示意图如图所示，下列说法中，不正确的是',
    'A. 电极 $\\text{M}$ 处的电极反应式为：$2\\text{H}_2\\text{O} + 2\\text{e}^- = \\text{H}_2\\uparrow + 2\\text{OH}^-$',
    'B. 离子交换膜 $\\text{P}$ 为阳离子交换膜',
    'C. $1\\,\\text{mol}$ 葡萄糖（$\\text{C}_6\\text{H}_{12}\\text{O}_6$）完全转化为葡萄糖二酸钾（$\\text{C}_6\\text{H}_8\\text{O}_8\\text{K}_2$）转移的电子数为 $6N_{\\text{A}}$',
    'D. 电解过程可能产生葡萄糖酸钾（$\\text{C}_6\\text{H}_{11}\\text{O}_7\\text{K}$）',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/zhejiang/2026-jan/q12-glucose-cell.svg',
      alt: '2026 浙江 1 月卷第 12 题电解葡萄糖制取葡萄糖二酸钾装置图',
      caption: '图 1：电解葡萄糖制取葡萄糖二酸钾的双室离子膜电解池',
    },
  ],
  officialAnswer: [
    '答案：B',
    '【逐项核对】',
    'A 正确：右室电极 N 处葡萄糖（$\\text{C}_6\\text{H}_{12}\\text{O}_6$）被氧化为葡萄糖二酸根（$\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$），故 N 为阳极、M 为阴极。M 室为 $1.0\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KOH}$，阴极发生 $2\\text{H}_2\\text{O} + 2\\text{e}^- = \\text{H}_2\\uparrow + 2\\text{OH}^-$。',
    'B 错误：阳极 N 反应为 $\\text{C}_6\\text{H}_{12}\\text{O}_6 + 8\\text{OH}^- - 6\\text{e}^- = \\text{C}_6\\text{H}_8\\text{O}_8^{2-} + 6\\text{H}_2\\text{O}$，消耗大量 $\\text{OH}^-$；阴极 M 产生 $\\text{OH}^-$。为持续补充阳极室的 $\\text{OH}^-$ 并使 $\\text{K}^+$ 留在右室生成葡萄糖二酸钾，$\\text{OH}^-$ 须从左室迁向右室，故离子交换膜 P 为**阴离子交换膜**。',
    'C 正确：葡萄糖分子中 $-\\text{CHO}$ 氧化为 $-\\text{COO}^-$ 失 $2\\text{e}^-$，末端 $-\\text{CH}_2\\text{OH}$ 氧化为 $-\\text{COO}^-$ 失 $4\\text{e}^-$，共失 $6\\text{e}^-$（也可由整体碳平均价态算：$0 \\to +1$，6 个 C 共失 $6\\text{e}^-$）。',
    'D 正确：醛基比醇羟基更易被氧化，反应分步进行时先生成中间产物葡萄糖酸钾（$\\text{C}_6\\text{H}_{11}\\text{O}_7\\text{K}$）。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_浙江1月_含参考答案.pdf（原卷第 3 页 / 参考答案第 8 页）核验，官方答案 B。电极反应原子与电荷守恒：C 6=6、H 12+8=20=8+12、O 6+8=14=8+6，电荷 -8-(-6)=-2=-2。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电解池离子膜选型与物料平衡',
          textbookModule: '选择性必修一',
          coreIdea: '对比阳极“耗 OH⁻”与阴极“产 OH⁻”的需求，判断由阴离子交换膜跨膜补充 $\\text{OH}^-$ 才能实现目标盐 $\\text{C}_6\\text{H}_8\\text{O}_8\\text{K}_2$ 的富集。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开双池与离子膜母题',
        },
        {
          name: '多官能团有机氧化电子计数',
          textbookModule: '选择性必修三',
          coreIdea: '把复杂有机分子拆成 $-\\text{CHO}$ 与 $-\\text{CH}_2\\text{OH}$ 两个变价端基，或直接用碳平均价态差快速核算转移电子数。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团定量矩阵',
        },
      ],
      stitchingPoints: [
        '将“有机物分步氧化（先醛后醇）”与“电解池阴/阳离子膜功能判断”无缝结合。',
      ],
      disguises: [
        '未标明电源正负极，需要通过“葡萄糖 → 葡萄糖二酸钾”的增氧减氢特征识别 N 为阳极。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\to \\text{C}_6\\text{H}_8\\text{O}_8\\text{K}_2$',
        triggeredModel: '有机氧化还原定极性与电子计数',
        hiddenTrap: '只看氧多出 2 个误算为失 $4\\text{e}^-$，漏掉少了 2 个氢（酸根负电荷）',
        firstAction: '算整体 C 平均价态：葡萄糖 C 为 $0$，二酸根 $\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$ 总 C 为 $16-8-2=+6$，故共失 $6\\text{e}^-$',
      },
      {
        signal: '电极 M 室为 $1.0\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KOH}$，电极 N 室含葡萄糖和 $\\text{KOH}$',
        triggeredModel: '阴阳极产耗 $\\text{OH}^-$ 匹配膜类型',
        hiddenTrap: '看见右室需要 $\\text{K}^+$ 生成二酸钾，误以为要选阳离子交换膜把左室 $\\text{K}^+$ 运过来',
        firstAction: '阳极 N 自身带负电且需要大量 $\\text{OH}^-$ 维持碱性；电场中阴离子 $\\text{OH}^-$ 才会向阳极 N 迁移，故必选**阴离子交换膜**',
      },
      {
        signal: '电解过程可能产生葡萄糖酸钾（D 项）',
        triggeredModel: '醛基与醇羟基的氧化难易顺序',
        hiddenTrap: '忽略分步氧化会产生只氧化醛基的中间体',
        firstAction: '对比化学式差值：$-\\text{CHO} \\to -\\text{COO}^-$ 先生成一元酸根 $\\text{C}_6\\text{H}_{11}\\text{O}_7^-$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由葡萄糖变二酸钾锁定极性与 $6\\text{e}^-$ 转移',
        scorePoint: '有机氧化电子计数',
        isDecisiveMove: true,
        motivation:
          '对着六碳长链一个一个标碳价太慢且容易看花眼。直接把整分子看成 $\\text{C}_6\\text{H}_{12}\\text{O}_6$（6 个 C 总价态 $0$）变成 $\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$（6 个 C 总价态 $+6$），一秒锁死转移电子数 $6N_{\\text{A}}$！',
        derivation:
          '葡萄糖中 C 总价态为 $0$，葡萄糖二酸根 $\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$ 中 C 总价态为 $8\\times 2 - 8 - 2 = +6$，故 $1\\,\\text{mol}$ 葡萄糖失 $6\\,\\text{mol e}^-$（C 正确）。\n因此 N 为**阳极**，M 为**阴极**；M 极水得电子析氢：$2\\text{H}_2\\text{O} + 2\\text{e}^- = \\text{H}_2\\uparrow + 2\\text{OH}^-$（A 正确）。',
      },
      {
        id: 's2',
        title: '依电荷迁移规律敲定阴离子交换膜（证伪 B）',
        scorePoint: '电解池膜类型判定',
        derivation:
          '阳极 N 反应为 $\\text{C}_6\\text{H}_{12}\\text{O}_6 + 8\\text{OH}^- - 6\\text{e}^- = \\text{C}_6\\text{H}_8\\text{O}_8^{2-} + 6\\text{H}_2\\text{O}$，持续消耗 $\\text{OH}^-$；阴极 M 持续生成 $\\text{OH}^-$。因此电场驱动 $\\text{OH}^-$ 从 M 室迁向 N 室，同时防止右室 $\\text{K}^+$ 向左室流失，故离子交换膜 P 必须为**阴离子交换膜**（B 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '右室葡萄糖（$\\text{C}_6\\text{H}_{12}\\text{O}_6$）变成葡萄糖二酸钾（$\\text{C}_6\\text{H}_8\\text{O}_8\\text{K}_2$），氧增加、氢减少，发生的是氧化还是还原反应？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '用“总价态差”秒算 C 项：$\\text{C}_6\\text{H}_{12}\\text{O}_6$ 里 C 总价态是多少？$\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$ 里 C 总价态是多少？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '电解池中**阴离子**往阳极迁、**阳离子**往阴极迁。如果选了阳离子交换膜，右室的 $\\text{K}^+$ 会往哪边跑？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查题目设问：“下列说法中，**不正确的**是”？确认锁定哪个选项。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：若转移 $6\\,\\text{mol e}^-$，左室 KOH 浓度如何变化？',
      statement:
        '在正确采用阴离子交换膜 P 的上述装置中，每当电路中转移 $6\\,\\text{mol e}^-$ 时，左室（电极 M 室）生成多少摩尔 $\\text{OH}^-$？跨膜迁往右室多少摩尔 $\\text{OH}^-$？',
      oralRequirement:
        '只需口述：（1）左室生成 $\\text{OH}^-$ 物质的量；（2）跨膜迁移 $\\text{OH}^-$ 物质的量；（3）左室 $n(\\text{KOH})$ 总变化趋势。',
      referenceApproach:
        '转移 $6\\,\\text{mol e}^-$ 时，左室阴极生成 $6\\,\\text{mol OH}^-$，同时为维持电中性恰有 $6\\,\\text{mol OH}^-$ 跨阴离子膜迁往右室，因此左室 $n(\\text{KOH})$ 保持不变（但消耗了 $6\\,\\text{mol H}_2\\text{O}$，溶液浓度略有升高）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先定电解池极性：右室葡萄糖变成葡萄糖二酸钾，是失电子还是得电子？M 和 N 谁是阴极、谁是阳极？',
    checkpoints: [
      {
        id: 'c1',
        title: '判定 M、N 电极极性并核对 A 项',
        prompt: '说出电极 M 和 N 分别是什么极，并判断 A 项的阴极反应式是否正确。',
        expectedKeywords: ['阴极', '阳极', '正确'],
        successFeedback: '起手非常稳！M 是阴极析氢产 OH⁻，A 项正确。',
        diagnostics: {
          missed_condition: '看产物变化：葡萄糖变成二酸钾，加氧去氢属于氧化反应。',
          wrong_model: '电解池中发生氧化反应的是阳极（N），发生还原反应的是阴极（M）。',
          tool_conversion_stuck: 'M 室只有 $\\text{KOH}$ 水溶液，阴极水得电子生成 $\\text{H}_2$ 和 $\\text{OH}^-$。',
          calculation_slip: '无需计算，确认 M=阴极、N=阳极即可。',
        },
      },
      {
        id: 'c2',
        title: '核算转移电子数（C 项）',
        prompt: '用总价态差算出 $1\\,\\text{mol}$ 葡萄糖（$\\text{C}_6\\text{H}_{12}\\text{O}_6$）变为 $\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$ 时共转移几 mol 电子？',
        expectedKeywords: ['6'],
        successFeedback: '算得快又准！C 项 6NA 完全正确。',
        diagnostics: {
          missed_condition: '别忘了产物二酸根带有 2 个负电荷（即 $\\text{C}_6\\text{H}_8\\text{O}_8^{2-}$）。',
          wrong_model: '可以直接算整个分子里 6 个 C 的总价态差，不必拆开看每个官能团。',
          tool_conversion_stuck: '左：$12-12=0$；右：$16-8-2=+6$，差值即为失电子数。',
          calculation_slip: '核对 $8\\times 2 - 8 - 2 = 6$。',
        },
      },
      {
        id: 'c3',
        title: '判断交换膜类型锁定答案',
        prompt: '阳极 N 反应消耗大量 $\\text{OH}^-$，离子交换膜 P 应该允许哪种离子跨膜？本题不正确的选项是？',
        expectedKeywords: ['OH-', '阴离子', 'B'],
        successFeedback: '通关完成！阴离子膜补充 OH⁻ 并留住 K⁺，选 B 满分。',
        diagnostics: {
          missed_condition: '如果选阳离子膜，右室的 $\\text{K}^+$ 会被吸向左室阴极，反而拿不到二酸钾。',
          wrong_model: '电解池中阴离子向阳极（N）迁移，因此要选**阴离子交换膜**把 $\\text{OH}^-$ 补给右室。',
          tool_conversion_stuck: '对比 M 产 $\\text{OH}^-$、N 耗 $\\text{OH}^-$，显然让 $\\text{OH}^-$ 从左向右穿膜最合理。',
          calculation_slip: '本题单选不正确项，答案是 B。',
        },
      },
    ],
    closingSummary: [
      '没有标电源正负极的有机电解题，先用“加氧去氢”判定氧化端即阳极。',
      '算复杂有机物电子转移直接用“前后总碳价态差”，免得逐个官能团数漏。',
      '离子交换膜选型牢记双向验证：既要补足电极消耗的离子（OH⁻ 迁阳极），又不能让目标产物反离子（K⁺）流失。',
    ],
    variantQuestion:
      '如果第（1）步电解前右室 $\\text{KOH}$ 浓度误配成 $0.1\\,\\text{mol}\\cdot\\text{L}^{-1}$（远低于葡萄糖所需碱性），你觉得还能顺利得到葡萄糖二酸钾吗？先口述原因。',
  },
}
