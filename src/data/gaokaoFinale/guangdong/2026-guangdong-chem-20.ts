/**
 * @file src/data/gaokaoFinale/guangdong/2026-guangdong-chem-20.ts
 * @description 2026 年广东卷化学第 20 题（有机推断与合成 · 光催化羟基迁移与逆合成路线设计）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026GuangdongChem20: FinaleProblem = {
  id: '2026-guangdong-chem-20',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2026,
  paper: '广东卷',
  questionNumber: 20,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '光催化羟基迁移合成：炔烃水合互变、酚类异构计数与环己烷逆合成',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修二/三）',
  sourceDoc: '高考真题/2026/2026_化学_广东_扫描版含参考答案(网络收集版).pdf',
  sourcePages: '原卷第 4–5、8 页',
  stem: [
    '羟基广泛存在于天然产物与药物的分子中。从化合物 I 出发合成化合物 III。III 在化合物 IV 的辅助下，利用光催化实现羟基迁移，得目标产物 VII。合成路线如图 1 所示（部分条件及试剂略）。',
    '回答下列问题：',
    '（1）化合物 I 中苯环侧链上的官能团为 _______（写名称）。',
    '（2）反应 $\\text{I} + \\text{X} \\to \\text{II}$ 和 $\\text{II} + \\text{H}_2 \\to \\text{III}$ 的原子利用率均为 $100\\%$。',
    '① X 分子的空间构型为 _______。',
    '② II 的核磁共振氢谱中有 $5$ 组峰，则 II 的结构简式为 _______。',
    '（3）III 的同分异构体中，苯环上连有一个烷基且能与 $\\text{FeCl}_3$ 作用显色的共有 _______ 种。',
    '（4）下列说法正确的有 _______。',
    'A. 由 I 到 III 的转化中，存在 C 原子杂化方式的改变',
    'B. 由 I 到 V 的转化中，有加成反应和消去反应发生',
    'C. VII 与浓硫酸共热，可生成存在顺反异构体的产物',
    'D. 由 III 到 VII 的转化中，IV 可以循环利用',
    '（5）某兴趣小组拟设计以环己烷为原料，经四步反应合成化合物 IIIa（分子中不含手性碳原子）的路线。IIIa 可经上述羟基迁移路径合成化合物 VIIa（见图 2）。',
    '① IIIa 的结构简式为 _______。',
    '② 从 IIIa 出发，逐步逆推合成步骤：羟基腈 $\\Rightarrow$ _______ $\\Rightarrow$ 醇 $\\Rightarrow$ _______ $\\Rightarrow$ 环烷烃（填写有机物类别）。',
    '③ 合成 IIIa 的步骤中，第一步为取代反应，其化学方程式为 _______（注明反应条件）；第四步所需无机试剂为 _______。',
    '④ $1\\,\\text{mol}$ VIIa 可与 $2\\,\\text{mol}$ $\\text{H}_2$ 发生反应，其产物的结构简式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q20-synthesis.svg',
      alt: '2026 广东卷第 20 题光催化羟基迁移合成路线图',
      caption: '图 1：由化合物 I 经光催化羟基迁移合成 VII 的路线',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q20-viia.png',
      alt: '化合物 VIIa 结构简式',
      caption: '图 2：第（5）问化合物 VIIa（2-羟基环己烷甲腈）',
    },
  ],
  officialAnswer: [
    '（1）碳碳三键',
    '（2）① V 形；② 苯丙酮（$\\text{C}_6\\text{H}_5\\text{COCH}_2\\text{CH}_3$，见解析图）',
    '（3）$6$',
    '（4）ACD',
    '（5）① 1-羟基环己烷甲腈（环己酮氰醇，见解析图）',
    '② 酮；卤代烃',
    '③ 环己烷 $+\\;\\text{Cl}_2 \\xrightarrow{\\text{光照}}$ 一氯环己烷 $+\\;\\text{HCl}$（见解析图）；$\\text{HCN}$',
    '④ 2-(氨甲基)环己醇（见解析图）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q20-ans-ii.png',
      alt: '化合物 II 苯丙酮结构简式',
      caption: '解析图 1：第（2）② 化合物 II（苯丙酮）结构简式',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q20-ans-5.png',
      alt: '2026 广东卷第 20 题官方答案结构式汇总',
      caption: '解析图 2：第（5）①③④ 对应结构简式与化学方程式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 广东卷扫描版（第三方教辅《5·3》重排版，以省考试院官方评分细则为准）核验全部小问答案无误。注：（5）①中 IIIa 为环己酮与 $\\text{HCN}$ 加成产物，C1 同时连有两条相同环链（无手性碳）；④中 $-\\text{CN}$ 与 $2\\,\\text{mol}$ $\\text{H}_2$ 完全加成还原为 $-\\text{CH}_2\\text{NH}_2$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团性质与炔烃水合酮—烯醇互变',
          textbookModule: '选择性必修三',
          coreIdea: '原子利用率 100% 锁定 $\\text{X}=\\text{H}_2\\text{O}$；炔烃水合先得不稳定烯醇，立即互变为 5 组等效氢的苯丙酮（II）。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: 'VSEPR 空间构型与碳原子杂化',
          textbookModule: '选择性必修二',
          coreIdea: '$\\text{H}_2\\text{O}$ 中心 O 含 2 对孤电子对与 2 条 $\\sigma$ 键（V 形）；从炔烃到酮再到醇，侧链碳由 $\\text{sp} \\to \\text{sp}^2 \\to \\text{sp}^3$。',
          relatedRoute: '/gaokao-tool/model-vsepr-hybrid-3d',
          relatedRouteLabel: '打开 VSEPR 与杂化 3D 母题',
        },
        {
          name: '逆合成分析（环己烷四步制羟基腈）',
          textbookModule: '选择性必修三',
          coreIdea: '沿“目标羟基腈 → 酮 → 醇 → 卤代烃 → 环烷烃”逐级切断，再利用光催化羟基迁移机制反推无手性前体 IIIa。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
      ],
      stitchingPoints: [
        '用“两步原子利用率均为 $100\\%$”把 I→II→III 串起来，再借“5 组等效氢”排掉乙基上的不对称异构体，精准敲定苯丙酮。',
        '把新反应“V → VI 光催化 1,2-羟基迁移”直接迁移到环己烷体系：由 VIIa（邻位羟基腈）反向迁移一步推回无手性碳的 IIIa（同碳羟基腈）。',
      ],
      disguises: [
        '题目画出复杂吡啶羧酸辅助剂 IV（Py-COOH），其实它只是酯化—光催化迁移—水解后原样放出的循环工具，不干扰主碳骨架。',
        '同分异构体计数（6 种）易漏掉丙基的两种结构（正丙基与异丙基）。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{I} + \\text{X} \\to \\text{II}$ 与 $\\text{II} + \\text{H}_2 \\to \\text{III}$ 原子利用率均 100%',
        triggeredModel: '元素差量核算 + 烯醇互变',
        hiddenTrap: '只想到烯醇结构，忘记核对核磁共振氢谱是否只有 5 组峰',
        firstAction: '算 $\\text{III} - \\text{I} - \\text{H}_2 = \\text{H}_2\\text{O}$，锁定 $\\text{X}=\\text{H}_2\\text{O}$ 与 II 为苯丙酮',
      },
      {
        signal: 'III 同分异构体：苯环上连一个烷基 + 遇 $\\text{FeCl}_3$ 显色',
        triggeredModel: '酚羟基识别 + 烷基异构与位置异构计数',
        hiddenTrap: '只算了邻/间/对 3 种，忘记 $-\\text{C}_3\\text{H}_7$ 有正丙基和异丙基 2 种',
        firstAction: '按 $2(\\text{烷基}) \\times 3(\\text{邻间对}) = 6$ 种完整计数',
      },
      {
        signal: '由 VIIa 经“羟基迁移”反推 IIIa（不含手性碳原子）',
        triggeredModel: '仿照主线 V→VI 迁移位置 + 手性碳排除',
        hiddenTrap: '把羟基留在 2 号位导致分子仍含两个手性碳',
        firstAction: '将 $-\\text{OH}$ 从 2 号位迁回与 $-\\text{CN}$ 相同的 1 号位，得到对称的环己酮氰醇 IIIa',
      },
      {
        signal: '$1\\,\\text{mol}$ VIIa 与 $2\\,\\text{mol}$ $\\text{H}_2$ 反应',
        triggeredModel: '腈基完全加氢还原',
        hiddenTrap: '漏掉一个氢分子或误把环己烷上的羟基也还原',
        firstAction: '$-\\text{C}\\equiv\\text{N} + 2\\text{H}_2 \\to -\\text{CH}_2\\text{NH}_2$，保留 $-\\text{OH}$ 不变',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '官能团识别、X 构型与苯丙酮确定',
        scorePoint: '官能团 + VSEPR + 核磁氢谱',
        derivation:
          'I 苯环侧链为**碳碳三键**。因两步反应原子利用率均 100%，由原子差推得 **$\\text{X} = \\text{H}_2\\text{O}$**，中心氧原子价层电子对数为 $2 + \\frac{6-2}{2} = 4$（含 2 对孤电子对），空间构型为 **V 形**。\nI 与水加成先得不稳定烯醇，迅速互变为含 5 组等效氢的**苯丙酮（II）**（苯环 3 组 + $-\\text{CH}_2-$ 1 组 + $-\\text{CH}_3$ 1 组，见解析图 1）。',
      },
      {
        id: 's2',
        title: '酚类异构体计数与反应选项辨析',
        scorePoint: '同分异构体 + 反应类型与循环试剂',
        derivation:
          '能与 $\\text{FeCl}_3$ 显色说明含酚羟基（$-\\text{OH}$），另 1 个取代基为丙基（$-\\text{CH}_2\\text{CH}_2\\text{CH}_3$ 或 $-\\text{CH(CH}_3)_2$），各有邻、间、对 3 种位置，共 $2 \\times 3 = \\mathbf{6}$ 种。\n（4）I→III 侧链碳发生 $\\text{sp}\\to\\text{sp}^2\\to\\text{sp}^3$ 变化（A 对）；I→V 只有加成与酯化取代，无消去反应（B 错）；VII 与浓硫酸共热消去可生成 1-苯基丙烯，存在顺反异构（C 对）；IV 先酯化消耗后水解再生，可循环利用（D 对），故选 **ACD**。',
      },
      {
        id: 's3',
        title: '逆迁移推 IIIa 与四步逆合成路线',
        scorePoint: '信息迁移 + 逆合成设计',
        isDecisiveMove: true,
        motivation:
          '题目给的“羟基迁移”主线是把羟基从左边碳搬到右边邻碳（1,2-迁移）。把这套动作倒过来用在 VIIa 上，羟基刚好挪到连着 $-\\text{CN}$ 的那个碳上——环上两条路径完全对称，手性碳瞬间清零！',
        derivation:
          '① 将 VIIa 的 $-\\text{OH}$ 迁回与 $-\\text{CN}$ 同碳的位置，得 **1-羟基环己烷甲腈（IIIa）**（见解析图 2）。\n② 逆合成顺序：羟基腈 $\\Rightarrow$ **酮**（环己酮）$\\Rightarrow$ 醇（环己醇）$\\Rightarrow$ **卤代烃**（一氯环己烷）$\\Rightarrow$ 环烷烃（环己烷）。\n③ 第一步为光照取代：环己烷 $+\\;\\text{Cl}_2 \\xrightarrow{\\text{光照}}$ 一氯环己烷 $+\\;\\text{HCl}$；第四步为环己酮与 **$\\text{HCN}$** 发生加成反应。\n④ $-\\text{CN}$ 与 $2\\,\\text{mol}$ $\\text{H}_2$ 加成还原为 $-\\text{CH}_2\\text{NH}_2$，得 **2-(氨甲基)环己醇**（见解析图 2）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '看 I（炔烃）→ II → III（醇）的化学式变化：两步原子利用率都是 100%，只多进去了 $\\text{H}_2$ 和什么常见小分子？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '数 III 的酚类同分异构体时，先想清楚“一个丙基”有几种碳链结构，再乘上苯环二取代的位置数。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '照抄主线 V→VI 的“邻位羟基搬家”规律：把 VIIa 的 $-\\text{OH}$ 搬到和 $-\\text{CN}$ 同一个碳上，是不是立刻变成零手性碳的对称分子了？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（4）B 选项：I 到 V 经历了炔烃水合、酮加氢、醇酯化，哪一步有消去反应？都没有！',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：丙酮合成 2-羟基-2-甲基丙腈',
      statement:
        '以 2-溴丙烷为原料，设计经三步转化为无手性碳的羟基腈（$(\\text{CH}_3)_2\\text{C(OH)CN}$）的合成类别路线。',
      oralRequirement:
        '只需口述：三步对应的反应类型与每步有机产物类别。',
      referenceApproach:
        '2-溴丙烷（卤代烃）经水解取代得 2-丙醇（醇），再催化氧化得丙酮（酮），最后与 $\\text{HCN}$ 加成得 2-羟基-2-甲基丙腈（羟基腈）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道光催化羟基迁移题非常清爽！先做个差量判断：反应 I+X→II 和 II+H₂→III 原子利用率都是 100%，X 是什么分子？它是什么空间构型？',
    checkpoints: [
      {
        id: 'c1',
        title: '锁定 X 构型与化合物 II 结构',
        prompt: '写出 X 的空间构型，并说明 II 分子含 5 组等效氢时应为什么化合物（提示：炔烃水合互变）。',
        expectedKeywords: ['V', '苯丙酮', '酮'],
        successFeedback: '反应很快！抓住了炔烃水合经烯醇互变为酮的关键规律。',
        diagnostics: {
          missed_condition: '回看第（2）②的提示：II 的核磁共振氢谱中有 **5 组峰**。',
          wrong_model: '水分子氧原子有 2 对孤电子对，不能答成直线形，应为 V 形。',
          tool_conversion_stuck: 'III 比 I 多了 $\\text{H}_2\\text{O}$ 和 $\\text{H}_2$，去掉 $\\text{H}_2$ 后 X 就是 $\\text{H}_2\\text{O}$。',
          calculation_slip: '数一数苯丙酮的等效氢：苯环 3 组 + 亚甲基 1 组 + 甲基 1 组 = 5 组。',
        },
      },
      {
        id: 'c2',
        title: '异构体计数与反应选项判断',
        prompt: 'III 的同分异构体中苯环连一个烷基且遇 $\\text{FeCl}_3$ 显色的有几种？第（4）问正确的选项组合是什么？',
        expectedKeywords: ['6', 'ACD'],
        successFeedback: '一击命中！正/异丙基没漏，消去干扰项 B 也识破了。',
        diagnostics: {
          missed_condition: '检查题目要求：苯环上连的是“一个烷基”，也就是 $-\\text{C}_3\\text{H}_7$（有两种异构）。',
          wrong_model: 'I → V 是炔烃加成、加氢、酯化取代，并没有发生消去反应，所以排除 B。',
          tool_conversion_stuck: '2 种丙基 ×（邻、间、对）3 种位置 = 多少种？',
          calculation_slip: '别漏掉 VII 消去生成的 1-苯基丙烯有顺反异构（C 对），IV 再生循环（D 对）。',
        },
      },
      {
        id: 'c3',
        title: '逆推四步合成路线与加氢试剂',
        prompt: '把逆合成链填完整：羟基腈 $\\Rightarrow$ （？）$\\Rightarrow$ 醇 $\\Rightarrow$ （？）$\\Rightarrow$ 环烷烃；第四步与酮加成的无机试剂是什么？',
        expectedKeywords: ['酮', '卤代烃', 'HCN'],
        successFeedback: '全部通关！你已经把“光催化迁移”变成自己的逆合成武器了。',
        diagnostics: {
          missed_condition: '题目要求填写的是“有机物类别”，例如醇、酮、卤代烃。',
          wrong_model: '想引入 $-\\text{CN}$ 和 $-\\text{OH}$ 到同一个碳上，需要靠酮羰基与 $\\text{HCN}$ 加成。',
          tool_conversion_stuck: '从环己烷出发只能先光照氯代成卤代烃，再水解成醇、氧化成酮。',
          calculation_slip: '第四步无机试剂直接填化学式 $\\text{HCN}$ 即可。',
        },
      },
    ],
    closingSummary: [
      '原子利用率 100% 是最快锁定小分子 X（$\\text{H}_2\\text{O}$）的工具，再结合 5 组等效氢即可排除烯醇定下苯丙酮。',
      '遇 $\\text{FeCl}_3$ 显色的酚类异构体计数，一定要把丙基拆成正丙基与异丙基两套再乘邻间对。',
      '陌生有机迁移题的通用绝招就是“原样倒推”：把 $-\\text{OH}$ 迁回同碳就得到了无手性前体环己酮氰醇。',
    ],
    variantQuestion:
      '如果把第（5）④中 $\\text{H}_2$ 的用量严格限制在 $1\\,\\text{mol}$，$-\\text{CN}$ 会先半还原成什么中间官能团？先口述判断思路。',
  },
}
