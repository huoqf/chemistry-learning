/**
 * @file src/data/gaokaoFinale/shandong/2026-shandong-chem-15.ts
 * @description 2026 年山东卷化学第 15 题（不定项选择压轴 · NH4Cl+CaCO3 体系 lg c–pH 曲线）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ShandongChem15: FinaleProblem = {
  id: '2026-shandong-chem-15',
  subject: 'chemistry',
  province: 'shandong',
  provinceLabel: '山东卷',
  year: 2026,
  paper: '山东卷',
  questionNumber: 15,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: 'NH₄Cl–CaCO₃ 体系 lg c–pH 曲线：三线交点判天然 pH 与 Ksp/Ka2 联算',
  topic: 'aqueous-equilibrium',
  topicLabel: '水溶液离子平衡',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_山东_解析版.pdf',
  sourcePages: '原卷第 2 页 / 解析第 9 页',
  stem: [
    '（不定项）$25\\,^\\circ\\text{C}$ 下，向初始浓度一定的 $\\text{NH}_4\\text{Cl}$ 溶液中加入 $\\text{CaCO}_3(\\text{s})$，通过加入 $\\text{HNO}_3$ 或 $\\text{NaOH}$ 调节 $\\text{pH}$［$\\text{CaCO}_3(\\text{s})$ 始终存在，忽略溶液体积变化］。某组分平衡浓度的对数值 $\\lg[c(\\text{X})/(\\text{mol}\\cdot\\text{L}^{-1})]$ 随 $\\text{pH}$ 的变化如图所示（$\\text{X}$ 表示 $\\text{NH}_4^+$、$\\text{NH}_3$、$\\text{Ca}^{2+}$、$\\text{HCO}_3^-$）。下列说法错误的是',
    'A. 丁线所示物种为 $\\text{HCO}_3^-$',
    'B. 调节 $\\text{pH} = 7.00$ 时，需加入 $\\text{NaOH}$',
    'C. $P$ 点：$\\dfrac{c(\\text{NH}_4^+)}{c(\\text{Ca}^{2+})} = 10^{0.90}$',
    'D. $Q$ 点：$\\dfrac{c(\\text{CO}_3^{2-})}{c(\\text{HCO}_3^-)} = 10^{4.15}$',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/shandong/2026/q15-lgc-ph.svg',
      alt: '2026 山东卷第 15 题 NH4Cl 与 CaCO3 体系 lg c 随 pH 变化曲线',
      caption: '图 1：NH₄⁺、NH₃、Ca²⁺、HCO₃⁻ 的 lg c 随 pH 变化曲线（标注 O、P、Q 三点）',
    },
  ],
  officialAnswer: [
    '答案：BD',
    '【逐项核对】',
    '1. 曲线识别：甲为 $\\text{NH}_4^+$、乙为 $\\text{NH}_3$（两线交于 $O(9.25, -2.60)$，得 $K_{\\text{a}}(\\text{NH}_4^+) = 10^{-9.25}$，$c_{\\text{总}}(\\text{N}) = 2 \\times 10^{-2.60} = 10^{-2.30}$）；丙在高 $\\text{pH}$ 处因 $\\text{CO}_3^{2-}$ 占主导趋平于 $\\sqrt{K_{\\text{sp}}} = 10^{-4.25}$，故丙为 $\\text{Ca}^{2+}$（$K_{\\text{sp}}(\\text{CaCO}_3) = 10^{-8.50}$）；丁为 $\\text{HCO}_3^-$。',
    'A 正确：丁线所示物种为 $\\text{HCO}_3^-$。',
    'B 错误：乙、丙、丁三线交于 $P(8.35, -3.25)$，说明在 $\\text{pH} = 8.35$ 时恰好有 $c(\\text{NH}_3) = c(\\text{Ca}^{2+}) = c(\\text{HCO}_3^-) = 10^{-3.25}$，满足未加外源酸碱时的物料/质子关系 $2c(\\text{Ca}^{2+}) \\approx c(\\text{NH}_3) + c(\\text{HCO}_3^-)$，即原混合溶液天然 $\\text{pH} \\approx 8.35$（偏碱性），因此调至 $\\text{pH} = 7.00$ 须加入 $\\text{HNO}_3$ 而非 $\\text{NaOH}$。',
    'C 正确：$P$ 点（$\\text{pH} = 8.35$）处 $c(\\text{Ca}^{2+}) = c(\\text{NH}_3)$，故 $\\dfrac{c(\\text{NH}_4^+)}{c(\\text{Ca}^{2+})} = \\dfrac{c(\\text{NH}_4^+)}{c(\\text{NH}_3)} = \\dfrac{c(\\text{H}^+)}{K_{\\text{a}}(\\text{NH}_4^+)} = \\dfrac{10^{-8.35}}{10^{-9.25}} = 10^{0.90}$。',
    'D 错误：由 $P(8.35, -3.25)$ 得 $\\dfrac{K_{\\text{sp}}}{K_{\\text{a2}}} = \\dfrac{c(\\text{Ca}^{2+})c(\\text{HCO}_3^-)}{c(\\text{H}^+)} = \\dfrac{10^{-3.25}\\times 10^{-3.25}}{10^{-8.35}} = 10^{1.85}$。结合 $Q(12.50, -4.25)$ 得 $K_{\\text{sp}} \\approx (10^{-4.25})^2 = 10^{-8.50}$，故 $K_{\\text{a2}}(\\text{H}_2\\text{CO}_3) = 10^{-10.35}$。在 $Q$ 点 $\\dfrac{c(\\text{CO}_3^{2-})}{c(\\text{HCO}_3^-)} = \\dfrac{K_{\\text{a2}}}{c(\\text{H}^+)} = \\dfrac{10^{-10.35}}{10^{-12.50}} = 10^{2.15} \\ne 10^{4.15}$。',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '最终答案 BD 与 2026_化学_山东_解析版.pdf（原卷第 2 页 / 解析第 9 页）完全一致。经独立化学验算，已修正原 PDF 第三方解析中的两处推导错误：(1) 原解析误把 O(9.25, -2.60) 当作 HCO₃⁻/CO₃²⁻ 交点（实为 NH₄⁺/NH₃ 交点，pKa2 应为 10.35 而非 9.25，Q 点比值为 10^2.15）；(2) 原解析在 C 项错把 P 点 -3.25 当成 lg c(NH₄⁺) 并误读丙线为 -4.15（正确做法是利用 P 点 c(Ca²⁺)=c(NH₃) 直接代换得 c(NH₄⁺)/c(Ca²⁺)=c(H⁺)/Ka=10^0.90）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '多平衡 lg c–pH 图像识别与常数反推',
          textbookModule: '选择性必修一',
          coreIdea: '利用交点 $O$ 反推 $K_{\\text{a}}(\\text{NH}_4^+)$，利用高 pH 平台点 $Q$ 反推 $K_{\\text{sp}}(\\text{CaCO}_3)$，再借交点 $P$ 联动求解 $K_{\\text{a2}}$。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开水溶液平衡母题',
        },
        {
          name: '沉淀溶解平衡与酸碱平衡竞争',
          textbookModule: '选择性必修一',
          coreIdea: '$\\text{NH}_4^+$ 水解促进 $\\text{CaCO}_3$ 溶解，生成的 $\\text{NH}_3$ 与 $\\text{HCO}_3^-$ 在天然平衡点 $P$ 达到等浓度，锁定未加酸碱前的溶液酸碱性。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀溶解母题',
        },
      ],
      stitchingPoints: [
        '将“$\\text{NH}_4^+ / \\text{NH}_3$ 缓冲对”和“$\\text{CaCO}_3 / \\text{Ca}^{2+} / \\text{HCO}_3^-$ 溶解平衡”叠在同一个坐标系中，交点 $P$ 成为唯一能够同时读出天然 pH 与 $\\frac{K_{\\text{sp}}}{K_{\\text{a2}}}$ 的枢纽。',
      ],
      disguises: [
        '故意把碳酸第二电离平衡点 $\\text{p}K_{\\text{a2}}=10.35$ 藏在画外，用 $O(9.25)$（氨的交点）作为障眼法诱骗考生直接拿 9.25 当成 $\\text{p}K_{\\text{a2}}$。',
      ],
    },
    conditionTable: [
      {
        signal: '甲、乙交于 $O(9.25, -2.60)$，曲线对称互补',
        triggeredModel: '酸碱共轭对交点公式',
        hiddenTrap: '把 $O$ 点误认为 $\\text{HCO}_3^- = \\text{CO}_3^{2-}$（题中 X 根本不包含 $\\text{CO}_3^{2-}$！）',
        firstAction: '立刻确认甲为 $\\text{NH}_4^+$、乙为 $\\text{NH}_3$，读出 $K_{\\text{a}}(\\text{NH}_4^+) = 10^{-9.25}$',
      },
      {
        signal: '丙在高 $\\text{pH}$ 区趋平于 $Q(12.50, -4.25)$',
        triggeredModel: '高 pH 碳酸根占主导时的 $K_{\\text{sp}}$',
        hiddenTrap: '忽略 $\\text{CaCO}_3$ 溶解生成等量 $\\text{Ca}^{2+}$ 和 $\\text{CO}_3^{2-}$',
        firstAction: '判定丙为 $\\text{Ca}^{2+}$，近似 $K_{\\text{sp}} = c(\\text{Ca}^{2+})c(\\text{CO}_3^{2-}) \\approx (10^{-4.25})^2 = 10^{-8.50}$',
      },
      {
        signal: '乙、丙、丁三线交于 $P(8.35, -3.25)$',
        triggeredModel: '天然溶解反应计量关系判定初始 pH',
        hiddenTrap: '凭直觉以为 $\\text{NH}_4\\text{Cl}$ 溶液偏酸性，故调到 7.00 要加碱',
        firstAction: '写出反应 $\\text{CaCO}_3 + \\text{NH}_4^+ \\rightleftharpoons \\text{Ca}^{2+} + \\text{NH}_3 + \\text{HCO}_3^-$；三产物等浓正是未加外源酸碱的天然态（$\\text{pH} = 8.35$）',
      },
      {
        signal: '求 $P$ 点 $\\frac{c(\\text{NH}_4^+)}{c(\\text{Ca}^{2+})}$ 与 $Q$ 点 $\\frac{c(\\text{CO}_3^{2-})}{c(\\text{HCO}_3^-)}$',
        triggeredModel: '等浓度代换与 $\\frac{K_{\\text{sp}}}{K_{\\text{a2}}}$ 联算',
        hiddenTrap: 'D 项直接用 $12.50 - 8.35 = 4.15$ 错算指数',
        firstAction: 'C 项用 $c(\\text{Ca}^{2+})=c(\\text{NH}_3)$ 直接换元；D 项先由 $P$ 点算 $K_{\\text{a2}} = 10^{-10.35}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '用对称交点 $O$ 与平台点 $Q$ 认清四条曲线',
        scorePoint: '图像物种归属与常数读取',
        derivation:
          '随 $\\text{pH}$ 增大，$c(\\text{NH}_4^+)$ 减小（甲）、$c(\\text{NH}_3)$ 增大（乙），二者交于 $O(9.25, -2.60)$，得 $K_{\\text{a}}(\\text{NH}_4^+) = 10^{-9.25}$。\n$\\text{pH}$ 极高时溶液呈强碱性，$\\text{CaCO}_3$ 溶出以 $\\text{Ca}^{2+}$ 和 $\\text{CO}_3^{2-}$ 为主且二者近似相等，$\\text{Ca}^{2+}$（丙）趋于水平平台 $\\lg c = -4.25$，故 $K_{\\text{sp}}(\\text{CaCO}_3) \\approx 10^{-8.50}$；下降更陡的丁线为 $\\text{HCO}_3^-$（A 正确）。',
      },
      {
        id: 's2',
        title: '借三线交点 $P$ 判定天然 pH 与 C 项比值',
        scorePoint: '核心等量代换与天然态判定',
        isDecisiveMove: true,
        motivation:
          '这题最精妙的机关就是 **P 点是乙（$\\text{NH}_3$）、丙（$\\text{Ca}^{2+}$）、丁（$\\text{HCO}_3^-$）三线共点**！回头看反应 $\\text{CaCO}_3 + \\text{NH}_4^+ \\rightleftharpoons \\text{Ca}^{2+} + \\text{NH}_3 + \\text{HCO}_3^-$，恰好就是这三个产物 $1:1:1$ 生成，所以 $P$ 点 $\\text{pH}=8.35$ 就是未加酸碱前的天然酸碱性！',
        derivation:
          '- **B 项**：天然溶液 $\\text{pH} \\approx 8.35 > 7.00$，调至 $\\text{pH}=7.00$ 必须加 $\\text{HNO}_3$ 而非 $\\text{NaOH}$（B 错误）。\n- **C 项**：在 $P$ 点 $c(\\text{Ca}^{2+}) = c(\\text{NH}_3)$，直接代换：\n$$\\frac{c(\\text{NH}_4^+)}{c(\\text{Ca}^{2+})} = \\frac{c(\\text{NH}_4^+)}{c(\\text{NH}_3)} = \\frac{c(\\text{H}^+)}{K_{\\text{a}}(\\text{NH}_4^+)} = \\frac{10^{-8.35}}{10^{-9.25}} = 10^{0.90}$$\n（C 正确）。',
      },
      {
        id: 's3',
        title: '联立 $P$、$Q$ 反推 $K_{\\text{a2}}$ 并证伪 D 项',
        scorePoint: '溶度积与电离常数联合定量',
        isDecisiveMove: true,
        motivation:
          '题干中没直接画 $\\text{CO}_3^{2-}$ 的曲线，所以别去图上找 $\\text{p}K_{\\text{a2}}$ 交点。把 $P$ 点已知的 $c(\\text{Ca}^{2+})$、$c(\\text{HCO}_3^-)$、$c(\\text{H}^+)$ 乘除凑成 $\\dfrac{K_{\\text{sp}}}{K_{\\text{a2}}}$，再结合 $Q$ 点给出的 $K_{\\text{sp}}$，真 $\\text{p}K_{\\text{a2}}=10.35$ 立刻水落石出。',
        derivation:
          '在 $P(8.35, -3.25)$ 处：\n$$\\frac{K_{\\text{sp}}}{K_{\\text{a2}}} = \\frac{c(\\text{Ca}^{2+})c(\\text{HCO}_3^-)}{c(\\text{H}^+)} = \\frac{10^{-3.25}\\times 10^{-3.25}}{10^{-8.35}} = 10^{1.85}$$\n结合 $K_{\\text{sp}} \\approx 10^{-8.50}$，得 $K_{\\text{a2}} = \\dfrac{10^{-8.50}}{10^{1.85}} = 10^{-10.35}$。\n因此在 $Q$ 点（$\\text{pH} = 12.50$）：\n$$\\frac{c(\\text{CO}_3^{2-})}{c(\\text{HCO}_3^-)} = \\frac{K_{\\text{a2}}}{c(\\text{H}^+)} = \\frac{10^{-10.35}}{10^{-12.50}} = 10^{2.15} \\ne 10^{4.15}$$\n故 D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '题干里 X 不含 $\\text{CO}_3^{2-}$。那对称交叉的甲、乙两线只能是哪一对共轭微粒？$O$ 点横坐标 $9.25$ 是谁的 $\\text{p}K_{\\text{a}}$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出 $\\text{CaCO}_3(\\text{s}) + \\text{NH}_4^+ \\rightleftharpoons \\text{Ca}^{2+} + \\text{NH}_3 + \\text{HCO}_3^-$。图中哪个点正好体现了三个产物浓度相等？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '算 C 项不需要去读 $\\lg c(\\text{NH}_4^+)$ 的纵坐标！直接用 $P$ 点 $c(\\text{Ca}^{2+})=c(\\text{NH}_3)$ 替换分母试试看。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对 D 项：用 $P$ 点求出 $\\frac{K_{\\text{sp}}}{K_{\\text{a2}}}=10^{1.85}$，再用 $Q$ 点水平平台算出 $K_{\\text{sp}}$，反解真 $K_{\\text{a2}}$ 是 $10^{-10.35}$ 还是 $10^{-9.25}$？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：判断 Q 点溶液的 $c(\\text{CO}_3^{2-})$ 量级',
      statement:
        '在上述体系 $Q$ 点（$\\text{pH}=12.50$，$\\lg c(\\text{Ca}^{2+})=-4.25$）处，若不考虑其他碳酸物种，试口述此时溶液中 $K_{\\text{sp}}(\\text{CaCO}_3)$ 的数量级以及若继续滴加 $\\text{NaOH}$ 至 $\\text{pH}=13.0$ 时丙线（$\\text{Ca}^{2+}$）的走势。',
      oralRequirement:
        '只需口述：（1）$K_{\\text{sp}}(\\text{CaCO}_3)$ 近似值；（2）丙线在 $\\text{pH}>12.5$ 后为何趋近水平。',
      referenceApproach:
        '$\\text{pH}=12.50$ 时碳酸主要以 $\\text{CO}_3^{2-}$ 存在，$c(\\text{Ca}^{2+}) \\approx c(\\text{CO}_3^{2-}) = 10^{-4.25}$，故 $K_{\\text{sp}} \\approx 10^{-8.50}$；继续增大 pH 对 $\\text{CO}_3^{2-}$ 浓度几乎无影响，因此丙线保持水平平台不变。',
    },
  },
  coachScript: {
    openingMessage:
      '这道山东压轴不定项的突破口就在 $O$、$P$、$Q$ 三个点。你先看甲和乙两条对称交叉的线，它们分别代表什么物种？交点 $O(9.25,-2.60)$ 给出了什么常数？',
    checkpoints: [
      {
        id: 'c1',
        title: '认准四条曲线与读取 pKa(NH₄⁺)',
        prompt: '甲、乙、丙、丁依次是什么微粒？由交点 $O(9.25, -2.60)$ 可读出哪个常数？',
        expectedKeywords: ['NH4+', 'NH3', 'Ca2+', 'HCO3-', '9.25'],
        successFeedback: '曲线全部归位！甲乙是氨对，丙丁是钙和碳酸氢根，A 项正确。',
        diagnostics: {
          missed_condition: '注意题干 X 只有 $\\text{NH}_4^+$、$\\text{NH}_3$、$\\text{Ca}^{2+}$、$\\text{HCO}_3^-$，不包含 $\\text{CO}_3^{2-}$。',
          wrong_model: '随 pH 升高，酸性物种甲减小、碱性物种乙增大，两者交点 $O$ 对应的正是 $K_a(\\text{NH}_4^+)$。',
          tool_conversion_stuck: '高 pH 区趋于平缓的是受 $K_{\\text{sp}}$ 控制的 $\\text{Ca}^{2+}$（丙），继续陡降的是 $\\text{HCO}_3^-$（丁）。',
          calculation_slip: '无需计算，确认记准 $K_a(\\text{NH}_4^+)=10^{-9.25}$。',
        },
      },
      {
        id: 'c2',
        title: '借 P 点判断 B 项加酸还是加碱、验算 C 项',
        prompt: '乙丙丁三线交于 $P(8.35,-3.25)$，说明原混合液天然 pH 约是多少？调至 7.00 应加什么？$P$ 点 $c(\\text{NH}_4^+)/c(\\text{Ca}^{2+})$ 等于多少？',
        expectedKeywords: ['8.35', 'HNO3', '10^0.90', '0.90'],
        successFeedback: '太通透了！三线共点直击天然 pH，等量代换秒杀 C 项。',
        diagnostics: {
          missed_condition: '别忘了在 $P$ 点处乙（$\\text{NH}_3$）与丙（$\\text{Ca}^{2+}$）浓度相等，可直接换元。',
          wrong_model: '原体系存在 $\\text{CaCO}_3$ 溶解消耗 $\\text{H}^+$，天然 pH 偏碱（8.35），调到 7.00 必须加酸 $\\text{HNO}_3$。',
          tool_conversion_stuck: '算 C 项：$\\frac{c(\\text{NH}_4^+)}{c(\\text{NH}_3)} = \\frac{c(\\text{H}^+)}{K_a} = \\frac{10^{-8.35}}{10^{-9.25}}$。',
          calculation_slip: '指数相减：$-8.35 - (-9.25) = +0.90$。',
        },
      },
      {
        id: 'c3',
        title: '联算 Ka2 证伪 D 项并锁定答案',
        prompt: '由 $P$ 和 $Q$ 求出真 $K_{\\text{a2}}$，算 $Q$ 点（pH=12.50）的 $c(\\text{CO}_3^{2-})/c(\\text{HCO}_3^-)$，本题最终选哪两个字母？',
        expectedKeywords: ['10.35', '2.15', 'BD'],
        successFeedback: '全部通关！你已经能独立破除第三方解析里的常见误导了。',
        diagnostics: {
          missed_condition: '$O$ 点的 $9.25$ 是氨的 $\\text{p}K_a$，绝不能拿来当成碳酸的 $\\text{p}K_{a2}$。',
          wrong_model: '必须联合 $P$ 点算 $\\frac{K_{\\text{sp}}}{K_{a2}}=10^{1.85}$ 和 $Q$ 点算 $K_{\\text{sp}}=10^{-8.50}$ 才能得出 $K_{a2}$。',
          tool_conversion_stuck: '真 $K_{a2} = 10^{-8.50}/10^{1.85} = 10^{-10.35}$，再除以 $c(\\text{H}^+)=10^{-12.50}$。',
          calculation_slip: '检查 $-10.35 - (-12.50) = 2.15 \\ne 4.15$，故 D 错，答案 BD。',
        },
      },
    ],
    closingSummary: [
      '多平衡 $\\lg c\\text{-pH}$ 图先看物种列表防张冠李戴，本题 $O(9.25)$ 是氨对交点而非碳酸第二电离交点。',
      '三线交点 $P$ 往往对应反应物天然计量态（本题天然 $\\text{pH}=8.35$），也是用等浓度换元秒算比值的黄金锚点。',
      '没有画出的离子（如 $\\text{CO}_3^{2-}$）必须通过 $K_{\\text{sp}}$ 与 $K_{\\text{a2}}$ 的组合公式反推，严禁直接套用图中现成数字。',
    ],
    variantQuestion:
      '如果将 $P$ 点处继续滴加少量 $\\text{HNO}_3$ 使溶液 pH 降为 $7.00$，丙线（$\\text{Ca}^{2+}$）会如何变化？先口述平衡移动方向。',
  },
}
