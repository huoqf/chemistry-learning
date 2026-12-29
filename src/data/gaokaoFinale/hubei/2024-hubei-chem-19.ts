/**
 * @file src/data/gaokaoFinale/hubei/2024-hubei-chem-19.ts
 * @description 2024 年湖北卷化学第 19 题（有机推断与合成 · 内酰胺 F 合成与酸性保护氨基）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2024HubeiChem19: FinaleProblem = {
  id: '2024-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2024,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '内酰胺 F 合成路线：氰基加氢保护、烯胺重排与哌啶副产物推断',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2024年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 22–26 页',
  stem: [
    '某研究小组按以下路线（见图 1）对内酰胺 F 的合成进行了探索：',
    '回答下列问题：',
    '（1）从实验安全角度考虑，$\\text{A} \\rightarrow \\text{B}$ 中应连有吸收装置，吸收剂为 _______。',
    '（2）C 的名称为 _______，它在酸溶液中用甲醇处理，可得到制备 _______（填标号）的原料。',
    'a. 涤纶    b. 尼龙    c. 维纶    d. 有机玻璃',
    '（3）下列反应中不属于加成反应的有 _______（填标号）。',
    'a. $\\text{A} \\rightarrow \\text{B}$    b. $\\text{B} \\rightarrow \\text{C}$    c. $\\text{E} \\rightarrow \\text{F}$',
    '（4）写出 $\\text{C} \\rightarrow \\text{D}$ 的化学方程式 _______。',
    '（5）已知酮与伯胺缩合可生成亚胺（见图 2）。然而，E 在室温下主要生成 G（见图 3），原因是 _______。',
    '（6）已知亚胺易被还原。$\\text{D} \\rightarrow \\text{E}$ 中，催化加氢需在酸性条件下进行的原因是 _______，若催化加氢时，不加入酸，则生成分子式为 $\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$ 的化合物 H，其结构简式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2024/q19-synthesis.png',
      alt: '2024 湖北卷第 19 题内酰胺 F 合成路线',
      caption: '图 1：内酰胺 F 的合成路线（A → B → C → D → E → F）',
    },
    {
      src: 'gaokao-papers/hubei/2024/q19-known-imine.png',
      alt: '第（5）问已知亚胺缩合反应',
      caption: '图 2：已知反应（酮与伯胺缩合生成亚胺）',
    },
    {
      src: 'gaokao-papers/hubei/2024/q19-struct-g.png',
      alt: '第（5）问化合物 G 结构简式',
      caption: '图 3：室温下生成的化合物 G（含氮六元环烯胺）',
    },
  ],
  officialAnswer: [
    '（1）$\\text{NaOH}$ 溶液（或其他碱液）',
    '（2）① 2-甲基-2-丙烯腈（甲基丙烯腈、异丁烯腈）；② d',
    '（3）bc',
    '（4）见下方解析图 1（C 与乙酰乙酸乙酯在 $\\text{K}_2\\text{CO}_3$ 作用下发生加成反应生成 D 的完整方程式）',
    '（5）亚胺不稳定，易发生重排反应生成共轭体系更稳定的烯胺化合物 G',
    '（6）① 使生成的氨基质子化转化为铵盐（$-\\text{NH}_3^+$），防止氨基与分子内酮羰基缩合生成亚胺并进一步被还原为副产物 H（保护氨基）；② 将 G 环内碳碳双键加氢饱和后的含氮六元环结构（$\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$，见下方勘误重绘结构图）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2024/q19-ans-c-to-d.png',
      alt: '第（4）问 C → D 完整化学方程式',
      caption: '解析图 1：第（4）问 C → D 完整化学方程式',
    },
    {
      src: 'gaokao-papers/hubei/2024/q19-ans-h-fixed.png',
      alt: '勘误重绘的化合物 H 结构简式',
      caption: '解析图 2（勘误重绘）：第（6）② 化合物 H（C₁₀H₁₉NO₂，饱和含氮六元环）结构简式',
    },
  ],
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '原 DOCX 为学科网第三方解析卷（以省考试院官方评分细则为准），经独立验算校准两处：①（6）① 原解析口径写为“促进亚胺还原成氨基”，与“不加酸生成 H”及箭头“② $\\text{OH}^-$”脱保护流程不自洽，本库按酸性使氨基质子化为 $-\\text{NH}_3^+$、防止与酮羰基缩合生成亚胺及副产物 H 校准；②（6）② 原解析配图误画成环己烷外接 $-\\text{NH}_2$，已按“G 环内双键催化加氢饱和”修正并重绘为含氮六元环（$\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团性质与有机反应类型',
          textbookModule: '选择性必修三',
          coreIdea: '识别 HCN 有毒需碱液吸收；分辨加成（A→B）、消去（B→C）与分子内取代成内酰胺（E→F）。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '信息迁移（亚胺—烯胺互变与加氢）',
          textbookModule: '选择性必修三',
          coreIdea: '对比图 2（亚胺 $\\text{C}=\\text{N}$）与图 3（G 中 $\\text{C}=\\text{C}-\\text{NH}$）识别双键重排；结合“亚胺易被还原”推出不加酸时生成饱和哌啶环 H。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '氨基质子化保护策略',
          textbookModule: '选择性必修三',
          coreIdea: '利用氨基的碱性在酸中转化为 $-\\text{NH}_3^+$，暂时屏蔽其与分子内酮羰基的缩合反应，需要关环时再加 $\\text{OH}^-$ 释放游离 $-\\text{NH}_2$。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开保护基与逆合成母题',
        },
      ],
      stitchingPoints: [
        '把第（5）问“G 的烯胺结构”与第（6）问“亚胺易被还原”直接扣在一起——H 就是把 G 环里的那根双键彻底加氢饱和！',
        '用反应箭头上标明的“① $\\text{H}_2,\\,\\text{H}^+$, 催化剂 ② $\\text{OH}^-$”解释为什么要先加酸再加碱，首尾呼应保护基逻辑。',
      ],
      disguises: [
        '题目画出复杂含氧/氮六元杂环，第（4）问其实只是 C 与常见 $\\beta$-酮酸酯（乙酰乙酸乙酯）的简单加成，原子守恒一眼就能看穿。',
        '第（6）②给出分子式 $\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$ 诱导考生硬猜异构体，实际对比 G（$\\text{C}_{10}\\text{H}_{17}\\text{NO}_2$）只多了 2 个 H！',
      ],
    },
    conditionTable: [
      {
        signal: 'A → B 使用 $\\text{HCN}$',
        triggeredModel: '有毒酸性气体尾气处理',
        hiddenTrap: '误写“水吸收”（$\\text{HCN}$ 为极弱酸、水吸收不彻底）',
        firstAction: '填 $\\text{NaOH}$ 溶液（或其他碱液）',
      },
      {
        signal: 'C 在酸溶液中用甲醇处理',
        triggeredModel: '高分子单体识别',
        hiddenTrap: '混淆有机玻璃与涤纶/尼龙单体',
        firstAction: '甲基丙烯腈醇解可得甲基丙烯酸甲酯，对应**有机玻璃（d）**',
      },
      {
        signal: 'D → E：① $\\text{H}_2,\\,\\text{H}^+$, 催化剂 ② $\\text{OH}^-$',
        triggeredModel: '酸性保护氨基防分子内缩合',
        hiddenTrap: '忽视 E 同时含有 $-\\text{NH}_2$ 与酮羰基两个易自缩合基团',
        firstAction: '写出“使氨基质子化为 $-\\text{NH}_3^+$，防止与酮羰基缩合生成亚胺及副产物 H”',
      },
      {
        signal: '不加酸时生成 H（$\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$），已知亚胺易被还原',
        triggeredModel: '分子式差量“$+\\text{H}_2$”秒推结构',
        hiddenTrap: '自己另起炉灶乱画环己烷或开链胺',
        firstAction: '对比 G（$\\text{C}_{10}\\text{H}_{17}\\text{NO}_2$），直接将 G 的环内双键加氢饱和得 H',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '安全吸收、命名、单体与反应类型',
        scorePoint: '有机基础 + 高分子',
        derivation:
          '$\\text{HCN}$ 有毒且显弱酸性，应使用 **$\\text{NaOH}$ 溶液（或其他碱液）**吸收。\nC 的名称为 **2-甲基-2-丙烯腈**（也可答甲基丙烯腈、异丁烯腈）；它在酸溶液中用甲醇处理可得到甲基丙烯酸甲酯，用于制备**有机玻璃（d）**。\n反应类型：A→B 为加成，B→C 为消去（脱 $\\text{H}_2\\text{O}$），E→F 为分子内取代（脱乙醇生成内酰胺），故不属于加成的为 **bc**。',
      },
      {
        id: 's2',
        title: '由 D 倒推 $\\text{C}_6\\text{H}_{10}\\text{O}_3$ 与亚胺重排解释',
        scorePoint: '结构拆解 + 稳定性解释',
        derivation:
          '对比 C（$\\text{C}_4\\text{H}_5\\text{N}$）与 D（$\\text{C}_{10}\\text{H}_{15}\\text{NO}_3$），分子式恰好等于 $\\text{C} + \\text{C}_6\\text{H}_{10}\\text{O}_3$，故 C 与**乙酰乙酸乙酯**（见解析图 1）在 $\\text{K}_2\\text{CO}_3$ 作用下发生加成反应生成 D。\n对照图 2 已知亚胺结构与图 3 的 G：E 中氨基与酮羰基先缩合生成的**亚胺不稳定，易发生重排反应生成共轭体系更稳定的烯胺化合物 G**。',
      },
      {
        id: 's3',
        title: '保护氨基原理与“差 2 个 H”秒推副产物 H',
        scorePoint: '保护基策略 + 信息迁移',
        isDecisiveMove: true,
        motivation:
          '看到“不加酸生成 H（$\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$）”，千万别从零去画！直接数一下图 3 里 G 的分子式是 $\\text{C}_{10}\\text{H}_{17}\\text{NO}_2$——只差 2 个 H，再结合题干“亚胺易被还原”，答案就是把 G 环内双键擦掉变成单键！',
        derivation:
          '① $\\text{D} \\rightarrow \\text{E}$ 在酸性条件下进行，可**使生成的氨基质子化转化为铵盐（$-\\text{NH}_3^+$），防止氨基与分子内酮羰基缩合生成亚胺并进一步被还原为副产物 H**。\n② 若不加酸，亚胺/烯胺 G 会继续被 $\\text{H}_2$ 加成还原，饱和环内碳碳双键得到含氮六元环 **H**（见解析图 2 勘误重绘）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看（3）：E → F 脱去了什么小分子（对照 E 的酯基与 F 的内酰胺）？它属于加成反应吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '对比（5）的已知亚胺（含 $\\text{C}=\\text{N}$）和 G（含 $\\text{C}=\\text{C}-\\text{NH}$）：两者的区别就是双键和氢搬了个家。为什么偏爱 G？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '数一数 E 分子里哪两个官能团一旦见面就会发生已知（5）的缩合？加酸（$\\text{H}^+$）怎么把其中一个暂时“蒙住”？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '用分子式做核对：G 是 $\\text{C}_{10}\\text{H}_{17}\\text{NO}_2$，H 是 $\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$，你画出的 H 正好比 G 多 2 个 H 吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：氨基酮的酸碱开关保护',
      statement:
        '某分子一端含 $-\\text{CN}$、另一端含 $-\\text{CHO}$，现需经催化加氢先得到含 $-\\text{CH}_2\\text{NH}_2$ 和 $-\\text{CHO}$ 的产物而不让两者自缩合。',
      oralRequirement:
        '只需口述：催化加氢时应加入何种介质保护氨基？后处理时再加入何种试剂放出游离氨基？',
      referenceApproach:
        '加氢时加入酸（$\\text{H}^+$）使新生成的氨基转化为 $-\\text{NH}_3^+$，屏蔽其与醛基的缩合；后处理时加入碱（$\\text{OH}^-$）中和释放游离 $-\\text{NH}_2$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道内酰胺合成题逻辑特别漂亮！我们先快速热身：A→B 用了剧毒 $\\text{HCN}$，该用什么吸收？第（3）问哪两个反应**不属于**加成？',
    checkpoints: [
      {
        id: 'c1',
        title: '安全吸收、单体与反应类型',
        prompt: '写出 $\\text{HCN}$ 的吸收剂、C 制得的常见高分子标号（a～d），以及（3）中不属于加成反应的标号。',
        expectedKeywords: ['NaOH', '碱', 'd', 'bc'],
        successFeedback: '基本功过硬！碱液吸收毒气、有机玻璃单体和消去/取代排除都拿下了。',
        diagnostics: {
          missed_condition: '看清（3）问的是“**不属于**加成反应”，别选成了 a。',
          wrong_model: '甲基丙烯腈酸解酯化生成甲基丙烯酸甲酯，是制备有机玻璃（d）的单体。',
          tool_conversion_stuck: 'E→F 脱去了乙醇小分子关成内酰胺，是取代反应；B→C 脱水成双键，是消去反应。',
          calculation_slip: '核对两道选择题：（2）②填 d，（3）填 bc。',
        },
      },
      {
        id: 'c2',
        title: '理解酸性保护氨基的作用',
        prompt: 'E 同时含 $-\\text{NH}_2$ 和酮羰基，极易发生已知（5）的缩合。由此说明 D→E 催化加氢为什么要加入酸（$\\text{H}^+$）？',
        expectedKeywords: ['保护', '质子化', 'NH3+', '防止', '缩合'],
        successFeedback: '非常透彻！“加酸变 $-\\text{NH}_3^+$ 防止自缩合”正是本题最值钱的合成策略。',
        diagnostics: {
          missed_condition: '结合第（5）问的已知反应和 D→E 箭头下面的“② $\\text{OH}^-$”一起思考。',
          wrong_model: '加酸不是为了加快双键加成，而是利用氨基碱性将其转化为 $-\\text{NH}_3^+$ 避免副反应。',
          tool_conversion_stuck: '答出“使氨基质子化成铵盐，防止氨基与酮羰基缩合生成亚胺”这一核心因果。',
          calculation_slip: '不用写复杂机理，抓牢“防止缩合 / 保护氨基”即可得分。',
        },
      },
      {
        id: 'c3',
        title: '差 2 个 H 锁定副产物 H',
        prompt: '图 3 的 G 分子式是 $\\text{C}_{10}\\text{H}_{17}\\text{NO}_2$，不加酸得到的 H 是 $\\text{C}_{10}\\text{H}_{19}\\text{NO}_2$。对比二者，H 是怎么由 G 变来的？',
        expectedKeywords: ['双键', '加氢', '饱和', '还原'],
        successFeedback: '全部通关！直接把 G 环内双键加氢饱和就能秒得 H，你已经掌握有机题的“差量法”了。',
        diagnostics: {
          missed_condition: '对比题干给出的 H 分子式与图 3 中 G 的分子式，正好相差 2 个 H。',
          wrong_model: 'H 仍然保留含氮六元环（哌啶环）和酯基，不是断环变成环己烷。',
          tool_conversion_stuck: '把图 3 里 G 的环内碳碳双键与 1 分子 $\\text{H}_2$ 加成还原成单键即可。',
          calculation_slip: '数一遍总原子数：6 环原子（5C+1N）+ 2 甲基（2C）+ 酯基（3C2O），共 10C、1N、2O。',
        },
      },
    ],
    closingSummary: [
      '同时含氨基与酮羰基的合成步骤，箭头上出现“① $\\text{H}^+$ ② $\\text{OH}^-$”一定是酸性保护氨基、碱性脱保护。',
      '已知亚胺结构却生成烯胺 G，记住底层驱动力：形成更大的共轭体系更稳定。',
      '推副产物 H 先算分子式差值：比 G 只多 2 个 H，直接把环内双键加氢饱和即可，绝不从零瞎猜。',
    ],
    variantQuestion:
      '如果第（6）问的反应在高压 $\\text{H}_2$ 和极强催化剂下进一步进行，H 分子里的哪个官能团最可能继续被破坏？口述判断。',
  },
}
