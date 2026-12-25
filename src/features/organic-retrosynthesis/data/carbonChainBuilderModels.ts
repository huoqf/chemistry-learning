import type { RetrosynthesisModelData } from '../types'

/**
 * 骨架构建模型四：氰基增碳法与氧化减碳对照（乙烯 → 丁二酸）
 */
export const MODEL_CYANO_CHAIN_EXTENSION: RetrosynthesisModelData = {
  id: 'cyano-chain-extension',
  shortName: '氰基增碳合成丁二酸',
  title: '氰基增碳法与氧化减碳对照',
  subtitle: '新高考高频增碳策略：卤代烃 + NaCN 取代增长碳链',
  targetMolecule: '丁二酸',
  targetFormula: 'C₄H₆O₄',
  difficulty: '高频综合',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['乙烯与 Br₂ 加成', '碳数比对与骨架增减逆推思路', '烯烃氧化断键减碳'],
      basis: '人教版选择性必修3 第三章第五节《有机合成》“碳链增长与缩短”',
    },
    {
      level: 'info-item',
      techniques: ['卤代烃与 NaCN 取代增碳', '氰基 (-CN) 酸性水解制羧酸 / 加氢制伯胺'],
      basis: '选必三课后习题及新高考有机推断高频增碳路径，题目常给出信息',
    },
  ],
  description:
    '对比原料乙烯（2 碳）与目标分子丁二酸（4 碳），碳链净增 2 个碳原子。通过在两端引入卤素原子，再与 NaCN 取代各增加 1 个碳，最后水解即可高效制得丁二酸。',
  coreStrategy:
    '逆推 4 碳丁二酸至 4 碳丁二腈，再逆推至 2 碳 1,2-二溴乙烷与乙烯；正向依次完成加溴、NaCN 取代增碳与酸性水解。',
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'retro-cut',
      stageLabel: '碳数逆推',
      title: '第 1 步：碳数比对，逆推丁二腈与 1,2-二溴乙烷',
      description: '丁二酸含 4 个碳、乙烯仅含 2 个碳，相差 2 个碳原子；将两个 -COOH 逆推为两个 -CN，再切断 C-CN 键回到 2 碳的 1,2-二溴乙烷。',
      reactants: [{ name: '丁二酸（4 碳）', formula: 'HOOCCH₂CH₂COOH' }],
      products: [
        { name: '丁二腈（4 碳）', formula: 'NC-CH₂CH₂-CN' },
        { name: '1,2-二溴乙烷（2 碳）', formula: 'BrCH₂CH₂Br' },
      ],
      reagents: '逆合成分析：水解逆推 + 减 2 碳切断',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{HOOC\\text{-}CH_2CH_2\\text{-}COOH} \\xRightarrow{\\text{水解逆推}} \\mathrm{NC\\text{-}CH_2CH_2\\text{-}CN} \\\\[2pt] &\\quad \\xRightarrow{\\text{减 2 碳逆推}} \\mathrm{BrCH_2CH_2Br} \\xRightarrow{\\text{加成逆推}} \\mathrm{CH_2=CH_2} \\end{aligned}',
      protectionStatus: {
        isProtected: false,
        reason: '本路线通过官能团转化为增碳，无需保护基。',
      },
      cutBond: {
        bondType: '碳碳单键 (C-CN)',
        positionDesc: '两个氰基碳与亚甲基碳之间的 C-C 单键',
        retroResult: '1,2-二溴乙烷 (2 碳) + 2 分子 NaCN (各提供 1 碳)',
      },
      atomEconomy: null,
      atomEconomyLabel: '逆推分析步（水解步 76.6%）',
      atomEconomyNote: '水解步理论原子经济性 76.6%',
      reactionVisual: {
        arrowType: 'retro',
        arrowTop: '减 2 碳逆推',
        arrowBottom: '-CN ↔ -COOH',
        showCleavage: true,
        reactants: [
          { structureKey: 'succinic-acid', label: '丁二酸 (4C)', formula: 'HOOCCH₂CH₂COOH', isTarget: true },
        ],
        products: [
          { structureKey: 'dibromoethane', label: '1,2-二溴乙烷 (2C)', formula: 'BrCH₂CH₂Br' },
          { structureKey: 'ethylene', label: '乙烯 (2C)', formula: 'CH₂=CH₂' },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'transform',
      stageLabel: '取代增碳',
      title: '第 2 步：1,2-二溴乙烷与 NaCN 取代引入氰基',
      description: '乙烯先与 Br₂ 加成得到 1,2-二溴乙烷，再与 NaCN 在乙醇/水溶液中加热发生取代反应，每个 -Br 被 -CN 替代，碳链增长为 4 碳丁二腈。',
      reactants: [
        { name: '1,2-二溴乙烷', formula: 'BrCH₂CH₂Br' },
        { name: '氰化钠（2 mol）', formula: 'NaCN' },
      ],
      products: [
        { name: '丁二腈', formula: 'NC-CH₂CH₂-CN' },
        { name: '溴化钠（2 mol）', formula: 'NaBr' },
      ],
      reagents: 'NaCN / 乙醇-水 / 加热',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{BrCH_2CH_2Br + 2NaCN} \\\\[2pt] &\\quad \\xrightarrow{\\text{乙醇/水},\\,\\Delta} \\mathrm{NC\\text{-}CH_2CH_2\\text{-}CN + 2NaBr} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 28.0,
      atomEconomyNote: '80.09 / (187.86 + 98.02) = 28.0%（因副产 2 mol NaBr 分子量较大）',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '2 NaCN',
        arrowBottom: '乙醇/水，Δ',
        reactants: [{ structureKey: 'dibromoethane', label: '1,2-二溴乙烷', formula: 'BrCH₂CH₂Br' }],
        products: [{ structureKey: 'succinonitrile', label: '丁二腈 (4C)', formula: 'NC-CH₂CH₂-CN' }],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'assemble',
      stageLabel: '水解成酸',
      title: '第 3 步：丁二腈酸性水解得到丁二酸',
      description: '在稀硫酸或稀盐酸加热条件下，两个氰基 (-C≡N) 水解转化为羧基 (-COOH) 并生成铵盐，完成丁二酸合成。',
      reactants: [
        { name: '丁二腈', formula: 'NC-CH₂CH₂-CN' },
        { name: '水与氢离子', formula: 'H₂O, H⁺' },
      ],
      products: [
        { name: '丁二酸', formula: 'HOOCCH₂CH₂COOH' },
        { name: '铵根离子', formula: 'NH₄⁺' },
      ],
      reagents: '稀硫酸 / 加热水解',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{NC\\text{-}CH_2CH_2\\text{-}CN + 4H_2O + 2H^+} \\\\[2pt] &\\quad \\xrightarrow{\\Delta} \\mathrm{HOOC\\text{-}CH_2CH_2\\text{-}COOH + 2NH_4^+} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 76.6,
      atomEconomyNote: '118.09 / (80.09 + 72.06 + 2.02) = 76.6%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: 'H₂O / H⁺',
        arrowBottom: '加热水解',
        reactants: [{ structureKey: 'succinonitrile', label: '丁二腈', formula: 'NC-CH₂CH₂-CN' }],
        products: [
          { structureKey: 'succinic-acid', label: '丁二酸', formula: 'HOOCCH₂CH₂COOH', isTarget: true },
        ],
      },
    },
  ],
  routeChain: [
    { label: '乙烯 (2C)', formula: 'CH₂=CH₂', stepIndex: 1 },
    { label: '1,2-二溴乙烷', formula: 'BrCH₂CH₂Br', reagentAbove: 'Br₂', stepIndex: 1 },
    { label: '丁二腈 (4C)', formula: 'NC-CH₂CH₂-CN', reagentAbove: 'NaCN', reagentBelow: '乙醇/水,Δ', stepIndex: 1 },
    { label: '丁二酸 (4C)', formula: 'C₄H₆O₄', reagentAbove: '稀酸/H₂O', reagentBelow: 'Δ', stepIndex: 2, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '氰基双出口转化与减碳对照',
      latex:
        '\\begin{aligned} &\\text{加氢制胺：}\\mathrm{R\\text{-}CN + 2H_2} \\xrightarrow{\\mathrm{Ni},\\,\\Delta} \\mathrm{R\\text{-}CH_2NH_2} \\\\[2pt] &\\text{氧化减碳：}\\mathrm{R\\text{-}CH=CH_2} \\xrightarrow{\\text{酸性}\\,\\mathrm{KMnO_4}} \\mathrm{R\\text{-}COOH + CO_2\\uparrow} \\end{aligned}',
      condition: '增碳找 NaCN，减碳找强氧化断键',
      note: '对比增碳与减碳两条高频骨架变换策略。',
      level: 'important',
    },
  ],
  gaokaoPoints: [
    { text: '卤代烃与 NaCN 反应每引入 1 个 -CN 就增加 1 个碳原子，是最经典的高考增碳工具。', importance: 'gaokao' },
    { text: '氰基水解必须在明确条件下书写：酸性条件生成羧酸与铵盐，碱性条件生成羧酸盐并放 NH₃。', importance: 'core' },
    { text: '氧化减碳（烯烃/炔烃或苯的同系物侧链被酸性 KMnO₄ 氧化）常与增碳法对称考查。', importance: 'core' },
  ],
  warnings: [
    { text: '丁二腈水解后生成 2 mol NH₄⁺，配平离子方程式时注意电荷守恒与水分子个数（4 H₂O）。', level: 'warning' },
    { text: 'NaCN 剧毒，实验与工业题中常强调尾气或废液须经氧化处理，避免直接排入水体。', level: 'info' },
  ],
  mnemonic: '碳数多一想氰基，卤代取代再水解；加氢一步变伯胺，断键氧化减碳链。',
  teachingPrompt: {
    condition: '以乙烯为原料，给定信息：R-Br + NaCN → R-CN + NaBr；R-CN 酸性水解生成 R-COOH。',
    questions: [
      '与乙烯制乙二酸相比，为什么制丁二酸必须在碳链上额外做一次取代增碳？',
      '如果将丁二腈的第 3 步改成催化加氢，产物分子式和官能团分别是什么？',
    ],
    observation: '沿着底部路线链观察碳原子数从 2C → 2C → 4C → 4C 的跃迁节点。',
  },
  unprotectedCrashDemo: {
    warningTitle: '常见错路警示：忽略碳原子数变化',
    consequence: '若直接把 1,2-二溴乙烷水解后氧化，得到的只能是 2 碳的乙二酸（HOOC-COOH），比目标分子丁二酸少了整整 2 个碳原子。',
    solution: '合成路线设计的第一铁律是“先数碳、再定官能团”，碳数差 2 时优先借助 2 个 -CN 增碳。',
  },
}

/**
 * 骨架构建模型五：【信息题素材】羟醛缩合（C=C 切断与碳链增长）
 */
export const MODEL_CARBON_CARBON_BUILDER: RetrosynthesisModelData = {
  id: 'carbon-carbon-builder',
  shortName: '羟醛缩合增长碳链',
  title: '羟醛缩合（双键切断与碳链增长）',
  subtitle: '信息题高频迁移：稀碱加成得 β-羟基酮 → 受热脱水成烯酮',
  targetMolecule: '1,3-二苯基-2-丙烯-1-酮',
  targetFormula: 'C₁₅H₁₂O',
  difficulty: '信息题迁移',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['逆合成定位 C=C 双键与碳链比对', '醇的消去脱水思路'],
      basis: '人教版选择性必修3 第三章第五节《有机合成》基础分析法',
    },
    {
      level: 'info-item',
      techniques: ['羟醛缩合（含 α-H 的醛/酮稀碱加成并脱水）'],
      basis: 'GAOKAO_CHEMISTRY_RULES 明确归类：高考常以信息题给出，须读懂成键规律',
    },
  ],
  description:
    '面对含 α,β-不饱和羰基结构的目标分子，逆向在碳碳双键处切断并补回一分子水，即可拆解为苯甲醛与苯乙酮。正向在稀 NaOH 催化下先加成、再受热脱水完成碳链增长。',
  coreStrategy:
    '双键切断逆推得到提供羰基氧的苯甲醛与提供活泼 α-H 的苯乙酮；正向按“碱催化加成生成 β-羟基酮 → 受热脱水生成共轭烯酮”两步理解。',
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'retro-cut',
      stageLabel: '切断双键',
      title: '第 1 步：切断 C=C 双键，逆推苯甲醛与苯乙酮',
      description: '在目标分子中定位与羰基相邻的 C=C 双键，逆向加水拆开，得到苯甲醛和含活泼 α-H 的苯乙酮两个原料。',
      reactants: [{ name: '1,3-二苯基-2-丙烯-1-酮', formula: 'C₁₅H₁₂O' }],
      products: [
        { name: '苯甲醛', formula: 'C₆H₅-CHO' },
        { name: '苯乙酮', formula: 'C₆H₅-CO-CH₃' },
      ],
      reagents: '逆合成分析：切断 C=C 双键（加回 H₂O）',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{C_6H_5\\text{-}CH=CH\\text{-}CO\\text{-}C_6H_5} \\\\[2pt] &\\quad \\xRightarrow{\\text{切断}\\,\\mathrm{C=C}} \\mathrm{C_6H_5\\text{-}CHO + CH_3\\text{-}CO\\text{-}C_6H_5} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: {
        bondType: '碳碳双键 (C=C)',
        positionDesc: '羰基相邻的 α,β-不饱和碳碳双键',
        retroResult: '苯甲醛 (C₆H₅-CHO) + 苯乙酮 (C₆H₅-CO-CH₃)',
      },
      atomEconomy: null,
      atomEconomyLabel: '逆推分析步（总缩合 92.0%）',
      atomEconomyNote: '按总缩合反应计：208.26 / (106.12 + 120.15) = 92.0%',
      reactionVisual: {
        arrowType: 'retro',
        arrowTop: '切断 C=C 双键',
        arrowBottom: '补回 H₂O',
        showCleavage: true,
        reactants: [
          { structureKey: 'chalcone', label: '目标烯酮', formula: 'C₆H₅CH=CHCOC₆H₅', isTarget: true },
        ],
        products: [
          { structureKey: 'benzaldehyde', label: '苯甲醛', formula: 'C₆H₅-CHO' },
          { structureKey: 'acetophenone', label: '苯乙酮', formula: 'CH₃-CO-C₆H₅' },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'transform',
      stageLabel: '加成成链',
      title: '第 2 步：稀碱催化加成，构建新 C-C 单键',
      description: '在稀 NaOH 溶液作用下，苯乙酮甲基上的 α-H 移向苯甲醛的羰基氧，同时形成新的碳碳单键，生成 β-羟基酮中间体。',
      reactants: [
        { name: '苯甲醛', formula: 'C₆H₅-CHO' },
        { name: '苯乙酮', formula: 'CH₃-CO-C₆H₅' },
      ],
      products: [{ name: 'β-羟基酮中间体', formula: 'C₆H₅CH(OH)CH₂COC₆H₅' }],
      reagents: '稀 NaOH 溶液 / 搅拌',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{C_6H_5\\text{-}CHO + CH_3\\text{-}CO\\text{-}C_6H_5} \\\\[2pt] &\\quad \\xrightarrow{\\text{稀 NaOH}} \\mathrm{C_6H_5\\text{-}CH(OH)\\text{-}CH_2\\text{-}CO\\text{-}C_6H_5} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 100.0,
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '稀 NaOH',
        arrowBottom: '羟醛加成',
        reactants: [
          { structureKey: 'benzaldehyde', label: '苯甲醛', formula: 'C₆H₅-CHO' },
          { structureKey: 'acetophenone', label: '苯乙酮', formula: 'CH₃-CO-C₆H₅' },
        ],
        products: [
          { structureKey: 'aldol-intermediate', label: 'β-羟基酮中间体', formula: 'C₆H₅CH(OH)CH₂COC₆H₅' },
        ],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'assemble',
      stageLabel: '脱水成双键',
      title: '第 3 步：受热脱水，形成共轭不饱和烯酮',
      description: 'β-羟基酮中间体受热脱去 1 分子 H₂O，生成与苯环及羰基形成共轭体系的 1,3-二苯基-2-丙烯-1-酮。',
      reactants: [{ name: 'β-羟基酮中间体', formula: 'C₆H₅CH(OH)CH₂COC₆H₅' }],
      products: [
        { name: '1,3-二苯基-2-丙烯-1-酮', formula: 'C₁₅H₁₂O' },
        { name: '水', formula: 'H₂O' },
      ],
      reagents: '加热脱水',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{C_6H_5\\text{-}CH(OH)\\text{-}CH_2\\text{-}CO\\text{-}C_6H_5} \\\\[2pt] &\\quad \\xrightarrow{\\Delta} \\mathrm{C_6H_5\\text{-}CH=CH\\text{-}CO\\text{-}C_6H_5 + H_2O} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 92.0,
      atomEconomyNote: '按总反应计：208.26 / (106.12 + 120.15) = 92.0%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '加热 Δ',
        arrowBottom: '-H₂O 消去',
        reactants: [
          { structureKey: 'aldol-intermediate', label: 'β-羟基酮', formula: 'C₆H₅CH(OH)CH₂COC₆H₅' },
        ],
        products: [
          { structureKey: 'chalcone', label: '1,3-二苯基-2-丙烯-1-酮', formula: 'C₁₅H₁₂O', isTarget: true },
        ],
      },
    },
  ],
  routeChain: [
    { label: '苯甲醛 + 苯乙酮', formula: 'C₇H₆O + C₈H₈O', stepIndex: 1 },
    { label: 'β-羟基酮', formula: 'C₁₅H₁₄O₂', reagentAbove: '稀 NaOH', stepIndex: 1 },
    { label: '目标烯酮', formula: 'C₁₅H₁₂O', reagentAbove: 'Δ', reagentBelow: '-H₂O', stepIndex: 2, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '羟醛缩合总反应式',
      latex:
        '\\mathrm{C_6H_5\\text{-}CHO + CH_3\\text{-}CO\\text{-}C_6H_5} \\xrightarrow{\\text{稀 NaOH},\\,\\Delta} \\mathrm{C_6H_5\\text{-}CH=CH\\text{-}CO\\text{-}C_6H_5 + H_2O}',
      condition: '需一分子含 α-H（此处为苯乙酮）',
      note: '苯甲醛无 α-H，只作羰基受体，减少自身缩合副产物。',
      level: 'important',
    },
  ],
  gaokaoPoints: [
    { text: '羟醛缩合发生的前提是参与反应的醛或酮分子中含有与羰基直接相连碳上的氢（α-H）。', importance: 'gaokao' },
    { text: '逆推 α,β-不饱和醛/酮时，把 C=C 双键切开，分别补回 O（变成 -CHO）与 2H（变成 -CH₃）。', importance: 'core' },
    { text: '本反应在高考中通常以“已知信息”形式出现，考查键位对齐与迁移书写能力。', importance: 'basic' },
  ],
  warnings: [
    { text: '书写缩合反应总方程式时，切勿漏掉脱去的小分子副产物 H₂O。', level: 'warning' },
    { text: '若两种原料都含有 α-H，则会发生混合缩合产生多种副产物，故苯甲醛（无 α-H）是优选组合。', level: 'info' },
  ],
  mnemonic: '双键邻羰切两半，补氧变醛补氢酮；稀碱加成羟基酮，受热脱水成烯酮。',
  teachingPrompt: {
    condition: '【信息题素材】给定羟醛缩合信息：稀碱催化下含 α-H 的醛/酮与另一羰基化合物加成并脱水。',
    questions: [
      '苯甲醛与苯乙酮分子中，哪一种含有可参与缩合反应的 α-H？',
      '如果将苯乙酮换成乙醛，羟醛缩合产物会发生哪些可能副反应？',
    ],
    observation: '在步骤 1 观看双键切开的过程，并对照步骤 2 的 β-羟基酮中间体与步骤 3 脱水成双键。',
  },
  unprotectedCrashDemo: {
    warningTitle: '常见副反应：自身缩合干扰',
    consequence: '苯乙酮本身含有活泼 α-H，若反应体系中碱浓度过高或苯甲醛量不足，两分子苯乙酮会发生自身缩合，显著降低目标产物产率。',
    solution: '保持苯甲醛适量过量并缓慢滴加苯乙酮，温和稀碱条件控制单向交叉缩合。',
  },
}

/**
 * 骨架构建模型六：【信息题素材】双烯成环与乙二醇缩醛保护醛基
 */
export const MODEL_DIELS_ALDER_ACETAL: RetrosynthesisModelData = {
  id: 'diels-alder-acetal',
  shortName: '双烯成环与缩醛护醛',
  title: '双烯环加成与乙二醇缩醛保护醛基',
  subtitle: '信息题综合迁移：[4+2] 环加成构建六元环 + 缩醛耐还原保护',
  targetMolecule: '6-羟甲基-3-环己烯甲醛',
  targetFormula: 'C₈H₁₂O₂',
  difficulty: '信息题迁移',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['碳环骨架逆推意识', '官能团保护与脱保护闭环思想'],
      basis: '人教版选择性必修3 第三章第五节《有机合成》综合思路',
    },
    {
      level: 'info-item',
      techniques: ['双烯 [4+2] 环加成（Diels-Alder）', '乙二醇环状缩醛保护醛基', 'LiAlH₄ 选择性还原酯基'],
      basis: 'GAOKAO_CHEMISTRY_RULES 明确归类：教材未作正文要求，高考以信息题给出',
    },
  ],
  description:
    '利用共轭二烯烃与不饱和醛酯的 [4+2] 环加成一步构建六元环。由于下一步强还原剂 LiAlH₄ 会同时还原醛基与酯基，必须先用乙二醇将醛基转化为环状缩醛保护，还原酯基后再稀酸水解复原。',
  coreStrategy:
    '共轭双烯成环 → 乙二醇酸催化将 -CHO 转为五元环状缩醛 → LiAlH₄ 选择性还原酯基（副产 CH₃OH） → 稀酸加热水解脱去缩醛并回收乙二醇。',
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'transform',
      stageLabel: '双烯成环',
      title: '第 1 步：[4+2] 环加成一步构建六元碳环',
      description: '1,3-丁二烯与 4-氧代-2-丁烯酸甲酯在加热下发生环加成反应，直接生成同时含醛基、酯基和环内双键的六元环中间体。',
      reactants: [
        { name: '1,3-丁二烯', formula: 'CH₂=CH-CH=CH₂' },
        { name: '4-氧代-2-丁烯酸甲酯', formula: 'OHC-CH=CH-COOCH₃' },
      ],
      products: [{ name: '6-甲酰基-3-环己烯羧酸甲酯', formula: 'C₉H₁₂O₃' }],
      reagents: '加热 Δ',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{CH_2=CH\\text{-}CH=CH_2 + OHC\\text{-}CH=CH\\text{-}COOCH_3} \\\\[2pt] &\\quad \\xrightarrow{\\Delta} \\text{6-甲酰基-3-环己烯羧酸甲酯} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 100.0,
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '加热 Δ',
        arrowBottom: '[4+2] 环加成',
        reactants: [
          { structureKey: 'butadiene', label: '1,3-丁二烯', formula: 'C₄H₆' },
          { structureKey: 'methyl-oxobutenoate', label: '4-氧代-2-丁烯酸甲酯', formula: 'C₅H₆O₃' },
        ],
        products: [
          { structureKey: 'cyclohexene-formyl-ester', label: '环己烯醛酯', formula: 'C₉H₁₂O₃' },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'protect',
      stageLabel: '缩醛护醛',
      title: '第 2 步：乙二醇生成五元环状缩醛保护醛基',
      description: '在酸催化及分水条件下，乙二醇的两个羟基与醛基发生可逆脱水缩合，生成对强碱和 LiAlH₄ 高度稳定的五元环状缩醛。',
      reactants: [
        { name: '6-甲酰基-3-环己烯羧酸甲酯', formula: 'C₉H₁₂O₃' },
        { name: '乙二醇', formula: 'HOCH₂CH₂OH' },
      ],
      products: [
        { name: '环状缩醛保护中间体', formula: 'C₁₁H₁₆O₄' },
        { name: '水', formula: 'H₂O' },
      ],
      reagents: '乙二醇 / 酸催化分水',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{R\\text{-}CHO + HOCH_2CH_2OH} \\\\[2pt] &\\quad \\xrightleftharpoons{\\mathrm{H^+},\\,\\text{分水}} \\text{环状缩醛} + \\mathrm{H_2O} \\end{aligned}',
      protectionStatus: {
        isProtected: true,
        protectedGroup: '醛基 (-CHO)',
        protectingAgent: '乙二醇 (HOCH₂CH₂OH)',
        reason: '五元环状缩醛耐强碱、耐 LiAlH₄ 强还原剂，保护醛基不被同时还原为醇。',
      },
      cutBond: null,
      atomEconomy: 92.2,
      atomEconomyNote: '212.24 / (168.19 + 62.07) = 92.2%',
      reactionVisual: {
        arrowType: 'reversible',
        arrowTop: 'HOCH₂CH₂OH',
        arrowBottom: 'H⁺，分水',
        showShieldLock: true,
        reactants: [
          { structureKey: 'cyclohexene-formyl-ester', label: '环己烯醛酯', formula: 'C₉H₁₂O₃' },
          { structureKey: 'ethylene-glycol', label: '乙二醇', formula: 'HOCH₂CH₂OH' },
        ],
        products: [
          {
            structureKey: 'acetal-protected-ester',
            label: '环状缩醛中间体',
            formula: 'C₁₁H₁₆O₄',
            isProtected: true,
          },
        ],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'deprotect',
      stageLabel: '还原酸解',
      title: '第 3 步：LiAlH₄ 还原酯基并稀酸水解脱保护',
      description:
        'LiAlH₄ 将酯基 (-COOCH₃) 选择性还原为羟甲基 (-CH₂OH) 并副产甲醇 (CH₃OH)；随后加入稀盐酸加热水解打破缩醛醚键，复原 -CHO 并回收乙二醇。',
      reactants: [
        { name: '环状缩醛保护中间体', formula: 'C₁₁H₁₆O₄' },
        { name: '1. LiAlH₄  2. 稀酸加热', formula: '两步试剂' },
      ],
      products: [
        { name: '6-羟甲基-3-环己烯甲醛', formula: 'C₈H₁₂O₂' },
        { name: '甲醇 + 乙二醇', formula: 'CH₃OH, HOCH₂CH₂OH' },
      ],
      reagents: '1. LiAlH₄  2. 稀盐酸、加热水解',
      stepFormulaLatex:
        '\\begin{aligned} &\\text{缩醛酯} \\xrightarrow{\\text{1. }\\mathrm{LiAlH_4}} \\text{缩醛醇} + \\mathrm{CH_3OH} \\\\[2pt] &\\text{缩醛醇} + \\mathrm{H_2O} \\xrightarrow{\\text{2. }\\mathrm{H^+},\\,\\Delta} \\text{目标醛醇} + \\mathrm{HOCH_2CH_2OH} \\end{aligned}',
      protectionStatus: {
        isProtected: false,
        deprotectingAgent: '稀酸 (H⁺) / 加热水解',
        reason: '缩醛耐碱怕酸，只能在酸性水溶液中加热水解复原醛基。',
      },
      cutBond: null,
      atomEconomy: 59.8,
      atomEconomyNote: '按有机产物转化核算：140.18 / (140.18 + 32.04 + 62.07) = 59.8%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '1. LiAlH₄ 还原酯基',
        arrowBottom: '2. 稀酸、Δ 脱保护',
        showShieldUnlock: true,
        reactants: [
          {
            structureKey: 'acetal-protected-ester',
            label: '环状缩醛中间体',
            formula: 'C₁₁H₁₆O₄',
            isProtected: true,
          },
        ],
        products: [
          {
            structureKey: 'cyclohexene-formyl-alcohol',
            label: '6-羟甲基-3-环己烯甲醛',
            formula: 'C₈H₁₂O₂',
            isTarget: true,
          },
        ],
      },
    },
  ],
  routeChain: [
    { label: '双烯 + 不饱和醛酯', formula: 'C₄H₆ + C₅H₆O₃', stepIndex: 0 },
    { label: '环己烯醛酯', formula: 'C₉H₁₂O₃', reagentAbove: 'Δ [4+2]', stepIndex: 0 },
    { label: '环状缩醛中间体', formula: 'C₁₁H₁₆O₄', reagentAbove: '乙二醇/H⁺', reagentBelow: '分水', stepIndex: 1, isProtected: true },
    { label: '目标醛醇', formula: 'C₈H₁₂O₂', reagentAbove: '①LiAlH₄', reagentBelow: '②稀酸,Δ', stepIndex: 2, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '酯基被 LiAlH₄ 还原必产甲醇',
      latex:
        '\\mathrm{R\\text{-}COOCH_3} \\xrightarrow{\\mathrm{LiAlH_4}} \\mathrm{R\\text{-}CH_2OH + CH_3OH}',
      condition: '副产物甲醇不可遗漏',
      note: '与碳链还原主产物一同核对物料守恒。',
      level: 'important',
    },
  ],
  gaokaoPoints: [
    { text: 'Diels-Alder [4+2] 环加成是构建六元碳环的高频信息题反应，原子利用率 100%。', importance: 'gaokao' },
    { text: '环状缩醛“耐碱、耐还原、怕酸”，脱去保护基只能用稀酸加热水解。', importance: 'hard' },
    { text: '甲酯被 LiAlH₄ 还原为伯醇时，酯氧端同时脱出副产物甲醇（CH₃OH）。', importance: 'core' },
  ],
  warnings: [
    { text: '严禁用 NaOH 溶液脱去缩醛保护基，缩醛在碱性条件下非常稳定。', level: 'danger' },
    { text: '若漏掉保护醛基一步，LiAlH₄ 会同时把 -CHO 和 -COOCH₃ 全部还原为醇羟基。', level: 'warning' },
  ],
  mnemonic: '双烯环加成六元环，乙二醇护醛成缩醛；还原酯基产甲醇，稀酸水解复原醛。',
  teachingPrompt: {
    condition: '【信息题素材】给定 [4+2] 环加成、缩醛保护与 LiAlH₄ 选择性还原酯基条件。',
    questions: [
      '为什么本题亲双烯体需要是 4-氧代-2-丁烯酸甲酯，而不能只用丙烯醛？',
      '脱去乙二醇保护基时，为什么只能用稀酸加热而不能用 NaOH 溶液？',
    ],
    observation: '对比第 2 步环状缩醛上锁与第 3 步稀酸水解解锁，注意副产物 CH₃OH 与回收的乙二醇。',
  },
  unprotectedCrashDemo: {
    warningTitle: '未保护风险：醛基被强还原剂破坏',
    consequence: '若不保护醛基直接加入 LiAlH₄，活泼的醛基比酯基更容易被还原，-CHO 与 -COOCH₃ 会同时变成 -CH₂OH，生成二元醇副产物。',
    solution: '先用乙二醇将醛基转化为环状缩醛，完成酯基还原后再用稀酸加热水解复原醛基。',
  },
}
