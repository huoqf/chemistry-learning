/**
 * @file src/data/gaokaoFinale/guangdong/2025-guangdong-chem-20.ts
 * @description 2025 年广东卷化学第 20 题（有机推断与合成 · 光-酶协同三组分反应与共轭二烯 1,4-加成迁移）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025GuangdongChem20: FinaleProblem = {
  id: '2025-guangdong-chem-20',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2025,
  paper: '广东卷',
  questionNumber: 20,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '光-酶协同三组分有机合成：sp² 计数、NMR 监测与共轭二烯 1,4-加成',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修二/三）',
  sourceDoc: '高考真题/广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
  sourcePages: '原卷第 24–28 页',
  stem: [
    '我国科学家最近在光-酶催化合成中获得重大突破，光-酶协同可实现基于三组分反应的有机合成，其中的一个反应如图 1 所示（反应条件略：$\\text{Ph}-$ 代表苯基 $\\text{C}_6\\text{H}_5-$）。',
    '（1）化合物 1a 中含氧官能团的名称为 _______。',
    '（2）① 化合物 2a 的分子式为 _______。',
    '② 2a 可与 $\\text{H}_2\\text{O}$ 发生加成反应生成化合物 $\\mathrm{I}$。在 $\\mathrm{I}$ 的同分异构体中，同时含有苯环和醇羟基结构的共 _______ 种（含化合物 $\\mathrm{I}$）。',
    '（3）下列说法正确的有 _______（填标号）。',
    'A. 在 1a、2a 和 3a 生成 4a 的过程中，有 $\\pi$ 键断裂与 $\\sigma$ 键形成',
    'B. 在 4a 分子中，存在手性碳原子，并有 $20$ 个碳原子采取 $\\text{sp}^2$ 杂化',
    'C. 在 5a 分子中，有大 $\\pi$ 键，可存在分子内氢键，但不存在手性碳原子',
    'D. 化合物 5a 是苯酚的同系物，且可发生原子利用率为 $100\\%$ 的还原反应',
    '（4）一定条件下，$\\text{Br}_2$ 与丙酮（$\\text{CH}_3\\text{COCH}_3$）发生反应，溴取代丙酮中的 $\\alpha$-H，生成化合物 3a。若用核磁共振氢谱监测该取代反应，则可推测：与丙酮相比，产物 3a 的氢谱图中 _______。',
    '（5）已知：羧酸在一定条件下，可发生类似于丙酮的 $\\alpha$-H 取代反应。根据上述信息，分三步合成化合物 $\\mathrm{II}$（见图 2）。',
    '① 第一步，引入溴：其反应的化学方程式为 _______。',
    '② 第二步，进行 _______（填具体反应类型）：其反应的化学方程式为 _______（注明反应条件）。',
    '③ 第三步，合成 $\\mathrm{II}$：②中得到的含溴有机物与 1a、2a 反应。',
    '（6）参考上述三组分反应，直接合成化合物 $\\mathrm{III}$（见图 3），需要以 1a、_______（填结构简式）和 3a 为反应物。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q20-reaction.png',
      alt: '2025 广东卷第 20 题光-酶协同三组分反应方程式',
      caption: '图 1：1a + 2a + 3a 协同合成主产物 4a 与副产物 5a',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q20-struct-ii.png',
      alt: '2025 广东卷第 20 题目标化合物 Ⅱ 结构简式',
      caption: '图 2：第（5）问目标合成产物 Ⅱ 的结构简式',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q20-struct-iii.png',
      alt: '2025 广东卷第 20 题目标化合物 Ⅲ 结构简式',
      caption: '图 3：第（6）问目标合成产物 Ⅲ 的结构简式',
    },
  ],
  officialAnswer: [
    '（1）醛基',
    '（2）① $\\text{C}_8\\text{H}_8$　② $5$',
    '（3）AB',
    '（4）丙酮的单一信号峰消失，出现 **2 组**新信号峰，**峰面积之比为 $3:2$**，且化学位移较丙酮有所偏移（向低场移动）',
    '（5）① $\\text{CH}_3\\text{COOH} + \\text{Br}_2 \\xrightarrow{\\text{一定条件}} \\text{CH}_2\\text{BrCOOH} + \\text{HBr}$　② 酯化反应；$\\text{CH}_2\\text{BrCOOH} + \\text{CH}_3\\text{OH} \\xrightleftharpoons[\\Delta]{\\text{浓硫酸}} \\text{CH}_2\\text{BrCOOCH}_3 + \\text{H}_2\\text{O}$',
    '（6）$\\text{CH}_2=\\text{C(CH}_3)\\text{C(CH}_3)=\\text{CH}_2$（2,3-二甲基-1,3-丁二烯，键线式见解析图）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q20-ans-diene.png',
      alt: '2,3-二甲基-1,3-丁二烯键线式',
      caption: '解析图 1：第（6）问所需共轭二烯烃反应物的键线式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 广东卷解析卷与高清原图逐项核验：（2）② 含苯环与醇羟基的 $\\text{C}_8\\text{H}_{10}\\text{O}$ 异构体共 5 种（苯乙醇 2 种 + 邻/间/对甲基苯甲醇 3 种，题目明确“含化合物Ⅰ”）；（3）B 项 4a 含 3 个苯环（$3\\times 6=18$ 个 $\\text{sp}^2$ 碳）和 2 个酮羰基（$2$ 个 $\\text{sp}^2$ 碳），总计 $20$ 个；（6）断键对比 4a 与 Ⅲ，中间片段为 2,3-二甲基-1,3-丁二烯经 1,4-加成迁移拼接而成。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团识别、分子式与同分异构计数',
          textbookModule: '选择性必修三',
          coreIdea: '识别醛基并熟练枚举含苯环和醇羟基的 $\\text{C}_8\\text{H}_{10}\\text{O}$ 异构体（支链为乙基或两个甲基）。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '杂化轨道计数、手性碳与氢谱分析',
          textbookModule: '选择性必修二 / 选择性必修三',
          coreIdea: '数清所有苯环与羰基上的 $\\text{sp}^2$ 杂化碳原子；通过等效氢种类数、峰面积比与吸电子位移判断核磁共振氢谱变化。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '逆合成断键与共轭二烯 1,4-加成迁移',
          textbookModule: '选择性必修三',
          coreIdea: '将 4a 的三组分拼接规则当成模板，直接“切开”目标产物 Ⅱ 与 Ⅲ，秒定缺失的溴代酯和共轭二烯原料。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
      ],
      stitchingPoints: [
        '整道题用“1a + 2a + 3a → 4a”作唯一模板，分别在（5）替换 3a（换成 $\\text{BrCH}_2\\text{COOCH}_3$）和在（6）替换 2a（换成共轭二烯），考查极致的信息迁移与模块化断键。',
        '（4）问把有机反应与核磁共振氢谱监测结合，要求精准表述“旧峰消失、新峰个数与面积比、位置偏移”。',
      ],
      disguises: [
        '用“光-酶协同三组分催化”这种前沿科研标题包裹高中最核心的同分异构、杂化计数与逆合成断键。',
        '（3）D 项前半句“原子利用率 100% 的还原反应”正确，后半句却埋了个“是苯酚的同系物”假结论。',
      ],
    },
    conditionTable: [
      {
        signal: '2a（苯乙烯）加 $\\text{H}_2\\text{O}$ 得Ⅰ，含苯环和**醇羟基**的异构体（含Ⅰ）',
        triggeredModel: '芳香醇类同分异构枚举',
        hiddenTrap: '把酚羟基（如邻乙基苯酚）也算进来，或者漏算 1-苯乙醇',
        firstAction: '限定羟基必须连在饱和碳上：单取代（2 种：1-/2-苯乙醇）+ 二取代（邻/间/对甲基苯甲醇 3 种）= 5 种',
      },
      {
        signal: '4a 含 3 个苯环（$\\text{Ph}$ 算 1 个）、2 个酮羰基，问 $\\text{sp}^2$ 碳原子数',
        triggeredModel: '碳原子杂化类型计数',
        hiddenTrap: '漏算隐藏在缩写 `Ph-` 里的 6 个苯环碳',
        firstAction: '把所有 `Ph-` 展开：3 个苯环 $3\\times 6=18$ 个 + 2 个酮羰基 $2$ 个 = $20$ 个',
      },
      {
        signal: '丙酮（$\\text{CH}_3\\text{COCH}_3$）溴代生成 3a（$\\text{CH}_3\\text{COCH}_2\\text{Br}$）',
        triggeredModel: '核磁共振氢谱监测反应进度',
        hiddenTrap: '漏答“单一信号峰消失”或只答“两组峰”漏写“$3:2$”',
        firstAction: '写全三要素：① 丙酮单峰消失；② 出现 2 组新峰且面积比 $3:2$；③ 峰位受 Br 吸电子影响偏移',
      },
      {
        signal: '对比 4a 与 Ⅲ：中间从 2 个饱和碳变成 4 个碳且中央多了一条双键',
        triggeredModel: '共轭二烯 1,4-加成逆合成',
        hiddenTrap: '误把 2,3-二甲基-1,3-丁二烯画成单烯烃',
        firstAction: '按 1a 片段、3a 片段切开 Ⅲ，对剩下的 4 碳（含 2 甲基）骨架还原成 1,4-加成前的共轭二烯',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '官能团、分子式、5 种芳香醇与 AB 选项辨析',
        scorePoint: '基础概念 + 异构体 + 杂化与手性',
        derivation:
          '① 1a 含氧官能团为**醛基**；2a（苯乙烯）分子式为 **$\\text{C}_8\\text{H}_8$**。\n② 化合物Ⅰ分子式 $\\text{C}_8\\text{H}_{10}\\text{O}$，含苯环和**醇羟基**的异构体共 **5** 种（2 种苯乙醇 + 邻/间/对甲基苯甲醇 3 种）。\n③ 选项判断：A 正确（2a 双键 $\\pi$ 键断裂形成新 $\\text{C}-\\text{C}$ $\\sigma$ 键）；B 正确（4a 连 $\\text{Ph}$ 的碳为手性碳，且 3 个苯环 + 2 个羰基共 $20$ 个 $\\text{sp}^2$ 碳）；C 错（5a 连 $-\\text{OH}$ 的碳为手性碳）；D 错（5a 含醇羟基与酮羰基，非苯酚同系物）。故选 **AB**。',
      },
      {
        id: 's2',
        title: 'NMR 监测丙酮溴代与两步合成 Ⅱ 的酯化转化',
        scorePoint: '氢谱分析 + 信息迁移方程式',
        isDecisiveMove: true,
        motivation:
          '对比 Ⅱ 与模板产物 4a：左边的 `1a` 和中间的 `2a` 丝毫没变，只有最右边原来属于 3a（$\\text{CH}_3\\text{COCH}_2\\text{Br}$）的片段换成了 **$-\\text{CH}_2\\text{COOCH}_3$**！因此只需要用乙酸做一次 $\\alpha$-H 溴代，再和甲醇**酯化**，就能完美造出替代 3a 的新拼图。',
        derivation:
          '① 氢谱变化：丙酮分子 6 个 H 等效（1 组峰），溴代后变为 $-\\text{CH}_3$ 与 $-\\text{CH}_2\\text{Br}$（2 组峰），故**丙酮的单一信号峰消失，出现 2 组新信号峰，峰面积之比为 $3:2$，且峰位置有所偏移（向低场移动）**。\n② 合成 Ⅱ 的前两步：\n第一步：$\\text{CH}_3\\text{COOH} + \\text{Br}_2 \\xrightarrow{\\text{一定条件}} \\text{CH}_2\\text{BrCOOH} + \\text{HBr}$\n第二步（**酯化反应**）：$\\text{CH}_2\\text{BrCOOH} + \\text{CH}_3\\text{OH} \\xrightleftharpoons[\\Delta]{\\text{浓硫酸}} \\text{CH}_2\\text{BrCOOCH}_3 + \\text{H}_2\\text{O}$',
      },
      {
        id: 's3',
        title: '模块化断键反推共轭二烯原料（1,4-加成迁移）',
        scorePoint: '逆合成分析',
        isDecisiveMove: true,
        motivation:
          '把模板 4a 当作“**1a 羰基碳 — [2a 片段] — 3a 亚甲基**”三块积木。去切目标产物 Ⅲ 时，去掉两头的 1a 和 3a 之后，中间剩下一个带两个甲基、正中央有一条双键的 4 碳骨架——这恰好是 **2,3-二甲基-1,3-丁二烯** 发生 1,4-加成后的经典“痕迹”！',
        derivation:
          '将化合物 Ⅲ 切开两端的 1a 与 3a 片段，中间剩余 $-\\text{CH}_2-\\text{C(CH}_3)=\\text{C(CH}_3)-\\text{CH}_2-$，还原双键两端即得所需共轭二烯原料：**$\\text{CH}_2=\\text{C(CH}_3)\\text{C(CH}_3)=\\text{CH}_2$**（2,3-二甲基-1,3-丁二烯，键线式见解析图 1）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '数 4a 分子的 $\\text{sp}^2$ 杂化碳原子时，千万别忘了展开最左侧和最下方的缩写 `Ph-`（每个代表一个 6 碳苯环）！',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '对比产物 Ⅱ 和模板 4a：左边和中间的积木没变，只把右边的酮甲基换成了 $-\\text{OCH}_3$。从乙酸出发，先溴代还是先酯化？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '回答氢谱监测反应时，记得同时说出三件事：原来的单峰怎么了、新出现几组峰、面积比是多少？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '逆推第（6）问原料时，把中间片段中央的双键拆开移到两端去，看看是不是一个对称的共轭二烯烃？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：1,3-丁二烯替代 2a 的三组分拼接',
      statement:
        '沿用本题光-酶协同三组分反应模板，若将反应物 2a 替换为无取代的 1,3-丁二烯（$\\text{CH}_2=\\text{CHCH}=\\text{CH}_2$），与 1a 和 3a 发生 1,4-加成拼接。',
      oralRequirement:
        '只需口述：连接 1a 羰基碳与 3a 亚甲基之间的中间碳链结构简式（$-\\text{CH}_2-\\dots-\\text{CH}_2-$）是什么？',
      referenceApproach:
        '1,3-丁二烯发生 1,4-加成时双键转移至 2,3 位，中间连接片段为 $-\\text{CH}_2-\\text{CH}=\\text{CH}-\\text{CH}_2-$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道三组分有机合成题其实是个“拼积木”游戏。先热热身：2a（苯乙烯）加 $\\text{H}_2\\text{O}$ 后，含苯环和醇羟基的同分异构体有几种（含Ⅰ）？（3）题选哪两个字母？',
    checkpoints: [
      {
        id: 'c1',
        title: '芳香醇异构计数与选项辨析',
        prompt: '化合物Ⅰ（$\\text{C}_8\\text{H}_{10}\\text{O}$）含苯环和醇羟基的异构体共几种？第（3）题四个选项中正确的两个是？',
        expectedKeywords: ['5', 'AB'],
        successFeedback: '稳准狠！记住排除酚类、把 `Ph-` 展开数满 20 个 $\\text{sp}^2$ 碳。',
        diagnostics: {
          missed_condition: '题目限定“含醇羟基”，所以邻/间/对乙基苯酚这类酚羟基异构体不能计入。',
          wrong_model: '5a 连羟基的碳连接 4 个不同基团是手性碳，且含酮羰基不是苯酚同系物。',
          tool_conversion_stuck: '按苯环上取代基分两类：单取代（乙基，2 种醇）+ 二取代（甲基+羟甲基，邻间对 3 种）。',
          calculation_slip: '核对 4a 的 $\\text{sp}^2$ 碳：3 个苯环 18 个 + 2 个酮羰基 2 个 = 20 个。',
        },
      },
      {
        id: 'c2',
        title: '氢谱监测反应与合成 Ⅱ 的酯化步',
        prompt: '丙酮溴代为 3a 时氢谱怎么变（峰数与面积比）？合成 Ⅱ 的第二步是什么具体反应类型？',
        expectedKeywords: ['2', '3:2', '酯化'],
        successFeedback: '清晰到位！旧峰消失、新出 3:2 两组峰，第二步酯化反应无缝衔接。',
        diagnostics: {
          missed_condition: '题目要求填**具体反应类型**，不要只笼统写“取代反应”。',
          wrong_model: '丙酮两个甲基完全等效只有 1 组峰，取代一个 H 后变为 $-\\text{CH}_3$ 与 $-\\text{CH}_2\\text{Br}$。',
          tool_conversion_stuck: '比较 Ⅱ 与 4a 右端多出的 $-\\text{OCH}_3$，显然由羧酸与甲醇酯化而来。',
          calculation_slip: '数一下 3a 两侧氢原子数：甲基 3 个 H、亚甲基 2 个 H，比例是多少？',
        },
      },
      {
        id: 'c3',
        title: '逆推共轭二烯原料',
        prompt: '把化合物 Ⅲ 切掉两头的 1a 和 3a，中间 4 碳双键片段来自哪种共轭二烯烃？（写化学名称或结构简式）',
        expectedKeywords: ['二甲基', '丁二烯'],
        successFeedback: '全部通关！共轭二烯 1,4-加成逆合成已经完全掌握了。',
        diagnostics: {
          missed_condition: '别漏掉中间双键两个碳上各连着的甲基！',
          wrong_model: '只有共轭二烯在 1,4-加成后，双键才会恰好转移到正中央 2,3 位。',
          tool_conversion_stuck: '把中间片段 $-\\text{CH}_2\\text{C(CH}_3)=\\text{C(CH}_3)\\text{CH}_2-$ 的双键拆向两边端碳即可。',
          calculation_slip: '数清主链碳数（4 个）和甲基位置（2、3 位）。',
        },
      },
    ],
    closingSummary: [
      '含缩写 `Ph-` 的分子数 $\\text{sp}^2$ 碳时，先默念“1 个 Ph 等于 6 个 $\\text{sp}^2$ 碳”，绝不会漏数。',
      '用氢谱监测反应变化牢记三要素：原峰消失、新峰组数与面积比、受吸电子影响化学位移偏移。',
      '目标产物中间出现 $-\\text{CH}_2-\\text{C}=\\text{C}-\\text{CH}_2-$ 片段，立刻联想到共轭二烯的 1,4-加成迁移。',
    ],
    variantQuestion:
      '如果第（5）题第二步把甲醇（$\\text{CH}_3\\text{OH}$）换成乙醇（$\\text{CH}_3\\text{CH}_2\\text{OH}$），最终三组分反应得到的产物右端是什么基团？先口述判断。',
  },
}
