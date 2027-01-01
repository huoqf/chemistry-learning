/**
 * @file src/data/gaokaoFinale/hubei/2022-hubei-chem-17.ts
 * @description 2022 年湖北卷化学第 17 题（有机推断与合成 · 睡眠药物中间体 F 的合成路线与 Pd 催化偶联）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2022HubeiChem17: FinaleProblem = {
  id: '2022-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2022,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '睡眠药物中间体 F 的合成：选择性官能团转化与 Pd 催化偶联',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2022年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 5–6 页 / 解析第 12–14 页',
  stem: [
    '化合物 F 是制备某种改善睡眠药物的中间体，其合成路线如下（见图 1）：',
    '回答下列问题：',
    '（1）$\\text{A} \\rightarrow \\text{B}$ 的反应类型是 _______。',
    '（2）化合物 B 核磁共振氢谱的吸收峰有 _______ 组。',
    '（3）化合物 C 的结构简式为 _______。',
    '（4）$\\text{D} \\rightarrow \\text{E}$ 的过程中，被还原的官能团是 _______，被氧化的官能团是 _______。',
    '（5）若只考虑氟的位置异构，则化合物 F 的同分异构体有 _______ 种。',
    '（6）已知 $\\text{A} \\rightarrow \\text{D}$、$\\text{D} \\rightarrow \\text{E}$ 和 $\\text{E} \\rightarrow \\text{F}$ 的产率分别为 $70\\%$、$82\\%$ 和 $80\\%$，则 $\\text{A} \\rightarrow \\text{F}$ 的总产率为 _______。',
    '（7）Pd 配合物可催化 $\\text{E} \\rightarrow \\text{F}$ 转化中 $\\text{C—Br}$ 键断裂，也能催化反应①：',
    '$$\\text{C}_6\\text{H}_5\\text{B(OH)}_2 + \\text{BrC}_6\\text{H}_4\\text{COOCH}_3 \\xrightarrow[\\text{碱}]{\\text{Pd配合物}} \\text{C}_6\\text{H}_5\\text{C}_6\\text{H}_4\\text{COOCH}_3$$',
    '为探究有机小分子催化反应①的可能性，甲、乙两个研究小组分别合成了有机小分子 S-1（结构如图 2 所示）。在合成 S-1 的过程中，甲组使用了 Pd 催化剂，并在纯化过程中用沉淀剂除 Pd；乙组未使用金属催化剂。研究结果显示，只有甲组得到的产品能催化反应①。',
    '根据上述信息，甲、乙两组合成的 S-1 产品催化性能出现差异的原因是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2022/q17-synthesis.svg',
      alt: '2022 湖北卷第 17 题合成路线图',
      caption: '图 1：A → B → C → D → E → F 合成路线（D → E 经酯的还原与端烯氧化断裂，E → F 经 Pd 配合物/碱催化关环）',
    },
    {
      src: 'gaokao-papers/hubei/2022/q17-s1.svg',
      alt: '有机小分子 S-1 的结构简式',
      caption: '图 2：有机小分子 S-1（三个苯环经两个 —NH— 连接的仲胺化合物）',
    },
  ],
  officialAnswer: [
    '（1）取代反应（酯化反应）',
    '（2）5',
    '（3）见解析图（C 为 2-(2-溴-5-氟苯基)丙酸甲酯，分子式 $\\text{C}_{10}\\text{H}_{10}\\text{O}_2\\text{FBr}$）',
    '（4）酯基；碳碳双键',
    '（5）5',
    '（6）$45.92\\%$',
    '（7）甲组使用的 Pd 催化剂未完全除尽，残留的 Pd 继续催化反应①',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2022/q17-ans-c.svg',
      alt: '化合物 C 的结构简式（2-(2-溴-5-氟苯基)丙酸甲酯）',
      caption: '解析图：第（3）问化合物 C 的结构简式',
    },
  ],
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2022 湖北卷解析卷核对全部答案：（2）B 中芳环上 3 种 H、$\\text{CH}_2$ 1 种、$\\text{OCH}_3$ 1 种，共 5 组；（1）A 中 —COOH 与 $\\text{CH}_3\\text{OH}$ 在浓硫酸下酯化生成 —COOCH₃，属取代反应（酯化反应）；（4）$\\text{D}\\rightarrow\\text{E}$ 第一步二异丁基氢化铝将酯基还原为 —$\\text{CH}_2\\text{OH}$，第二步 $\\text{NaIO}_4/\\text{Ru}$ 将端烯 $\\text{C=C}$ 氧化断裂为 —COOH，随后分子内酯化成环；（6）$70\\%\\times 82\\%\\times 80\\% = 45.92\\%$。原卷路线图中 E 的苯环上漏排 Br 标注（解析卷结构简式与第（7）问“E→F 中 C—Br 键断裂”均明确含 Br），本库矢量重绘已补全，其余按原卷。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团定点转化（酯化 / α-H 烷基化 / 酯的还原）',
          textbookModule: '选择性必修三',
          coreIdea: 'A 中 —COOH 与甲醇酯化；B 中酯基 α-H 被 $\\text{CH}_3\\text{I}$ 取代；D 中酯基经二异丁基氢化铝还原为 —$\\text{CH}_2\\text{OH}$。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团转化矩阵',
        },
        {
          name: '端烯的氧化断裂与分子内酯化',
          textbookModule: '选择性必修三',
          coreIdea: '$\\text{NaIO}_4/\\text{Ru}$ 将 $\\text{CH}_2=\\text{CH—}$ 端烯氧化断裂（端碳成 $\\text{CO}_2$、另一端成 —COOH），所得羟基酸分子内酯化形成五元内酯环 E。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开有机逆合成母题',
        },
        {
          name: '核心反应类型识别（$\\text{C—Br}$ 断裂与 C—H 活化关环）',
          textbookModule: '选择性必修三',
          coreIdea: 'E → F 中苯环 $\\text{C—Br}$ 键断裂、甲基与内酯 α-C 之间成键，形成环丙烷并内酯骨架，属 Pd 催化的 C—C 偶联/关环。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
      ],
      stitchingPoints: [
        '整条路线用“官能团账单”串起来：A→B 羧酸变酯、B→C α-H 被甲基取代、C→D 再上烯丙基、D→E 酯被还原而端烯被氧化（一减一增）、E→F 关环脱 Br。',
        '第（7）问把 E→F 的 Pd 催化与 Suzuki 型偶联放在一起，用“甲组残留 Pd”设下“有机小分子催化剂”的认知陷阱，考查催化剂除杂与实验对照思想。',
      ],
      disguises: [
        '以“改善睡眠药物中间体”为情境，给出陌生试剂二异丁基氢化铝与 $\\text{NaIO}_4/\\text{Ru}$，掩盖了高中熟悉的“酯→醇、烯→羧酸”转化。',
        '第（5）问“只考虑氟的位置异构”把同分异构体计数限定在氟可取代的等效氢位置上，诱导学生只数苯环氢而漏数三元环/内酯环上的氢。',
      ],
    },
    conditionTable: [
      {
        signal: 'A（含 —COOH）在 $\\text{CH}_3\\text{OH}/$浓硫酸条件下转化为 B',
        triggeredModel: '酯化反应与取代反应分类',
        hiddenTrap: '只写“酯化”而漏写“取代”或写“加成反应”',
        firstAction: '羧酸与醇在浓硫酸催化下生成酯和水，属于取代反应（酯化反应）',
      },
      {
        signal: 'B 在 $\\text{CH}_3\\text{I}/$有机强碱作用下生成分子式为 $\\text{C}_{10}\\text{H}_{10}\\text{O}_2\\text{FBr}$ 的 C',
        triggeredModel: '酯基 α-H 的烷基化取代',
        hiddenTrap: '误把 $\\text{CH}_3\\text{I}$ 加到苯环上，或误认为 O—H 酯化',
        firstAction: '对比 B（$\\text{C}_9\\text{H}_8\\text{O}_2\\text{FBr}$）与 C 的分子式多 $\\text{CH}_2$，结合强碱拔 α-H 可知是酯基 α-C 上引入甲基',
      },
      {
        signal: 'D→E 两步试剂：① $[(\\text{CH}_3)_2\\text{CHCH}_2]_2\\text{AlH}$；② $\\text{NaIO}_4/\\text{Ru}$ 催化剂',
        triggeredModel: '酯的选择性还原与端烯的氧化断裂',
        hiddenTrap: '把“被还原/被氧化”答反，或误以为双键变成醇',
        firstAction: '第一步酯基 → 醇羟基（加 H，还原）；第二步端烯 $\\text{CH}_2=\\text{CH—}$ → —COOH（断键加 O，氧化），随后分子内成环',
      },
      {
        signal: 'E 含苯环 F、Br 与五元内酯环；E→F 条件为 Pd 配合物 / 碱，第（7）问提示 C—Br 断裂',
        triggeredModel: 'C—Br 断裂与环丙烷并环构建',
        hiddenTrap: '以为 F 还保留 Br，或以为内酯环被打开',
        firstAction: 'E→F 脱去 Br 并在甲基与内酯 α-C 间成键形成三元环，得到 F',
      },
      {
        signal: '只考虑氟的位置异构，问 F 的同分异构体数目',
        triggeredModel: '全分子等效氢位置异构计数',
        hiddenTrap: '把 F 自身也算进去，或漏数对称位置',
        firstAction: '把 F 中的氟换回氢，全分子共有 6 种等效氢（苯环 3 种 + 三元环/内酯环 3 种），氟分别取代这 6 种氢得 6 种氟代物，除去 F 本身剩 5 种',
      },
      {
        signal: '甲组用 Pd 催化剂制 S-1 并用沉淀剂除 Pd，乙组不用金属催化剂；仅甲组产品能催化反应①',
        triggeredModel: '催化剂残留与对照实验结论',
        hiddenTrap: '答成“甲组 S-1 结构不同”或“Pd 改变了 S-1 的官能团”',
        firstAction: '两组 S-1 结构相同，唯一差异是甲组可能残留 Pd，故催化活性来自未除尽的 Pd 配合物',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: 'A→B 反应类型与 B 的氢谱组数',
        scorePoint: '酯化反应分类 + 等效氢判断',
        derivation:
          'A 中 —COOH 与 $\\text{CH}_3\\text{OH}$ 在浓硫酸催化下发生酯化反应生成 —COOCH₃，属于取代反应。B 的结构为 2-(2-溴-5-氟苯基)乙酸甲酯：苯环上 3、4、6 三个位置的 H 化学环境各不相同（3 组），—$\\text{CH}_2$— 上 2 个 H 等效（1 组），—OCH₃ 上 3 个 H 等效（1 组），共 $3+1+1=5$ 组。',
      },
      {
        id: 's2',
        title: '由分子式差量推出 C 的结构',
        scorePoint: 'α-H 烷基化与结构简式书写',
        isDecisiveMove: true,
        motivation:
          '题目没给 C 的结构，只给了分子式 $\\text{C}_{10}\\text{H}_{10}\\text{O}_2\\text{FBr}$ 和下一步 D 的结构。把 C 的分子式与 B（$\\text{C}_9\\text{H}_8\\text{O}_2\\text{FBr}$）一比，正好多一个 $\\text{CH}_2$，条件又是 $\\text{CH}_3\\text{I}$ 加有机强碱，自然想到酯基 α-C 上的 H 被甲基取代。',
        derivation:
          'B 的分子式为 $\\text{C}_9\\text{H}_8\\text{O}_2\\text{FBr}$，C 比 B 多 1 个 C、2 个 H（多 $\\text{CH}_2$）。在有机强碱作用下，酯基 α-C 上的 H 被 $\\text{CH}_3\\text{I}$ 取代，生成 2-(2-溴-5-氟苯基)丙酸甲酯，即解析图所示结构（见答案图）。',
      },
      {
        id: 's3',
        title: 'D→E 的“一还原一氧化”与成环',
        scorePoint: '官能团变化判断',
        isDecisiveMove: true,
        motivation:
          'D 含酯基和末端碳碳双键，E 变成了一个五元内酯环。要判断哪个被还原、哪个被氧化，不能只看试剂名称，要比较 D 与 E 碳骨架上的官能团：酯基的 C=O 变成了 —$\\text{CH}_2\\text{OH}$（得 H，还原），端烯 $\\text{CH}_2=\\text{CH—}$ 断裂成 —COOH（加氧断键，氧化），两者再分子内酯化闭环。',
        derivation:
          '第一步 $[(\\text{CH}_3)_2\\text{CHCH}_2]_2\\text{AlH}$ 将酯基还原为 —$\\text{CH}_2\\text{OH}$（被还原的官能团：**酯基**）；第二步 $\\text{NaIO}_4/\\text{Ru}$ 将端烯 $\\text{CH}_2=\\text{CH—}$ 氧化断裂，端碳成 $\\text{CO}_2$、内侧碳成 —COOH（被氧化的官能团：**碳碳双键**）。所得羟基酸分子内酯化形成五元内酯 E。',
      },
      {
        id: 's4',
        title: '氟位置异构计数与总产率连乘',
        scorePoint: '位置异构计数 + 多步产率计算',
        derivation:
          'E→F 时 C—Br 断裂并关环，F 已不含 Br；把 F 的氟原子换回氢后，全分子共有 6 种类型氢原子：苯环（单取代）3 种 + 三元环与五元内酯环部分 3 种。这 6 个位置分别引入氟得 6 种氟代物，其中 1 种即 F 本身，故 F 的位置异构体为 **5** 种。总产率等于各步产率之积：$70\\%\\times 82\\%\\times 80\\% = 0.4592 = 45.92\\%$。',
      },
      {
        id: 's5',
        title: '第（7）问：残留 Pd 才是真正催化剂',
        scorePoint: '对照实验分析与催化剂残留',
        derivation:
          '甲、乙合成的小分子 S-1 结构相同，但只有甲组产品能催化反应①。已知合成甲组产品时使用了 Pd 催化剂、纯化仅用沉淀剂除 Pd，而题干明确“Pd 配合物也能催化反应①”。因此甲组产品中**残留的 Pd 催化剂未完全除尽**，真正起催化作用的是残留 Pd 配合物；乙组未用金属催化剂，故 S-1 本身不能催化反应①。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先找“官能团账单”：A 有 —COOH，B 变成了 —COOCH₃；B 到 C 分子式多了什么？C 到 D 又多了一条什么支链？把每一步的碳数变化写出来。',
      },
      {
        level: 2,
        stage: '核心推导',
        prompt: 'C 的分子式比 B 多 $\\text{CH}_2$，条件是 $\\text{CH}_3\\text{I}$ 和有机强碱。有机强碱通常会拔掉酯基旁边哪个碳上的 H？拔掉后接上什么基团？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: 'D 到 E 用了两步试剂，产物是一个五元环状酯。比较 D 和 E：酯基变成了什么？端烯变成了什么？哪个得氢（还原）、哪个加氧（氧化）？另外 E→F 后苯环上的 Br 还在吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '总产率是三段产率相乘，别把百分数直接相加。第（7）问抓住唯一变量：两组 S-1 结构相同，甲组多了哪一种可能残留的金属？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：“同结构不同活性”的对照判断',
      statement:
        '某同学用另一种过渡金属催化剂制备了小分子配体 L，纯化时只用过滤除去不溶固体，得到的产品对某偶联反应表现出很高的催化活性；而另一组不用金属盐制得的 L 几乎没有活性。已知该金属配合物本身也能催化此偶联反应。请口述如何用一组简单实验判断活性究竟来自 L 还是残留金属。',
      oralRequirement:
        '只需口述：（1）你的假设；（2）对照组如何设置；（3）若活性来自残留金属，预期现象是什么。',
      referenceApproach:
        '假设活性来自残留金属配合物。取等量 L 分成两份：一份按原法处理，另一份再用强螯合沉淀剂/柱层析彻底除金属后得到“无金属 L”，分别催化同一反应并比较产率；若彻底除金属后活性显著下降（或消失），则说明原活性来自残留金属而非 L 本身。',
    },
  },
  coachScript: {
    openingMessage:
      '先看整条路线：A 有羧基，B 变成了甲酯，C 只给分子式，D 多了一条带双键的支链，E 变成了一个环状酯，F 又关成了一个更小的环。我们一步一步把官能团的变化对清楚。',
    checkpoints: [
      {
        id: 'c1',
        title: 'A→B 的反应类型与 B 的氢谱组数',
        prompt: 'A 到 B 条件是什么？反应类型怎么写才完整？B 分子的核磁共振氢谱有几组吸收峰？',
        expectedKeywords: ['取代', '酯化', '5'],
        successFeedback: '对！羧酸与甲醇在浓硫酸下酯化，属取代反应（酯化反应）；B 中芳氢 3 组加 CH₂、OCH₃ 各 1 组共 5 组。',
        diagnostics: {
          missed_condition: '看 A→B 箭头上下的试剂：CH₃OH 和浓 H₂SO₄，这是羧酸和醇的典型反应。',
          wrong_model: '酯化反应不是加成也不是消去，它属于取代反应的一种，答题最好把“取代（酯化）”都写上。',
          tool_conversion_stuck: '数 B 的氢：苯环上剩余 3 个 H 位置都不同（3 组），CH₂ 上 2 个 H 等效（1 组），OCH₃ 上 3 个 H 等效（1 组）。',
          calculation_slip: '相加：3 + 1 + 1 = 5 组，别忘了甲氧基。',
        },
      },
      {
        id: 'c2',
        title: '推出 C 的结构并判断 D→E 官能团变化',
        prompt: 'C 的分子式比 B 多了什么？条件 CH₃I/有机强碱说明什么？D→E 中酯基和碳碳双键分别变成了什么，谁被还原、谁被氧化？',
        expectedKeywords: ['CH2', '甲基', '酯基', '碳碳双键', '还原', '氧化'],
        successFeedback: '非常清楚！α-C 上引入甲基得到 C；D→E 酯基被还原为羟甲基，碳碳双键被氧化断裂为羧基，随后成内酯环。',
        diagnostics: {
          missed_condition: '先数 B 与 C 的分子式差：C₁₀H₁₀O₂FBr 减 C₉H₈O₂FBr 等于 CH₂。',
          wrong_model: 'CH₃I 提供的是甲基，不是把 I 加到双键上；有机强碱拔的是酯基 α-C 上的 H。',
          tool_conversion_stuck: '比较 D 和 E 的碳骨架：D 的 —COOCH₃ 变成 E 环上的 —CH₂—O—（酯基被还原）；D 的 —CH₂—CH=CH₂ 变成 E 环上的 —CH₂—C(=O)—（端烯被氧化断裂成羧基）。',
          calculation_slip: '“被还原”= 得氢/失氧，“被氧化”= 得氧/失氢：酯基变醇是还原，双键变羧基是氧化。',
        },
      },
      {
        id: 'c3',
        title: '位置异构计数、总产率与残留 Pd',
        prompt: '只考虑氟的位置异构，F 的同分异构体为什么是 5 种？三步产率如何算总产率？甲、乙两组 S-1 活性不同的原因是什么？',
        expectedKeywords: ['5', '45.92', 'Pd', '残留', '未除尽'],
        successFeedback: '全部拿下！母体全分子 6 种等效氢，除去 F 自身占的 1 种剩 5 种；产率连乘得 45.92%；甲组残留的 Pd 催化了反应①。',
        diagnostics: {
          missed_condition: '第（5）问限定“只考虑氟的位置异构”：母体（氟换氢后）全分子共 6 种等效氢，F 本身占其中 1 种。',
          wrong_model: '不要被“改善睡眠药物”背景带偏，第（7）问关键信息是“甲组用了 Pd 催化剂、乙组没用金属”。',
          tool_conversion_stuck: '催化性能差异先看变量：两组 S-1 结构相同，唯一可能不同的是甲组残留的金属 Pd；而题干恰好说 Pd 配合物也能催化反应①。',
          calculation_slip: '连乘：0.70 × 0.82 × 0.80 = 0.4592，写成百分数 45.92%。',
        },
      },
    ],
    closingSummary: [
      '有机推断先算“分子式差量”和“官能团变化账”：多一个 CH₂ 往往是甲基化，酯基变醇是还原，端烯断键成羧基是氧化。',
      '位置异构计数要锁定母体可被取代的等效氢位置，再扣掉原分子已占的位置。',
      '对照实验题抓住“唯一变量”：结构相同的两组产品，活性差异只能来自残留的 Pd 催化剂。',
    ],
    variantQuestion:
      '如果把 D→E 的第二步试剂换成酸性高锰酸钾溶液并加热，端烯同样会被氧化断裂，但产物还能顺利分子内成环吗？请口述可能出现的副产物。',
  },
}
