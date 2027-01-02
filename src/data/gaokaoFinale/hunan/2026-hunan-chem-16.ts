/**
 * @file src/data/gaokaoFinale/hunan/2026-hunan-chem-16.ts
 * @description 2026 年湖南卷化学第 16 题（化工工艺流程 · 硫化铅精矿加压氧化与胺浸提纯）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HunanChem16: FinaleProblem = {
  id: '2026-hunan-chem-16',
  subject: 'chemistry',
  province: 'hunan',
  provinceLabel: '湖南卷',
  year: 2026,
  paper: '湖南卷',
  questionNumber: 16,
  totalScore: 15,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '硫化铅精矿制备高纯铅：加压氧化、溶度积共沉判定与乙二胺循环',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026年高考化学试卷（湖南卷）（解析卷）.docx',
  sourcePages: '原卷第 16–19 页',
  stem: [
    '一种由硫化铅精矿（含 $\\text{PbS}$ 及少量 $\\text{ZnS}$、$\\text{CdS}$）制备高纯铅的工艺流程如下（见图 1）：',
    '已知：① 乙二胺（$\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$，简写为 en）为一种二元弱碱。',
    '② $K_{\\text{sp}}[\\text{Zn(OH)}_2] = 3.0 \\times 10^{-17}$，$K_{\\text{sp}}[\\text{Cd(OH)}_2] = 7.2 \\times 10^{-15}$。',
    '③ 金属离子浓度不超过 $1.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$ 时，认为该离子已沉淀完全。',
    '回答下列问题：',
    '（1）$\\text{Pb}$ 在元素周期表中的位置为第六周期第 _______ 族。',
    '（2）“加压氧化”中，$\\text{PbS}$ 发生反应的离子方程式为 _______；采用加压操作可提高反应速率，原因是 _______。',
    '（3）“酸性溶液”经处理后，$\\text{Cd}^{2+}$、$\\text{Zn}^{2+}$ 浓度分别为 $0.01\\,\\text{mol}\\cdot\\text{L}^{-1}$、$0.02\\,\\text{mol}\\cdot\\text{L}^{-1}$，调 pH 使 $\\text{Zn}^{2+}$ 恰好沉淀完全时（假设溶液体积不变），$\\text{Cd}^{2+}$ _______（填标号）。',
    'a. 沉淀完全    b. 部分沉淀    c. 未沉淀',
    '（4）“胺浸”后，$\\text{PbSO}_4$ 转化为配合物 $[\\text{Pb(en)}_2]\\text{SO}_4$，“沉铅”所得固体为碱式碳酸铅 $[\\text{Pb}_2(\\text{OH})_2\\text{CO}_3]$。下列说法正确的是 _______（填标号）。',
    'a. 配合物 $[\\text{Pb(en)}_2]\\text{SO}_4$ 中的配位原子为 N',
    'b. “沉铅”过程中，溶液 pH 增大',
    'c. 流程中烯烃和乙二胺得到了循环利用',
    '（5）“高温还原”中，生成 $\\text{Pb}$ 的化学方程式为 _______；若用炭代替 $\\text{CH}_4$，将导致铅纯度下降，原因是 _______。',
    '（6）“再生”时，得到的“含钙粗产品”的主要成分有 _______、_______（写化学式）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hunan/2026/q16-flow.png',
      alt: '2026 湖南卷第 16 题硫化铅精矿制备高纯铅工艺流程图',
      caption: '图 1：硫化铅精矿经加压氧化、胺浸、沉铅、高温还原与再生制备高纯铅流程',
    },
  ],
  officialAnswer: [
    '（1）$\\text{IVA}$',
    '（2）① $2\\text{PbS} + \\text{O}_2 + 4\\text{H}^+ + 2\\text{SO}_4^{2-} = 2\\text{PbSO}_4 + 2\\text{S} + 2\\text{H}_2\\text{O}$；② 增大体系中氧气的压强（或浓度），从而加快反应速率',
    '（3）b',
    '（4）ac',
    '（5）① $2\\text{Pb}_2(\\text{OH})_2\\text{CO}_3 + \\text{CH}_4 \\xlongequal{\\text{高温}} 4\\text{Pb} + 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$；② 炭为固体，过量的炭容易混入生成的铅中，导致铅的纯度下降',
    '（6）$\\text{CaSO}_4$；$\\text{CaCO}_3$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖南卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）逐字核对全部小问答案与解析一致。注：流程图左侧原图文字误印为“硫化铜精矿”，按题干正文应为硫化铅精矿（含 PbS）。（3）已验算：$c^2(\\text{OH}^-)=3.0\\times 10^{-12}$，对 $\\text{Cd}^{2+}$ 有 $Q_c = 3.0\\times 10^{-14} > 7.2\\times 10^{-15}$，且沉淀完全需 $c^2(\\text{OH}^-)\\ge 7.2\\times 10^{-10}$，故部分沉淀（选 b）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与物料循环',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '识别流程图中的闭环虚线（乙二胺与烯烃再生回流至胺浸），并在再生步骤清点进入沉淀的阴离子（$\\text{SO}_4^{2-}$、$\\text{CO}_3^{2-}$）。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '溶度积双阈值共沉判断',
          textbookModule: '选择性必修一',
          coreIdea: '由 $\\text{Zn}^{2+}$ 恰好沉淀完全求出此时 $c^2(\\text{OH}^-)$，同时与 $\\text{Cd(OH)}_2$ 的“开始沉淀阈值”和“沉淀完全阈值”比较。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀转化母题',
        },
        {
          name: '主族位置与氧化还原配平',
          textbookModule: '必修一 / 选择性必修二',
          coreIdea: 'Pb 与 C、Si、Ge、Sn 同属第 $\\text{IVA}$ 族；按化合价升降守恒配平加压氧化与甲烷高温还原方程式。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开元素周期律母题',
        },
      ],
      stitchingPoints: [
        '用“$Q_c > K_{\\text{sp}}$（已开始沉淀）”与“剩余浓度 $> 10^{-5}$（未沉淀完全）”双重不等式夹逼，避免只算一半误选 a 或 c。',
        '把“$\\text{CH}_4$ 气体还原”与“炭固体还原”并置对比，考察高纯金属冶炼中“过量气体产物易逸出分离 vs 过量固体杂质残留”的工程思维。',
      ],
      disguises: [
        '采用非传统的“烯烃和乙二胺水溶液”湿法胺浸体系，实际只考查配位原子（N）和闭环物质循环。',
        '第（6）问隐含了前一步引入的两种阴离子——硫酸根（来自胺浸溶出的 $\\text{PbSO}_4$）与碳酸根（来自沉铅通入的 $\\text{CO}_2$）。',
      ],
    },
    conditionTable: [
      {
        signal: '“加压氧化”投入空气、硫酸，产物为 $\\text{PbSO}_4$ 和单质 S',
        triggeredModel: '酸性氧化还原离子方程式配平',
        hiddenTrap: '把难溶物 $\\text{PbSO}_4$ 拆成离子，或漏掉左边 $\\text{SO}_4^{2-}$ 与 $\\text{H}^+$',
        firstAction: '$\\text{S}$ 升 2 价、$\\text{O}_2$ 降 4 价，先定 $\\text{PbS}:\\text{O}_2 = 2:1$，再补 $2\\text{SO}_4^{2-}$ 与 $4\\text{H}^+$',
      },
      {
        signal: '调 pH 使 $\\text{Zn}^{2+}$ 恰好沉淀完全，判 $\\text{Cd}^{2+}$ 状态',
        triggeredModel: '双阈值 $K_{\\text{sp}}$ 判定（开始沉淀 vs 完全沉淀）',
        hiddenTrap: '算出 $Q_c > K_{\\text{sp}}$ 就直接错选 a（沉淀完全）',
        firstAction: '算出 $c^2(\\text{OH}^-) = 3.0\\times 10^{-12}$，再求此时剩余 $c(\\text{Cd}^{2+}) = 2.4\\times 10^{-3} > 1.0\\times 10^{-5}$',
      },
      {
        signal: '$\\text{CH}_4$ 高温还原碱式碳酸铅 $\\text{Pb}_2(\\text{OH})_2\\text{CO}_3$',
        triggeredModel: '气体还原剂配平与纯度比较',
        hiddenTrap: '忘记把原分子中的 $\\text{CO}_3^{2-}$ 碳原子和 $\\text{CH}_4$ 的碳原子合并计算 $\\text{CO}_2$ 系数',
        firstAction: 'Pb 从 +2 降到 0（4 个 Pb 共得 $8\\text{e}^-$），$\\text{CH}_4$ 中 C 从 -4 升至 +4（失 $8\\text{e}^-$），定系数 $2:1$',
      },
      {
        signal: '“再生”加入 $\\text{Ca(OH)}_2$，输出“含钙粗产品”',
        triggeredModel: '阴离子溯源 + 微溶/难溶钙盐',
        hiddenTrap: '只想到 $\\text{CaCO}_3$，漏掉胺浸液中带过来的 $\\text{SO}_4^{2-}$',
        firstAction: '核对“沉铅”后溶液中同时含 $\\text{SO}_4^{2-}$ 和 $\\text{CO}_3^{2-}$，双写 $\\text{CaSO}_4$、$\\text{CaCO}_3$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '元素位置与加压氧化配平',
        scorePoint: '周期表位置 + 离子方程式 + 速率',
        derivation:
          'Pb 位于第六周期第 **$\\text{IVA}$** 族。\n加压氧化中 $\\text{S}^{-2} \\to \\text{S}^0$（升 2 价），$\\text{O}_2 \\to 2\\text{O}^{-2}$（降 4 价），定 $\\text{PbS}:\\text{O}_2=2:1$，配平得：\n$$2\\text{PbS} + \\text{O}_2 + 4\\text{H}^+ + 2\\text{SO}_4^{2-} = 2\\text{PbSO}_4 + 2\\text{S} + 2\\text{H}_2\\text{O}$$\n加压可**增大体系中氧气的压强（或浓度），从而加快反应速率**。',
      },
      {
        id: 's2',
        title: '用 $c^2(\\text{OH}^-)$ 双阈值夹逼 $\\text{Cd}^{2+}$ 沉淀状态',
        scorePoint: '溶度积计算与共沉分析',
        isDecisiveMove: true,
        motivation:
          '只比一次 $Q_c$ 和 $K_{\\text{sp}}$ 只能回答“有没有开始沉淀”，却回答不了“有没有沉淀完全”。最快的方法是直接用 $c^2(\\text{OH}^-)$ 这把尺子同时卡住起点和终点！',
        derivation:
          '$\\text{Zn}^{2+}$ 恰好沉淀完全时，$c(\\text{Zn}^{2+}) = 1.0 \\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$，则：\n$$c^2(\\text{OH}^-) = \\frac{3.0 \\times 10^{-17}}{1.0 \\times 10^{-5}} = 3.0 \\times 10^{-12}$$\n对于 $\\text{Cd}^{2+}$：$Q_c = 0.01 \\times 3.0 \\times 10^{-12} = 3.0 \\times 10^{-14} > 7.2 \\times 10^{-15}$，说明**已开始沉淀**；但若要完全沉淀，需 $c^2(\\text{OH}^-) \\ge \\frac{7.2 \\times 10^{-15}}{1.0 \\times 10^{-5}} = 7.2 \\times 10^{-10} > 3.0 \\times 10^{-12}$。故 $\\text{Cd}^{2+}$ 为**部分沉淀（b）**。',
      },
      {
        id: 's3',
        title: '配位辨析、高温还原与再生副产物溯源',
        scorePoint: '配合物 + 氧化还原 + 循环物质',
        derivation:
          '（4）乙二胺中 N 原子含孤电子对为配位原子（a 对）；通入酸性气体 $\\text{CO}_2$ 消耗碱性物质，溶液 pH 减小（b 错）；再生步骤释放出乙二胺与烯烃返回胺浸（c 对），故选 **ac**。\n（5）Pb（+2→0）与 $\\text{CH}_4$（C：-4→+4）按得失 $8\\text{e}^-$ 配得：\n$$2\\text{Pb}_2(\\text{OH})_2\\text{CO}_3 + \\text{CH}_4 \\xlongequal{\\text{高温}} 4\\text{Pb} + 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$$\n若改用炭，因**炭为固体，过量的炭容易混入生成的铅中，导致铅的纯度下降**。\n（6）沉铅后溶液同时含 $\\text{SO}_4^{2-}$ 与 $\\text{CO}_3^{2-}$（或 $\\text{HCO}_3^-$），加入 $\\text{Ca(OH)}_2$ 后生成 **$\\text{CaSO}_4$** 和 **$\\text{CaCO}_3$**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先盯住流程图里的虚线箭头：从“再生”指回“胺浸”的物质是谁？由此直接拿下（4）的 c 项。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '做（3）题时无需先开平方算 pH！直接保留 $c^2(\\text{OH}^-) = 3.0\\times 10^{-12}$ 代入 $\\text{Cd(OH)}_2$ 的溶度积公式比较更省时间。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '算出 $Q_c > K_{\\text{sp}}[\\text{Cd(OH)}_2]$ 后先别急着选 a！再算一次 $\\text{Cd}^{2+}$ 降到 $1.0\\times 10^{-5}$ 需要多大的 $c^2(\\text{OH}^-)$？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '配平（5）甲烷还原方程时，数清左边共有几个 C 原子（$2\\,\\text{Pb}_2(\\text{OH})_2\\text{CO}_3$ 有 2 个 + $\\text{CH}_4$ 有 1 个 = 3 个）。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：碳酸钙与硫酸钙的沉淀清点',
      statement:
        '某流程用氨水与 $\\text{CO}_2$ 沉淀含 $\\text{PbSO}_4$ 的浸出液得碱式碳酸铅，再往滤液中加熟石灰蒸氨回收氨气，并过滤回收含钙固渣。',
      oralRequirement:
        '只需口述：滤液中加入熟石灰后，固渣中最主要的两种含钙盐化学式是什么？',
      referenceApproach:
        '滤液中残留有来自浸出液的 $\\text{SO}_4^{2-}$ 以及通入 $\\text{CO}_2$ 引入的 $\\text{CO}_3^{2-}/\\text{HCO}_3^-$，加 $\\text{Ca(OH)}_2$ 后主要生成微溶的 $\\text{CaSO}_4$ 和难溶的 $\\text{CaCO}_3$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道提铅工艺题很工整！我们先攻下最核心的第（3）问：调 pH 让 $\\text{Zn}^{2+}$ 恰好沉淀完全时，此时的 $c^2(\\text{OH}^-)$ 是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '双阈值判断 Cd²⁺ 沉淀状态',
        prompt: '已知 $K_{\\text{sp}}[\\text{Zn(OH)}_2]=3.0\\times 10^{-17}$，$K_{\\text{sp}}[\\text{Cd(OH)}_2]=7.2\\times 10^{-15}$。算此时 $c^2(\\text{OH}^-)$ 并选出 $\\text{Cd}^{2+}$ 的沉淀状态（a/b/c）。',
        expectedKeywords: ['3.0', '10-12', 'b', '部分'],
        successFeedback: '非常精准！没停在第一步 $Q_c > K_{\\text{sp}}$，而是核对了完全沉淀的阈值。',
        diagnostics: {
          missed_condition: '回看已知③：离子浓度不超过 $1.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$ 才算沉淀完全。',
          wrong_model: '仅凭 $Q_c > K_{\\text{sp}}$ 只能说明已经开始沉淀，还需检查是否已经沉淀完全。',
          tool_conversion_stuck: '用 $c^2(\\text{OH}^-)=3.0\\times 10^{-17}/1.0\\times 10^{-5}=3.0\\times 10^{-12}$ 去算 $Q_c$ 和完全沉淀所需阈值。',
          calculation_slip: '核对指数：$-17 - (-5) = -12$；完全沉淀 $\\text{Cd}^{2+}$ 需 $7.2\\times 10^{-10} > 3.0\\times 10^{-12}$。',
        },
      },
      {
        id: 'c2',
        title: '配位辨析与 pH 变化判断',
        prompt: '第（4）问中 $[\\text{Pb(en)}_2]\\text{SO}_4$ 的配位原子是哪一个？“沉铅”通入 $\\text{CO}_2$ 后溶液 pH 怎么变？选出正确选项组合。',
        expectedKeywords: ['N', 'ac'],
        successFeedback: '稳！N 的孤电子对配位和通入酸性气体 pH 减小都抓准了。',
        diagnostics: {
          missed_condition: '读已知①：乙二胺（$\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$）是一种二元弱碱。',
          wrong_model: '向弱碱溶液中通入 $\\text{CO}_2$ 会消耗碱性微粒，溶液 pH 是减小而不是增大。',
          tool_conversion_stuck: '看流程图虚线箭头，再生得到的乙二胺和烯烃确实返回了胺浸步骤。',
          calculation_slip: '检查标号：a 和 c 正确，b 错误，应填 ac。',
        },
      },
      {
        id: 'c3',
        title: '高温还原与含钙副产物溯源',
        prompt: '写出 $\\text{CH}_4$ 高温还原碱式碳酸铅时 $\\text{CO}_2$ 的系数，并写出（6）“含钙粗产品”的两种主要成分化学式。',
        expectedKeywords: ['3', 'CaSO4', 'CaCO3'],
        successFeedback: '全部通关！配平守恒和阴离子溯源都非常到位。',
        diagnostics: {
          missed_condition: '回看“胺浸”和“沉铅”：前者带来 $\\text{SO}_4^{2-}$，后者通入 $\\text{CO}_2$ 带来 $\\text{CO}_3^{2-}$。',
          wrong_model: '炭代替甲烷导致纯度下降的核心原因是固体过量后难以从铅中分离。',
          tool_conversion_stuck: '左边 $2\\,\\text{Pb}_2(\\text{OH})_2\\text{CO}_3$ 含 2 个 C，加 1 个 $\\text{CH}_4$ 共 3 个 C，全部进 $\\text{CO}_2$。',
          calculation_slip: '题目要求写化学式：$\\text{CaSO}_4$ 和 $\\text{CaCO}_3$。',
        },
      },
    ],
    closingSummary: [
      '共沉判断不用急着开平方算 pH，直接用 $c^2(\\text{OH}^-)$ 一把尺子同时卡住“开始沉淀”与“沉淀完全”两个阈值。',
      '金属高纯冶炼选气体还原剂（$\\text{CH}_4$）而非固体炭，核心是防止过量固体还原剂残留拉低纯度。',
      '再生步“含钙粗产品”一定要向前清点全部可沉淀的阴离子（$\\text{SO}_4^{2-}$ 与 $\\text{CO}_3^{2-}$）。',
    ],
    variantQuestion:
      '如果“加压氧化”中将氧气改为过量 $\\text{Cl}_2$ 氧化，可能会在酸性溶液或沉淀中引入哪种新的阴离子干扰后续提纯？口述判断。',
  },
}
