/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-19.ts
 * @description 2025 年湖北卷化学第 19 题（化学反应原理 · CaH₂ 低温还原 Fe₂O₃ 的盖斯定律、速率曲线、能垒图与平衡移动）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem19: FinaleProblem = {
  id: '2025-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: 'CaH₂ 低温还原 Fe₂O₃：盖斯叠加、电阻速率表征与多步能垒',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '原卷第 18–20 页',
  stem: [
    '$\\text{CaH}_2$ 粉末可在较低温度下还原 $\\text{Fe}_2\\text{O}_3(\\text{s})$。回答下列问题：',
    '（1）已知一定温度下：',
    '① $\\text{CaH}_2(\\text{s}) + 6\\text{Fe}_2\\text{O}_3(\\text{s}) = \\text{Ca(OH)}_2(\\text{s}) + 4\\text{Fe}_3\\text{O}_4(\\text{s})\\quad \\Delta H_1 = m\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '② $2\\text{CaH}_2(\\text{s}) + \\text{Fe}_3\\text{O}_4(\\text{s}) = 2\\text{Ca(OH)}_2(\\text{s}) + 3\\text{Fe}(\\text{s})\\quad \\Delta H_2 = n\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '则反应③ $3\\text{CaH}_2(\\text{s}) + 2\\text{Fe}_2\\text{O}_3(\\text{s}) = 3\\text{Ca(OH)}_2(\\text{s}) + 4\\text{Fe}(\\text{s})$ 的 $\\Delta H_3 =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$（用 $m$ 和 $n$ 表示）。',
    '（2）图 1 分别是不同温度下 $\\text{CaH}_2$ 还原 $\\text{Fe}_2\\text{O}_3$ 过程中反应体系电阻 $R$ 随反应时间 $t$ 变化的曲线，可用 _______（填标号）表示反应的快慢。',
    'a. $\\dfrac{R}{t}$    b. $-\\dfrac{\\Delta R}{t}$    c. $\\dfrac{R}{\\Delta t}$    d. $-\\dfrac{\\Delta R}{\\Delta t}$',
    '（3）图 1 中曲线 _______（填“Ⅰ”“Ⅱ”或“Ⅲ”）对应的反应温度最高。',
    '（4）研究发现 $\\text{CaH}_2$ 对 $\\text{Fe}_2\\text{O}_3$ 的还原性主要来自于其产生的 $\\text{H}_2$。一般认为 $\\text{H}_2$ 在 $\\text{Fe}_2\\text{O}_3$ 表面被氧化成 $\\text{H}_2\\text{O}$ 有两种可能途径，图 2 是理论计算得到的相对能量变化图，据此推测途径 _______（填“a”或“b”）是主要途径。',
    '（5）$\\text{CaH}_2(\\text{s})$ 产生 $\\text{H}_2$ 的可能反应：① $\\text{CaH}_2(\\text{s}) = \\text{Ca}(\\text{s}) + \\text{H}_2(\\text{g})$ 或 ② $\\text{CaH}_2(\\text{s}) + 2\\text{H}_2\\text{O}(\\text{g}) = \\text{Ca(OH)}_2(\\text{s}) + 2\\text{H}_2(\\text{g})$。将 $\\text{CaH}_2(\\text{s})$ 放在含微量水的 $\\text{N}_2$ 气流中，在 $200\\,^\\circ\\text{C}$ 至 $300\\,^\\circ\\text{C}$ 的升温过程中固体质量一直增加，由此可断定 $\\text{H}_2$ 的来源之一是反应 _______（填“①”或“②”）。若要判断另一个反应是否是 $\\text{H}_2$ 的来源，必须进行的实验是 _______。',
    '（6）已知 $\\text{Fe}_2\\text{O}_3(\\text{s}) + 3\\text{H}_2(\\text{g}) \\rightleftharpoons 2\\text{Fe}(\\text{s}) + 3\\text{H}_2\\text{O}(\\text{g})$。研究表明，在相同温度下，用 $\\text{CaH}_2$ 还原 $\\text{Fe}_2\\text{O}_3$ 比直接用 $\\text{H}_2$ 还原更有优势，从平衡移动原理角度解释原因：_______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q19-fig1.jpg',
      alt: '体系电阻 R 随时间 t 变化的曲线',
      caption: '图 1：不同温度下体系电阻 R 随反应时间 t 变化曲线（Ⅰ、Ⅱ、Ⅲ）',
    },
    {
      src: 'gaokao-papers/hubei/2025/q19-fig2.jpg',
      alt: '途径 a 与途径 b 的相对能量变化图',
      caption: '图 2：H₂ 在 Fe₂O₃ 表面被氧化的相对能量变化图（TS 代表过渡态）',
    },
  ],
  officialAnswer: [
    '（1）$\\dfrac{m + 4n}{3}$',
    '（2）d',
    '（3）Ⅰ',
    '（4）a',
    '（5）②；将 $\\text{CaH}_2(\\text{s})$ 放在不含水的 $\\text{N}_2$ 气流中加热升温（$200\\,^\\circ\\text{C} \\sim 300\\,^\\circ\\text{C}$），观察固体质量是否减小',
    '（6）$\\text{CaH}_2$ 消耗 $\\text{H}_2\\text{O}(\\text{g})$ 同时产生 $\\text{H}_2(\\text{g})$，使 $\\text{H}_2\\text{O}(\\text{g})$ 浓度减小、$\\text{H}_2(\\text{g})$ 浓度增大，均有利于平衡 $\\text{Fe}_2\\text{O}_3(\\text{s}) + 3\\text{H}_2(\\text{g}) \\rightleftharpoons 2\\text{Fe}(\\text{s}) + 3\\text{H}_2\\text{O}(\\text{g})$ 正向移动，提高 Fe 的产率',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷与原图 1、图 2 独立验算。盖斯叠加验证：$\\frac{1}{3}\\times$① $+\\frac{4}{3}\\times$② 得 $\\text{CaH}_2: \\frac{1}{3}+\\frac{8}{3}=3$，$\\text{Fe}_2\\text{O}_3: 2$，$\\text{Fe}_3\\text{O}_4: \\frac{4}{3}-\\frac{4}{3}=0$，$\\text{Ca(OH)}_2: 3$，$\\text{Fe}: 4$，完全匹配目标式③；途径 a 最大能垒 $1.3\\,\\text{eV} <$ 途径 b 最大能垒 $1.5\\,\\text{eV}$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '盖斯定律与多方程线性叠加',
          textbookModule: '选择性必修一',
          coreIdea: '通过对比目标式与已知式中唯一出现的物质（$\\text{Fe}_2\\text{O}_3$、$\\text{Fe}$），确定系数乘倍并消去中间体 $\\text{Fe}_3\\text{O}_4$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '反应速率表征、过渡态能垒与决速步',
          textbookModule: '选择性必修一',
          coreIdea: '平均速率定义为单位时间内物理量的变化量（含正号修正）；平行竞争途径中最大活化能越低，反应越快、为主途径。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理母题',
        },
        {
          name: '勒夏特列平衡移动与控制变量实验',
          textbookModule: '选择性必修一 / 必修一',
          coreIdea: '通过同时降低生成物浓度并升高反应物浓度驱动平衡正向移动；验证独立反应时控制单一变量（排除微量水）。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡移动模拟',
        },
      ],
      stitchingPoints: [
        '将热力学（盖斯定律）、动力学（电阻速率 + 能垒图）、对照实验（含水/无水 N₂ 固体增减重）和平衡移动（勒夏特列）全部挂在“CaH₂ 还原 Fe₂O₃”这一个工业前沿载体上。',
        '反应② $\\text{CaH}_2(\\text{s}) + 2\\text{H}_2\\text{O}(\\text{g}) = \\text{Ca(OH)}_2(\\text{s}) + 2\\text{H}_2(\\text{g})$ 同时是（5）的增重证据和（6）的平衡推动力，前后呼应。',
      ],
      disguises: [
        '用“体系电阻 $R$ 随时间变化”代替传统的浓度 $c$—时间曲线，且纵轴为对数坐标，容易干扰速率表达式的符号判断。',
        '第（4）问给出两条平行途径的相对能量图（含 eV 单位和 TS 过渡态），干扰学生误去比最终产物能量高低而不是比决速步能垒。',
      ],
    },
    conditionTable: [
      {
        signal: '已知①（含 $6\\text{Fe}_2\\text{O}_3$）、②（含 $3\\text{Fe}$），求③（含 $2\\text{Fe}_2\\text{O}_3$、$4\\text{Fe}$）',
        triggeredModel: '盖斯定律“唯一物种定系数”法',
        hiddenTrap: '先去凑两边都有的 $\\text{CaH}_2$，陷入二元方程组浪费时间',
        firstAction: '用只出现在①中的 $\\text{Fe}_2\\text{O}_3$ 定①乘 $\\frac{1}{3}$，用只出现在②中的 $\\text{Fe}$ 定②乘 $\\frac{4}{3}$',
      },
      {
        signal: '金属 Fe 生成使电阻 $R$ 随时间 $t$ 减小',
        triggeredModel: '广义反应速率定义 $v = \\pm \\dfrac{\\Delta X}{\\Delta t}$',
        hiddenTrap: '漏掉负号或错把 $\\Delta R$ 写成 $R$',
        firstAction: '速率恒为正值且是变化量之比，直接锁定 $-\\dfrac{\\Delta R}{\\Delta t}$',
      },
      {
        signal: '图 2 途径 a（TS $1.3\\,\\text{eV}$）与途径 b（TS1 $1.5\\,\\text{eV}$）',
        triggeredModel: '平行竞争途径与决速步活化能',
        hiddenTrap: '误把能量更低的中间体 $2\\text{OH}^*$（途径 b）当成优势途径',
        firstAction: '各自找最高能垒：途径 a 为 $1.3\\,\\text{eV}$，途径 b 为 $1.5\\,\\text{eV}$，选能垒小的 **a**',
      },
      {
        signal: '含微量水 $\\text{N}_2$ 中固体质量一直增加；验证另一反应',
        triggeredModel: '固相增减重判据 + 控制变量对照',
        hiddenTrap: '设计验证实验时忘记去掉水或忘记写观察指标（固体质量是否减小）',
        firstAction: '对比①（放气减重）与②（固增重），对照实验写“无水 $\\text{N}_2$ 气流加热 + 看固体质量是否减小”',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '盖斯定律快速叠加',
        scorePoint: '唯一物质定位系数',
        isDecisiveMove: true,
        motivation:
          '目标方程③里有 $\\text{CaH}_2$ 和 $\\text{Ca(OH)}_2$ 两种在①、②里都出现的物质，直接凑它们很容易绕晕；改抓只在①出现的 $\\text{Fe}_2\\text{O}_3$ 和只在②出现的 $\\text{Fe}$，一秒锁定系数。',
        derivation:
          '• 仅①含 $\\text{Fe}_2\\text{O}_3$：目标系数 $2 \\div 6 = \\frac{1}{3}$，故①式乘 $\\frac{1}{3}$；\n• 仅②含 $\\text{Fe}$：目标系数 $4 \\div 3 = \\frac{4}{3}$，故②式乘 $\\frac{4}{3}$；\n• 验证中间体 $\\text{Fe}_3\\text{O}_4$：右边 $\\frac{4}{3}$ 与左边 $\\frac{4}{3}$ 恰好抵消。\n因此：$$\\Delta H_3 = \\frac{1}{3}m + \\frac{4}{3}n = \\frac{m + 4n}{3}\\,\\text{kJ}\\cdot\\text{mol}^{-1}$$',
      },
      {
        id: 's2',
        title: '电阻—时间速率表达式与温度比较',
        scorePoint: '广义速率与温度效应',
        derivation:
          '随着导电的 $\\text{Fe}$ 生成，体系电阻 $R$ 不断下降（$\\Delta R < 0$）。反应速率定义为单位时间内物理量的变化量且取正值，故用 **d（$-\\dfrac{\\Delta R}{\\Delta t}$）** 表示快慢。\n图 1 中曲线 **Ⅰ** 在最短时间内（约 $0.5\\,\\text{h}$）电阻降到平台，速率最快，说明其对应温度最高。',
      },
      {
        id: 's3',
        title: '图 2 能垒对比确定优势途径',
        scorePoint: '活化能决定速率',
        isDecisiveMove: true,
        motivation:
          '图 2 右侧途径 b 的中间体 $2\\text{OH}^*$ 能量确实很低，容易误导人以为途径 b 更稳定所以更主走；但实际谁是主要途径由“翻越第一座山的最高门槛（最大活化能）”决定。',
        derivation:
          '途径 a 最高能垒（过渡态 TS）为 $1.3\\,\\text{eV}$；途径 b 决速步能垒（TS1）为 $1.5\\,\\text{eV}$。能垒越低，反应速率越快，故途径 **a** 是主要途径。',
      },
      {
        id: 's4',
        title: '固体增减重验证与勒夏特列双驱动',
        scorePoint: '控制变量 + 平衡移动规范答题',
        derivation:
          '① 反应①放出 $\\text{H}_2$ 使固体质量**减小**；反应②将固体 $\\text{CaH}_2$（$M = 42$）转化为更重的固体 $\\text{Ca(OH)}_2$（$M = 74$），固体质量**增加**。因此升温中质量一直增加，证明 $\\text{H}_2$ 来源之一是反应 **②**。\n② 验证反应①必须排除水蒸气的干扰：**将 $\\text{CaH}_2(\\text{s})$ 放在不含水的 $\\text{N}_2$ 气流中加热升温（$200\\,^\\circ\\text{C} \\sim 300\\,^\\circ\\text{C}$），观察固体质量是否减小**。\n③ 相同温度下用 $\\text{CaH}_2$ 还原的优势：反应②**消耗生成物 $\\text{H}_2\\text{O}(\\text{g})$ 同时产生反应物 $\\text{H}_2(\\text{g})$**，$c(\\text{H}_2\\text{O})$ 减小与 $c(\\text{H}_2)$ 增大双重驱动平衡正向移动，提高 Fe 的产率。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（1）题盖斯定律时，先找出只在一个已知方程里出现、且也在目标方程里的两种含铁物质，直接用它们的系数定出①和②各乘多少。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '看图 2 的两条路径：决定“哪条路车流量更大”的，是沿途哪个山谷最深，还是翻越的最高山峰（能垒）更矮？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '（5）题要单独验证反应①是否发生，实验设计必须同时写清三个要素：排除什么变量（无水）、做什么条件（加热升温）、看什么现象（固体质量是否减小）。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（6）题表述是否同时覆盖“消耗 $\\text{H}_2\\text{O}(\\text{g})$”和“生成 $\\text{H}_2(\\text{g})$”两个平衡移动方向（只写一个容易扣一半采分点）。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：生石灰增进甲烷水蒸气重整制氢',
      statement:
        '工业甲烷重整反应为 $\\text{CH}_4(\\text{g}) + 2\\text{H}_2\\text{O}(\\text{g}) \\rightleftharpoons \\text{CO}_2(\\text{g}) + 4\\text{H}_2(\\text{g})$。若在反应器中加入足量 $\\text{CaO}(\\text{s})$（与 $\\text{CO}_2$ 反应生成 $\\text{CaCO}_3$），相比不加 $\\text{CaO}$ 有什么平衡优势？',
      oralRequirement:
        '只需口述：用勒夏特列原理解释 $\\text{CaO}$ 改变了哪个物质的浓度，以及平衡和 $\\text{H}_2$ 产率如何变化。',
      referenceApproach:
        '发生 $\\text{CaO}(\\text{s}) + \\text{CO}_2(\\text{g}) = \\text{CaCO}_3(\\text{s})$，及时消耗生成物 $\\text{CO}_2(\\text{g})$ 使其浓度降低，驱动重整平衡正向移动，从而提高 $\\text{H}_2$ 的平衡产率与 $\\text{CH}_4$ 转化率。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先攻克第（1）问盖斯定律：目标式③是 $3\\text{CaH}_2 + 2\\text{Fe}_2\\text{O}_3 = 3\\text{Ca(OH)}_2 + 4\\text{Fe}$。盯住只在①出现的 $\\text{Fe}_2\\text{O}_3$ 和只在②出现的 $\\text{Fe}$，①和②各自应该乘以多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯定律定系数叠加',
        prompt: '按“唯一物种定系数”算出①和②的乘数后，相加得到的 $\\Delta H_3$ 是多少（用 $m, n$ 表示）？',
        expectedKeywords: ['m+4n', '(m+4n)/3', '1/3', '4/3'],
        successFeedback: '漂亮！抓唯一物质定系数，中间体 $\\text{Fe}_3\\text{O}_4$ 自动抵消。',
        diagnostics: {
          missed_condition: '回看题干①中 $\\text{Fe}_2\\text{O}_3$ 系数是 6，②中 $\\text{Fe}$ 系数是 3，而目标式③中分别是 2 和 4。',
          wrong_model: '不要靠猜符号，先看物质都在方程式的哪一边：都在同侧就乘正数。',
          tool_conversion_stuck: '①式乘 $2/6 = 1/3$，②式乘 $4/3$，相加看看 $\\text{Fe}_3\\text{O}_4$ 有没有刚好消掉。',
          calculation_slip: '核对分子：$m/3 + 4n/3 = (m + 4n)/3$，别漏了 $n$ 前面的系数 4。',
        },
      },
      {
        id: 'c2',
        title: '图 2 能垒对比',
        prompt: '看图 2 的相对能量图：途径 a 过渡态能垒 1.3 eV，途径 b 第一步能垒 1.5 eV。为什么选途径 a 而不是能量谷底更低的 b？',
        expectedKeywords: ['a', '能垒', '活化能', '1.3', '1.5'],
        successFeedback: '非常清醒！反应快慢看最高能垒，不看中间体谷底多深。',
        diagnostics: {
          missed_condition: '盯住图 2 里标出的数字：途径 a 的 TS 是 1.3，途径 b 的 TS1 是 1.5。',
          wrong_model: '热力学谷底深只代表中间体稳定，动力学主路径取决于翻越最高山峰的难易程度。',
          tool_conversion_stuck: '记住决速步原则：最高能垒越低，单位时间跨过去的分子越多，速率越快。',
          calculation_slip: '比较 $1.3$ 与 $1.5$ 即可，无需计算第二步 $0.9$ 或 $0.5$。',
        },
      },
      {
        id: 'c3',
        title: '对照实验与双驱动平衡解释',
        prompt: '最后一步：要验证反应①（放 $\\text{H}_2$ 固体减重）是不是也在产氢，实验怎么控变量？从平衡角度解释 $\\text{CaH}_2$ 比 $\\text{H}_2$ 好在哪？',
        expectedKeywords: ['不含水', '无水', '减小', '消耗', '水', '正向'],
        successFeedback: '满分通关！控制单一变量 + 双重浓度驱动平衡移动，踩分点一个不漏。',
        diagnostics: {
          missed_condition: '原来的实验是在“含微量水的 $\\text{N}_2$”里做的，要单测反应①必须先把什么去掉？',
          wrong_model: '别只写“消耗了水”，反应②同时还生成了什么促进平衡右移的气体？',
          tool_conversion_stuck: '写出主平衡 $\\text{Fe}_2\\text{O}_3 + 3\\text{H}_2 \\rightleftharpoons 2\\text{Fe} + 3\\text{H}_2\\text{O}$，逐个核对反应②改了哪两个浓度。',
          calculation_slip: '反应①只失去 H₂ 所以质量减小；写清楚“观察固体质量是否减小”这个判据。',
        },
      },
    ],
    closingSummary: [
      '盖斯定律优先用只在单个已知式出现的物质定系数，再验算中间体是否自动消去。',
      '多步平行反应比拼主途径时看决速步最高能垒（活化能），不看中间体的能量谷底。',
      '耦合反应驱动平衡移动时，务必同时写清“消耗生成物”和“生成反应物”两个方向。',
    ],
    variantQuestion:
      '如果图 2 中途径 b 的第二步能垒 TS2 高达 1.8 eV（而 TS1 仍为 1.5 eV），那途径 b 的决速步会变成哪一步？口述判断依据。',
  },
}
