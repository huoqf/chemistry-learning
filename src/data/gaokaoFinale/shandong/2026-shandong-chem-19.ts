/**
 * @file src/data/gaokaoFinale/shandong/2026-shandong-chem-19.ts
 * @description 2026 年山东卷化学第 19 题（综合实验与定量 · 液态 HCN 制备与 NaCN 中 HCOONa 杂质返滴定）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ShandongChem19: FinaleProblem = {
  id: '2026-shandong-chem-19',
  subject: 'chemistry',
  province: 'shandong',
  provinceLabel: '山东卷',
  year: 2026,
  paper: '山东卷',
  questionNumber: 19,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '液态 HCN 制备与甲酸钠杂质返滴定：双温控防堵、尾气吹扫与电子守恒',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_山东_解析版.pdf',
  sourcePages: '原卷第 4 页 / 解析第 12–13 页',
  stem: [
    '一元弱酸 $\\text{HCN}$ 无色剧毒，熔点为 $-13\\,^\\circ\\text{C}$，沸点为 $26\\,^\\circ\\text{C}$，常温下易溶于水。在通风橱中用 $\\text{NaCN}$ 制备少量液态 $\\text{HCN}$，装置如图所示（夹持装置略）。回答下列问题：',
    '（1）仪器 $a$ 的名称为 _______；装置 $b$ 的作用为 _______。',
    '（2）装置甲、乙选用的控温物质依次为 _______（填标号）。',
    'A. 水（$50\\,^\\circ\\text{C}$）　B. 冰盐混合物（$-10\\,^\\circ\\text{C}$）　C. 干冰—乙醇（$-70\\,^\\circ\\text{C}$）　D. 液氮（$-196\\,^\\circ\\text{C}$）',
    '（3）$\\text{HCN}$ 制备完成后需进行的部分操作如下，正确顺序为 _______（填序号）。',
    '① 打开阀门 $K_1$，通 $\\text{N}_2$　② 停止滴加 $\\text{NaCN}$ 溶液　③ 关闭阀门 $K_3$ 并切换三通阀 $K_2$ 至尾气处理',
    '实验所用 $\\text{NaCN}$ 中常含有杂质甲酸钠（$\\text{HCOONa}$），二者均具有较强还原性，测定 $\\text{HCOONa}$ 含量的实验步骤如下：',
    'I. 准确称取 $m\\,\\text{g}$ 样品，配制成 $250.00\\,\\text{mL}$ 溶液，移取 $25.00\\,\\text{mL}$ 该溶液至锥形瓶中，加适量 $\\text{NaOH}$ 溶液，边振荡边滴加 $\\text{AgNO}_3$ 溶液至出现棕褐色沉淀（已知：$\\text{AgCN}$、$\\text{AgOH}$ 均为白色沉淀，$\\text{AgOH}$ 极易转化为 $\\text{Ag}_2\\text{O}$ 棕褐色沉淀）。',
    'II. 过滤并洗涤沉淀至洗涤液呈中性，收集滤液和洗涤液于锥形瓶中，加适量 $\\text{NaOH}$ 溶液及 $V_1\\,\\text{mL}$ 浓度为 $c_1\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的过量 $\\text{KMnO}_4$ 标准溶液，反应中 $\\text{MnO}_4^-$ 转化为 $\\text{MnO}_4^{2-}$。',
    'III. 充分反应后，向锥形瓶中加入适量 $\\text{H}_2\\text{SO}_4$ 溶液及 $V_2\\,\\text{mL}$ 浓度为 $c_2\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的过量 $\\text{Fe}^{2+}$ 标准溶液，反应结束后溶液中所有锰元素均以 $\\text{Mn}^{2+}$ 形式存在。',
    'IV. 用 $c_1\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的 $\\text{KMnO}_4$ 标准溶液滴定剩余的 $\\text{Fe}^{2+}$，终点时消耗溶液体积为 $V_3\\,\\text{mL}$。',
    '（4）步骤 I 中滴加 $\\text{AgNO}_3$ 溶液时须选用棕色滴管，原因是 _______；$K_{\\text{sp}}(\\text{AgCN})$ _______ $K_{\\text{sp}}(\\text{AgOH})$（填“$>$”或“$<$”）；步骤 II 中参与反应的氧化剂与还原剂物质的量之比为 _______。',
    '（5）测得样品中 $\\text{HCOONa}$ 的质量分数为 _______（用代数式表示）；若步骤 III 所用标准溶液中有少量 $\\text{Fe}^{2+}$ 被空气中的 $\\text{O}_2$ 氧化，则导致测定结果 _______（填“偏大”“偏小”或“不变”）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/shandong/2026/q19-apparatus.svg',
      alt: '2026 山东卷第 19 题制备少量液态 HCN 的实验装置图',
      caption: '图 1：NaCN 与稀硫酸制备、冷凝、干燥并低温液化收集 HCN 的装置图',
    },
  ],
  officialAnswer: [
    '（1）滴液漏斗（或分液漏斗）；干燥 $\\text{HCN}$ 气体（除去 $\\text{HCN}$ 中混有的水蒸气）',
    '（2）A、B',
    '（3）②③①',
    '（4）$\\text{AgNO}_3$ 见光易分解；$<$；$2:1$',
    '（5）$\\dfrac{17[5c_1(V_1 + V_3) - c_2 V_2]}{50m} \\times 100\\%$（或 $\\dfrac{34[5c_1(V_1 + V_3) - c_2 V_2]}{m}\\%$）；偏小',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_山东_解析版.pdf（原卷第 4 页 / 解析第 12–13 页）核验全部答案：第(5)问采用全流程总电子守恒法一键验算：Mn 终态全部为 +2 价，总得电子 = 5c₁(V₁+V₃)×10⁻³ mol；失电子 = 2n(HCOONa) + c₂V₂×10⁻³ mol；故 25 mL 样中 n(HCOONa) = [5c₁(V₁+V₃)-c₂V₂]×10⁻³/2 mol，250 mL 总质量 = 10×68×n = 17[5c₁(V₁+V₃)-c₂V₂]/50 g，质量分数 = 17[5c₁(V₁+V₃)-c₂V₂]/(50m)×100%。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体制备—控温冷凝—吹扫尾气链',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '利用熔沸点区间精确选择热浴防冷凝（高于沸点）与冷浴液化防堵管（介于熔沸点之间），结束后先停加料再切尾气后吹扫。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体实验链母题',
        },
        {
          name: '全流程总电子守恒返滴定与误差分析',
          textbookModule: '选择性必修一',
          coreIdea: '无需死磕中间价态 $\\text{MnO}_4^{2-}$ 消耗了多少，直接抓住 Mn(+7→+2)、C(+2→+4)、Fe(+2→+3) 的初末价态列出总得失电子方程。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开滴定误差母题',
        },
        {
          name: '分步沉淀顺序判据',
          textbookModule: '选择性必修一',
          coreIdea: '同类 AB 型难溶盐中，先析出的白色 $\\text{AgCN}$ 溶度积小于后析出指示终点的 $\\text{AgOH}$。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀竞争母题',
        },
      ],
      stitchingPoints: [
        '步骤 II 里 $\\text{MnO}_4^-$ 停在 +6 价，步骤 III 加 $\\text{H}_2\\text{SO}_4$ 和 $\\text{Fe}^{2+}$ 后所有 Mn 都统一落到 +2 价——这正是出题人特意搭好的“总电子守恒捷径”。',
        '步骤 I 中 $\\text{CN}^-$ 与 $\\text{HCOO}^-$ 都是强还原剂，先用 $\\text{Ag}^+$ 把 $\\text{CN}^-$ 选择性沉淀去掉，才让步骤 II 的 $\\text{KMnO}_4$ 只氧化 $\\text{HCOO}^-$。',
      ],
      disguises: [
        '步骤 II 到 IV 来回加了两次 $\\text{KMnO}_4$（一次 $V_1$，一次 $V_3$），看似两段氧化还原互相套娃，实际合并成“总得电子 = $5c_1(V_1+V_3)$”一行就解决。',
        '干燥管 $b$ 直接浸在装置甲的温控浴中：既要除去水蒸气又不能太冷让沸点 $26\\,^\\circ\\text{C}$ 的 $\\text{HCN}$ 在干燥管内冷凝损失；乙装置也不能太冷以防 $-13\\,^\\circ\\text{C}$ 以下固化堵死导管。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{HCN}$ 熔点 $-13\\,^\\circ\\text{C}$、沸点 $26\\,^\\circ\\text{C}$',
        triggeredModel: '双温控区间选材',
        hiddenTrap: '贪冷选干冰—乙醇（$-70\\,^\\circ\\text{C}$），导致 HCN 直接凝固成固体堵管引发危险',
        firstAction: '甲（包裹干燥管 $b$）选高于沸点的 $50\\,^\\circ\\text{C}$ 水浴（A）；乙选严格落在 $-13\\sim 26\\,^\\circ\\text{C}$ 之间的 $-10\\,^\\circ\\text{C}$ 冰盐浴（B）',
      },
      {
        signal: '先出现白色 $\\text{AgCN}$，至出现棕褐色 $\\text{Ag}_2\\text{O}$（来自 $\\text{AgOH}$）',
        triggeredModel: 'AB 型难溶盐溶度积比较',
        hiddenTrap: '受“棕褐色沉淀盖过白色沉淀”视觉干扰填反不等号',
        firstAction: '同类型沉淀先沉淀者 $K_{\\text{sp}}$ 更小，故 $K_{\\text{sp}}(\\text{AgCN}) < K_{\\text{sp}}(\\text{AgOH})$',
      },
      {
        signal: '步骤 II：$\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$；步骤 III–IV：全部 Mn 终态为 $\\text{Mn}^{2+}$',
        triggeredModel: '全流程初末价态总电子守恒',
        hiddenTrap: '纠结于步骤 II 中 $\\text{MnO}_4^{2-}$ 的具体量，反复列多步方程导致算乱',
        firstAction: '直接写总得失电子守恒：$5c_1(V_1+V_3)\\times 10^{-3} = 2n(\\text{HCOONa}) + c_2V_2\\times 10^{-3}$',
      },
      {
        signal: '步骤 III 中少量 $\\text{Fe}^{2+}$ 被空气氧化',
        triggeredModel: '返滴定误差符号追踪',
        hiddenTrap: '误以为 $\\text{Fe}^{2+}$ 变少会让样品含量偏大',
        firstAction: '看公式分子 $5c_1(V_1+V_3)-c_2V_2$：$\\text{Fe}^{2+}$ 变少使 $V_3$ 偏小，故结果**偏小**',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '双温控选材、装置作用与停机操作顺序',
        scorePoint: '实验安全规范与控温区间',
        derivation:
          '① 仪器 $a$ 为**滴液漏斗**（或分液漏斗）；装置 $b$ 为双 U 形干燥管，内盛无水 $\\text{CaCl}_2$，用于**干燥 $\\text{HCN}$ 气体**。\n② $\\text{HCN}$ 沸点 $26\\,^\\circ\\text{C}$，装置甲包裹干燥管 $b$，选 **A**（$50\\,^\\circ\\text{C}$ 水浴）可使 $\\text{HCN}$ 在干燥除水过程中保持气态，防止在干燥管内冷凝液化滞留损失；熔点 $-13\\,^\\circ\\text{C}$，装置乙选 **B**（$-10\\,^\\circ\\text{C}$ 冰盐浴）将其液化收集而不凝固堵管。\n③ 停机顺序：先停止加料（②）→ 再关 $K_3$ 并将三通阀 $K_2$ 切至尾气处理防止剧毒气继续进收集管（③）→ 最后开 $K_1$ 通 $\\text{N}_2$ 将残留 $\\text{HCN}$ 彻底吹入尾气吸收装置（①），即 **②③①**。',
      },
      {
        id: 's2',
        title: '沉淀分离判据与碱性氧化还原计量比',
        scorePoint: '溶度积比较 + 化合价配平',
        derivation:
          '① $\\text{AgNO}_3$ 见光易分解变质，故用棕色滴管保存。\n② 同为 AB 型难溶物，$\\text{AgCN}$ 先沉淀、$\\text{AgOH}$ 后沉淀（随后转成棕褐色 $\\text{Ag}_2\\text{O}$），说明 $K_{\\text{sp}}(\\text{AgCN}) < K_{\\text{sp}}(\\text{AgOH})$。\n③ 步骤 II 中 $\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$ 得 $1\\text{e}^-$，$\\text{HCOO}^- \\to \\text{CO}_3^{2-}$（C 从 +2 升至 +4）失 $2\\text{e}^-$，故氧化剂与还原剂物质的量之比为 **$2:1$**。',
      },
      {
        id: 's3',
        title: '全流程总电子守恒秒杀质量分数与误差判定',
        scorePoint: '跨步骤总电子守恒 + 误差方向',
        isDecisiveMove: true,
        motivation:
          '如果一步步去算步骤 II 剩下多少 $\\text{MnO}_4^-$、生成多少 $\\text{MnO}_4^{2-}$，很容易算崩溃。把眼光拉高到“全程起点与终点”：两批 $\\text{KMnO}_4$（共 $V_1+V_3$）里的锰最后全变成了 $\\text{Mn}^{2+}$，总得电子数等于 $\\text{HCOO}^-$ 和 $\\text{Fe}^{2+}$ 的失电子之和！',
        derivation:
          '25.00 mL 待测液全程电子守恒：\n$$5c_1(V_1 + V_3)\\times 10^{-3} = 2n(\\text{HCOONa}) + c_2 V_2 \\times 10^{-3}$$\n解得 25.00 mL 中 $n(\\text{HCOONa}) = \\frac{5c_1(V_1+V_3)-c_2V_2}{2}\\times 10^{-3}\\,\\text{mol}$。\n折算回 250.00 mL 全部样品（$\\times 10$），乘摩尔质量 $68\\,\\text{g}\\cdot\\text{mol}^{-1}$ 并除以样品质量 $m$：\n$$w(\\text{HCOONa}) = \\frac{17[5c_1(V_1 + V_3) - c_2 V_2]}{50m} \\times 100\\%$$\n若部分 $\\text{Fe}^{2+}$ 被空气氧化，则步骤 IV 消耗 $\\text{KMnO}_4$ 的体积 $V_3$ 偏小，代入分子 $+5c_1V_3$ 得测定结果**偏小**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '对比 $\\text{HCN}$ 的熔点（$-13\\,^\\circ\\text{C}$）和沸点（$26\\,^\\circ\\text{C}$），如果乙装置选了 $-70\\,^\\circ\\text{C}$ 的干冰—乙醇，导管里会发生什么？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '别纠结步骤 II 里生成的 $\\text{MnO}_4^{2-}$。直接统计步骤 II 到 IV 中：所有的 Mn 从 +7 价最终降到了几价？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '写出质量分数表达式前，务必检查取样倍数：$25.00\\,\\text{mL}$ 只是 $250.00\\,\\text{mL}$ 总溶液的十分之一！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '判断误差时直接看你列出的最终公式：空气氧化 $\\text{Fe}^{2+}$ 会让 $V_3$ 变大还是变小？它前面的符号是正还是负？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：改用 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 滴定剩余 $\\text{Fe}^{2+}$',
      statement:
        '若步骤 IV 不再用 $c_1\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的 $\\text{KMnO}_4$，而是改用 $V_3\\,\\text{mL}$、$c_3\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 标准液滴定剩余 $\\text{Fe}^{2+}$（$\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$），总电子守恒等式左侧应该怎么改写？',
      oralRequirement:
        '只需口述等式左侧（总得电子项）的新表达式，并说明其中系数 5 和 6 的来源。',
      referenceApproach:
        '左侧改为 $[5c_1 V_1 + 6c_3 V_3]\\times 10^{-3}$。因为步骤 II 加入的 $\\text{KMnO}_4$ 终态全为 $\\text{Mn}^{2+}$，每摩尔得 $5\\text{e}^-$；步骤 IV 加入的 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 中 2 个 Cr 从 +6 降至 +3，每摩尔得 $6\\text{e}^-$。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先过关实验设计：已知 $\\text{HCN}$ 熔点 $-13\\,^\\circ\\text{C}$、沸点 $26\\,^\\circ\\text{C}$，装置甲、乙分别选 A/B/C/D 中哪两个控温物质？停机操作 ①②③ 怎么排？',
    checkpoints: [
      {
        id: 'c1',
        title: '双温控选材与剧毒气体安全停机顺序',
        prompt: '说出装置甲、乙应选的标号（A/B/C/D），以及停止实验时 ①②③ 的正确操作顺序。',
        expectedKeywords: ['A', 'B', '②③①'],
        successFeedback: '非常稳！既防冷凝回流又防固化堵管，尾气切换顺序零失误。',
        diagnostics: {
          missed_condition: '注意 $\\text{HCN}$ 熔点是 $-13\\,^\\circ\\text{C}$，太冷（$-70\\,^\\circ\\text{C}$）会冻成固体堵死导管。',
          wrong_model: '实验结束要先把反应停掉（停滴 NaCN），再把收集管隔离切向尾气，最后才通 $\\text{N}_2$ 吹扫。',
          tool_conversion_stuck: '甲高于沸点 $26\\,^\\circ\\text{C}$ 选 A；乙介于 $-13\\sim 26\\,^\\circ\\text{C}$ 选 B；操作按“停产→切尾气→吹扫”。',
          calculation_slip: '无需计算，再核对一遍序号是否按 ②→③→① 排列。',
        },
      },
      {
        id: 'c2',
        title: '判断溶度积大小与碱性氧化还原计量比',
        prompt: '由先出现 $\\text{AgCN}$ 后出现 $\\text{AgOH}$ 判断 $K_{\\text{sp}}$ 关系；步骤 II 中 $\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$ 氧化 $\\text{HCOO}^- \\to \\text{CO}_3^{2-}$，氧化剂与还原剂物质的量之比是多少？',
        expectedKeywords: ['<', '2:1'],
        successFeedback: '干净利落！同类型沉淀先析出者溶度积更小，电子守恒 2:1 精准。',
        diagnostics: {
          missed_condition: '步骤 II 中题干写明 $\\text{MnO}_4^-$ 转化为 $\\text{MnO}_4^{2-}$（只得 1e⁻），不是 $\\text{Mn}^{2+}$。',
          wrong_model: 'AB 型沉淀谁先沉淀出来，说明谁更容易达到溶度积，$K_{\\text{sp}}$ 反而更小。',
          tool_conversion_stuck: '$\\text{HCOO}^-$ 中 C 从 +2 升 +4 失 2e⁻，Mn 从 +7 降 +6 得 1e⁻，故比例为 2:1。',
          calculation_slip: '注意题目问的是“氧化剂与还原剂”之比，顺序别写反成 1:2。',
        },
      },
      {
        id: 'c3',
        title: '总电子守恒求质量分数与误差方向',
        prompt: '用全程电子守恒写出 25 mL 样液的等式，换算出总质量分数；若 $\\text{Fe}^{2+}$ 部分被空气氧化，结果偏大还是偏小？',
        expectedKeywords: ['17', '50m', '偏小'],
        successFeedback: '全部通关！抓总电子守恒是这道返滴定计算最漂亮的破题手。',
        diagnostics: {
          missed_condition: '别忘了 $25.00\\,\\text{mL}$ 只是 $250.00\\,\\text{mL}$ 溶液的 $1/10$，换算总量要乘 10。',
          wrong_model: '空气氧化 $\\text{Fe}^{2+}$ 使剩余 $\\text{Fe}^{2+}$ 变少，耗 $\\text{KMnO}_4$ 体积 $V_3$ 偏小，最终结果偏小。',
          tool_conversion_stuck: '左侧总得电子 $5c_1(V_1+V_3)\\times 10^{-3}$，右侧总失电子 $2n(\\text{HCOONa})+c_2V_2\\times 10^{-3}$。',
          calculation_slip: '核对常数：$10 \\times 68 / 2 = 340$，$340\\times 10^{-3} = 17/50$，所以系数是 $17/(50m)$。',
        },
      },
    ],
    closingSummary: [
      '挥发性剧毒液体制备一定要卡死“沸点之上蒸出、熔沸点之间液化”的双温控窗口，停机严格按“停加料 → 切尾气 → 吹扫”。',
      '遇到 $\\text{KMnO}_4$ 分两批投入、中间经过 $\\text{MnO}_4^{2-}$ 的返滴定题，跳出细节直接列全程总电子守恒最为稳准。',
      '返滴定误差分析永远绑定最终表达式里的变元符号（本题为 $+5c_1V_3$），变小即偏小，绝不靠死记硬背。',
    ],
    variantQuestion:
      '如果步骤 I 中忘记用蒸馏水洗涤 $\\text{AgCN}$ 沉淀（部分 $\\text{HCOO}^-$ 残留在滤渣上），最终测得的质量分数会偏大还是偏小？先口述依据。',
  },
}
