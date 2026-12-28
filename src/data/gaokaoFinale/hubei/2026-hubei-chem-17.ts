/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-17.ts
 * @description 2026 年湖北卷化学第 17 题（有机推断与合成 · 双路线对比与氯醇–环氧化物可逆转化）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem17: FinaleProblem = {
  id: '2026-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '激酶抑制剂中间体 E 双路线合成：臭氧化、选择性还原与环氧化物开环',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 10–11 页',
  stem: [
    '化合物 E 是某类激酶抑制剂的合成中间体，其制备工艺路线 a 如下（见图 1）：',
    '回答下列问题：',
    '（1）化合物 A 中 $-\\text{COOCH}_3$ 官能团的名称为 _______。',
    '（2）$\\text{A} \\rightarrow \\text{B}$ 的反应类型属于 _______。B 分子内含有 _______ 个手性碳原子。',
    '（3）B 和 C 质谱图中的分子离子峰的质荷比分别为 $195$ 和 $197$，推测 C 的结构简式为 _______。',
    '（4）$\\text{C} \\rightarrow \\text{D}$ 反应中 $\\text{NaBH}_4$ 的作用为 _______。',
    '路线 a 的总产率为 $11\\%$。为了优化 E 的合成工艺，某小组设计了路线 b（见图 2）：',
    '（5）$\\text{F} \\rightarrow \\text{G}$ 反应的化学方程式为 _______。',
    '（6）探究实验显示，G 与等物质的量碱反应，主要得到 H。H 与 $\\text{HCl}$ 反应得到 G；H 与足量强碱反应，酸化后得到 I。结构表征确认，I 的分子结构简式如图 3 所示。推测 H 的分子结构简式为 _______。',
    '（7）已知 $\\text{F} \\rightarrow \\text{G}$ 和 $\\text{G} \\rightarrow \\text{E}$ 的产率分别为 $90\\%$ 和 $70\\%$。路线 b 的优势有 _______（答一条即可）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q17-route-a.png',
      alt: '2026 湖北卷第 17 题路线 a 合成流程图',
      caption: '图 1：工艺路线 a（A → B → C → D → E）',
    },
    {
      src: 'gaokao-papers/hubei/2026/q17-route-b.png',
      alt: '2026 湖北卷第 17 题路线 b 合成流程图',
      caption: '图 2：优化工艺路线 b（F → G ⇌ H → I → E）',
    },
    {
      src: 'gaokao-papers/hubei/2026/q17-struct-i.png',
      alt: '中间体 I 的结构简式',
      caption: '图 3：第（6）问化合物 I 的结构简式',
    },
  ],
  officialAnswer: [
    '（1）酯基',
    '（2）取代反应；1',
    '（3）见下方解析图（将 B 的环外 $=\\text{CH}_2$ 断裂替换为 $=\\text{O}$，得到含酮羰基的双环产物，分子式 $\\text{C}_9\\text{H}_{11}\\text{NO}_4$，$M_r = 197$）',
    '（4）还原剂（选择性还原酮羰基为醇羟基，不还原酯基与酰胺基）',
    '（5）见下方解析图（F 中仲胺 $-\\text{NH}-$ 进攻环氧氯丙烷开环加成生成氯醇 G）',
    '（6）吡咯烷-2-甲酸甲酯的 N 原子上连有 $-\\text{CH}_2-$ 与环氧乙烷三元环构成的环氧化物，分子式 $\\text{C}_9\\text{H}_{15}\\text{NO}_3$（见下方勘误重绘结构图）',
    '（7）路线 b 总产率更高（$90\\% \\times 70\\% = 63\\%$ 对比路线 a 的 $11\\%$）、反应步骤更少、避免使用臭氧、副反应更少（答一条即可）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2026/q17-ans-c.png',
      alt: '化合物 C 的结构简式',
      caption: '解析图 1：第（3）问化合物 C（环外酮羰基，Mr=197）',
    },
    {
      src: 'gaokao-papers/hubei/2026/q17-ans-f-to-g.png',
      alt: 'F 到 G 的开环加成反应方程式',
      caption: '解析图 2：第（5）问 F → G 反应方程式',
    },
    {
      src: 'gaokao-papers/hubei/2026/q17-ans-h-fixed.png',
      alt: '勘误重绘的环氧化物 H 结构简式',
      caption: '解析图 3（勘误重绘）：第（6）问环氧化物 H（C₉H₁₅NO₃）结构简式',
    },
  ],
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '原 PDF 为第三方整理重排版（以省考试院官方评分细则为准），经独立结构验算修正三处排版笔误：①（2）B 分子式为 $\\text{C}_{10}\\text{H}_{13}\\text{NO}_3$，仅连有 $-\\text{COOCH}_3$ 的桥头季碳连接 4 个不同基团，故手性碳数为 **1**（原网络解析误写 2）；②（3）C 为环外**酮**而非“醛基”；③（6）原网络版答案图错画成不稳定烯醇，已按 $\\text{G} \\xrightleftharpoons[\\text{HCl}]{\\text{碱}} \\text{H} \\xrightarrow{\\text{强碱}} \\text{I}$ 氯醇—环氧化物可逆转化与分子式 $\\text{C}_9\\text{H}_{15}\\text{NO}_3$ 重绘正确结构图。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团识别与选择性还原',
          textbookModule: '选择性必修三',
          coreIdea: '对比 $\\text{C} \\to \\text{D}$ 转化前后的结构变化，识别 $\\text{NaBH}_4$ 只选择性还原酮羰基为醇羟基，而酯基与酰胺基保持不变。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '反应类型与质荷比差值推断',
          textbookModule: '选择性必修三',
          coreIdea: '根据分子离子峰 $195 \\to 197$（$+2$），对照 $=\\text{CH}_2$（14）替换为 $=\\text{O}$（16）的精确质量差锁定臭氧化断键产物。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '双路线合成评估与环氧化合物转化',
          textbookModule: '选择性必修三',
          coreIdea: '利用总产率计算（步步相乘）比较路线优劣，并理解氯醇与环氧化物在碱/酸条件下的可逆开闭环。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
      ],
      stitchingPoints: [
        '用质荷比 $195 \\to 197$ 的“$+2$”巧妙提示臭氧化断键是将碳碳双键一端的 $=\\text{CH}_2$ 换成 $=\\text{O}$，无缝衔接下一步 $\\text{NaBH}_4$ 还原成仲醇 D。',
        '在路线 b 中通过“G $\\rightleftharpoons$ H $\\to$ I”将环氧化物的“开环加成”和“碱促关环再开环”串联成一个精巧的可逆平衡开关。',
      ],
      disguises: [
        '采用双环杂环骨架和陌生的 $\\text{O}_3/(\\text{CH}_3)_2\\text{S}$、氟化试剂等外壳，掩盖“官能团变化差量”与“氯醇关环”两大高中核心判断。',
        '第（2）问把连有氮原子的桥头位置画在中间，容易让考生误把氮原子或另一个对称性碳数错成第二个手性碳。',
      ],
    },
    conditionTable: [
      {
        signal: 'B 的质荷比 $195$，C 的质荷比 $197$，条件 $\\text{O}_3, (\\text{CH}_3)_2\\text{S}$',
        triggeredModel: '烯烃臭氧化断键与相对分子质量差值核算',
        hiddenTrap: '误以为双键加成了 $\\text{H}_2$（忽视氧化试剂 $\\text{O}_3$）',
        firstAction: '算 $197 - 195 = 2 = 16(\\text{O}) - 14(\\text{CH}_2)$，把环外 $=\\text{CH}_2$ 直接换成 $=\\text{O}$',
      },
      {
        signal: 'B 分子含吡咯烷双环结构，问手性碳原子个数',
        triggeredModel: '手性碳定义（连有 4 个不同基团的饱和碳）',
        hiddenTrap: '误把桥头 N 原子或环上 $-\\text{CH}_2-$ 算入手性碳',
        firstAction: '逐个排查分子中所有 $\\text{sp}^3$ 杂化碳原子，仅连有 $-\\text{COOCH}_3$ 的桥头季碳满足条件',
      },
      {
        signal: '$\\text{C} \\xrightarrow{\\text{NaBH}_4/\\text{乙醇}} \\text{D}$，酯基和酰胺基不变',
        triggeredModel: '还原剂选择性对比（$\\text{NaBH}_4$ vs $\\text{LiAlH}_4$）',
        hiddenTrap: '答成“催化剂”或误以为会还原酯基',
        firstAction: '对照 C 与 D 仅酮羰基变为羟基，锁定 $\\text{NaBH}_4$ 为还原剂',
      },
      {
        signal: 'G（氯醇）$\\xrightleftharpoons[\\text{HCl}]{\\text{碱}}$ H（$\\text{C}_9\\text{H}_{15}\\text{NO}_3$）',
        triggeredModel: '氯醇与环氧化物的可逆关环/开环',
        hiddenTrap: '忽略分子式比 G 少 1 个 $\\text{HCl}$，误写成消去双键的烯醇',
        firstAction: '由“G 脱 HCl 得 H、H 加 HCl 回到 G”锁定分子内取代生成环氧乙烷三元环',
      },
      {
        signal: '路线 a 总产率 $11\\%$，路线 b 两步分别为 $90\\%$ 与 $70\\%$',
        triggeredModel: '多步合成总产率计算',
        hiddenTrap: '直接把 $90\\%$ 和 $70\\%$ 取平均或相加',
        firstAction: '相乘得 $0.90 \\times 0.70 = 63\\%$，再与 $11\\%$ 对比总结优势',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '官能团识别、取代反应与手性碳排查',
        scorePoint: '官能团 + 反应类型 + 手性碳',
        derivation:
          'A 中 $-\\text{COOCH}_3$ 为**酯基**。$\\text{A} \\to \\text{B}$ 时 $\\text{N}-\\text{H}$ 与二氯代烷脱去 2 分子 $\\text{HCl}$ 成环，属于**取代反应**。\n排查 B 分子中所有饱和碳原子：其余均为 $-\\text{CH}_2-$，只有同时连接 $-\\text{COOCH}_3$、$\\text{N}$ 及两条不同环链的桥头季碳满足 4 个不同基团，故手性碳数为 **1**（另一桥头原子为 $\\text{N}$，不是碳）。',
      },
      {
        id: 's2',
        title: '用质荷比差量“$+2$”秒推 C 并确定 $\\text{NaBH}_4$ 作用',
        scorePoint: '质谱差值推断 + 选择性还原',
        isDecisiveMove: true,
        motivation:
          '即使不熟悉 $\\text{O}_3/(\\text{CH}_3)_2\\text{S}$ 的反应名称，看到分子量只增加了 $2$，再联系环外 $=\\text{CH}_2$（式量 14）和氧原子（式量 16），马上就能反推出反应只是把 $=\\text{CH}_2$ 切掉换成了 $=\\text{O}$。',
        derivation:
          'B 经臭氧化还原水解，环外碳碳双键断裂转化为酮羰基（见解析图 1，分子式 $\\text{C}_9\\text{H}_{11}\\text{NO}_4$，$M_r = 197$），与 D 中对应位置的羟基完美衔接。\n$\\text{C} \\to \\text{D}$ 时 $\\text{NaBH}_4$ 只将酮羰基还原为仲醇羟基，而保留酯基与酰胺基，其作用为**还原剂**。',
      },
      {
        id: 's3',
        title: '还原 F→G 并识破 G ⇌ H 的环氧化物开关',
        scorePoint: '开环加成 + 氯醇关环',
        isDecisiveMove: true,
        motivation:
          '很多同学看到“G 脱 HCl 得 H”会习惯性想成消去生成碳碳双键，但这会让产物变成极不稳定的烯醇且无法解释后面 H 加 $\\text{HCl}$ 又可逆回到 G。由分子式差值结合信息迁移，可锁定 G 分子内脱去 $\\text{HCl}$ 关环生成**环氧化物 H**。',
        derivation:
          '① $\\text{F} \\to \\text{G}$：F 与环氧氯丙烷发生开环加成反应得到氯醇 G（见解析图 2）。\n② $\\text{G} \\xrightleftharpoons[\\text{HCl}]{\\text{碱}} \\text{H}$：对比 H（$\\text{C}_9\\text{H}_{15}\\text{NO}_3$）与 G 的分子式，H 比 G 恰好少 $1$ 分子 $\\text{HCl}$；且 H 与 $\\text{HCl}$ 反应可重新生成 G，结合已知环氧环易开环规律，锁定 H 为分子内脱去 $\\text{HCl}$ 关环生成的**环氧化物**（结构见解析图 3）。',
        extensionNote:
          '进阶机理视角：在足量强碱作用下，H 中酯基邻位的 $\\alpha$-碳原子去质子化形成亲核碳负离子，分子内进攻环氧乙烷三元环发生开环成键，关合形成五元双环醇 I（该反应机理属大学有机化学范畴，大题作答只需按信息迁移推导结构即可）。',
      },
      {
        id: 's4',
        title: '双路线总产率对比评价',
        scorePoint: '绿色化学与合成路线评估',
        derivation:
          '路线 b 总产率为 $90\\% \\times 70\\% = 63\\%$，远高于路线 a 的 $11\\%$；同时步骤显著缩短、副反应更少，且避开了危险的臭氧氧化步骤。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先别被双环结构吓到，拿 B 的分子离子峰 $195$ 和 C 的 $197$ 相减：只多了 $2$。对比 $=\\text{CH}_2$（14）和 $=\\text{O}$（16），猜猜 C 把什么基团换掉了？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '排查 B 的手性碳时，拿笔圈出所有连着单键的 **C 原子**（别圈 N 原子！），数数有几个 C 同时连着 4 个不同的基团？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '路线 b 中 G 脱 1 分子 HCl 得 H，且 H 加 HCl 又变回 G。想想 G 里相邻的两个官能团（$-\\text{OH}$ 和 $-\\text{CH}_2\\text{Cl}$）在碱里是消成不稳定烯醇，还是分子内关环？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '用总产率算一笔账：路线 b 两步各是 $90\\%$ 和 $70\\%$，总产率是相加、平均还是相乘？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：环氧氯丙烷与氨的反应',
      statement:
        '向环氧氯丙烷中加入等物质的量仲胺 $\\text{R}_2\\text{NH}$ 先得氯醇中间体 M；随后向 M 中加入 $1\\,\\text{mol}$ $\\text{NaOH}$ 溶液生成 N，若再往 N 中滴加稀盐酸，又可得到 M。',
      oralRequirement:
        '只需口述：（1）M → N 发生的反应类型与脱去的无机小分子；（2）N 含有的特征三元环名称。',
      referenceApproach:
        'M → N 为分子内取代（脱去 $1$ 分子 $\\text{HCl}$），N 含有环氧乙烷（三元醚）环；滴加 HCl 时 $\\text{Cl}^-$ 进攻环氧环使其重新开环恢复为氯醇 M。',
    },
  },
  coachScript: {
    openingMessage:
      '这道双环合成题看着唬人，其实第一步只需要做道减法。对比路线 a 里 B（195）和 C（197）的分子量，你发现发生什么转化了？',
    checkpoints: [
      {
        id: 'c1',
        title: '排查手性碳与推 C 结构',
        prompt: 'B 的分子量 195 经臭氧化变成 C（197），差值 +2，C 把环外 $=\\text{CH}_2$ 换成了什么？另数数 B 有几个手性**碳**？',
        expectedKeywords: ['=O', '酮', '羰基', '1'],
        successFeedback: '非常敏锐！质量差 +2 直接锁定了环外酮羰基，且精准排除了桥头 N 原子。',
        diagnostics: {
          missed_condition: '注意题目问的是“手性碳原子”个数，桥头位置那个 N 原子不能算数。',
          wrong_model: '臭氧化试剂 $\\text{O}_3$ 会切断双键并引入氧，不是简单加氢。',
          tool_conversion_stuck: '算一算氧原子 16 减去 $\\text{CH}_2$ 的 14 正好等于 2，这就是突破口。',
          calculation_slip: '把 B 上所有 $\\text{CH}_2$ 排除掉后，只剩连酯基的那个桥头季碳有 4 个不同基团。',
        },
      },
      {
        id: 'c2',
        title: '破解 G ⇌ H 的可逆转化',
        prompt: '路线 b 中氯醇 G 加等量碱脱去 HCl 得 H，H 加 HCl 又变回 G。H 是消去双键，还是分子内关环生成的环氧化物？',
        expectedKeywords: ['环氧化物', '关环', '三元环', '环氧'],
        successFeedback: '太棒了！氯醇在碱中关成环氧乙烷环、在酸中可逆开环回氯醇，逻辑彻底通顺。',
        diagnostics: {
          missed_condition: '对比路线 b 里 H 的分子式 $\\text{C}_9\\text{H}_{15}\\text{NO}_3$，它比 G 少了一个 H 和一个 Cl。',
          wrong_model: '消去生成双键会得到不稳定的烯醇结构，且很难再按题目描述直接加 HCl 可逆回到原来的氯醇 G。',
          tool_conversion_stuck: '想象 G 侧链上的 $-\\text{OH}$ 在碱里变成氧负离子，顺手把隔壁的 $-\\text{Cl}$ 踢出去成环。',
          calculation_slip: '核对不饱和度：环氧化物和双键不饱和度相同，都是 +1，分子式完全吻合。',
        },
      },
      {
        id: 'c3',
        title: '比较两条合成路线的优劣',
        prompt: '已知路线 b 两步产率分别是 $90\\%$ 和 $70\\%$，它的总产率是多少？相比路线 a 的 $11\\%$ 有什么优势？',
        expectedKeywords: ['63%', '高', '少', '产率'],
        successFeedback: '全部通关！你已经掌握了有机合成里“看差量、辨环合、算总收率”的三大绝招。',
        diagnostics: {
          missed_condition: '回看题干第（7）问开头，路线 a 的总产率已经给出来了是 $11\\%$。',
          wrong_model: '多步连续合成的总产率要按概率逐级衰减，不能取平均。',
          tool_conversion_stuck: '直接计算 $0.90 \\times 0.70$ 即可得到路线 b 的总产率。',
          calculation_slip: '再算一遍 $90\\% \\times 70\\% = 63\\%$，是不是比 $11\\%$ 高出很多？',
        },
      },
    ],
    closingSummary: [
      '陌生有机反应优先盯质荷比差值与原子增减，"$195 \\to 197$"瞬间就能翻译成"$=\\text{CH}_2$ 换 $=\\text{O}$"。',
      '排查手性碳先划掉氮、氧和所有 $-\\text{CH}_2-$，只盯剩下的 $\\text{sp}^3$ 碳原子就不会数错。',
      '氯醇遇碱可逆脱 HCl 通常指向环氧化物关环，而非贸然写成不稳定烯醇。',
    ],
    variantQuestion:
      '如果把 $\\text{C} \\to \\text{D}$ 的还原剂从温和的 $\\text{NaBH}_4$ 换成强还原剂 $\\text{LiAlH}_4$，分子里的酯基和酰胺基还能保住吗？先口述判断依据。',
  },
}
