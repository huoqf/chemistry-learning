/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-16.ts
 * @description 2026 年湖北卷化学第 16 题（化工工艺流程 · 赤铁矿低碳制备电池级磷酸铁）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem16: FinaleProblem = {
  id: '2026-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '赤铁矿制备电池级磷酸铁：晶格畸变活化、混酸配位与沉淀杂质判断',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 6 页 / 解析第 13–14 页',
  stem: [
    '赤铁矿主要成分为 $\\text{Fe}_2\\text{O}_3$（含少量 $\\text{Si}$、$\\text{Al}$、$\\text{Mg}$ 等元素的氧化物），结构致密，在酸液中溶解缓慢。某研究小组以赤铁矿为原料制备电池级磷酸铁（$\\text{FePO}_4$）的低碳新工艺流程如下：',
    '已知：$25\\,^\\circ\\text{C}$ 时，$\\text{H}_3\\text{PO}_4$ 的电离常数 $K_{\\text{a1}} = 6.92 \\times 10^{-3}$；$K_{\\text{sp}}[\\text{Fe(OH)}_3] = 2.80 \\times 10^{-39}$。',
    '回答下列问题：',
    '（1）基态铁原子的价层电子排布式为 _______。',
    '（2）预处理将赤铁矿中部分 $\\text{Fe}^{3+}$ 转化为 $\\text{Fe}^{2+}$，导致晶格畸变，使矿石产生微裂纹，加快“酸浸”速率，其原因是 _______。',
    '（3）“酸浸”条件：$c(\\text{H}^+)$ 为 $8\\,\\text{mol}\\cdot\\text{L}^{-1}$ 的 $\\text{HCl}-\\text{H}_3\\text{PO}_4$ 混合酸，$n(\\text{H}_3\\text{PO}_4) : n(\\text{Fe}) = 1.05 : 1$。混合酸中盐酸的作用是 _______（答两条即可）。',
    '（4）酸浸液中加入 $\\text{H}_2\\text{O}_2$，$\\text{Fe}^{2+}$ 被氧化成 $[\\text{FeCl}_4]^-$ 的离子方程式为 _______。',
    '（5）“沉淀”步骤中，用氨水调节 pH 至 $2.00$ 生成 $\\text{FePO}_4\\cdot 2\\text{H}_2\\text{O}$ 沉淀，无 $\\text{Fe(OH)}_3$ 沉淀。基于 $\\text{Fe(OH)}_3(\\text{s}) \\rightleftharpoons \\text{Fe}^{3+}(\\text{aq}) + 3\\text{OH}^-(\\text{aq})$，该溶液中 $\\text{Fe}^{3+}$ 浓度不大于 _______ $\\text{mol}\\cdot\\text{L}^{-1}$，此时滤液中的主要成分为 _______（填化学式）。',
    '（6）$\\text{FePO}_4\\cdot 2\\text{H}_2\\text{O}$ 沉淀煅烧得到 $\\text{FePO}_4$，质量符合锂电池材料的工业规格。$\\text{pH} = 2.40$ 时，得到的沉淀 $\\text{FePO}_4\\cdot 2\\text{H}_2\\text{O}$ 中含 $\\text{Fe(OH)}_3$、$\\text{FeO(OH)}$ 等少量杂质，煅烧沉淀得到的目标产物中 $\\text{Fe}$ 与 $\\text{P}$ 原子个数比为 $1.02 : 1$。此时，产物中杂质是 _______（填化学式）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q16-flow.png',
      alt: '2026 湖北卷第 16 题赤铁矿制备磷酸铁工艺流程图',
      caption: '图 1：赤铁矿经预处理（活化）、混酸浸出、氧化、沉淀与煅烧制备 FePO₄ 的工艺流程',
    },
  ],
  officialAnswer: [
    '（1）$3\\text{d}^6 4\\text{s}^2$',
    '（2）$\\text{Fe}^{2+}$ 半径大于 $\\text{Fe}^{3+}$，引起晶格畸变，产生微裂纹，增大反应接触面积，加快酸浸速率',
    '（3）提供 $\\text{H}^+$ 溶解矿石；$\\text{Cl}^-$ 与 $\\text{Fe}^{3+}$ 配位生成 $[\\text{FeCl}_4]^-$，防止 $\\text{Fe}^{3+}$ 水解（或抑制 $\\text{H}_3\\text{PO}_4$ 电离）',
    '（4）$2\\text{Fe}^{2+} + \\text{H}_2\\text{O}_2 + 2\\text{H}^+ + 8\\text{Cl}^- = 2[\\text{FeCl}_4]^- + 2\\text{H}_2\\text{O}$',
    '（5）$2.80 \\times 10^{-3}$；$\\text{NH}_4\\text{Cl}$、$\\text{MgCl}_2$、$\\text{AlCl}_3$',
    '（6）$\\text{Fe}_2\\text{O}_3$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照新版 17 页 2026 湖北卷解析版 PDF（高考直通车高清原卷与解析版，仍以省考试院官方评分细则为准）核验全部小问答案：（4）左右原子（2 Fe、2 O、10 H、8 Cl）与电荷（+4+2-8 = -2）守恒；（5）pH=2.00 时 $c(\\text{OH}^-) = 10^{-12}\\,\\text{mol}\\cdot\\text{L}^{-1}$，$c(\\text{Fe}^{3+}) \\le 2.80\\times 10^{-39}/(10^{-12})^3 = 2.80\\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$，且赤铁矿含少量 Al、Mg 氧化物酸浸溶出，pH=2.00 时不沉淀而留在滤液中（官方答案列 $\\text{NH}_4\\text{Cl}$、$\\text{MgCl}_2$、$\\text{AlCl}_3$；因投料 $n(\\text{H}_3\\text{PO}_4):n(\\text{Fe})=1.05:1$ 且 $K_{\\text{a1}}=6.92\\times 10^{-3}$，微量过量磷酸在 $\\text{pH}=2.00$ 下主要以 $\\text{H}_3\\text{PO}_4$ 与 $\\text{NH}_4\\text{H}_2\\text{PO}_4$ 混合形态存在）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与浸出强化',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '通过固体预处理增大接触面积加快酸浸，并利用强酸供氢、配位离子络合稳定溶质离子。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '沉淀溶解平衡与 $K_{\\text{sp}}$ 计算',
          textbookModule: '选择性必修一',
          coreIdea: '在指定 pH 下由 $K_\\text{w}$ 换算 $c(\\text{OH}^-)$，代入 $K_{\\text{sp}}[\\text{Fe(OH)}_3]$ 求最大允许 $c(\\text{Fe}^{3+})$。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀转化母题',
        },
        {
          name: '基态过渡金属价层电子排布',
          textbookModule: '选择性必修二',
          coreIdea: '26 号元素 Fe 基态电子排布为 $[\\text{Ar}]3\\text{d}^6 4\\text{s}^2$，价层电子包括 $3\\text{d}$ 与 $4\\text{s}$ 轨道。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
      ],
      stitchingPoints: [
        '把“$\\text{HCl}$ 的配位作用”与第（4）问产物 $[\\text{FeCl}_4]^-$ 前后呼应，考查从后续流程反推前一步试剂多重功能的能力。',
        '将 $K_{\\text{sp}}[\\text{Fe(OH)}_3]$ 定量计算与 pH 升高到 $2.40$ 后的煅烧杂质（$\\text{Fe}:\\text{P}=1.02:1$）串联，完成“条件控制—杂质溯源”闭环。',
      ],
      disguises: [
        '用“低碳新工艺”“0.8% 碳预处理”“液固比 5:1”等工业工程术语包裹经典的配位酸浸与溶度积题。',
        '第（6）问只给“Fe:P = 1.02:1”，不直接说生成了什么，需要学生结合前面提示的 $\\text{Fe(OH)}_3$、$\\text{FeO(OH)}$ 推断高温煅烧产物。',
      ],
    },
    conditionTable: [
      {
        signal: '基态铁原子的价层电子排布式',
        triggeredModel: '核外电子排布（过渡金属）',
        hiddenTrap: '易误写成只含 $3\\text{d}^6$，漏掉最外层 $4\\text{s}^2$',
        firstAction: '先写出 Fe（26 号）完整排布 $[\\text{Ar}]3\\text{d}^6 4\\text{s}^2$，再截取价层 $3\\text{d}^6 4\\text{s}^2$',
      },
      {
        signal: '部分 $\\text{Fe}^{3+}$ 转化为 $\\text{Fe}^{2+}$，产生微裂纹',
        triggeredModel: '离子半径比较与接触面积对速率的影响',
        hiddenTrap: '漏答“$\\text{Fe}^{2+}$ 半径大于 $\\text{Fe}^{3+}$”这一结构根因',
        firstAction: '按“半径增大 → 晶格畸变微裂纹 → 接触面积增大 → 酸浸加快”因果链作答',
      },
      {
        signal: '$\\text{HCl}-\\text{H}_3\\text{PO}_4$ 混合酸，后文出现 $[\\text{FeCl}_4]^-$',
        triggeredModel: '酸浸中 $\\text{H}^+$ 溶解 + $\\text{Cl}^-$ 配位协同',
        hiddenTrap: '只想到“提供 $\\text{H}^+$”，漏掉 $\\text{Cl}^-$ 配位防 $\\text{Fe}^{3+}$ 水解与抑制 $\\text{H}_3\\text{PO}_4$ 电离',
        firstAction: '从 $\\text{H}^+$ 和 $\\text{Cl}^-$ 两个离子分别拆解作用，确保至少答出两条',
      },
      {
        signal: '$\\text{pH} = 2.00$，$K_{\\text{sp}}[\\text{Fe(OH)}_3] = 2.80 \\times 10^{-39}$',
        triggeredModel: 'pH 与溶度积定量换算',
        hiddenTrap: '忘记把 $c(\\text{OH}^-) = 10^{-12}$ 进行三次方运算',
        firstAction: '先算 $c(\\text{OH}^-) = 10^{-14}/10^{-2} = 10^{-12}\\,\\text{mol}\\cdot\\text{L}^{-1}$，再代入三次方求解',
      },
      {
        signal: '$\\text{pH} = 2.40$ 时混有 $\\text{Fe(OH)}_3$、$\\text{FeO(OH)}$，$650\\,^\\circ\\text{C}$ 煅烧后 $\\text{Fe}:\\text{P}=1.02:1$',
        triggeredModel: '氢氧化物热分解产物推断',
        hiddenTrap: '误填 $\\text{Fe(OH)}_3$ 或 $\\text{FeO}$（$650\\,^\\circ\\text{C}$ 空气/常规煅烧下铁为 +3 价）',
        firstAction: '锁定 +3 价铁氢氧化物受热失水后的稳定氧化物 $\\text{Fe}_2\\text{O}_3$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '价层排布与晶格畸变活化机理',
        scorePoint: '电子排布 + 速率影响因素',
        derivation:
          'Fe 为 26 号元素，基态原子电子排布式为 $[\\text{Ar}]3\\text{d}^6 4\\text{s}^2$，价层电子排布式为 $3\\text{d}^6 4\\text{s}^2$。\n部分 $\\text{Fe}^{3+}$ 被还原为半径更大的 $\\text{Fe}^{2+}$，引起晶格膨胀畸变并产生微裂纹，增大了矿石与酸液的接触面积，从而加快酸浸速率。',
      },
      {
        id: 's2',
        title: '拆解混合酸中 $\\text{HCl}$ 的作用与氧化配平',
        scorePoint: '试剂多重作用 + 氧化还原离子方程式',
        isDecisiveMove: true,
        motivation:
          '如果只把盐酸当成普通强酸，会漏掉第（4）问已经给出的重磅线索 $[\\text{FeCl}_4]^-$。先盯住后续产物里的 $\\text{Cl}^-$，就能顺理成章看出盐酸同时提供了 $\\text{H}^+$（溶矿、抑制 $\\text{H}_3\\text{PO}_4$ 电离）与 $\\text{Cl}^-$（配位防 $\\text{Fe}^{3+}$ 水解）。',
        derivation:
          '混合酸中 $\\text{HCl}$ 的作用：① 提供 $\\text{H}^+$ 溶解矿石（并抑制 $\\text{H}_3\\text{PO}_4$ 电离，防止酸浸阶段提前析出 $\\text{FePO}_4$）；② 提供 $\\text{Cl}^-$ 与 $\\text{Fe}^{3+}$ 配位形成 $[\\text{FeCl}_4]^-$，增大溶解度并防止 $\\text{Fe}^{3+}$ 水解。\n氧化步骤离子方程式配平：$\\text{Fe}^{2+} \\to [\\text{FeCl}_4]^-$ 失 $1\\text{e}^-$，$\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O}$ 得 $2\\text{e}^-$，按得失电子、氯原子与电荷守恒得：\n$$2\\text{Fe}^{2+} + \\text{H}_2\\text{O}_2 + 2\\text{H}^+ + 8\\text{Cl}^- = 2[\\text{FeCl}_4]^- + 2\\text{H}_2\\text{O}$$',
      },
      {
        id: 's3',
        title: '$K_{\\text{sp}}$ 定量核算与滤液成分分析',
        scorePoint: '溶度积计算 + 过量试剂分析',
        isDecisiveMove: true,
        motivation:
          '算完 $c(\\text{Fe}^{3+})$ 后很容易直接结束，但滤液成分必须回到流程原料里“清点残兵”：矿石中少量 $\\text{Al}$、$\\text{Mg}$ 氧化物酸浸溶出且在 $\\text{pH}=2.00$ 时不沉淀，加入的 $\\text{HCl}$ 与氨水生成 $\\text{NH}_4\\text{Cl}$，故滤液主要成分为 $\\text{NH}_4\\text{Cl}$、$\\text{MgCl}_2$、$\\text{AlCl}_3$（微量过量磷酸在 $\\text{pH}=2.00$、$K_{\\text{a1}}=6.92\\times 10^{-3}$ 下主要呈 $\\text{H}_3\\text{PO}_4$ 与 $\\text{NH}_4\\text{H}_2\\text{PO}_4$ 混合形态）。',
        derivation:
          '$\\text{pH} = 2.00$ 时，$c(\\text{OH}^-) = 10^{-12}\\,\\text{mol}\\cdot\\text{L}^{-1}$，故：\n$$c(\\text{Fe}^{3+}) \\le \\frac{K_{\\text{sp}}[\\text{Fe(OH)}_3]}{c^3(\\text{OH}^-)} = \\frac{2.80 \\times 10^{-39}}{(10^{-12})^3} = 2.80 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}$$\n沉淀后滤液中的主要成分为 $\\text{NH}_4\\text{Cl}$、$\\text{MgCl}_2$、$\\text{AlCl}_3$（因投料 $n(\\text{H}_3\\text{PO}_4):n(\\text{Fe})=1.05:1$，微量过量磷酸在 $\\text{pH}=2.00$ 下主要以 $\\text{H}_3\\text{PO}_4$ 和 $\\text{NH}_4\\text{H}_2\\text{PO}_4$ 混合形态存在）。',
      },
      {
        id: 's4',
        title: '由 $\\text{Fe}:\\text{P}$ 偏高锁定煅烧杂质',
        scorePoint: '热分解产物判断',
        derivation:
          '纯净 $\\text{FePO}_4$ 中 $\\text{Fe}:\\text{P} = 1:1$；$\\text{pH} = 2.40$ 时该比值升至 $1.02:1$，说明含不含磷的铁化合物。混入的 $\\text{Fe(OH)}_3$、$\\text{FeO(OH)}$ 在 $650\\,^\\circ\\text{C}$ 煅烧后均失水分解为 $\\text{Fe}_2\\text{O}_3$，故产物中杂质为 $\\text{Fe}_2\\text{O}_3$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看第（4）问产物 $[\\text{FeCl}_4]^-$，反推第（3）问混合酸里 $\\text{HCl}$ 除了给出 $\\text{H}^+$，还给体系贡献了什么关键配位离子？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写 $\\text{Fe}^{2+}$ 被 $\\text{H}_2\\text{O}_2$ 氧化为 $[\\text{FeCl}_4]^-$ 的方程式时，先配电子转移（$2:1$），再补 $8\\,\\text{Cl}^-$，最后用 $\\text{H}^+$ 和 $\\text{H}_2\\text{O}$ 配平电荷与氢氧。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '分析（5）滤液主要成分时，回头排查原料：赤铁矿里的少量 $\\text{Al}$、$\\text{Mg}$ 氧化物酸浸后在 $\\text{pH}=2.00$ 时会沉淀吗？氨水与盐酸又生成什么盐？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '自检两处易错点：（1）Fe 的价层电子是否漏写了 $4\\text{s}^2$？（2）$650\\,^\\circ\\text{C}$ 煅烧 $\\text{Fe(OH)}_3$ 与 $\\text{FeO(OH)}$ 后，还能保留羟基吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：高氯酸浸提取钛铁矿',
      statement:
        '某流程用过量盐酸浸出含 $\\text{Fe}_2\\text{O}_3$ 的钛铁矿，随后加氨水调 pH 沉淀回收铁。若将 $\\text{HCl}$ 改为等 $c(\\text{H}^+)$ 的 $\\text{H}_2\\text{SO}_4$，酸浸液中 $\\text{Fe}^{3+}$ 稳定性及最终过滤所得主要副产铵盐有何变化？',
      oralRequirement:
        '只需口述：（1）少了 $\\text{Cl}^-$ 配位后 $\\text{Fe}^{3+}$ 面临什么风险；（2）滤液主要铵盐化学式的变化。',
      referenceApproach:
        '缺少 $\\text{Cl}^-$ 配位生成 $[\\text{FeCl}_4]^-$ 后，$\\text{Fe}^{3+}$ 更易水解生成胶体或沉淀；滤液中与氨水生成的铵盐则由 $\\text{NH}_4\\text{Cl}$ 变为 $(\\text{NH}_4)_2\\text{SO}_4$（或 $\\text{NH}_4\\text{HSO}_4$）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先不急着看答案。你先看第（4）问里出现的新微粒 $[\\text{FeCl}_4]^-$，再回到第（3）问：混合酸里的盐酸除了提供 $\\text{H}^+$，还起到什么关键作用？',
    checkpoints: [
      {
        id: 'c1',
        title: '拆解混合酸中盐酸的多重作用',
        prompt: '结合后续生成 $[\\text{FeCl}_4]^-$，说说混合酸中 $\\text{HCl}$ 的两条核心作用（提示：从 $\\text{H}^+$ 和 $\\text{Cl}^-$ 两个角度答）。',
        expectedKeywords: ['H+', 'Cl-', '配位', '水解', '溶解'],
        successFeedback: '拆得很透彻！酸性溶矿与配位防沉淀两头都抓住了。',
        diagnostics: {
          missed_condition: '回看第（4）问产物 $[\\text{FeCl}_4]^-$，盐酸提供的哪个离子直接写进了产物？',
          wrong_model: '酸浸不只要“溶解矿石”，还要保住 $\\text{Fe}^{3+}$ 不提前水解或与磷酸根过早沉淀。',
          tool_conversion_stuck: '把 HCl 拆成 $\\text{H}^+$ 与 $\\text{Cl}^-$ 分别写一句作用即可。',
          calculation_slip: '这里不需要计算，只需确保写满两条不同的作用。',
        },
      },
      {
        id: 'c2',
        title: '配平氧化配位离子方程式',
        prompt: '酸浸液加 $\\text{H}_2\\text{O}_2$ 把 $\\text{Fe}^{2+}$ 氧化成 $[\\text{FeCl}_4]^-$，请写出配平后的离子方程式（检查电荷与 $\\text{Cl}^-$ 数）。',
        expectedKeywords: ['2Fe2+', 'H2O2', '8Cl-', '2[FeCl4]-', '2H2O'],
        successFeedback: '配平精准！原子守恒和电荷守恒都通过了。',
        diagnostics: {
          missed_condition: '题目已经指定产物形式是 $[\\text{FeCl}_4]^-$，不能写成普通的 $\\text{Fe}^{3+}$。',
          wrong_model: '$\\text{H}_2\\text{O}_2$ 在酸性介质中作氧化剂，氧从 -1 价降到 -2 价生成 $\\text{H}_2\\text{O}$。',
          tool_conversion_stuck: '先定 $\\text{Fe}^{2+}:\\text{H}_2\\text{O}_2 = 2:1$，再按 2 个 $[\\text{FeCl}_4]^-$ 补足 $8\\,\\text{Cl}^-$，最后用 $\\text{H}^+$ 配平电荷。',
          calculation_slip: '复核左边电荷：$2(+2)+2(+1)+8(-1) = -2$，右边 $2(-1) = -2$，看看哪里差了？',
        },
      },
      {
        id: 'c3',
        title: '算 $c(\\text{Fe}^{3+})$ 上限、滤液成分与煅烧杂质',
        prompt: '$\\text{pH}=2.00$ 时最大 $c(\\text{Fe}^{3+})$ 是多少？此时滤液主要含哪三种氯化物？$\\text{Fe(OH)}_3$ 与 $\\text{FeO(OH)}$ 煅烧后变成什么杂质？',
        expectedKeywords: ['2.80', '10-3', 'NH4Cl', 'MgCl2', 'AlCl3', 'Fe2O3'],
        successFeedback: '全部通关！计算、滤液清点和产物推断都稳准狠。',
        diagnostics: {
          missed_condition: '回看题干：矿石含少量 Al、Mg 氧化物且 $\\text{pH}=2.00$ 时不沉淀，与 $\\text{NH}_4\\text{Cl}$ 一并留在滤液中。',
          wrong_model: '650 ℃ 煅烧时铁的氢氧化物会完全脱水分解为 +3 价氧化物，而不是保留羟基。',
          tool_conversion_stuck: '把 $c(\\text{OH}^-)=10^{-12}$ 代入 $K_{\\text{sp}}=c(\\text{Fe}^{3+})\\cdot c^3(\\text{OH}^-)$ 反解，滤液写齐三种氯化物。',
          calculation_slip: '检查指数运算：$-39 - 3\\times(-12) = -3$，所以数量级是 $10^{-3}$。',
        },
      },
    ],
    closingSummary: [
      '从后续产物 $[\\text{FeCl}_4]^-$ 倒推，能迅速抓全盐酸“供 $\\text{H}^+$ 溶矿 + 供 $\\text{Cl}^-$ 配位防沉”的双重角色。',
      '沉淀后清点滤液成分一定要回看原料与杂质：$\\text{Al}$、$\\text{Mg}$ 离子在 $\\text{pH}=2.00$ 时未沉淀，主要溶质为 $\\text{NH}_4\\text{Cl}$、$\\text{MgCl}_2$、$\\text{AlCl}_3$。',
      '判断煅烧杂质时先看元素比偏差，再把 +3 价铁的氢氧化物统一脱水转化为 $\\text{Fe}_2\\text{O}_3$。',
    ],
    variantQuestion:
      '如果第（6）问测得煅烧后 $\\text{Fe}:\\text{P} = 0.98:1$（反而小于 1），说明沉淀阶段可能混入了哪种含磷组分？先口述判断思路。',
  },
}
