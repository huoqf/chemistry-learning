/**
 * @file src/data/gaokaoFinale/hubei/2021-hubei-chem-17.ts
 * @description 2021 年湖北卷化学第 17 题（有机推断与合成 · 甲氧苄啶 G 的合成路线：酚羟基甲基化、酯化、酰肼氧化、缩合与嘧啶环构建）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2021HubeiChem17: FinaleProblem = {
  id: '2021-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2021,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '甲氧苄啶（G）的合成：官能团转化、手性碳与同分异构体计数',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 6–7 页 / 解析第 13–15 页',
  stem: [
    '甲氧苄啶（G）是磺胺类抗菌药物的增效剂，其合成路线如图 1：',
    '回答下列问题：',
    '（1）E 中的官能团名称是 _______、_______。',
    '（2）$\\text{B} \\rightarrow \\text{C}$ 的反应类型为 _______；试剂 X 的结构简式为 _______。',
    '（3）若每分子 F 的碳碳双键加上了一分子 $\\text{Br}_2$，产物中手性碳个数为 _______。',
    '（4）B 的同分异构体中能同时满足以下三个条件的有 _______ 种（不考虑立体异构）。',
    '① 属于 A 的同系物；② 苯环上有 4 个取代基；③ 苯环上一氯代物只有一种。',
    '（5）以异烟醛（结构见图 2 起始物）和乙醇为原料，制备抗结核杆菌药异烟肼的合成路线如图 2：',
    '写出生成 Y 的化学反应方程式 _______；异烟肼的结构简式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2021/q17-synthesis.svg',
      alt: '2021 湖北卷第 17 题甲氧苄啶（G）合成路线图',
      caption: '图 1：A→B→C→D（上排）与 D→E→F→G（下排）合成路线；A 为 3,4,5-三羟基苯甲酸，G 为甲氧苄啶（2,4-二氨基-5-(3,4,5-三甲氧基苄基)嘧啶）',
    },
    {
      src: 'gaokao-papers/hubei/2021/q17-isoniazid-route.svg',
      alt: '以异烟醛和乙醇为原料制备异烟肼的合成路线图',
      caption: '图 2：异烟醛经催化氧化得 Y，Y 与乙醇酯化得异烟酸乙酯，再与水合肼反应得异烟肼',
    },
  ],
  officialAnswer: [
    '（1）醛基；醚键',
    '（2）酯化反应（或取代反应）；$\\text{CH}_3\\text{OH}$',
    '（3）2',
    '（4）10',
    '（5）$2\\,\\text{异烟醛} + \\text{O}_2 \\xrightarrow{\\text{催化剂}} 2\\,\\text{异烟酸}$（Y 为异烟酸，见答案图 1）；异烟肼的结构简式见答案图 2（异烟酰肼，吡啶-4-甲酰肼）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2021/q17-ans-y.svg',
      alt: 'Y（异烟酸，吡啶-4-甲酸）的结构简式',
      caption: '答案图 1：Y 为异烟酸（吡啶环 4 位连 —COOH）',
    },
    {
      src: 'gaokao-papers/hubei/2021/q17-ans-isoniazid.svg',
      alt: '异烟肼（吡啶-4-甲酰肼）的结构简式',
      caption: '答案图 2：异烟肼（吡啶环 4 位连 —CONHNH₂）',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2021 湖北卷解析卷并独立验算：（1）E 含 —CHO 与 3 个 —OCH₃，官能团为醛基、醚键；（2）B（C₁₀H₁₂O₅）→C（C₁₁H₁₄O₅）多 1 个 CH₂，且 —COOH 变为 —COOCH₃，为羧酸与 CH₃OH 在浓硫酸加热下的酯化反应（属取代反应）；（3）F 的 C=C 与 Br₂ 加成后，C=C 两端碳分别变为 Ar–CHBr– 与 –CBr(CN)(CH₂OCH₃)–，各连 4 个不同基团，共 2 个手性碳；（4）B 比 A（C₇H₆O₅）多 C₃H₆，同系物要求 3 个酚羟基和 1 个羧基不变，苯环 4 个取代基为 3 个 —OH 与 1 个 —C₃H₆COOH；“苯环上一氯代物只有一种”要求苯环上剩余 2 个 H 等效，只有 1-X-2,4,6-三羟基与 1-X-3,4,5-三羟基两种排布，而 —C₃H₆COOH 有 5 种连接方式（正丁酸骨架 C2、C3、C4 接苯环 3 种，2-甲基丙酸骨架次甲基或甲基接苯环 2 种），故 2×5=10 种；（5）异烟醛催化氧化生成异烟酸 Y（2 异烟醛 + O₂ → 2 异烟酸），Y 与乙醇酯化得异烟酸乙酯，再与水合肼氨解得到异烟肼（吡啶-4-甲酰肼），原卷答案以结构图给出，本库已矢量化。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团定点转化：酚羟基成醚、羧酸酯化、酯的肼解、酰肼氧化成醛',
          textbookModule: '选择性必修三',
          coreIdea: 'A→B 酚羟基甲基化得三甲氧基苯甲酸；B→C 羧酸与 CH₃OH 酯化；C→D 酯与肼反应成酰肼；D→E 酰肼在 K₃[Fe(CN)₆] 氧化下转化为苯甲醛。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团转化矩阵',
        },
        {
          name: 'C—C 键构建与手性碳：醛与含 α-H 的腈缩合、C=C 加 Br₂',
          textbookModule: '选择性必修三',
          coreIdea: '强碱拔去 CH₃OCH₂CH₂CN 中与 CN 相连碳上的 α-H，加成到苯甲醛羰基后脱水生成 α,β-不饱和腈 F；F 的 C=C 与 Br₂ 加成后两端碳各连四个不同基团，产生 2 个手性碳。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '同分异构体计数与逆合成：同系物、苯环对称性与侧链碳架异构',
          textbookModule: '选择性必修三',
          coreIdea: 'B 的同分异构体须含 3 个酚羟基和 1 个羧基，苯环 4 个取代基为 3×OH 与 —C₃H₆COOH；利用“一氯代物只有一种”锁定 2 种高对称排布，再数 —C₃H₆COOH 的 5 种连接方式，得 10 种。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开有机逆合成母题',
        },
      ],
      stitchingPoints: [
        '整条路线是一张“官能团账单”：A 的三个酚羟基先保护成甲氧基（同时完成 C—H 到 C—OCH₃ 增碳）；羧基在 B→C 变成甲酯，C→D 变成酰肼，D→E “脱去氮”变回醛；E→F 在醛碳上接一条 —CH=C(CN)CH₂OCH₃ 侧链；F→G 与胍环化形成嘧啶环。',
        '第（4）问把“同系物”与“苯环一氯代物只有一种”两个限定词叠在一起：前者锁定官能团种类与数目，后者锁定苯环取代的高度对称性，最后再乘侧链的碳架异构数，体现“先定环、再数链”的计数顺序。',
      ],
      disguises: [
        '以“甲氧苄啶（抗菌增效剂）”药物合成为情境，路线长、结构式多，且中间体 C→D→E 两次变换官能团（—COOH→—COOCH₃→—CONHNH₂→—CHO），容易把 D→E 误认为“还原成醇”。',
        '第（4）问用“属于 A 的同系物”代替“含 3 个酚羟基和 1 个羧基”，需要先比较 A 与 B 的分子式差 C₃H₆ 才能还原出官能团要求。',
        '第（5）问以异烟醛与乙醇为原料合成异烟肼，把信息迁移藏在图 2 的“Y→异烟酸乙酯→异烟肼”中，实际要借用本卷 B→C 的酯化与 C→D 的肼解。',
      ],
    },
    conditionTable: [
      {
        signal: 'A→B 条件：1) $(\\text{H}_3\\text{CO})_2\\text{SO}_2$/NaOH；2) $\\text{H}^+$，产物 B 含 3 个 —OCH₃',
        triggeredModel: '酚羟基甲基化（成醚）与羧酸盐酸化',
        hiddenTrap: '把 $(\\text{H}_3\\text{CO})_2\\text{SO}_2$ 当成磺化试剂或把 H⁺ 当成催化剂而非酸化',
        firstAction: '碱性条件下酚羟基与硫酸二甲酯发生成醚反应，三个酚羟基被 —OCH₃ 取代；第二步加酸使 —COONa 酸化回 —COOH',
      },
      {
        signal: 'B→C：试剂 X / 浓硫酸、Δ，C 的分子式比 B 多一个 CH₂，且出现 —COOCH₃',
        triggeredModel: '羧酸与醇的酯化反应',
        hiddenTrap: '把 X 写成 CH₃CH₂OH（多一个 CH₂），或把反应类型写成加成/消去',
        firstAction: '比较 B（C₁₀H₁₂O₅）与 C（C₁₁H₁₄O₅）差 CH₂，且 C 含 —COOCH₃，故 X 为 CH₃OH，反应为酯化反应（属取代反应）',
      },
      {
        signal: 'C→D：$\\text{H}_2\\text{N—NH}_2\\cdot\\text{H}_2\\text{O}$，D 含 —C(=O)NHNH₂',
        triggeredModel: '酯的肼解（酰肼生成）',
        hiddenTrap: '写成 —CONH₂（酰胺）或以为肼把酯还原成醇',
        firstAction: '甲酯与肼发生酰基取代，—OCH₃ 被 —NHNH₂ 取代生成酰肼并脱去 CH₃OH',
      },
      {
        signal: 'D→E：$\\text{K}_3[\\text{Fe(CN)}_6]$ / $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$，E 含 —CHO',
        triggeredModel: '酰肼的氧化脱氮转化为醛',
        hiddenTrap: '把 E 当成苯甲酸（—COOH）或苯甲醇（—CH₂OH）',
        firstAction: '在碱性条件下 $\\text{K}_3[\\text{Fe(CN)}_6]$ 将酰肼 —CONHNH₂ 氧化为醛 —CHO，氮以 $\\text{N}_2$ 形式脱去（题目只要求读出 E 的官能团）',
      },
      {
        signal: 'E→F：$\\text{CH}_3\\text{OCH}_2\\text{CH}_2\\text{CN}$ / $\\text{CH}_3(\\text{CH}_2)_3\\text{Li}$，F 含 —CH=C(CN)CH₂OCH₃',
        triggeredModel: '含 α-H 的腈与醛缩合构建 C=C',
        hiddenTrap: '以为 CN 直接加成到 C=O 上生成氰醇，或漏掉 —CH₂OCH₃ 侧链',
        firstAction: '强碱拔去 $\\text{CH}_3\\text{OCH}_2\\text{CH}_2\\text{CN}$ 中与 CN 相连的 α-H 成碳负离子，进攻苯甲醛羰基后脱水，生成共轭的 α,β-不饱和腈 F',
      },
      {
        signal: 'F→G：$\\text{H}_2\\text{N—C(=NH)—NH}_2\\cdot\\text{HNO}_3$ / $\\text{CH}_3\\text{ONa}$，G 含嘧啶环与两个 —NH₂',
        triggeredModel: '胍与 α,β-不饱和腈的共轭加成—环化',
        hiddenTrap: '把 CN 误认为水解成 —COOH，或以为胍只与醛基缩合',
        firstAction: '胍中 —NH₂ 对 F 的缺电子 β-碳（连 CN 的碳）共轭加成，随后分子内 —NH₂ 与 —CN 成环并芳构化，得到 2,4-二氨基嘧啶结构的 G',
      },
      {
        signal: '每分子 F 的碳碳双键加上一分子 $\\text{Br}_2$，问产物中手性碳个数',
        triggeredModel: '手性碳判断（四个不同基团）',
        hiddenTrap: '只数一个与 Br 相连的碳，或误认为苄位碳不算手性碳',
        firstAction: '加成后双键两端分别变为 Ar–CHBr– 与 –CBr(CN)(CH₂OCH₃)–：前者连 Ar、H、Br、另一碳；后者连 CN、CH₂OCH₃、Br、另一碳，均为四个不同基团，共 2 个',
      },
      {
        signal: 'B 的同分异构体：①属于 A 的同系物；②苯环上有 4 个取代基；③苯环上一氯代物只有一种',
        triggeredModel: '限定条件同分异构体计数（先定环、再数链）',
        hiddenTrap: '漏掉“同系物”隐含的 3 个酚羟基，或只数出苯环排布而忘乘侧链异构数',
        firstAction: 'B 比 A 多 C₃H₆ → 3 个 —OH + 1 个 —C₃H₆COOH；苯环 4 个取代基且一氯代物只有一种 → 2 种对称排布（1-X-2,4,6-三羟基、1-X-3,4,5-三羟基）；—C₃H₆COOH 有 5 种，总数 2×5=10',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '第（1）（2）问：E 的官能团、B→C 的反应类型与试剂 X',
        scorePoint: '官能团名称、酯化反应与结构简式',
        derivation:
          'E 为 3,4,5-三甲氧基苯甲醛，含 **醛基**（—CHO）与 **醚键**（—OCH₃ 中的 C—O—C）。B（C₁₀H₁₂O₅）→C（C₁₁H₁₄O₅）多 1 个 CH₂，且 B 的 —COOH 变为 C 的 —COOCH₃，说明是羧酸与甲醇在浓硫酸加热下发生酯化反应（属取代反应），试剂 X 为 $\\text{CH}_3\\text{OH}$。',
      },
      {
        id: 's2',
        title: '第（3）问：F 与 Br₂ 加成产物中的手性碳',
        scorePoint: '手性碳的判断',
        isDecisiveMove: true,
        motivation:
          '不少同学看到“加 Br₂”就只盯着两个 Br 所在的碳，却忘了检查每个碳所连的四个基团是否真的不同。必须先把加成产物的碳骨架写出来：原来 C=C 两端分别是 CH（连芳环）与 C（连 CN 和 CH₂OCH₃），加成后两端都变成 sp³ 碳，再逐个数四个取代基。',
        derivation:
          'F 的结构为 $\\text{Ar—CH=C(CN)—CH}_2\\text{OCH}_3$。与 $\\text{Br}_2$ 加成后：\n- C1（苄位）：连 $\\text{Ar}$、H、Br、C2，四个基团互不相同 → 手性碳；\n- C2：连 CN、Br、$\\text{CH}_2\\text{OCH}_3$、C1，四个基团互不相同 → 手性碳。\n其余碳（芳环碳为 sp²、—CH₂OCH₃ 的 CH₂ 连两个 H）均不手性，故手性碳个数为 **2**。',
      },
      {
        id: 's3',
        title: '第（4）问：B 的限定条件同分异构体计数',
        scorePoint: '同系物概念、苯环对称性与侧链碳架异构',
        isDecisiveMove: true,
        motivation:
          '10 这个数不是一次数出来的，而是“2×5”：先用“属于 A 的同系物”确定官能团清单（3 个酚羟基 + 1 个羧基），再用“4 个取代基”确定苯环上是 3 个 —OH 加 1 个 —C₃H₆COOH，接着用“苯环上一氯代物只有一种”筛选出高度对称的环排布，最后才去数侧链 —C₃H₆COOH 自己的碳架连接方式。',
        derivation:
          '① A 为 C₇H₆O₅（3,4,5-三羟基苯甲酸），B 为 C₁₀H₁₂O₅，B 比 A 多 C₃H₆；B 属于 A 的同系物 ⇒ 同分异构体也必须含 3 个酚羟基和 1 个羧基。\n② 苯环上有 4 个取代基，只能是 3 个 —OH 和 1 个含羧基的侧链 —C₃H₆COOH。\n③ 苯环上一氯代物只有一种 ⇒ 苯环上剩余 2 个 H 等效且整体高度对称，只有 2 种排布：\n- 1-位为 —C₃H₆COOH、2,4,6-位为 3 个 —OH（剩余 H 在 3,5 位，等效）；\n- 1-位为 —C₃H₆COOH、3,4,5-位为 3 个 —OH（剩余 H 在 2,6 位，等效）。\n④ 数 —C₃H₆COOH 的连接方式（苯环连在 C₄ 羧酸骨架上）：\n- 正丁酸骨架（$\\text{C—C—C—COOH}$）：苯环可接在羧基的 α、β、γ 碳上，共 3 种；\n- 2-甲基丙酸骨架（$\\text{(CH}_3)_2\\text{CH—COOH}$）：苯环可接在次甲基碳或甲基碳上，共 2 种。\n合计 5 种侧链结构。\n⑤ 总数 = 2 种苯环排布 × 5 种侧链 = **10** 种。',
      },
      {
        id: 's4',
        title: '第（5）问：异烟肼合成路线中的氧化与肼解',
        scorePoint: '信息迁移：催化氧化、酯化与肼解',
        derivation:
          '图 2 中异烟醛（吡啶-4-甲醛）在 O₂/催化剂作用下被氧化为 Y，Y 使乙醇/浓H₂SO₄、Δ 酯化生成异烟酸乙酯，说明 Y 为 **异烟酸**（吡啶-4-甲酸）：\n$$2\\,\\text{异烟醛} + \\text{O}_2 \\xrightarrow{\\text{催化剂}} 2\\,\\text{异烟酸}$$\n异烟酸乙酯再与 $\\text{H}_2\\text{N—NH}_2\\cdot\\text{H}_2\\text{O}$ 发生肼解（与本卷 C→D 相同），—OC₂H₅ 被 —NHNH₂ 取代，得到 **异烟肼**（吡啶-4-甲酰肼，结构见答案图 2）：\n$$\\text{异烟酸乙酯} + \\text{N}_2\\text{H}_4\\cdot\\text{H}_2\\text{O} \\longrightarrow \\text{异烟肼} + \\text{C}_2\\text{H}_5\\text{OH} + \\text{H}_2\\text{O}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先不看题目，把图 1 中每个字母旁边的“官能团标签”读出来：A 有 —COOH 和 3 个 —OH；B 有 —COOH 和 3 个 —OCH₃；C 有 —COOCH₃；D 有 —C(=O)NHNH₂；E 有 —CHO；F 多了一条带 CN 的侧链；G 多了一个含两个 N 的环。',
      },
      {
        level: 2,
        stage: '核心推断',
        prompt: 'B 到 C 多了 1 个 CH₂，产物是 —COOCH₃：这是羧酸和什么醇的酯化？第（3）问先把 F 与 Br₂ 的加成产物写出来，再逐个检查与 Br 相连的两个碳各连了哪四个基团。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '第（4）问分两步走：第一步，B 比 A 多几个 CH₂？“同系物”说明官能团是什么？苯环上 4 个取代基分别是什么？第二步，“苯环上一氯代物只有一种”对苯环上剩下两个 H 的等效性意味着什么？能画出几种对称排布？最后再数 —C₃H₆COOH 自身有几种连接方式。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（5）问抓住“Y 与乙醇酯化”反推 Y 是羧酸，从而确定异烟醛→Y 是催化氧化；异烟肼的 —CONHNH₂ 来自异烟酸乙酯与水合肼的肼解，和本卷 C→D 是同一类反应。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：把 Br₂ 加成换成 H₂ 催化加成后的手性碳',
      statement:
        '已知 F 的结构为 $\\text{Ar—CH=C(CN)—CH}_2\\text{OCH}_3$。若在催化剂作用下使 1 mol F 与 1 mol $\\text{H}_2$ 加成，所得饱和产物中是否还有手性碳？有几个？请口述判断过程。',
      oralRequirement:
        '只需口述：（1）加成后碳骨架中哪两个碳由 sp² 变为 sp³；（2）分别列出每个候选碳所连的四个基团；（3）得出个数并说明理由。',
      referenceApproach:
        '加成后得 $\\text{Ar—CH}_2\\text{—CH(CN)—CH}_2\\text{OCH}_3$。苄位碳变为 —CH₂—，连两个 H，不手性；中间碳连 H、CN、—CH₂Ar、—CH₂OCH₃ 四个不同基团，是手性碳。因此产物中有 1 个手性碳。可见双键加成时，每端碳上原有的 H 数决定了加成后是否还能成为手性碳。',
    },
  },
  coachScript: {
    openingMessage:
      '先看路线两行：上排 A→B→C→D 是酚羟基甲基化、羧酸酯化、酯变成酰肼；下排 D→E→F→G 是酰肼变成醛、醛接上一条含 CN 的侧链、最后和胍成嘧啶环。第（1）（2）问读官能团就能拿分，真正要动脑的是第（3）（4）问。',
    checkpoints: [
      {
        id: 'c1',
        title: '第（1）（2）问：E 的官能团、B→C 反应类型与试剂 X',
        prompt: 'E 的结构里有哪些官能团？B 到 C 分子式多了什么，羧基变成了什么？反应类型怎么写？X 是什么？',
        expectedKeywords: ['醛基', '醚键', '酯化', '取代', 'CH3OH'],
        successFeedback: '对！E 含醛基和醚键；B→C 是羧酸与甲醇的酯化反应（属取代反应），X 为 CH₃OH。',
        diagnostics: {
          missed_condition: '看 E 的结构：顶部是 —CHO，苯环上三个 —OCH₃，所以官能团是醛基和醚键，不要写成“羟基”。',
          wrong_model: '酯化反应属于取代反应，答题最好写“酯化反应（或取代反应）”；X 只有一个碳，是 CH₃OH 不是 CH₃CH₂OH。',
          tool_conversion_stuck: 'B 的分子式 C₁₀H₁₂O₅ 与 C 的 C₁₁H₁₄O₅ 正好差 CH₂，产物又多一个 —OCH₃ 的甲基，所以醇是甲醇。',
          calculation_slip: '“醛基”“醚键”写名称不写结构式；CH₃OH 的结构简式要完整写出 O—H 或至少 CH₃OH。',
        },
      },
      {
        id: 'c2',
        title: '第（3）问：F 与 Br₂ 加成后的手性碳',
        prompt: 'F 的碳碳双键两端分别连着哪些基团？加上一分子 Br₂ 后，哪几个碳变成饱和碳？每个碳所连的四个基团是否都不同？',
        expectedKeywords: ['2', '加成', '四个不同基团', 'CHBr', 'CBr'],
        successFeedback: '准确！加成后苄位碳连 Ar、H、Br、C2，另一碳连 CN、CH₂OCH₃、Br、C1，都是四个不同基团，共 2 个手性碳。',
        diagnostics: {
          missed_condition: '先把 F 的结构补完整：Ar—CH=C(CN)—CH₂OCH₃，C=C 两端一个是 CH，一个是 C(CN)(CH₂OCH₃)。',
          wrong_model: '手性碳要求饱和碳连四个不同基团，不能只看“连了 Br”就下结论。',
          tool_conversion_stuck: '写出加成产物：Ar—CHBr—CBr(CN)(CH₂OCH₃)。对每个碳列出四个基团：C1 为 Ar/H/Br/C2；C2 为 Br/CN/CH₂OCH₃/C1，均不同。',
          calculation_slip: '个数是 2，别把苄位碳漏掉；—CH₂OCH₃ 的 CH₂ 连两个 H，不算手性碳。',
        },
      },
      {
        id: 'c3',
        title: '第（4）（5）问：同分异构体 10 种与异烟肼路线',
        prompt: 'B 比 A 多几个 CH₂？“属于 A 的同系物”说明异构体必须含哪些官能团？苯环 4 个取代基分别是什么？“苯环上一氯代物只有一种”能确定几种苯环排布？—C₃H₆COOH 有几种连接方式？异烟酸和异烟肼的结构分别是什么？',
        expectedKeywords: ['10', '3个酚羟基', 'C3H6COOH', '2种', '5种', '异烟酸', 'CONHNH2'],
        successFeedback: '完整！同系物要求 3 个酚羟基 + 1 个羧基，4 个取代基为 3×OH 与 —C₃H₆COOH；苯环排布 2 种、侧链 5 种，2×5=10；Y 是异烟酸，异烟肼为吡啶-4-甲酰肼。',
        diagnostics: {
          missed_condition: '第（4）问先看分子式：B 为 C₁₀H₁₂O₅，A 为 C₇H₆O₅，差 C₃H₆，所以同系物的碳数也要落在 C₃H₆ 的增量里。',
          wrong_model: '“同系物”不是“同分异构”，它要求官能团种类和数目都相同；B 不是 C₃H₆ 加在苯环上，而是三个酚羟基必须保留。',
          tool_conversion_stuck: '苯环排布：把 —C₃H₆COOH 放在 1 位，3 个 —OH 只有 2,4,6 与 3,4,5 两种排法能让剩余两个 H 通过对称面互换（一氯代物只有一种）；侧链：正丁酸骨架接苯环 3 种（α、β、γ 位），2-甲基丙酸骨架 2 种（次甲基、甲基），共 5 种。',
          calculation_slip: '2×5=10，不是 2+5；第（5）问方程式配平：2 异烟醛 + O₂ → 2 异烟酸，异烟肼写作 —C(=O)NHNH₂。',
        },
      },
    ],
    closingSummary: [
      '有机路线先列“官能团账单”：酚羟基成醚、羧酸酯化、酯肼解成酰肼、酰肼氧化成醛、醛与含 α-H 的腈缩合成 α,β-不饱和腈、再与胍环化成嘧啶。',
      '手性碳要把加成产物写出来，逐个核对每个饱和碳所连的四个基团；同分异构计数按“同系物定官能团 → 对称性定苯环排布 → 碳架定侧链异构 → 相乘”四步走。',
      '信息迁移题从产物反推：Y 能酯化就是羧酸，异烟酸乙酯与水合肼反应得到酰肼，和 C→D 同一模型。',
    ],
    variantQuestion:
      '如果把第（4）问的条件③“苯环上一氯代物只有一种”改为“苯环上有 2 个取代基”，其他条件不变，B 的同分异构体还有多少种？请口述苯环 2 个取代基如何拆分 3 个酚羟基与 1 个羧基，以及可能产生的异构数变化。',
  },
}
