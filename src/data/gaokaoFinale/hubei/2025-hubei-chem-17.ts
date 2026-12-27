/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-17.ts
 * @description 2025 年湖北卷化学第 17 题（有机推断与合成 · 乙酰基保护氨基与亚硝化互变异构）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem17: FinaleProblem = {
  id: '2025-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '药物关键原料 G 合成：乙酰保护、电荷守恒推中间体与互变异构',
  topic: 'organic-synthesis',
  topicLabel: '有机推断与合成',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '原卷第 13–15 页',
  stem: [
    '化合物 G 是某药物的关键原料，合成路线如下图所示：',
    '回答下列问题：',
    '（1）化合物 A 分子内含氧官能团的名称为 _______。',
    '（2）化合物 $\\text{A} \\rightarrow \\text{B}$ 的反应类型为 _______ 反应。B 的核磁共振氢谱有 _______ 组峰。',
    '（3）能用于分离化合物 B 和 C 的试剂为 _______（填标号）。',
    'a. $\\text{NaHCO}_3$ 水溶液    b. $\\text{Na}_2\\text{CO}_3$ 水溶液    c. $\\text{Na}_2\\text{SO}_4$ 水溶液',
    '（4）$\\text{C} \\rightarrow \\text{D}$ 的反应方程式为 _______。在 A 的氮原子上引入乙酰基（$\\text{CH}_3\\text{CO}-$）的作用是 _______。',
    '（5）化合物 D 与 $\\text{X}$ 之间发生如下转化反应（见下方反应图）。用类比法推断，该反应中 $\\text{X}$ 的结构简式为 _______。',
    '（6）E 存在一种含羰基异构体 F，二者处于快速互变平衡。F 与 $\\text{HF}$ 反应可生成 G，写出 F 的结构简式 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q17-synthesis.jpg',
      alt: '2025 湖北卷第 17 题有机合成路线图',
      caption: '图 1：化合物 G 的合成路线（A → B → C → D → E/F → G）',
    },
    {
      src: 'gaokao-papers/hubei/2025/q17-d-to-e.jpg',
      alt: 'D 与 X 反应转化为 E 的示意图',
      caption: '图 2：第（5）问化合物 D 与 X 的反应示意图',
    },
  ],
  officialAnswer: [
    '（1）羟基（或酚羟基）',
    '（2）取代；5',
    '（3）b',
    '（4）$\\text{C} + \\text{H}_2\\text{O} \\rightarrow \\text{D} + \\text{CH}_3\\text{COOH}$（详见下方完整结构式方程式图）；保护氨基',
    '（5）$^+\\text{N}=\\text{O}$（亚硝酰阳离子）',
    '（6）见下方 F 的结构简式图（芳环上连接 $-\\text{NH}-\\text{N}=\\text{O}$、邻位 $-\\text{COCH}_3$、对位 $-\\text{OH}$）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2025/q17-ans-b-nmr.jpg',
      alt: 'B 的 5 组等效氢标注图',
      caption: '解析图 1：B 分子中 5 组化学环境不同的氢原子',
    },
    {
      src: 'gaokao-papers/hubei/2025/q17-c-to-d.jpg',
      alt: 'C 到 D 的酰胺基水解方程式',
      caption: '解析图 2：C → D 酰胺基水解反应方程式',
    },
    {
      src: 'gaokao-papers/hubei/2025/q17-ans-e.jpg',
      alt: '中间体 E 结构式',
      caption: '解析图 3：含 -N=N-OH 结构的异构体',
    },
    {
      src: 'gaokao-papers/hubei/2025/q17-ans-f.jpg',
      alt: '含羰基异构体 F 结构式',
      caption: '解析图 4：含 -NH-N=O 结构的互变异构体 F',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已核对 2025 湖北卷解析卷原图。注：（6）题面描述“E 存在含羰基（此处指 N=O 双键）异构体 F”，两种互变异构体分别为 Ar-N=N-OH 与 Ar-NH-N=O，原子守恒且苯环与乙酰基位置不变。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '官能团性质与酸性梯度分离',
          textbookModule: '选择性必修三',
          coreIdea: '羧酸 $> \\text{H}_2\\text{CO}_3 >$ 苯酚 $> \\text{HCO}_3^-$；据此选择 $\\text{Na}_2\\text{CO}_3$ 溶液溶解酚类 B/C 中的酚 C。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团矩阵',
        },
        {
          name: '氨基乙酰化保护与酰胺水解复原',
          textbookModule: '选择性必修三',
          coreIdea: '“先上保护基（A → B 引入乙酰基），再完成关键转化（B → C），最后水解脱保护（C → D）”，形成完整保护闭环。',
          relatedRoute: '/gaokao-tool/model-organic-retrosynthesis',
          relatedRouteLabel: '打开逆合成保护母题',
        },
        {
          name: '等效氢计数与原子/电荷双守恒',
          textbookModule: '选择性必修三 / 必修一',
          coreIdea: '通过分子对称性数 B 的 NMR 峰数；通过质量与电荷守恒在陌生反应中直接反推试剂 X。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机断键母题',
        },
      ],
      stitchingPoints: [
        '用“乙酰基上去又下来”串起 A → B → C → D 四步主线，考查官能团保护的闭环思维。',
        '在陌生的 $\\text{D} + \\text{X} \\rightarrow \\text{E} + \\text{H}^+$ 反应中嵌入基础的“原子守恒 + 电荷守恒”，让学生不用背大学重氮化机理也能秒推 X。',
      ],
      disguises: [
        'B → C 是教材外信息反应（类似 Fries 重排），出题人故意把结构直接画在流程图里，制造“看不懂步骤”的恐慌。',
        '（5）和（6）引入 $-\\text{N}=\\text{N}-\\text{OH}$ 与 $-\\text{NH}-\\text{N}=\\text{O}$ 陌生活泼基团，吓退只靠背官能团的学生。',
      ],
    },
    conditionTable: [
      {
        signal: 'A 中含 $-\\text{NH}_2$ 与 $-\\text{OH}$',
        triggeredModel: '官能团识别（限定“含氧”）',
        hiddenTrap: '把氨基 $-\\text{NH}_2$ 也写进去',
        firstAction: '只圈含 O 元素的官能团：酚羟基（答“羟基”或“酚羟基”）',
      },
      {
        signal: 'B 含酚酯基，C 含酚羟基和酮羰基',
        triggeredModel: '酸性强弱梯队分离有机物',
        hiddenTrap: '错选 $\\text{NaHCO}_3$（酚羟基与 $\\text{NaHCO}_3$ 不反应）',
        firstAction: '对照口诀：酚不溶碳酸氢钠，可溶碳酸钠；选 $\\text{Na}_2\\text{CO}_3$ 溶液分液',
      },
      {
        signal: 'A → B 在 N 上引入 $\\text{CH}_3\\text{CO}-$，C → D 又水解回 $-\\text{NH}_2$',
        triggeredModel: '【教材主线】官能团保护策略',
        hiddenTrap: '只答“发生取代反应”，没点出“保护氨基”的功能目的',
        firstAction: '首尾对比 A 与 D 的 N 原子，看到“上→留→脱”直接写“保护氨基”',
      },
      {
        signal: '$\\text{D} + \\text{X} \\rightarrow \\text{E} + \\text{H}^+$',
        triggeredModel: '陌生反应原子守恒与电荷守恒',
        hiddenTrap: '去猜 $\\text{NaNO}_2$ 还是 $\\text{HNO}_2$，忘了产物右侧自带 $+\\text{H}^+$',
        firstAction: '两边作差：右边比左边多 1 个 N、1 个 O 且少 1 个 H、多 1 个正电荷 $\\Rightarrow \\text{X} = {^+\\text{N}=\\text{O}}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '官能团识别、反应类型与等效氢计数',
        scorePoint: '基础结构辨析',
        derivation:
          'A 中含氧官能团为羟基（酚羟基）。A 中的氨基与羟基上的 H 均被乙酰基取代生成 B，故反应类型为**取代反应**。\nB 的苯环对位取代，但两端基团不同（$-\\text{NHCOCH}_3$ 与 $-\\text{OCOCH}_3$），不具有上下对称轴，故 5 组等效氢分别为：酰胺乙酰甲基（3H）、酰胺 $-\\text{NH}-$（1H）、邻位苯环 H（2H）、间位苯环 H（2H）、酯基乙酰甲基（3H），共 **5 组峰**。',
      },
      {
        id: 's2',
        title: '酸性梯队分离 B 与 C 及酰胺水解',
        scorePoint: '官能团鉴别分离 + 方程式',
        derivation:
          'B 只有酚酯基和酰胺基，C 含酚羟基；$\\text{NaHCO}_3$ 与两者均不反应（排除 a），$\\text{Na}_2\\text{SO}_4$ 均不反应（排除 c）；$\\text{Na}_2\\text{CO}_3$ 与 C 的酚羟基反应生成溶于水的酚钠盐，与 B 分层分液分离，选 **b**。\nC → D 为酰胺基水解：C $+ \\text{H}_2\\text{O} \\rightarrow$ D $+ \\text{CH}_3\\text{COOH}$；在 N 上先引入后脱去乙酰基，目的就是**保护氨基**。',
      },
      {
        id: 's3',
        title: '电荷+原子双守恒秒推 X',
        scorePoint: '信息迁移守恒推断',
        isDecisiveMove: true,
        motivation:
          '如果死背大学芳香胺重氮化机理，考场上很容易卡壳。但题干直接给了 D 到 E 的反应示意图和右侧的 $+\\text{H}^+$，用最朴素的原子与电荷守恒两边一减，直接把未知物 X 逼了出来。',
        derivation:
          '对比反应 $\\text{D} + \\text{X} \\rightarrow \\text{E} + \\text{H}^+$：\n• 局部原子变化：$-\\text{NH}_2 \\rightarrow -\\text{NH}-\\text{N}=\\text{O} + \\text{H}^+$；\n• 原子差：右边多 $1$ 个 $\\text{N}$、$1$ 个 $\\text{O}$；\n• 电荷差：右边总电荷为 $+1$，左边 D 电中性，故 X 必带 $+1$ 电荷。\n综合得 X 的结构简式为 **$^+\\text{N}=\\text{O}$**。',
        extensionNote:
          '【信息题素材】有机合成中常用 $\\text{NaNO}_2 + \\text{H}^+$ 现场生成亚硝酰阳离子 $\\text{NO}^+$，进而引发芳香伯胺重氮化（经亚硝胺与重氮氢氧化物互变异构）；大题步骤只需写原子/电荷守恒即可，不必展开电子流机理。',
      },
      {
        id: 's4',
        title: '识别互变异构体 F',
        scorePoint: '结构异构体书写',
        isDecisiveMove: true,
        motivation:
          '题目不要求背互变名称，而是直接提示“含双键异构体、快速互变平衡”。只需把 $-\\text{N}=\\text{N}-\\text{OH}$ 上的 H 移到左侧 N 原子上、同时双键右移成 $\\text{N}=\\text{O}$，就能保持价键全部饱和。',
        derivation:
          '$-\\text{N}=\\text{N}-\\text{OH}$ 与 $-\\text{NH}-\\text{N}=\\text{O}$ 互为互变异构体（总原子数完全相同，N 均保持 3 键、O 保持 2 键），苯环其余两个取代基（$-\\text{OH}$ 与 $-\\text{COCH}_3$）位置不变。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '看（3）题：化合物 B 和 C 最大的差别在于，C 的苯环上多出了一个什么酸性官能团？能溶解它又不反应掉 B 的盐溶液是哪一个？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '（5）题千万别被陌生芳香胺吓住。把 D 的 $-\\text{NH}_2$ 和产物 E 的 $-\\text{NH}-\\text{N}=\\text{O} + \\text{H}^+$ 左右对齐做减法，还差几个 N、几个 O、几个正电荷？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '数 B 的核磁共振氢谱峰数时，先看对位两个乙酰基完全一样吗？一边接 N（$-\\text{NHCOCH}_3$），一边接 O（$-\\text{OCOCH}_3$），两边甲基等效吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（6）写出的 F 结构：苯环上三个取代基位置是否与 D/E 一致？每个 N 原子成键数是否等于 3、每个 O 原子成键数是否等于 2？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：苯酚与苯甲酸混合物分离',
      statement:
        '现有一份溶有苯甲酸（$-\\text{COOH}$）和苯酚（$-\\text{OH}$）的乙醚溶液，欲先分离出苯甲酸钠水溶液，第一步应加入上述（3）中的哪种试剂？',
      oralRequirement:
        '只需口述：（1）选用的试剂及理由；（2）为何不能直接用 $\\text{Na}_2\\text{CO}_3$ 一步分开两者？',
      referenceApproach:
        '第一步应选 $\\text{NaHCO}_3$ 水溶液：因酸性苯甲酸 $> \\text{H}_2\\text{CO}_3 >$ 苯酚 $> \\text{HCO}_3^-$，$\\text{NaHCO}_3$ 只与苯甲酸反应生成溶于水的苯甲酸钠，不与苯酚反应；若直接用 $\\text{Na}_2\\text{CO}_3$，二者都会反应进入水层，无法一次分离。',
    },
  },
  coachScript: {
    openingMessage:
      '这道有机路线看着步骤多，其实题干把中间体全画出来了。我们先从第（3）问热身：B 和 C 之间，哪一个能和碳酸钠水溶液反应而分层分离？',
    checkpoints: [
      {
        id: 'c1',
        title: '酸性梯度分离 B 与 C',
        prompt: '比较 B（含酚酯基）和 C（含酚羟基），为什么能用 $\\text{Na}_2\\text{CO}_3$ 水溶液而不是 $\\text{NaHCO}_3$ 把它们分开？',
        expectedKeywords: ['b', '酚羟基', 'Na2CO3', '碳酸钠', '分液'],
        successFeedback: '精准！酚羟基能溶碳酸钠不溶碳酸氢钠，这是分离提纯的高频铁律。',
        diagnostics: {
          missed_condition: '回看图 1 中 B 和 C 的结构：B 的酚羟基被酯化了，C 的酚羟基恢复了。',
          wrong_model: '记住酸性顺序：羧酸 > $\\text{H}_2\\text{CO}_3$ > 苯酚 > $\\text{HCO}_3^-$，苯酚打不过碳酸。',
          tool_conversion_stuck: '分别拿 $\\text{NaHCO}_3$、$\\text{Na}_2\\text{CO}_3$、$\\text{Na}_2\\text{SO}_4$ 去碰酚羟基，看哪个能生成溶于水的酚钠盐。',
          calculation_slip: '这里不用算计量，只需确认哪一个试剂能让 C 进入水层而 B 留在有机层。',
        },
      },
      {
        id: 'c2',
        title: '识别保护基策略',
        prompt: '对比 A、B、C、D 上氮原子的变化：A $\\to$ B 加了乙酰基，C $\\to$ D 又把它水解掉了。这一“加一脱”的目的是什么？',
        expectedKeywords: ['保护氨基', '保护'],
        successFeedback: '一针见血！“先保护、再反应、后脱保护”是有机合成的经典闭环。',
        diagnostics: {
          missed_condition: '同时盯住 A 和 D 的上方基团：是不是一模一样的 $-\\text{NH}_2$？',
          wrong_model: '如果最终要留下乙酰基，C 到 D 就不会再水解把它切掉了。',
          tool_conversion_stuck: '联想教材里防止酚羟基或氨基被氧化/副反应时常做的“占位”操作叫什么？',
          calculation_slip: '写 C → D 水解方程式时别漏掉反应物 $\\text{H}_2\\text{O}$ 和另一产物 $\\text{CH}_3\\text{COOH}$。',
        },
      },
      {
        id: 'c3',
        title: '原子与电荷守恒推 X',
        prompt: '看图 2 的转化：$\\text{D} + \\text{X} \\to \\text{E} + \\text{H}^+$。直接把局部 $-\\text{NH}_2$ 与 $-\\text{NH}-\\text{N}=\\text{O} + \\text{H}^+$ 两边相减，X 是什么？',
        expectedKeywords: ['NO+', '+N=O', '亚硝酰', 'N=O'],
        successFeedback: '完美通关！用守恒法不用背陌生机理也能稳稳拿下！',
        diagnostics: {
          missed_condition: '盯住图 2 最右边还有个带正电荷的 $+\\text{H}^+$，千万别把它漏掉。',
          wrong_model: '这里不需要猜中性分子 $\\text{NaNO}_2$，右侧总电荷是 +1，所以 X 一定带正电。',
          tool_conversion_stuck: '先数 N 和 O 各多几个，再对比左右两边总电荷差多少，拼成结构简式。',
          calculation_slip: 'N 多 1 个、O 多 1 个、H 刚好相等（左边 2 个 = 右边 1+1 个），正电荷多 1 个。',
        },
      },
    ],
    closingSummary: [
      '陌生有机合成路线不必死背反应名，抓住“加保护基—主反应—脱保护”的结构对比就能看穿设计意图。',
      '有机物分离提纯牢记酸性梯度：酚羟基不与 $\\text{NaHCO}_3$ 反应，但可与 $\\text{Na}_2\\text{CO}_3$ 反应溶于水层分液。',
      '陌生反应推断未知试剂 X 时，先用原子守恒和电荷守恒两边作差，往往一秒破题。',
    ],
    variantQuestion:
      '如果图 2 产物右侧把 $+\\text{H}^+$ 改写为 $+\\text{H}_2\\text{O}$，用同样的守恒法口述：此时反应物 X（电中性）会是什么分子？',
  },
}
