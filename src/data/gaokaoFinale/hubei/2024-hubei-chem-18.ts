/**
 * @file src/data/gaokaoFinale/hubei/2024-hubei-chem-18.ts
 * @description 2024 年湖北卷化学第 18 题（综合实验与定量 · 钴配合物催化 H₂O₂ 分解探究）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2024HubeiChem18: FinaleProblem = {
  id: '2024-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2024,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '钴配合物催化双氧水分解：对照实验、配位驱动氧化与酸化产气',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2024年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 19–22 页',
  stem: [
    '学习小组为探究 $\\text{Co}^{2+}$、$\\text{Co}^{3+}$ 能否催化 $\\text{H}_2\\text{O}_2$ 的分解及相关性质，室温下进行了实验Ⅰ～Ⅳ（见图 1）。',
    '- **实验Ⅰ**：向 $6\\,\\text{mL}\\;1\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CoSO}_4$ 溶液中滴加 $1\\,\\text{mL}\\;30\\%$ $\\text{H}_2\\text{O}_2$，无明显变化。',
    '- **实验Ⅱ**：向 $16\\,\\text{mL}\\;4\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CsHCO}_3$ 溶液中滴加 $6\\,\\text{mL}\\;1\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CoSO}_4$，溶液变为红色，伴有气泡产生。',
    '- **实验Ⅲ**：将实验Ⅰ所得溶液倒入 $16\\,\\text{mL}\\;4\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CsHCO}_3$ 溶液中，溶液变为墨绿色，并持续产生能使带火星木条复燃的气体。',
    '已知：$[\\text{Co(H}_2\\text{O)}_6]^{2+}$ 为粉红色，$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 为蓝色，$[\\text{Co(CO}_3)_2]^{2-}$ 为红色，$[\\text{Co(CO}_3)_3]^{3-}$ 为墨绿色。',
    '回答下列问题：',
    '（1）配制 $1.00\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的 $\\text{CoSO}_4$ 溶液，需要用到下列仪器（见图 2）中的 _______（填标号）。',
    '（2）实验Ⅰ表明 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$ _______（填“能”或“不能”）催化 $\\text{H}_2\\text{O}_2$ 的分解。实验Ⅱ中 $\\text{HCO}_3^-$ 大大过量的原因是 _______。实验Ⅲ初步表明 $[\\text{Co(CO}_3)_3]^{3-}$ 能催化 $\\text{H}_2\\text{O}_2$ 的分解，写出 $\\text{H}_2\\text{O}_2$ 在实验Ⅲ中所发生反应的离子方程式 _______、_______。',
    '（3）实验Ⅰ表明，反应 $2[\\text{Co(H}_2\\text{O)}_6]^{2+} + \\text{H}_2\\text{O}_2 + 2\\text{H}^+ \\rightleftharpoons 2[\\text{Co(H}_2\\text{O)}_6]^{3+} + 2\\text{H}_2\\text{O}$ 难以正向进行。利用化学平衡移动原理，分析 $\\text{Co}^{3+}$、$\\text{Co}^{2+}$ 分别与 $\\text{CO}_3^{2-}$ 配位后，正向反应能够进行的原因 _______。',
    '（4）实验Ⅳ如图 3 所示：A 到 B 溶液变为蓝色，并产生气体；B 到 C 溶液变为粉红色，并产生气体。从 A 到 C 所产生的气体的分子式分别为 _______、_______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2024/q18-exp123.png',
      alt: '2024 湖北卷第 18 题实验Ⅰ、Ⅱ、Ⅲ装置示意图',
      caption: '图 1：实验Ⅰ、Ⅱ、Ⅲ操作示意图',
    },
    {
      src: 'gaokao-papers/hubei/2024/q18-instruments.png',
      alt: '配制溶液备选仪器 a、b、c、d',
      caption: '图 2：第（1）问备选仪器（a 圆底烧瓶、b 容量瓶、c 胶头滴管、d 试管）',
    },
    {
      src: 'gaokao-papers/hubei/2024/q18-exp4.png',
      alt: '2024 湖北卷第 18 题实验Ⅳ示意图',
      caption: '图 3：实验Ⅳ（酸化新制 Cs₃[Co(CO₃)₃] 溶液）',
    },
  ],
  officialAnswer: [
    '（1）bc',
    '（2）不能；$\\text{HCO}_3^-$ 与 $\\text{Co}^{2+}$ 按物质的量之比 $4:1$ 发生反应 $4\\text{HCO}_3^- + \\text{Co}^{2+} = [\\text{Co(CO}_3)_2]^{2-} + 2\\text{CO}_2\\uparrow + 2\\text{H}_2\\text{O}$，实验中 $\\text{HCO}_3^-$ 与 $\\text{Co}^{2+}$ 的物质的量之比为 $32:3$',
    '$2\\text{Co}^{2+} + 10\\text{HCO}_3^- + \\text{H}_2\\text{O}_2 = 2[\\text{Co(CO}_3)_3]^{3-} + 6\\text{H}_2\\text{O} + 4\\text{CO}_2\\uparrow$',
    '$2\\text{H}_2\\text{O}_2 \\xlongequal{[\\text{Co(CO}_3)_3]^{3-}} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$',
    '（3）$\\text{Co}^{3+}$ 与 $\\text{CO}_3^{2-}$ 生成 $[\\text{Co(CO}_3)_3]^{3-}$ 的倾向远强于 $\\text{Co}^{2+}$，使生成物 $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 浓度下降幅度远大于反应物 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$，平衡正向移动',
    '（4）$\\text{CO}_2$；$\\text{O}_2$',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '原 DOCX 为学科网第三方解析卷（以省考试院官方评分细则为准）。勘误与口径说明：①（2）④ 原卷【答案】栏误印为 $2\\text{H}_2\\text{O}_2 \\xlongequal{[\\text{Co(CO}_3)_3]^{3-}} 2\\text{H}_2\\text{O}_2 + \\text{O}_2\\uparrow$（多印下标 `2`），已据原子守恒与【解析】正文修正为 $2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$；②（2）已去掉原卷多余的 `①②③④` 自动编号以对齐题干 4 空；③（3）实验Ⅱ已表明 $\\text{Co}^{2+}$ 亦可与 $\\text{CO}_3^{2-}$ 配位生成红色 $[\\text{Co(CO}_3)_2]^{2-}$，原第三方解析“导致 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$ 几乎不能转化为 $[\\text{Co(CO}_3)_2]^{2-}$”表述与实验Ⅱ矛盾，答案正文已改为更严谨的平衡移动表述（原文留存于此备查）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '溶液配制基础仪器',
          textbookModule: '必修一',
          coreIdea: '精确配制一定物质的量浓度溶液必须用到容量瓶（b）和胶头滴管（c）。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开溶液配制与定量母题',
        },
        {
          name: '配位平衡耦合氧化还原平衡移动',
          textbookModule: '选择性必修一 / 二',
          coreIdea: '当原本难以正向进行的氧化还原反应中，产物离子被配体强力结合（生成墨绿色 $[\\text{Co(CO}_3)_3]^{3-}$），生成物浓度骤降拉动平衡正向移动。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡移动母题',
        },
        {
          name: '颜色判据推断分步反应',
          textbookModule: '必修一 / 选择性必修二',
          coreIdea: '利用已知“物种—颜色”对照表（粉红/蓝/红/墨绿），像破案一样翻译实验Ⅱ、Ⅲ、Ⅳ每一步的产物与气体。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开离子转化与颜色母题',
        },
      ],
      stitchingPoints: [
        '通过“实验Ⅰ无变化 → 实验Ⅱ变红 → 实验Ⅲ变墨绿并持续产 $\\text{O}_2$”三组对照，把配位转化与 $\\text{H}_2\\text{O}_2$ 催化分解焊成完整证据链。',
        '用实验Ⅳ“墨绿 → 蓝（产 $\\text{CO}_2$） → 粉红（产 $\\text{O}_2$）”把刚才正向拉动的反应彻底倒演一遍！',
      ],
      disguises: [
        '写出罕见的铯盐 $\\text{CsHCO}_3$ 和 $\\text{Cs}_3[\\text{Co(CO}_3)_3]$，其实 $\\text{Cs}^+$ 只是高溶解度旁观阳离子，核心就是 $\\text{HCO}_3^-$。',
        '第（2）问要求同时写两条关于 $\\text{H}_2\\text{O}_2$ 的离子方程式：一条是 $\\text{H}_2\\text{O}_2$ 作氧化剂生成墨绿色催化剂本身，一条是催化分解放 $\\text{O}_2$。',
      ],
    },
    conditionTable: [
      {
        signal: '实验Ⅱ：$16\\,\\text{mL}\\;4\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CsHCO}_3$ + $6\\,\\text{mL}\\;1\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CoSO}_4$',
        triggeredModel: '物质的量比核算',
        hiddenTrap: '忘记把反应计量比 $4:1$ 与实际投料比算出来对比',
        firstAction: '算 $n(\\text{HCO}_3^-) = 0.064\\,\\text{mol}$、$n(\\text{Co}^{2+}) = 0.006\\,\\text{mol}$，比值 $32:3 \\gg 4:1$',
      },
      {
        signal: '实验Ⅲ溶液变为墨绿色 $[\\text{Co(CO}_3)_3]^{3-}$，持续使带火星木条复燃',
        triggeredModel: '催化剂生成 + 催化分解双方程',
        hiddenTrap: '只写了催化分解 $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O}+\\text{O}_2\\uparrow$，漏写生成 $[\\text{Co(CO}_3)_3]^{3-}$',
        firstAction: '第一条配 $\\text{Co}^{2+} \\to [\\text{Co(CO}_3)_3]^{3-}$（耗 $\\text{H}_2\\text{O}_2$），第二条写催化分解 $\\text{H}_2\\text{O}_2$',
      },
      {
        signal: '实验Ⅳ：墨绿 → 蓝（产气）→ 粉红（产气）',
        triggeredModel: '颜色对照表翻译气体产物',
        hiddenTrap: '把两次产气的先后顺序写颠倒',
        firstAction: 'A→B 配体 $\\text{CO}_3^{2-}$ 遇酸放出 $\\text{CO}_2$；B→C 蓝色 $\\text{Co}^{3+}$ 氧化水放出 $\\text{O}_2$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '配制仪器与实验Ⅰ/Ⅱ定量分析',
        scorePoint: '实验基础 + 计量比计算',
        derivation:
          '配制 $1.00\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{CoSO}_4$ 溶液需用**容量瓶（b）**和**胶头滴管（c）**。\n实验Ⅰ无明显变化，说明 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$ **不能**催化 $\\text{H}_2\\text{O}_2$ 分解。\n实验Ⅱ反应：$4\\text{HCO}_3^- + \\text{Co}^{2+} = [\\text{Co(CO}_3)_2]^{2-} + 2\\text{CO}_2\\uparrow + 2\\text{H}_2\\text{O}$，计量比 $4:1$；而实际投料 $n(\\text{HCO}_3^-):n(\\text{Co}^{2+}) = (16\\times 4):(6\\times 1) = 32:3 \\gg 4:1$，故 $\\text{HCO}_3^-$ 大大过量。',
      },
      {
        id: 's2',
        title: '实验Ⅲ的双反应配平与配位拉动平衡移动',
        scorePoint: '氧化还原配平 + 勒夏特列原理',
        isDecisiveMove: true,
        motivation:
          '为什么单独把 $\\text{Co}^{2+}$ 和 $\\text{H}_2\\text{O}_2$ 放一起啥事没有，倒进 $\\text{HCO}_3^-$ 溶液里却瞬间变墨绿还猛冒 $\\text{O}_2$？秘诀在于 **$\\text{CO}_3^{2-}$ 偏心**——它抢着把产物 $\\text{Co}^{3+}$ 抱走变成超稳定的墨绿色 $[\\text{Co(CO}_3)_3]^{3-}$，狠狠拉低了生成物浓度，硬把氧化还原平衡往右拽！',
        derivation:
          '实验Ⅲ发生的两条离子方程式：\n① 生成催化剂：$2\\text{Co}^{2+} + 10\\text{HCO}_3^- + \\text{H}_2\\text{O}_2 = 2[\\text{Co(CO}_3)_3]^{3-} + 6\\text{H}_2\\text{O} + 4\\text{CO}_2\\uparrow$\n② 催化分解：$2\\text{H}_2\\text{O}_2 \\xlongequal{[\\text{Co(CO}_3)_3]^{3-}} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$\n平衡移动解释：$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 更易与 $\\text{CO}_3^{2-}$ 生成 $[\\text{Co(CO}_3)_3]^{3-}$，使 $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 浓度减小幅度远大于 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$，故平衡向正反应方向移动。',
      },
      {
        id: 's3',
        title: '用颜色密码翻译实验Ⅳ两步产气',
        scorePoint: '离子颜色对照推断',
        derivation:
          'A→B：墨绿色的 $[\\text{Co(CO}_3)_3]^{3-}$ 遇稀硫酸酸化，转化为蓝色的 $[\\text{Co(H}_2\\text{O)}_6]^{3+}$，配体碳酸根与 $\\text{H}^+$ 反应放出 **$\\text{CO}_2$**。\nB→C：蓝色的 $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 氧化性极强，久置氧化水并自身还原为粉红色的 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$，放出 **$\\text{O}_2$**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（2）②前先把实验Ⅱ烧杯里两种溶液的物质的量算出来：$16\\times 4$ 和 $6\\times 1$ 的比是多少？对比反应计量比 $4:1$！',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写实验Ⅲ第一条离子方程式时，先配 $\\text{Co}^{2+} \\to [\\text{Co(CO}_3)_3]^{3-}$ 的得失电子（$2:1$ 对 $\\text{H}_2\\text{O}_2$），再用 $\\text{HCO}_3^-$ 配平电荷和 C 原子。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '解答（3）时紧扣“**生成物浓度减小幅度远大于反应物**”——谁被 $\\text{CO}_3^{2-}$ 抢得更快、更彻底？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对实验Ⅳ：A→B 有“碳酸根 + 酸”放什么气？B→C 有“Co³⁺ 变 Co²⁺”化合价降低，水中什么元素会升价放什么气？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：配位拉动 Fe²⁺ 被氧化',
      statement:
        '某实验中 $\\text{Fe}^{2+}$ 与某弱氧化剂难以直接反应，但加入能与 $\\text{Fe}^{3+}$ 形成极稳定配离子（而与 $\\text{Fe}^{2+}$ 几乎不配位）的试剂 $\\text{L}$ 后，反应迅速正向进行。',
      oralRequirement:
        '只需口述：用化学平衡移动原理解释试剂 $\\text{L}$ 的作用机制。',
      referenceApproach:
        '$\\text{L}$ 与生成物 $\\text{Fe}^{3+}$ 快速形成稳定配离子，使 $\\text{Fe}^{3+}$ 浓度减小幅度远大于 $\\text{Fe}^{2+}$，从而拉动氧化还原平衡向正反应方向移动。',
    },
  },
  coachScript: {
    openingMessage:
      '这道钴配合物探究题就像化学侦探游戏！我们先破第一关：图 2 配制溶液选哪两样仪器？实验Ⅱ中 $\\text{HCO}_3^-$ 与 $\\text{Co}^{2+}$ 的投料比是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '基础仪器与过量比计算',
        prompt: '写出图 2 配制溶液需选的仪器标号，以及实验Ⅱ中 $\\text{HCO}_3^-$ 与 $\\text{Co}^{2+}$ 实际物质的量之比（化为最简整数比）。',
        expectedKeywords: ['bc', '32:3'],
        successFeedback: '精准！基础仪器和计量比核算都一步到位。',
        diagnostics: {
          missed_condition: '回看图 1 中实验Ⅱ的浓度与体积：$16\\,\\text{mL}\\;4\\,\\text{mol/L}$ 与 $6\\,\\text{mL}\\;1\\,\\text{mol/L}$。',
          wrong_model: '配制一定物质的量浓度溶液需容量瓶定容和胶头滴管滴加（bc），不需要圆底烧瓶或试管。',
          tool_conversion_stuck: '算比值 $(16 \\times 4) : (6 \\times 1) = 64 : 6$，约去公约数 2。',
          calculation_slip: '核对 $64 \\div 2 = 32$，$6 \\div 2 = 3$，最简比是 $32:3$。',
        },
      },
      {
        id: 'c2',
        title: '实验Ⅲ催化分解与配位拉动平衡',
        prompt: '实验Ⅲ变墨绿色并放出氧气，请解释为什么 $\\text{Co}^{3+}$ 与 $\\text{CO}_3^{2-}$ 配位后能让原本难以进行的氧化反应正向进行？',
        expectedKeywords: ['Co(CO3)3', '减小', '生成物', '正反应'],
        successFeedback: '讲透了！就是生成物浓度骤降拉动了整个氧化还原平衡右移。',
        diagnostics: {
          missed_condition: '题目提示“利用化学平衡移动原理”，回答一定要落到浓度变化对平衡方向的影响上。',
          wrong_model: '不是单纯加快速率，而是 $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 被配位消耗导致生成物浓度大幅减小。',
          tool_conversion_stuck: '对比两个物种：$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ 浓度减小幅度远大于 $[\\text{Co(H}_2\\text{O)}_6]^{2+}$。',
          calculation_slip: '答出“减小生成物浓度，平衡正向移动”核心关键词即可。',
        },
      },
      {
        id: 'c3',
        title: '由颜色反推实验Ⅳ两步气体',
        prompt: '实验Ⅳ酸化新制 $\\text{Cs}_3[\\text{Co(CO}_3)_3]$：A→B 变蓝色放气体①，B→C 变粉红色放气体②。两种气体分子式依次是什么？',
        expectedKeywords: ['CO2', 'O2'],
        successFeedback: '全部通关！颜色—物种—气体的翻译链条完全打通。',
        diagnostics: {
          missed_condition: '对照“已知”颜色：蓝色是 $\\text{Co}^{3+}$，粉红色是 $\\text{Co}^{2+}$。',
          wrong_model: 'A→B 阶段钴仍然是 +3 价（无氧化还原），放出的是碳酸根遇酸产生的气体；B→C 钴降价，氧升价。',
          tool_conversion_stuck: 'A→B 是复分解产 $\\text{CO}_2$；B→C 是 $\\text{Co}^{3+}$ 氧化水产 $\\text{O}_2$。',
          calculation_slip: '注意题干要求“依次写出分子式”：先 $\\text{CO}_2$ 后 $\\text{O}_2$。',
        },
      },
    ],
    closingSummary: [
      '面对陌生的“配位 + 氧化还原”反应，优先用“产物被配体迅速锁走、浓度骤降”解释平衡为何正向移动。',
      '看到实验现象里写“某颜色变了并冒气”，第一反应永远是去查题目给的物种—颜色对照表。',
      '氧化还原体系中钴离子价态不变放 $\\text{CO}_2$，价态从 +3 降到 +2 必伴随氧化水放 $\\text{O}_2$。',
    ],
    variantQuestion:
      '如果将实验Ⅳ的酸化试剂从稀硫酸改为过量浓盐酸，B→C 阶段除可能产生 $\\text{O}_2$ 外，还可能产生什么黄绿色气体？口述原因。',
  },
}
