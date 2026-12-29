/**
 * @file src/data/gaokaoFinale/hubei/2023-hubei-chem-17.ts
 * @description 2023 年湖北卷化学第 17 题（有机推断与合成 · 乙烯构建双环二酮与分子内缩合异构体）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2023HubeiChem17: FinaleProblem = {
  id: '2023-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2023,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '碳骨架构建与双环合成：醇同分异构体、双烯反推与分子内缩合竞争',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 17–21 页',
  stem: [
    '碳骨架的构建是有机合成的重要任务之一。某同学从基础化工原料乙烯出发，针对二酮 H 设计了如下合成路线（见图 1）：',
    '回答下列问题：',
    '（1）由 $\\text{A} \\rightarrow \\text{B}$ 的反应中，乙烯的碳碳 _______ 键断裂（填“$\\pi$”或“$\\sigma$”）。',
    '（2）D 的同分异构体中，与其具有相同官能团的有 _______ 种（不考虑对映异构），其中核磁共振氢谱有三组峰，峰面积之比为 $9:2:1$ 的结构简式为 _______。',
    '（3）E 与足量酸性 $\\text{KMnO}_4$ 溶液反应生成的有机物的名称为 _______、_______。',
    '（4）G 的结构简式为 _______。',
    '（5）已知某缩合反应（见图 2），H 在碱性溶液中易发生分子内缩合从而构建双环结构，主要产物为 I（见图 3）和另一种 $\\alpha,\\beta$-不饱和酮 J，J 的结构简式为 _______。若经此路线由 H 合成 I，存在的问题有 _______（填标号）。',
    'a. 原子利用率低　　b. 产物难以分离　　c. 反应条件苛刻　　d. 严重污染环境',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2023/q17-synthesis.png',
      alt: '2023 湖北卷第 17 题乙烯至二酮 H 的合成路线图',
      caption: '图 1：由乙烯（A）出发构建二酮 H 的合成路线',
    },
    {
      src: 'gaokao-papers/hubei/2023/q17-known-aldol.png',
      alt: '2023 湖北卷第 17 题已知羟醛缩合反应式',
      caption: '图 2：第（5）问已知碱性条件下的缩合反应信息',
    },
    {
      src: 'gaokao-papers/hubei/2023/q17-struct-i.png',
      alt: '2023 湖北卷第 17 题主产物 I 的结构简式',
      caption: '图 3：第（5）问分子内缩合主产物 I 的结构简式',
    },
  ],
  officialAnswer: [
    '（1）$\\pi$',
    '（2）$7$；$(\\text{CH}_3)_3\\text{CCH}_2\\text{OH}$（2,2-二甲基-1-丙醇）',
    '（3）乙酸；丙酮',
    '（4）$\\text{CH}_2=\\text{C(CH}_3)\\text{CH}=\\text{CH}_2$（2-甲基-1,3-丁二烯，键线式见解析图 1）',
    '（5）见解析图 2（五元环羰基位于上方、甲基位于下方）；ab',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2023/q17-ans-g.svg',
      alt: '化合物 G（2-甲基-1,3-丁二烯）键线式',
      caption: '解析图 1：第（4）问二烯烃 G 的结构简式',
    },
    {
      src: 'gaokao-papers/hubei/2023/q17-ans-j.svg',
      alt: '副产物 J 的结构简式',
      caption: '解析图 2：第（5）问另一种 α,β-不饱和酮 J 的结构简式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2023 湖北卷解析卷与空白卷核验全部小问答案：（2）$\\text{C}_5\\text{H}_{11}-\\text{OH}$ 戊基共有 8 种结构异构，题目问“D 的同分异构体中”，须扣除 D 本身（2-甲基-2-丁醇），故为 **7** 种；（5）路线中格氏试剂与双烯合成均为【信息题素材】。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '烯烃加成断键与酸性 KMnO₄ 氧化断键',
          textbookModule: '选择性必修三',
          coreIdea: '烯烃加成只断开较弱的 $\\pi$ 键；强氧化剂切断碳碳双键，含氢端成酸、二取代端成酮。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '醇类同分异构体枚举与氢谱对称性',
          textbookModule: '选择性必修三',
          coreIdea: '熟记戊基 8 种异构体（扣除自身得 7 种），再以 $9:2:1$ 锁定含新戊基（叔丁基连亚甲基）的结构。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '双烯环加成反推与分子内缩合竞争',
          textbookModule: '选择性必修三',
          coreIdea: '按信息迁移逆向拆解六元环烯酮 H 得到共轭二烯 G；识别两个不对称酮羰基各自作为受体关环产生同分异构体 I 与 J。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
      ],
      stitchingPoints: [
        '将题给信息【信息题素材】（格氏试剂 $\\text{B}\\to\\text{C}\\to\\text{D}$、双烯合成 $\\text{G}\\to\\text{H}$、羟醛缩合 $\\text{H}\\to\\text{I/J}$）串成一条完整的碳骨架增环路线。',
        '从二酮 H 中两个酮羰基化学环境略微不同（受六元环双键和甲基位置影响），顺势考查竞争副产物 J 及工业分离痛点。',
      ],
      disguises: [
        '用 $\\text{Al}_2\\text{O}_3/\\Delta$ 催化脱水替代熟悉的浓硫酸脱水，用碱性 $\\text{KMnO}_4$ 低温邻二羟基化替代水合反应，本质都是“醇消去成烯烃”。',
        '第（2）问设问隐蔽：“D 的同分异构体”必须减掉 D 自身 1 种，写 8 种即失分。',
      ],
    },
    conditionTable: [
      {
        signal: '乙烯 $\\xrightarrow{\\text{HBr}}$ 溴乙烷',
        triggeredModel: '共价键类型与加成断键',
        hiddenTrap: '把 $\\pi$ 键和 $\\sigma$ 键记反',
        firstAction: '双键含 1 条 $\\sigma$ 和 1 条 $\\pi$，加成先断较弱的 $\\pi$ 键',
      },
      {
        signal: 'D($\\text{C}_5\\text{H}_{12}\\text{O}$) 相同官能团的同分异构体，氢谱 $9:2:1$',
        triggeredModel: '醇异构计数与等效氢对称性分析',
        hiddenTrap: '忘记扣除 D 本身而错填 8',
        firstAction: '按碳链（正戊烷 3、异戊烷 4、新戊烷 1）共 8 种减 1 得 7；$9$ 个等效 H 必有叔丁基 $-\\text{C(CH}_3)_3$',
      },
      {
        signal: 'E($\\text{CH}_3\\text{CH}=\\text{C(CH}_3)_2$) + 足量酸性 $\\text{KMnO}_4$',
        triggeredModel: '烯烃强氧化断键规律',
        hiddenTrap: '把左侧 $=\\text{CH}-\\text{CH}_3$ 误氧化成乙醛而非乙酸',
        firstAction: '在双键处一刀切开：左端有 H 氧化到底成乙酸，右端无 H 成丙酮',
      },
      {
        signal: '二醇 F $\\xrightarrow{\\text{Al}_2\\text{O}_3,\\,\\Delta}$ G，G 与双键二酮关环得 H',
        triggeredModel: '二元醇双分子内脱水与共轭二烯推断',
        hiddenTrap: '误把脱水产物写成单烯醇或炔烃',
        firstAction: '对比 F 分子式（含 2 个 $-\\text{OH}$）与 H 六元环，锁定脱 2 分子 $\\text{H}_2\\text{O}$ 生成共轭二烯异戊二烯',
      },
      {
        signal: 'H 含两个不等价酮羰基，发生分子内缩合得 I 和 J',
        triggeredModel: '对称性破缺与分子内缩合双产物',
        hiddenTrap: '忽视六元环上甲基与双键的相对位置，画出的 J 与 I 实际上是同一分子',
        firstAction: '先标出 H 两个乙酰基：上乙酰基进攻下羰基得 I，反过来下乙酰基进攻上羰基得 J',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '断键类型、醇异构体计数与烯烃氧化产物',
        scorePoint: '基础概念 + 同分异构 + 氧化规律',
        derivation:
          '① $\\text{A} \\to \\text{B}$ 为乙烯与 $\\text{HBr}$ 的加成反应，断裂碳碳 **$\\pi$** 键。\n② D 为 2-甲基-2-丁醇（$\\text{C}_5\\text{H}_{12}\\text{O}$），含羟基（醇类）的全部结构共有 $8$ 种（正戊醇 3 + 异戊醇 4 + 新戊醇 1），扣除 D 本身后剩余 **7** 种。核磁共振氢谱 $9:2:1$ 说明有 3 个完全等价的甲基（叔丁基），对应结构简式为 **$(\\text{CH}_3)_3\\text{CCH}_2\\text{OH}$**。\n③ E 为 $\\text{CH}_3\\text{CH}=\\text{C(CH}_3)_2$，在足量酸性 $\\text{KMnO}_4$ 下双键断裂，分别生成**乙酸**与**丙酮**。',
      },
      {
        id: 's2',
        title: '反推共轭二烯 G（异戊二烯）',
        scorePoint: '信息迁移与逆合成推断',
        isDecisiveMove: true,
        motivation:
          '单独看 F 在 $\\text{Al}_2\\text{O}_3$ 加热下脱水可能会纠结消去几分子水、双键画在哪里；但往右瞄一眼 H 里的六元环和双键位置，马上能锁定 G 必须是一个含 5 个碳的共轭二烯烃。',
        derivation:
          '对比 D $\\to$ E（$\\text{Al}_2\\text{O}_3,\\Delta$ 消去 $1$ 分子 $\\text{H}_2\\text{O}$），邻二醇 F 在同样条件下发生两次消去，脱去 $2$ 分子 $\\text{H}_2\\text{O}$ 生成 **2-甲基-1,3-丁二烯**（$\\text{CH}_2=\\text{C(CH}_3)\\text{CH}=\\text{CH}_2$，见解析图 1）。\n验证 $\\text{G} \\to \\text{H}$：G 与顺式不饱和二酮发生【信息题素材】双烯环加成反应，恰好拼出 H 中的六元环与双键位置。',
      },
      {
        id: 's3',
        title: '对比两个乙酰基对称性，写出副产物 J 并评价路线',
        scorePoint: '分子内缩合异构 + 绿色化学评价',
        isDecisiveMove: true,
        motivation:
          '看到 I 以后，不要凭感觉乱移双键！回到已知缩合反应式：一边是提供 $\\alpha$-H 的 $-\\text{CH}_3$，另一边是失氧成烯键的 $\\text{C}=\\text{O}$。H 上下两个乙酰基一模一样，唯一区别在于六元环上的甲基和双键打破了对称性，交换一下谁出 $\\alpha$-H、谁出氧，立刻就能画出 J。',
        derivation:
          '① 主产物 I 由上方乙酰基的 $\\alpha$-H 与下方乙酰基的羰基氧脱水成环（故 I 中羰基在下方、甲基在上方）；\n② 副产物 J 则由**下方**乙酰基的 $\\alpha$-H 与**上方**乙酰基的羰基氧脱水成环（故 J 中**羰基在上方、甲基在下方**，见解析图 2）。\n③ 因 H $\\to$ I 反应同时生成同分异构体 I 与 J，导致**原子利用率低（a）**且两种异构体性质相近、**产物难以分离（b）**，选 **ab**（反应仅需碱性水溶液加热，条件温和、无严重污染，排除 cd）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '第（2）问数醇类异构体时，先数出戊基 $\\text{C}_5\\text{H}_{11}-$ 的全部 8 种异构体——但题目问的是“D 的同分异构体”，记得减掉谁？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '推断 G 时别只盯着 F，对照右边的 H：把 H 六元环连着两个乙酰基的碳拆开，剩下的 5 碳共轭片段长什么样？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '画副产物 J 前先盯着图 3 的 I：I 的五元环上羰基在**下**、甲基在**上**。如果换成下面那个乙酰基出 $-\\text{CH}_3$、上面那个出 $\\text{C}=\\text{O}$，五元环该怎么翻？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（5）问选路线缺陷时，回看实验条件“NaOH 水溶液加热”——它既不苛刻也谈不上严重污染，真正头疼的是什么？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：1,3-丁二烯与马来酸酐的环加成',
      statement:
        '向 2-氯-1,3-丁二烯中加入对称的烯二酮并加热发生环加成得 M，再在碱性水溶液中加热进行分子内缩合。',
      oralRequirement:
        '只需口述：（1）如果二酮上下完全对称，但二烯烃上多了一个氯原子取代，分子内缩合可能生成几种 $\\alpha,\\beta$-不饱和双环酮？（2）写出与酸性 $\\text{KMnO}_4$ 作用时 $\\text{CH}_2=\\text{C(CH}_3)_2$ 的氧化产物名称。',
      referenceApproach:
        '氯原子的位置打破了上下对称性，两个羰基互换供受角色仍会生成 **2** 种异构体；$\\text{CH}_2=\\text{C(CH}_3)_2$ 含端基 $=\\text{CH}_2$（氧化成 $\\text{CO}_2$）和二取代端（氧化成丙酮）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道合成题把醇的异构、烯烃氧化和双烯关环串在了一起。先从基础问起步：乙烯加 HBr 断的是什么键？D($\\text{C}_5\\text{H}_{12}\\text{O}$) 有多少种同类同分异构体？',
    checkpoints: [
      {
        id: 'c1',
        title: '断键与醇同分异构体判断',
        prompt: 'A → B 乙烯断的是 $\\pi$ 键还是 $\\sigma$ 键？D 的醇类同分异构体有几种？氢谱 $9:2:1$ 的结构简式怎么写？',
        expectedKeywords: ['π', '7', 'CCH2OH', 'CH3'],
        successFeedback: '太棒了！扣掉 D 自身得 7 种，叔丁基一眼锁定。',
        diagnostics: {
          missed_condition: '题目问的是“D 的同分异构体”，戊基共 8 种，必须扣除 D 本身。',
          wrong_model: '碳碳双键由 1 条稳定的 $\\sigma$ 键和 1 条易断裂的 $\\pi$ 键组成。',
          tool_conversion_stuck: '峰面积 $9:2:1$ 说明有 3 个完全等价的甲基（9 个 H），剩下连着 $-\\text{CH}_2\\text{OH}$。',
          calculation_slip: '核对一下：正戊醇 3 + 异戊醇 4 + 新戊醇 1 = 8，减 1 等于几？',
        },
      },
      {
        id: 'c2',
        title: 'E 的强氧化断键与 G 的推断',
        prompt: 'E 是 $\\text{CH}_3\\text{CH}=\\text{C(CH}_3)_2$，足量酸性 $\\text{KMnO}_4$ 断键生成哪两种有机物？二元醇 F 脱水生成的 G 叫什么？',
        expectedKeywords: ['乙酸', '丙酮', '丁二烯', '异戊二烯'],
        successFeedback: '准确！氧化产物名称和共轭二烯骨架都拿捏住了。',
        diagnostics: {
          missed_condition: '注意是**足量**酸性 $\\text{KMnO}_4$，左侧的醛基中间体会被继续氧化为羧酸。',
          wrong_model: 'F 含两个羟基，在 $\\text{Al}_2\\text{O}_3$ 加热下会脱去 2 分子水形成共轭二烯烃。',
          tool_conversion_stuck: '把 E 双键一分为二：左半截两碳成乙酸，右半截三碳成丙酮。',
          calculation_slip: '检查 G 的碳数：5 个碳的共轭二烯，名字是 2-甲基-1,3-丁二烯（异戊二烯）。',
        },
      },
      {
        id: 'c3',
        title: '判断分子内缩合副产物 J 与路线缺陷',
        prompt: 'H 分子内缩合同时得到 I（羰基在下）和 J，J 的五元环上羰基和甲基位置怎么换？该路线合成 I 存在哪两个问题（abcd 多选）？',
        expectedKeywords: ['上', '下', 'ab'],
        successFeedback: '全部通关！对称性破缺分析与路线评价非常到位。',
        diagnostics: {
          missed_condition: '别忽略六元环左侧的甲基和双键，它们使上下两个乙酰基不再等效。',
          wrong_model: '反应条件只是 NaOH 水溶液加热，并不苛刻也不会严重污染环境。',
          tool_conversion_stuck: '把 I 里提供 $\\alpha$-H 的乙酰基和提供羰基氧的乙酰基互换位置，就是 J。',
          calculation_slip: '产生同分异构体副产物对应“原子利用率低（a）”和“产物难以分离（b）”。',
        },
      },
    ],
    closingSummary: [
      '数“某物质的同分异构体”时养成下意识减 1 的习惯，防止把原物质也算进去。',
      '遇陌生脱水条件（如 $\\text{Al}_2\\text{O}_3/\\Delta$）直接参考流程中已给出的同条件步骤，并结合产物碳骨架反推。',
      '分子内缩合题只要盯住“哪边出 $\\alpha$-H、哪边出羰基氧”，互换角色就能零失误画出竞争异构体。',
    ],
    variantQuestion:
      '如果二酮 H 中的六元环完全对称（去掉甲基、双键移到正中对称位），那么它在碱性条件下分子内缩合还能得到两种同分异构体吗？先口述判断。',
  },
}
