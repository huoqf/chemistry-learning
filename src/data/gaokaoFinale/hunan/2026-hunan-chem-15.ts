/**
 * @file src/data/gaokaoFinale/hunan/2026-hunan-chem-15.ts
 * @description 2026 年湖南卷化学第 15 题（综合实验与结构 · 氨硼烷制备、量气误差分析与晶胞）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HunanChem15: FinaleProblem = {
  id: '2026-hunan-chem-15',
  subject: 'chemistry',
  province: 'hunan',
  provinceLabel: '湖南卷',
  year: 2026,
  paper: '湖南卷',
  questionNumber: 15,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '氨硼烷制备与表征：无水无氧操作、量气误差分析与晶胞均摊',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与结构',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修二）',
  sourceDoc: '高考真题/2026/2026年高考化学试卷（湖南卷）（解析卷）.docx',
  sourcePages: '原卷第 13–16 页',
  stem: [
    '氨硼烷（$\\text{NH}_3\\text{BH}_3$）是一种潜在的固体储氢材料，常温下稳定。实验室以 $\\text{NH}_3$ 和 $\\text{B}_2\\text{H}_6$ 为原料制备 $\\text{NH}_3\\text{BH}_3$，实验步骤：',
    '① 按图Ⅰ组装好仪器，_______。',
    '② 通入 $\\text{N}_2$，排尽图Ⅰ装置中的空气。',
    '③ 先通入 $\\text{N}_2$ 和 $\\text{NH}_3$ 的混合气，再缓慢通入 $\\text{N}_2$ 和 $\\text{B}_2\\text{H}_6$ 的混合气，反应过程中保持 $\\text{NH}_3$ 过量，控制温度，得到粗产品。',
    '④ 纯化，得 $\\text{NH}_3\\text{BH}_3$。',
    '已知：① 电负性：$\\text{N} > \\text{H} > \\text{B}$。',
    '② $\\text{B}_2\\text{H}_6$ 是一种强还原性的有毒气体，遇水剧烈反应，在空气中可自燃。',
    '回答下列问题：',
    '（1）图Ⅰ中仪器 M 的名称是 _______。',
    '（2）补全实验步骤①：_______。',
    '（3）实验室制得的 $\\text{NH}_3$ 中含有水，下列试剂中可用于干燥 $\\text{NH}_3$ 的是 _______（填标号）。',
    'a. 浓硫酸    b. 碱石灰    c. $\\text{P}_2\\text{O}_5$',
    '（4）实验过程中，$\\text{NH}_3$ 保持过量的原因是 _______。',
    '（5）粗产品中可能有 $\\text{B}_2\\text{H}_6\\cdot 2\\text{NH}_3$（结构见图 2），则 $\\text{B}_2\\text{H}_6\\cdot 2\\text{NH}_3$ 中含有的化学键的类型有 _______（填标号）。',
    'a. 离子键    b. 共价键    c. 氢键',
    '（6）在酸性条件下，$\\text{NH}_3\\text{BH}_3$ 与水反应生成 $\\text{H}_3\\text{BO}_3$ 和 $\\text{H}_2$ 并放热，该反应的离子方程式为 _______。利用图Ⅱ装置测定 $\\text{H}_2$ 的体积，反应结束后，下列操作会导致所测 $\\text{H}_2$ 体积偏大的是 _______（填标号）。',
    'a. 读数时，气体未冷却至室温    b. 读数时，水准管液面高于量气管液面    c. 计算时，未减去注入硫酸的体积',
    '（7）$\\text{NH}_3\\text{BH}_3$ 的晶胞如图 3 所示，则一个晶胞中含有 _______ 个氢原子。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hunan/2026/q15-apparatus.png',
      alt: '2026 湖南卷第 15 题图Ⅰ制备装置与图Ⅱ量气装置',
      caption: '图 1：氨硼烷制备装置（图Ⅰ）与酸性水解测氢量气装置（图Ⅱ）',
    },
    {
      src: 'gaokao-papers/hunan/2026/q15-b2h6-2nh3.svg',
      alt: 'B2H6·2NH3 的阴阳离子结构式',
      caption: '图 2：副产物 B₂H₆·2NH₃ 的离子结构式',
    },
    {
      src: 'gaokao-papers/hunan/2026/q15-crystal.png',
      alt: '氨硼烷晶胞结构图',
      caption: '图 3：NH₃BH₃ 的晶胞结构示意图',
    },
  ],
  officialAnswer: [
    '（1）三颈烧瓶（或三颈瓶）',
    '（2）检查装置的气密性',
    '（3）b',
    '（4）提高 $\\text{B}_2\\text{H}_6$ 的转化率，且防止有毒的 $\\text{B}_2\\text{H}_6$ 逸出污染环境',
    '（5）ab',
    '（6）① $\\text{NH}_3\\text{BH}_3 + 3\\text{H}_2\\text{O} + \\text{H}^+ = \\text{NH}_4^+ + \\text{H}_3\\text{BO}_3 + 3\\text{H}_2\\uparrow$；② ac',
    '（7）12',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖南卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）逐字核对全部小问答案与解析一致无误；（6）①左右原子与电荷（+1 = +1）守恒，②量气误差中未减去注入硫酸体积会多计排出的气体体积，故偏大（选 ac）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体制备—干燥—量气误差链路',
          textbookModule: '必修一',
          coreIdea: '气体实验组装后首要动作是检查气密性；碱性气体 $\\text{NH}_3$ 用碱性干燥剂碱石灰；量气须冷却至室温、调平液面并扣除注入液体体积。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体实验链路母题',
        },
        {
          name: '电负性与化学键类型辨析',
          textbookModule: '选择性必修二',
          coreIdea: '氢键属于分子间作用力而不属于化学键；由 $\\text{N}>\\text{H}>\\text{B}$ 判断 $\\text{B}-\\text{H}$ 中氢显 $-1$ 价、$\\text{N}-\\text{H}$ 中氢显 $+1$ 价。',
          relatedRoute: '/gaokao-tool/model-structure-property-chain',
          relatedRouteLabel: '打开构—性因果链母题',
        },
        {
          name: '晶胞均摊法计数',
          textbookModule: '选择性必修二',
          coreIdea: '将整个 $\\text{NH}_3\\text{BH}_3$ 分子视作晶胞结构单元，先算单元总数（顶点 $8\\times\\frac{1}{8}$ + 体心 $1$），再乘单个分子含 H 原子数 $6$。',
          relatedRoute: '/gaokao-tool/model-crystal-3d-split',
          relatedRouteLabel: '打开 3D 晶胞拆分母题',
        },
      ],
      stitchingPoints: [
        '用“$\\text{B}_2\\text{H}_6$ 剧毒、遇水剧烈反应、空气中自燃”三条性质串联了气密性检查、$\\text{N}_2$ 排空、碱石灰干燥、$\\text{NH}_3$ 过量四道实验关。',
        '由电负性 $\\text{N}>\\text{H}>\\text{B}$ 揭示 $\\text{B}-\\text{H}$ 负氢与水中正氢归中放 $\\text{H}_2$，自然过渡到图Ⅱ量气误差与晶胞计数。',
      ],
      disguises: [
        '以新型固体储氢材料“氨硼烷”与陌生有毒气体 $\\text{B}_2\\text{H}_6$ 包装经典气密性、干燥剂与量气管误差题。',
        '图 2 中画出带有多个 $\\text{N}-\\text{H}$ 的复杂离子对，诱导学生错把“氢键”当成化学键选进（5）。',
      ],
    },
    conditionTable: [
      {
        signal: '涉及气体通入与反应，步骤①：按图Ⅰ组装好仪器，____',
        triggeredModel: '气体实验基本流程',
        hiddenTrap: '漏答或误写成“加入药品”',
        firstAction: '固定顺序：组装仪器 → 检查装置的气密性 → 加药品/通 $\\text{N}_2$',
      },
      {
        signal: '$\\text{B}_2\\text{H}_6$ 有毒、遇水剧烈反应、在空气中可自燃；$\\text{NH}_3$ 过量',
        triggeredModel: '过量试剂的双重目的（转化率 + 环保安全）',
        hiddenTrap: '只答“提高 $\\text{B}_2\\text{H}_6$ 转化率”，漏答防止有毒气体逸出污染环境',
        firstAction: '从“促进反应完全（提转化率）”和“吸收消耗毒气（防污染）”两方面作答',
      },
      {
        signal: '问 $\\text{B}_2\\text{H}_6\\cdot 2\\text{NH}_3$ 含有的“化学键”类型，选项含氢键',
        triggeredModel: '化学键 vs 分子间作用力',
        hiddenTrap: '看到 $\\text{N}-\\text{H}$ 误选 c（氢键）',
        firstAction: '划掉氢键（分子间作用力不是化学键），保留离子键与共价键（ab）',
      },
      {
        signal: '图Ⅱ量气：未冷却、水准管高于量气管、未减注入硫酸体积',
        triggeredModel: '量气管误差三要素（温度、压强、排液体积）',
        hiddenTrap: '漏选 c（忽略注入液体也会挤出等体积气体）',
        firstAction: '逐项判读：a 热胀偏大；b 受压偏小；c 多算硫酸体积偏大',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '实验基础：仪器、气密性、干燥与过量目的',
        scorePoint: '实验装置与操作规范',
        derivation:
          '图Ⅰ中 M 为**三颈烧瓶（或三颈瓶）**；气体实验组装好仪器后必须先**检查装置的气密性**。\n$\\text{NH}_3$ 为碱性气体，浓硫酸和 $\\text{P}_2\\text{O}_5$ 均会与 $\\text{NH}_3$ 反应，故选 **b（碱石灰）**。\n保持 $\\text{NH}_3$ 过量一方面可**提高 $\\text{B}_2\\text{H}_6$ 的转化率**，另一方面可**防止有毒的 $\\text{B}_2\\text{H}_6$ 逸出污染环境**。',
      },
      {
        id: 's2',
        title: '化学键辨析与酸性水解归中配平',
        scorePoint: '化学键 + 氧化还原离子方程式',
        isDecisiveMove: true,
        motivation:
          '题目给出的电负性顺序 $\\text{N}>\\text{H}>\\text{B}$ 不是摆设：它告诉我们 $\\text{B}-\\text{H}$ 里的 H 显 $-1$ 价，遇水/酸中 $+1$ 价的 H 正好发生归中反应生成 $3\\,\\text{H}_2\\uparrow$，N 则在酸性条件下结合 $\\text{H}^+$ 变成 $\\text{NH}_4^+$。',
        derivation:
          '$\\text{B}_2\\text{H}_6\\cdot 2\\text{NH}_3$ 由阴阳离子构成，含**离子键（a）**；离子内部 $\\text{B}-\\text{H}$、$\\text{N}-\\text{H}$ 与配位键 $\\text{B}-\\text{N}$ 均为**共价键（b）**；氢键不是化学键，故选 **ab**。\n酸性水解离子方程式：\n$$\\text{NH}_3\\text{BH}_3 + 3\\text{H}_2\\text{O} + \\text{H}^+ = \\text{NH}_4^+ + \\text{H}_3\\text{BO}_3 + 3\\text{H}_2\\uparrow$$',
      },
      {
        id: 's3',
        title: '量气误差三连判与晶胞 H 原子均摊',
        scorePoint: '误差分析 + 晶胞计算',
        isDecisiveMove: true,
        motivation:
          '量气管测体积误差最容易漏掉“注射器推进去的液体也会占据烧瓶空间”。每次注入稀硫酸相当于把等体积体系内气体挤进量气管，如果不减去这部分体积，算出来的 $\\text{H}_2$ 体积必然虚高。',
        derivation:
          '误差判定：a 未冷却气体受热膨胀 → **偏大**；b 水准管液面高于量气管 → 管内压强大于大气压、气体被压缩 → **偏小**；c 未减去注入硫酸体积 → 多算气体体积 → **偏大**，故选 **ac**。\n晶胞计数：$\\text{NH}_3\\text{BH}_3$ 位于 $8$ 个顶点和 $1$ 个体心，一个晶胞含分子数 $8 \\times \\frac{1}{8} + 1 = 2$；每个分子含 $6$ 个 H 原子，故总氢原子数为 $2 \\times 6 = \\mathbf{12}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看已知②中 $\\text{B}_2\\text{H}_6$ 的两条关键词：“有毒”“自燃”。这直接提示了步骤①要做什么、步骤③为什么保持 $\\text{NH}_3$ 过量。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '看到“含有的化学键类型”这几个字，先问自己：氢键算化学键吗？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '分析图Ⅱ量气误差 c 项时，拿一支注射器往密闭瓶里推入 $5\\,\\text{mL}$ 水，就算不反应，量气管液面会动吗？由此判断未减体积是偏大还是偏小。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '数晶胞氢原子时别一个一个孤立地数白球！把每个 $\\text{NH}_3\\text{BH}_3$ 打包成一个整体分子，算完晶胞有几个分子再乘 6。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：注射器排液体积修正',
      statement:
        '用图Ⅱ量气装置测定一定量 $\\text{Mg}$ 与过量稀硫酸反应生成的 $\\text{H}_2$ 体积，注入 $10\\,\\text{mL}$ 稀硫酸后量气管读数变化为 $56\\,\\text{mL}$（已冷却并调平液面）。',
      oralRequirement:
        '只需口述：真实生成 $\\text{H}_2$ 的体积是多少？如果读数时水准管液面低于量气管液面，读数会偏大还是偏小？',
      referenceApproach:
        '真实体积为 $56 - 10 = 46\\,\\text{mL}$；若水准管液面低于量气管液面，管内气体压强小于外界大气压，气体膨胀导致读数偏大。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先过一遍实验安全基本功：图Ⅰ里仪器 M 叫什么？组装完装置第一步做什么？干燥 $\\text{NH}_3$ 选哪一种试剂？',
    checkpoints: [
      {
        id: 'c1',
        title: '基础操作与干燥剂选择',
        prompt: '请写出仪器 M 名称、步骤①所缺操作，以及能干燥 $\\text{NH}_3$ 的试剂标号（a 浓硫酸 / b 碱石灰 / c $\\text{P}_2\\text{O}_5$）。',
        expectedKeywords: ['三颈', '气密性', 'b'],
        successFeedback: '非常扎实！仪器识别、先检气密性和碱性干燥剂一次全对。',
        diagnostics: {
          missed_condition: '注意题目制备与通入的都是气体，组装完毕还没加药品时第一步必须做什么？',
          wrong_model: '浓硫酸和 $\\text{P}_2\\text{O}_5$ 都呈酸性，会直接和碱性气体 $\\text{NH}_3$ 反应。',
          tool_conversion_stuck: '按口诀“碱气碱干”直接从三个选项里挑碱性干燥剂碱石灰。',
          calculation_slip: '检查三颈烧瓶的“颈”字别写错，干燥剂填空要求填标号 b。',
        },
      },
      {
        id: 'c2',
        title: '化学键辨析与量气误差',
        prompt: '$\\text{B}_2\\text{H}_6\\cdot 2\\text{NH}_3$ 含哪些化学键（选标号）？图Ⅱ测氢体积时，哪几项操作会让测量值**偏大**？',
        expectedKeywords: ['ab', 'ac'],
        successFeedback: '避坑成功！既没把氢键当化学键，也没漏掉注入硫酸占体积这个经典陷阱。',
        diagnostics: {
          missed_condition: '审清（5）问的是“化学键类型”，氢键只是分子间作用力；再仔细读（6）c 项的动作。',
          wrong_model: '水准管液面高于量气管时，管内压强偏大、气体被压小，所以 b 是偏小。',
          tool_conversion_stuck: '往密闭烧瓶注入稀硫酸会挤出等体积气体进入量气管，不减去它会让体积虚高。',
          calculation_slip: '核对两道多选：第一空选 ab，第二空选 ac。',
        },
      },
      {
        id: 'c3',
        title: '水解离子方程与晶胞 H 数',
        prompt: '写出酸性水解的离子方程式（提示：B 变 $\\text{H}_3\\text{BO}_3$），并用均摊法算出图 3 一个晶胞里有几个氢原子？',
        expectedKeywords: ['NH4+', 'H3BO3', '3H2', '12'],
        successFeedback: '全部通关！整道实验与结构融合题的得分点你都稳稳拿下了。',
        diagnostics: {
          missed_condition: '注意是“酸性条件”，N 原子结合 $\\text{H}^+$ 生成 $\\text{NH}_4^+$ 而非游离 $\\text{NH}_3$。',
          wrong_model: '晶胞中不是单独散落的原子，而是 8 个顶点 + 1 个体心的完整 $\\text{NH}_3\\text{BH}_3$ 分子。',
          tool_conversion_stuck: '先算分子总数 $8\\times\\frac{1}{8}+1=2$，再乘每个分子含 6 个 H 原子。',
          calculation_slip: '复核电荷守恒：左边 1 个 $\\text{H}^+$，右边 1 个 $\\text{NH}_4^+$；再算 $2 \\times 6 = 12$。',
        },
      },
    ],
    closingSummary: [
      '遇到剧毒、自燃气体实验，“气密性检查”和“过量试剂兼顾转化率与环保”几乎是必得分模板。',
      '量气管误差分析要查齐三要素：温度热胀冷缩、两侧液面差压强、注入液体自身占用的体积。',
      '分子晶胞先打包成完整分子用均摊法求个数（$8\\times\\frac{1}{8}+1=2$），再乘单分子原子数最不易数错。',
    ],
    variantQuestion:
      '如果将实验（6）中的稀硫酸改为纯水（已知反应极慢），同样反应结束后读数，还会涉及“未减去注入酸体积”这个误差来源吗？口述说明。',
  },
}
