/**
 * @file src/data/gaokaoFinale/hubei/2023-hubei-chem-19.ts
 * @description 2023 年湖北卷化学第 19 题（化学反应原理 · 纳米碗 C₄₀H₁₀ 脱氢机理、键能ΔH、Kp与范特霍夫曲线）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2023HubeiChem19: FinaleProblem = {
  id: '2023-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2023,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '纳米碗脱氢环化：键能算 ΔH、能垒决速步、分压 Kp 与平行 lnK–1/T 曲线',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 23–26 页',
  stem: [
    '纳米碗 $\\text{C}_{40}\\text{H}_{10}$ 是一种奇特的碗状共轭体系。高温条件下，$\\text{C}_{40}\\text{H}_{10}$ 可以由 $\\text{C}_{40}\\text{H}_{20}$ 分子经过连续 5 步氢抽提和闭环脱氢反应生成。$\\text{C}_{40}\\text{H}_{20}(\\text{g}) \\xrightarrow{\\text{H}\\cdot} \\text{C}_{40}\\text{H}_{18}(\\text{g}) + \\text{H}_2(\\text{g})$ 的反应机理和能量变化如下（见图 1、图 2）：',
    '回答下列问题：',
    '（1）已知 $\\text{C}_{40}\\text{H}_x$ 中的碳氢键和碳碳键的键能分别为 $431.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$ 和 $298.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，$\\text{H}-\\text{H}$ 键能为 $436.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$。估算 $\\text{C}_{40}\\text{H}_{20}(\\text{g}) \\rightleftharpoons \\text{C}_{40}\\text{H}_{18}(\\text{g}) + \\text{H}_2(\\text{g})$ 的 $\\Delta H =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$。',
    '（2）图示历程包含 _______ 个基元反应，其中速率最慢的是第 _______ 个。',
    '（3）$\\text{C}_{40}\\text{H}_{10}$ 纳米碗中五元环和六元环结构的数目分别为 _______、_______。',
    '（4）$1200\\,\\text{K}$ 时，假定体系内只有反应 $\\text{C}_{40}\\text{H}_{12}(\\text{g}) \\rightleftharpoons \\text{C}_{40}\\text{H}_{10}(\\text{g}) + \\text{H}_2(\\text{g})$ 发生，反应过程中压强恒定为 $p_0$（即 $\\text{C}_{40}\\text{H}_{12}$ 的初始压强），平衡转化率为 $\\alpha$，该反应的平衡常数 $K_p$ 为 _______（用平衡分压代替平衡浓度计算，分压 = 总压 $\\times$ 物质的量分数）。',
    '（5）$\\dot{\\text{C}}_{40}\\text{H}_{19}(\\text{g}) \\rightleftharpoons \\text{C}_{40}\\text{H}_{18}(\\text{g}) + \\text{H}\\cdot(\\text{g})$ 及 $\\dot{\\text{C}}_{40}\\text{H}_{11}(\\text{g}) \\rightleftharpoons \\text{C}_{40}\\text{H}_{10}(\\text{g}) + \\text{H}\\cdot(\\text{g})$ 反应的 $\\ln K$（$K$ 为平衡常数）随温度倒数的关系如图 3 所示。已知本实验条件下，$\\ln K = -\\frac{\\Delta H}{RT} + c$（$R$ 为理想气体常数，$c$ 为截距）。图中两条线几乎平行，从结构的角度分析其原因是 _______。',
    '（6）下列措施既能提高反应物的平衡转化率，又能增大生成 $\\text{C}_{40}\\text{H}_{10}$ 的反应速率的是 _______（填标号）。',
    'a. 升高温度　　b. 增大压强　　c. 加入催化剂',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2023/q19-mech-struct.png',
      alt: '2023 湖北卷第 19 题纳米碗脱氢环化结构变化历程',
      caption: '图 1：C₄₀H₂₀ → C₄₀H₁₈ + H₂ 自由基氢抽提与闭环脱氢历程',
    },
    {
      src: 'gaokao-papers/hubei/2023/q19-energy.png',
      alt: '2023 湖北卷第 19 题反应历程相对能量变化图',
      caption: '图 2：C₄₀H₂₀ 脱氢历程中的三个过渡态与能量曲线',
    },
    {
      src: 'gaokao-papers/hubei/2023/q19-lnk-t.png',
      alt: '2023 湖北卷第 19 题 lnK 随 1/T 变化双直线图',
      caption: '图 3：两步脱氢反应的 lnK – 1/T 关系曲线',
    },
  ],
  officialAnswer: [
    '（1）$+128$（或 $+128.0$）',
    '（2）$3$；$3$',
    '（3）$6$；$10$',
    '（4）$\\frac{\\alpha^2}{1 - \\alpha^2} p_0$',
    '（5）两个反应中断裂和形成的化学键相同（结构变化相似，故 $\\Delta H$ 几乎相等，斜率几乎相等）',
    '（6）a',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2023 湖北卷解析卷与空白卷独立验算全部小问：（1）$\\Delta H = 2\\times 431.0 - 298.0 - 436.0 = +128.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$；（2）三步正反应能垒分别为 $70.9-0.0=70.9$、$110.3-20.7=89.6$、$150.8-9.5=141.3\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，第 3 步能垒最大为决速步；（4）恒压 $p_0$ 下总物质的量为 $1+\\alpha$，$K_p = \\frac{\\frac{\\alpha}{1+\\alpha}p_0 \\cdot \\frac{\\alpha}{1+\\alpha}p_0}{\\frac{1-\\alpha}{1+\\alpha}p_0} = \\frac{\\alpha^2}{1-\\alpha^2}p_0$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '键能估算反应焓变 ΔH',
          textbookModule: '选择性必修一',
          coreIdea: '利用“$\\Delta H = \\sum E(\\text{断键}) - \\sum E(\\text{成键})$”，避开未变的大分子骨架只算净断成键。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开焓变与盖斯定律母题',
        },
        {
          name: '多步反应能垒决速步与恒压 Kp 推导',
          textbookModule: '选择性必修一',
          coreIdea: '找出各基元反应“过渡态 - 本步反应物”的最大能垒确定决速步；列出恒压三段式求平衡分压与 $K_p$。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开速率与平衡母题',
        },
        {
          name: '结构决定热效应与环系拓扑计数',
          textbookModule: '选择性必修二',
          coreIdea: '通过图 1 逐环数清 $\\text{C}_{40}\\text{H}_{20}$ 初始环数并按“每脱 2H 新增 1 个五元环”推算终态环数；由 $\\ln K$–$1/T$ 平行斜率反推断裂/形成键相同。',
          relatedRoute: '/gaokao-tool/model-structure-property-chain',
          relatedRouteLabel: '打开构性因果链母题',
        },
      ],
      stitchingPoints: [
        '将看似吓人的 $\\text{C}_{40}\\text{H}_{20}$ 碗状共轭大分子“局部化”——脱氢闭环只涉及边缘两个 H 和一根新成 C–C 键，把键能计算与 $\\ln K$ 平行曲线完美贯通。',
        '结合“恒压 $p_0$”条件，将气相 $1\\to 2$ 分子数膨胀的 $K_p$ 代数化简为极其工整的 $\\frac{\\alpha^2}{1-\\alpha^2}p_0$。',
      ],
      disguises: [
        '第（2）问过渡态 3 的最高点也恰好是绝对能量最高点，但规范解法必须逐一相减计算三步相对能垒（$70.9$、$89.6$、$141.3$）以免形成错觉。',
        '第（5）问给出 $\\ln K = -\\frac{\\Delta H}{RT}+c$ 数学式，实际问的是“从**结构**的角度分析”平行原因。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{C}_{40}\\text{H}_{20}(\\text{g}) \\rightleftharpoons \\text{C}_{40}\\text{H}_{18}(\\text{g}) + \\text{H}_2(\\text{g})$，给出 C–H、C–C、H–H 键能',
        triggeredModel: '局部净断/成键法算 $\\Delta H$',
        hiddenTrap: '忘记把断掉的 2 根 C–H 键乘以 2，或把“断-成”写反得负值',
        firstAction: '写 $\\Delta H = 2\\times 431.0 - (298.0 + 436.0) = +128.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
      },
      {
        signal: '图 2 有 3 个过渡态波峰，问基元反应数和最慢步骤',
        triggeredModel: '多步反应历程与决速步',
        hiddenTrap: '误把中间产物也计入步数，或只看绝对高度不减本步反应物能量',
        firstAction: '数波峰个数 = 3 个基元反应；分别算 3 步能垒 $70.9$、$89.6$、$141.3$，锁定第 3 步',
      },
      {
        signal: '连续 5 步闭环脱氢由 $\\text{C}_{40}\\text{H}_{20}$ 生成 $\\text{C}_{40}\\text{H}_{10}$',
        triggeredModel: '环系增量计数',
        hiddenTrap: '只盯着 $\\text{C}_{40}\\text{H}_{20}$ 漏数中间唯一的五元环，或误以为六元环也在增加',
        firstAction: '先在图 1 圈出 $\\text{C}_{40}\\text{H}_{20}$ 原本含 1 个五元环 + 10 个六元环，再加 5 个新五元环',
      },
      {
        signal: '恒压 $p_0$ 下反应 $\\text{A}(\\text{g}) \\rightleftharpoons \\text{B}(\\text{g})+\\text{C}(\\text{g})$，转化率 $\\alpha$',
        triggeredModel: '恒压三段式求 $K_p$',
        hiddenTrap: '误用恒容公式，分母错写成 $1-\\alpha$ 而非总物质的量 $1+\\alpha$',
        firstAction: '设起始 1 mol，平衡总量 $1+\\alpha$，写出三分压再代入化简',
      },
      {
        signal: '两条 $\\ln K$–$1/T$ 直线几乎平行，问结构原因',
        triggeredModel: '斜率 $(-\\Delta H/R)$ 与化学键变化关联',
        hiddenTrap: '只答“斜率相等所以 $\\Delta H$ 相等”，漏掉题目要求的“结构角度”',
        firstAction: '补全因果链：斜率平行 → $\\Delta H$ 相近 → 两反应断裂与形成的化学键相同',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '键能净差计算 $\\Delta H$ 与识别决速步',
        scorePoint: '反应热估算 + 能垒决速步',
        derivation:
          '① $\\text{C}_{40}\\text{H}_{20}$ 闭环脱氢生成 $\\text{C}_{40}\\text{H}_{18} + \\text{H}_2$，净变化为**断裂 2 根 $\\text{C}-\\text{H}$ 键、形成 1 根 $\\text{C}-\\text{C}$ 键与 1 根 $\\text{H}-\\text{H}$ 键**：\n$$\\Delta H = 2 \\times 431.0 - 298.0 - 436.0 = +128.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$$\n② 图 2 含 **3** 个过渡态，故包含 **3** 个基元反应。三步活化能依次为：\n$E_{\\text{a1}} = 70.9 - 0.0 = 70.9\\,\\text{kJ}\\cdot\\text{mol}^{-1}$；\n$E_{\\text{a2}} = 110.3 - 20.7 = 89.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}$；\n$E_{\\text{a3}} = 150.8 - 9.5 = 141.3\\,\\text{kJ}\\cdot\\text{mol}^{-1}$。\n第 **3** 步能垒最高，反应速率最慢。',
      },
      {
        id: 's2',
        title: '数清环系增量与推导恒压平衡常数 $K_p$',
        scorePoint: '分子结构计数 + Kp 代数表达',
        isDecisiveMove: true,
        motivation:
          '直接想象 $\\text{C}_{40}\\text{H}_{10}$ 的三维碗状结构非常容易数漏环！聪明的办法是从图 1 已经画扁的 $\\text{C}_{40}\\text{H}_{20}$ 平面骨架出发，数清原始环数（1 个五元环、10 个六元环），每闭环脱 1 分子 $\\text{H}_2$ 就恰好闭合出 1 个新五元环，5 步下来加 5 即可。',
        derivation:
          '① $\\text{C}_{40}\\text{H}_{10}$ 纳米碗含五元环 $1 + 5 = \\mathbf{6}$ 个，六元环仍为 **10** 个。\n② 设起始 $\\text{C}_{40}\\text{H}_{12}$ 为 $1\\,\\text{mol}$，平衡时分别为 $1-\\alpha$、$\\alpha$、$\\alpha$，总物质的量为 $1+\\alpha$。恒压 $p_0$ 下：\n$$K_p = \\frac{\\left(\\frac{\\alpha}{1+\\alpha}p_0\\right)\\left(\\frac{\\alpha}{1+\\alpha}p_0\\right)}{\\frac{1-\\alpha}{1+\\alpha}p_0} = \\frac{\\alpha^2}{1 - \\alpha^2}p_0$$',
      },
      {
        id: 's3',
        title: '从直线平行反推结构本质与措施判断',
        scorePoint: '范特霍夫曲线解读 + 平衡移动',
        isDecisiveMove: true,
        motivation:
          '看到两条直线平行，立刻把它翻译成数学语言“斜率相等”→“$\\Delta H$ 几乎相等”。题目追问“从结构的角度”，就是让你把 $\\Delta H$ 还原回第（1）问的键能视角：两步脱氢反应断裂和形成的化学键类型及数目相同！',
        derivation:
          '① 两条直线几乎平行，说明 $-\\frac{\\Delta H}{R}$ 几乎相等（即 $\\Delta H$ 几乎相等），原因在于**两个反应中断裂和形成的化学键相同**。\n② 该脱氢反应为**吸热、气体分子数增大**的反应：升高温度（a）既加快反应速率，又使平衡正向移动提高转化率；增大压强（b）平衡逆向移动；催化剂（c）不改变平衡转化率。故选 **a**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '算第（1）问 $\\Delta H$ 时千万别去数 $\\text{C}_{40}\\text{H}_{20}$ 里几十个没变化的键！对比反应前后，净变化是断了几根 C–H、成了几根新键？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '求恒压 $K_p$ 前，先把平衡时三个气体的物质的量相加得到总物质的量 $1+\\alpha$，再用分压 $= p_0 \\times (n_i / n_{\\text{总}})$ 代入。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '数图 1 中 $\\text{C}_{40}\\text{H}_{20}$ 的六元环和五元环时，用“划一圈标一号”的方法。别忘了正中间本身就藏着 1 个五元环！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（5）问回答“两条直线几乎平行”时，有没有把“斜率相同 → $\\Delta H$ 相同”进一步落脚到“断裂和形成的化学键相同”？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：乙苯脱氢制苯乙烯的恒压平衡',
      statement:
        '恒压 $p_0$ 下发生吸热反应 $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_3(\\text{g}) \\rightleftharpoons \\text{C}_6\\text{H}_5\\text{CH}=\\text{CH}_2(\\text{g}) + \\text{H}_2(\\text{g})$，平衡转化率为 $\\alpha$。',
      oralRequirement:
        '只需口述：（1）$K_p$ 的表达式（与本题有何关系？）；（2）若向体系中充入恒压惰性气体 $\\text{Ar}$，平衡转化率 $\\alpha$ 如何变化？',
      referenceApproach:
        '化学计量数同样为 $1\\to 1+1$，恒压 $K_p$ 依然为 $\\frac{\\alpha^2}{1-\\alpha^2}p_0$；恒压下充入惰性气体等价于容器体积增大（各反应气体分压减小），平衡正向移动，$\\alpha$ 增大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道纳米碗压轴题其实是个“大纸老虎”，剥掉外壳全是大白话。先做第一问：从 $\\text{C}_{40}\\text{H}_{20}$ 变成 $\\text{C}_{40}\\text{H}_{18} + \\text{H}_2$，净断成几根键？算出的 $\\Delta H$ 是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '键能估算 ΔH 与识别决速步',
        prompt: '请算出反应 $\\Delta H$（单位 $\\text{kJ}\\cdot\\text{mol}^{-1}$），并指出图 2 有几个基元反应、第几个速率最慢？',
        expectedKeywords: ['128', '3', '3'],
        successFeedback: '漂亮！局部净断成键和决速步能垒一次全中。',
        diagnostics: {
          missed_condition: '反应断了 2 根 C–H 键，记得把 $431.0$ 乘以 2。',
          wrong_model: '焓变公式是“断键吸收总能量 − 成键释放总能量”，不是反过来减。',
          tool_conversion_stuck: '逐个算过渡态相对本步反应物的高度差：70.9、89.6、141.3，最大的那个最慢。',
          calculation_slip: '核对一下：$862.0 - (298.0 + 436.0) = 862.0 - 734.0$ 等于多少？',
        },
      },
      {
        id: 'c2',
        title: '环系计数与恒压 Kp 表达',
        prompt: '$\\text{C}_{40}\\text{H}_{10}$ 有几个五元环和几个六元环？恒压 $p_0$、转化率 $\\alpha$ 下 $K_p$ 等于多少？',
        expectedKeywords: ['6', '10', 'α', '1-α'],
        successFeedback: '稳准狠！记住恒压总物质的量是 $1+\\alpha$，化简结果完全正确。',
        diagnostics: {
          missed_condition: '仔细看图 1 左边的 $\\text{C}_{40}\\text{H}_{20}$：正中间已经自带 1 个五元环。',
          wrong_model: '反应在恒压下进行，各组分分压要用总压 $p_0$ 乘以各自的物质的量分数。',
          tool_conversion_stuck: '设起始 1 mol，平衡总量 $1+\\alpha$，化简 $(α/(1+α))^2 ÷ ((1-α)/(1+α)) \\cdot p_0$。',
          calculation_slip: '利用平方差公式：$(1+\\alpha)(1-\\alpha) = 1 - \\alpha^2$。',
        },
      },
      {
        id: 'c3',
        title: '解读平行 lnK–1/T 曲线与措施筛选',
        prompt: '图 3 两条直线几乎平行，从结构角度看原因是什么？abc 三个措施中哪个既提高转化率又加快速率？',
        expectedKeywords: ['化学键', '相同', 'a'],
        successFeedback: '全部通关！你已经把宏微结合与热力学曲线读通透了。',
        diagnostics: {
          missed_condition: '题目特别强调从“结构角度”作答，必须落脚到化学键的断裂与形成。',
          wrong_model: '催化剂只改速率不改转化率；增大压强会让气体分子数增多的反应逆向移动。',
          tool_conversion_stuck: '直线平行 → 斜率相等 → $\\Delta H$ 相等 → 断裂和形成的化学键相同。',
          calculation_slip: '第（1）问已算出 $\\Delta H = +128 > 0$ 是吸热反应，所以升温会向哪个方向移动？',
        },
      },
    ],
    closingSummary: [
      '大分子键能算 $\\Delta H$ 时只抓净变化（断 2 根 C–H，成 1 根 C–C 和 1 根 H–H），绝不数无关骨架。',
      '恒压气体平衡算 $K_p$ 必先写出总物质的量 $1+\\alpha$，分子分母约去后常用平方差公式化简。',
      '见到 $\\ln K$–$1/T$ 直线平行，立即沿“斜率相同 → $\\Delta H$ 相近 → 断裂和形成的化学键相同”作答。',
    ],
    variantQuestion:
      '如果第（4）问把“恒压 $p_0$”改成“恒容（起始压强 $p_0$）”，当平衡转化率仍为 $\\alpha$ 时，总压强变成多少倍？先口述判断。',
  },
}
