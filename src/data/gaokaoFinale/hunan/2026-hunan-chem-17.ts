/**
 * @file src/data/gaokaoFinale/hunan/2026-hunan-chem-17.ts
 * @description 2026 年湖南卷化学第 17 题（有机推断与合成 · DA 环加成、臭氧化与羟醛缩合逆推）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HunanChem17: FinaleProblem = {
  id: '2026-hunan-chem-17',
  subject: 'chemistry',
  province: 'hunan',
  provinceLabel: '湖南卷',
  year: 2026,
  paper: '湖南卷',
  questionNumber: 17,
  totalScore: 15,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '生物碱中间体 G 合成：DA 环加成、C-H 极性比较与羟醛缩合逆推',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/2026/2026年高考化学试卷（湖南卷）（解析卷）.docx',
  sourcePages: '原卷第 19–22 页',
  stem: [
    '化合物 G 是一种用于合成生物碱类天然产物的中间体。某实验小组探究了 G 的合成，其合成路线如下（略去部分试剂和条件，见图 1）：',
    '回答下列问题：',
    '（1）A 中官能团的名称为 _______。',
    '（2）B 的核磁共振氢谱显示 2 组峰，峰面积之比为 _______。',
    '（3）$\\text{B} \\rightarrow \\text{C}$ 转化的试剂和反应条件是 _______。',
    '（4）$\\text{C} \\rightarrow \\text{E}$ 的反应类型为 _______。',
    '（5）下列有关 C 的说法正确的是（考虑立体异构）_______（填标号）。',
    'a. 分子中所有的原子可能共平面',
    'b. 与丙烯酸发生类似于 $\\text{C} \\rightarrow \\text{E}$ 的反应，共得到 2 种产物',
    'c. 在催化剂作用下发生缩聚反应，可用于制备顺丁橡胶',
    'd. 与 $\\text{Br}_2$ 发生 1,2-加成和 1,4-加成反应，共得到 2 种产物',
    '（6）F 中，与 1 号碳相比，2 号碳 $\\text{C}-\\text{H}$ 键的极性相对 _______（填“较大”或“较小”）。',
    '（7）F 转化为 G 的同时，有副产物 M 生成。已知 M 是 G 的同分异构体，且与 G 的官能团相同。M 的结构简式是 _______（F 中六元环不参与反应）。',
    '（8）已知反应①（图 2）与反应②（图 3），以 J 和 L 为原料合成 Q 的合成路线如图 4 所示，J、L 的结构简式分别是 _______、_______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hunan/2026/q17-synthesis.png',
      alt: '2026 湖南卷第 17 题化合物 G 的合成路线',
      caption: '图 1：化合物 G 的合成路线（A → B → C → E → F → G）',
    },
    {
      src: 'gaokao-papers/hunan/2026/q17-known1.svg',
      alt: '第（8）问已知反应①',
      caption: '图 2：已知反应①（α,β-不饱和醛与 β-二酮加成）',
    },
    {
      src: 'gaokao-papers/hunan/2026/q17-known2.svg',
      alt: '第（8）问已知反应②',
      caption: '图 3：已知反应②（羟醛缩合）',
    },
    {
      src: 'gaokao-papers/hunan/2026/q17-route-q.svg',
      alt: '第（8）问 J 与 L 合成 Q 的路线',
      caption: '图 4：以 J 和 L 为原料合成 Q 的路线',
    },
  ],
  officialAnswer: [
    '（1）碳碳双键',
    '（2）3:1 或者 1:3',
    '（3）氢氧化钠醇溶液，加热',
    '（4）加成',
    '（5）ab',
    '（6）较小',
    '（7）见下方解析图 M（2 号碳参与分子内羟醛缩合生成的五元环不饱和醛）',
    '（8）① 环己烯（见下方解析图 J）；② 戊烷-2,4-二酮 / $\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$（见下方解析图 L）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hunan/2026/q17-ans-m.svg',
      alt: '副产物 M 结构简式',
      caption: '解析图 1：第（7）问副产物 M 的结构简式',
    },
    {
      src: 'gaokao-papers/hunan/2026/q17-ans-j.svg',
      alt: '化合物 J 环己烯结构简式',
      caption: '解析图 2：第（8）① 化合物 J（环己烯）结构简式',
    },
    {
      src: 'gaokao-papers/hunan/2026/q17-ans-l.svg',
      alt: '化合物 L 戊烷-2,4-二酮结构简式',
      caption: '解析图 3：第（8）② 化合物 L（戊烷-2,4-二酮）结构简式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖南卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）逐字核对全部小问答案与解析一致；（5）b 项产物含 1 个手性碳故有 2 种对映异构体；d 项严格按“考虑立体异构”口径，1,2-加成产物 $\\text{CH}_2\\text{Br}-\\text{CHBr}-\\text{CH}=\\text{CH}_2$ 含 1 个手性碳有 2 种对映异构体，连同 1,4-加成顺反 2 种共 4 种（即便仅计顺反也有 3 种，原解析只计顺反写 1+2=3 种），d 项均错，答案 ab 不变。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团性质与卤代烃消去',
          textbookModule: '选择性必修三',
          coreIdea: '识别碳碳双键、卤代烃在 NaOH 醇溶液加热下发生消去生成共轭二烯烃（1,3-丁二烯），区分加聚与缩聚。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '立体异构（顺反与手性）及键极性',
          textbookModule: '选择性必修三',
          coreIdea: '比较共轭二烯烃的共平面可能性与加成异构；吸电子羰基使邻近碳原子上的 $\\text{C}-\\text{H}$ 键电子云偏移、极性增强。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机机理母题',
        },
        {
          name: '成环反应与已知信息逆合成',
          textbookModule: '选择性必修三',
          coreIdea: '将 E→F（臭氧化断键开环）与已知①（迈克尔型加成）、已知②（羟醛缩合）倒推组合，切断目标分子 Q 还原 J 与 L。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成母题',
        },
      ],
      stitchingPoints: [
        '将 E→F 的“双键臭氧化变两个醛基”与第（8）问 J→K 复刻绑定，考完正推立即考逆推。',
        '用第（6）问“1 号碳受酮羰基强吸电子影响 $\\text{C}-\\text{H}$ 极性更大”解释主产物 G 为什么优先由 1 号碳关环，顺势引出第（7）问 2 号碳关环副产物 M。',
      ],
      disguises: [
        '第（5）问把“1,3-丁二烯制备顺丁橡胶”写成“缩聚反应”（实际是加聚反应），专打审题不细的同学。',
        '第（8）问把已知反应①和②串在一起，需要顺着“K 先分子内缩合成五元环烯醛，再与二酮 L 发生已知①+分子内缩合得 Q”两级切断。',
      ],
    },
    conditionTable: [
      {
        signal: 'B 为 2,3-二溴丁烷，消去生成 C（1,3-丁二烯）',
        triggeredModel: '卤代烃消去反应条件',
        hiddenTrap: '误写成“NaOH 水溶液，加热”（那是水解）',
        firstAction: '明确写“氢氧化钠醇溶液，加热”',
      },
      {
        signal: 'C（1,3-丁二烯）制备顺丁橡胶，选项写“缩聚反应”',
        triggeredModel: '加聚 vs 缩聚反应辨析',
        hiddenTrap: '只看“制备顺丁橡胶”对了就忽略前面“缩聚”二字',
        firstAction: '顺丁橡胶是 1,3-丁二烯**加聚**产物，排除 c',
      },
      {
        signal: 'F 中 1 号碳与 2 号碳均连 $-\\text{CHO}$，但 1 号碳更靠近酮羰基',
        triggeredModel: '吸电子诱导效应对 $\\text{C}-\\text{H}$ 极性的影响',
        hiddenTrap: '把主语看反（题目问的是 **2 号碳** 相对 1 号碳）',
        firstAction: '1 号碳受酮羰基和醛基双重吸电子极性更大，故 2 号碳相对**较小**',
      },
      {
        signal: 'K 经碱转化为环戊烯甲醛，再与 L 反应生成 Q',
        triggeredModel: '双已知反应串联逆合成切断',
        hiddenTrap: '漏掉第一步是环己烯臭氧化开环（6 碳变 6 碳二醛，再缩合成 5 元环+醛基）',
        firstAction: '沿 Q 的乙酰基与环己烯酮环切开，识别 L 为对称二酮 $\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: 'A～C 结构确认、核磁峰比与 DA 加成',
        scorePoint: '官能团 + 等效氢 + 反应类型',
        derivation:
          'A 为 2-丁烯，含**碳碳双键**；与 $\\text{Br}_2$ 加成得对称的 2,3-二溴丁烷（B），含 6 个甲基 H 与 2 个次甲基 H，核磁共振氢谱 2 组峰面积比为 **3:1（或 1:3）**。\nB 在**氢氧化钠醇溶液、加热**条件下消去得 1,3-丁二烯（C）；C 与 D 发生环加成（Diels-Alder 反应）得 E，反应类型为**加成**。',
      },
      {
        id: 's2',
        title: '1,3-丁二烯性质与立体异构辨析',
        scorePoint: '共平面 + 立体异构 + 加聚',
        derivation:
          'a. C 中 C2—C3 单键可旋转至顺式/反式共平面，所有原子可能共平面（正确）；\nb. C 与丙烯酸发生 DA 加成产物含 1 个手性碳（连接 $-\\text{COOH}$），考虑手性异构共 2 种产物（正确）；\nc. C 制备顺丁橡胶为**加聚**反应而非缩聚（错误）；\nd. C 与 $\\text{Br}_2$ 发生 1,2-加成（产物含 1 个手性碳，有 2 种对映异构体）和 1,4-加成（顺反 2 种），共 4 种（即便仅计顺反也有 3 种），均不止 2 种（错误）。故选 **ab**。',
      },
      {
        id: 's3',
        title: 'C-H 极性对比与副产物 M 结构确定',
        scorePoint: '基团吸电子效应 + 羟醛缩合异构',
        isDecisiveMove: true,
        motivation:
          '第（6）问其实是在给第（7）问铺路：F 中 1 号碳受相邻酮羰基和醛基的双重吸电子影响，C—H 键更易断裂，所以主产物 G 优先由 1 号碳关环；把同样的动作对称搬到 2 号碳上，副产物 M 就水落石出了。',
        derivation:
          '与 1 号碳相比，2 号碳距酮羰基更远，受吸电子效应影响较弱，故 2 号碳 $\\text{C}-\\text{H}$ 键极性相对**较小**。\n当 2 号碳参与分子内羟醛缩合时，$-\\text{CHO}$ 留在五元环的另一侧碳上，得到副产物 **M**（见解析图 1）。',
      },
      {
        id: 's4',
        title: '两级切断逆推 J 与 L',
        scorePoint: '信息迁移逆合成',
        isDecisiveMove: true,
        motivation:
          '面对陌生目标分子 Q，先对照已知①（不饱和醛 + $\\beta$-二酮）找到六元环上那个带着乙酰基的饱和碳——切开这里，右半边立刻还原成最简单的对称二酮 $\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$！',
        derivation:
          '① 将环戊烯甲醛（6 个碳）逆推至臭氧化开环前的 6 碳环烯烃，得 **J 为环己烯**（见解析图 2）；\n② 对比 Q 与环戊烯甲醛，多出 5 个碳且形成新的六元不饱和酮环，逆推已知①与分子内羟醛缩合得 **L 为戊烷-2,4-二酮（$\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$）**（见解析图 3）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '看（5）c 项的最后四个字之前：“发生**缩聚**反应”——1,3-丁二烯制顺丁橡胶是缩聚还是加聚？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '读（6）时注意主语！问的是“与 1 号碳相比，**2 号碳**”的 $\\text{C}-\\text{H}$ 键极性，谁离酮羰基更近？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '做（7）画 M 时，保持六元环和酮羰基不动，把主产物 G 里由 1 号碳关环形成的五元环双键和 $-\\text{CHO}$ 位置对调到 2 号碳一侧。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '逆推（8）的 J 和 L 时做个碳数核对：环戊烯甲醛有 6 个碳 → J 是 6 碳环烯烃；Q 有 11 个碳 → L 有 $11 - 6 = 5$ 个碳。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：1,3-丁二烯溴代与环己烯臭氧化',
      statement:
        '若将（8）中的原料 J 从环己烯换成环庚烯（7 碳），经臭氧化还原水解和碱催化分子内羟醛缩合后。',
      oralRequirement:
        '只需口述：最终生成的环烯甲醛分子中，环是几元环？',
      referenceApproach:
        '环庚烯臭氧化生成 7 碳二醛，碱催化分子内羟醛缩合脱去 1 分子水，缩合生成六元环（环己烯甲醛）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先热热身：B 是对称的 2,3-二溴丁烷，它的核磁氢谱峰面积比是多少？B → C 消去需要什么试剂和条件？',
    checkpoints: [
      {
        id: 'c1',
        title: '核磁比例与消去条件',
        prompt: '写出 B 的核磁共振氢谱峰面积之比、B → C 的试剂和条件，以及（5）有关 C 的正确选项。',
        expectedKeywords: ['3:1', '醇', '加热', 'ab'],
        successFeedback: '漂亮！消去条件和加聚干扰项都一眼识破。',
        diagnostics: {
          missed_condition: '（5）题干括号提示了“考虑立体异构”，注意 b 项产物含有手性碳。',
          wrong_model: '卤代烃消去必须用 NaOH **醇溶液**加热；1,3-丁二烯制顺丁橡胶是加聚反应而非缩聚。',
          tool_conversion_stuck: '数 B 的两种氢：两个甲基共 6 个 H，两个次甲基共 2 个 H，比值是多少？',
          calculation_slip: '核对选项：（5）a 和 b 对，c 和 d 错，故选 ab。',
        },
      },
      {
        id: 'c2',
        title: 'C-H 极性比较',
        prompt: '看图 1 中 F 的结构：与 1 号碳相比，2 号碳的 $\\text{C}-\\text{H}$ 键极性相对较大还是较小？为什么？',
        expectedKeywords: ['较小', '羰基', '远', '吸电子'],
        successFeedback: '判断精准！主语没看反，吸电子诱导效应也抓住了。',
        diagnostics: {
          missed_condition: '再读一遍问法：主语是“2 号碳”，不是“1 号碳”。',
          wrong_model: '酮羰基是强吸电子基团，距离越近 $\\text{C}-\\text{H}$ 键极性越大，越远越小。',
          tool_conversion_stuck: '对照 1 号碳（紧挨酮羰基）和 2 号碳（远离酮羰基），就能定谁小谁大。',
          calculation_slip: '直接填“较小”即可。',
        },
      },
      {
        id: 'c3',
        title: '两级切断逆推 J 与 L',
        prompt: '图 4 中 J（6 碳）经臭氧化再缩合得到环戊烯甲醛，再和 L 合成 Q（11 碳）。请问 J 是什么环烯烃？L 有几个碳、是什么二酮？',
        expectedKeywords: ['环己烯', '5', '戊烷-2,4-二酮', '乙酰丙酮', 'CH3COCH2COCH3'],
        successFeedback: '全部通关！正推臭氧化和逆推已知反应①②你都已经融会贯通了。',
        diagnostics: {
          missed_condition: '对照已知①：反应物除了不饱和醛，还需要一个 $\\beta$-二酮。',
          wrong_model: '臭氧化断环不丢碳，环戊烯甲醛含 6 个碳，说明原料 J 是六元环烯烃。',
          tool_conversion_stuck: '算碳数差：$Q(11\\text{C}) - \\text{环戊烯甲醛}(6\\text{C}) = 5\\text{C}$，且 Q 带乙酰基分支。',
          calculation_slip: '把 5 个碳的对称 $\\beta$-二酮写出来：$\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$。',
        },
      },
    ],
    closingSummary: [
      '判断卤代烃消去 vs 水解只看溶剂（醇溶液消去、水溶液水解），区分加聚 vs 缩聚看有没有脱小分子。',
      '靠近强吸电子酮羰基的 $\\text{C}-\\text{H}$ 键极性更大，这也直接决定了分子内羟醛缩合的主副产物归属。',
      '复杂有机逆合成先用“碳数减法”定原料大小，再对照已知反应切开新生成的碳碳键。',
    ],
    variantQuestion:
      '如果把第（8）问里的二酮 L 换成左右不对称的 2,4-己二酮（$\\text{CH}_3\\text{COCH}_2\\text{COCH}_2\\text{CH}_3$），与环戊烯甲醛关环会得到几种同分异构体？口述思路。',
  },
}
