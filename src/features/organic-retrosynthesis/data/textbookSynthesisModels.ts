import type { RetrosynthesisModelData } from '../types'

/**
 * 纯【教材主线】模型一：乙烯合成乙二酸二乙酯（逆合成基石）
 */
export const MODEL_TEXTBOOK_ESTER_ROUTE: RetrosynthesisModelData = {
  id: 'textbook-ester-route',
  shortName: '乙烯合成乙二酸二乙酯',
  title: '乙烯合成乙二酸二乙酯（逆合成基石）',
  subtitle: '教材经典：酯键逆推与烯烃—卤代烃—醇—醛—酸—酯转化网',
  targetMolecule: '乙二酸二乙酯',
  targetFormula: 'C₆H₁₀O₄',
  difficulty: '教材主线',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['逆合成切断酯键', '乙烯水化与加溴', '卤代烃水解、醇连续氧化与酯化'],
      basis: '人教版选择性必修3 第三章第五节《有机合成》经典例题',
    },
  ],
  description:
    '以最基础的石油化工原料乙烯为唯一有机原料，通过逆合成分析法切断目标分子中的酯键，沿“烯烃 → 卤代烃 → 醇 → 醛 → 羧酸 → 酯”教材主线合成乙二酸二乙酯。',
  coreStrategy:
    '先切断 2 个酯键逆推出 1 mol 乙二酸与 2 mol 乙醇；乙醇由乙烯水化一步制得，乙二酸由乙烯经 1,2-二溴乙烷水解、连续催化氧化制得，最后酸催化酯化组装。',
  convergentTree: true,
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'retro-cut',
      stageLabel: '切断酯键',
      title: '第 1 步：切断两处酯键，逆推乙二酸与乙醇',
      description: '识别目标分子中的两个酯基 (-COO-)，逆向加水切断 C-O 单键，拆解为乙二酸和两分子乙醇。',
      reactants: [{ name: '乙二酸二乙酯', formula: 'C₆H₁₀O₄' }],
      products: [
        { name: '乙二酸', formula: 'HOOC-COOH' },
        { name: '乙醇（2 mol）', formula: 'CH₃CH₂OH' },
      ],
      reagents: '逆合成分析：切断 2 处酯键',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{CH_3CH_2OOC\\text{-}COOCH_2CH_3} \\\\[2pt] &\\quad \\xRightarrow{\\text{切断酯键}} \\mathrm{HOOC\\text{-}COOH + 2CH_3CH_2OH} \\end{aligned}',
      protectionStatus: {
        isProtected: false,
        reason: '本路线无冲突官能团，无需引入保护基。',
      },
      cutBond: {
        bondType: '酯键 (C-O)',
        positionDesc: '两个羰基碳与乙氧基氧之间的 C-O 单键',
        retroResult: '乙二酸 (HOOC-COOH) + 2 分子乙醇 (CH₃CH₂OH)',
      },
      atomEconomy: null,
      atomEconomyLabel: '逆推分析步（正向酯化 80.2%）',
      atomEconomyNote: '按正向酯化计算：146.14 / (90.03 + 92.14) = 80.2%',
      reactionVisual: {
        arrowType: 'retro',
        arrowTop: '切断两处酯键',
        arrowBottom: '补回 2 H₂O',
        showCleavage: true,
        reactants: [
          { structureKey: 'diethyl-oxalate', label: '乙二酸二乙酯', formula: 'C₆H₁₀O₄', isTarget: true },
        ],
        products: [
          { structureKey: 'oxalic-acid', label: '乙二酸', formula: 'HOOC-COOH' },
          { structureKey: 'ethanol', label: '乙醇', formula: 'CH₃CH₂OH', coeff: '2' },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'transform',
      stageLabel: '水化制醇',
      title: '第 2 步：支线 A——乙烯水化一步制乙醇',
      description: '乙烯与水在催化剂、加热加压条件下发生加成反应，一步引入羟基制得乙醇。',
      reactants: [
        { name: '乙烯', formula: 'CH₂=CH₂' },
        { name: '水', formula: 'H₂O' },
      ],
      products: [{ name: '乙醇', formula: 'CH₃CH₂OH' }],
      reagents: '催化剂 / 加热、加压',
      stepFormulaLatex:
        '\\mathrm{CH_2=CH_2 + H_2O} \\xrightarrow{\\text{催化剂},\\,\\text{加热、加压}} \\mathrm{CH_3CH_2OH}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 100.0,
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: 'H₂O，催化剂',
        arrowBottom: '加热、加压',
        reactants: [{ structureKey: 'ethylene', label: '乙烯', formula: 'CH₂=CH₂' }],
        products: [{ structureKey: 'ethanol', label: '乙醇', formula: 'CH₃CH₂OH' }],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'transform',
      stageLabel: '制乙二酸',
      title: '第 3 步：支线 B——乙烯经二溴代烷水解与连续氧化制乙二酸',
      description:
        '乙烯与 Br₂ 加成得 1,2-二溴乙烷，在 NaOH 水溶液中加热水解得乙二醇，再经催化氧化生成乙二醛、进一步氧化得乙二酸。',
      reactants: [{ name: '乙二醛', formula: 'OHC-CHO' }],
      products: [{ name: '乙二酸', formula: 'HOOC-COOH' }],
      reagents: '① Br₂ ② NaOH/H₂O, Δ ③ O₂/Cu, Δ ④ O₂/催化剂, Δ',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{BrCH_2CH_2Br + 2NaOH} \\xrightarrow{\\mathrm{H_2O},\\,\\Delta} \\mathrm{HOCH_2CH_2OH + 2NaBr} \\\\[2pt] &\\mathrm{HOCH_2CH_2OH + O_2} \\xrightarrow{\\mathrm{Cu},\\,\\Delta} \\mathrm{OHC\\text{-}CHO + 2H_2O} \\\\[2pt] &\\mathrm{OHC\\text{-}CHO + O_2} \\xrightarrow{\\text{催化剂},\\,\\Delta} \\mathrm{HOOC\\text{-}COOH} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 100,
      atomEconomyNote: '按乙二醛氧化为乙二酸步计（化合反应 100%）',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: 'O₂，催化剂',
        arrowBottom: '加热',
        reactants: [{ structureKey: 'glyoxal', label: '乙二醛', formula: 'OHC-CHO' }],
        products: [{ structureKey: 'oxalic-acid', label: '乙二酸', formula: 'HOOC-COOH' }],
      },
    },
    {
      stepIndex: 4,
      stepPhase: 'assemble',
      stageLabel: '酯化组装',
      title: '第 4 步：乙二酸与乙醇酯化组装目标分子',
      description: '在浓硫酸催化并加热条件下，1 mol 乙二酸与 2 mol 乙醇发生可逆酯化反应，生成乙二酸二乙酯并脱去 2 mol 水。',
      reactants: [
        { name: '乙二酸', formula: 'HOOC-COOH' },
        { name: '乙醇（2 mol）', formula: 'CH₃CH₂OH' },
      ],
      products: [
        { name: '乙二酸二乙酯', formula: 'C₆H₁₀O₄' },
        { name: '水（2 mol）', formula: 'H₂O' },
      ],
      reagents: '浓 H₂SO₄ / 加热',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{HOOC\\text{-}COOH + 2CH_3CH_2OH} \\\\[2pt] &\\quad \\xrightleftharpoons{\\text{浓}\\,\\mathrm{H_2SO_4},\\,\\Delta} \\mathrm{CH_3CH_2OOC\\text{-}COOCH_2CH_3 + 2H_2O} \\end{aligned}',
      protectionStatus: { isProtected: false },
      cutBond: null,
      atomEconomy: 80.2,
      atomEconomyNote: '146.14 / (90.03 + 2 × 46.07) = 80.2%',
      reactionVisual: {
        arrowType: 'reversible',
        arrowTop: '浓 H₂SO₄',
        arrowBottom: '加热',
        reactants: [
          { structureKey: 'oxalic-acid', label: '乙二酸', formula: 'HOOC-COOH' },
          { structureKey: 'ethanol', label: '乙醇', formula: 'CH₃CH₂OH', coeff: '2' },
        ],
        products: [
          { structureKey: 'diethyl-oxalate', label: '乙二酸二乙酯', formula: 'C₆H₁₀O₄', isTarget: true },
        ],
      },
    },
  ],
  routeChain: [
    { label: '乙烯', formula: 'CH₂=CH₂', stepIndex: 1 },
    { label: '乙醇', formula: 'CH₃CH₂OH', reagentAbove: 'H₂O，催化剂', reagentBelow: '加热、加压', stepIndex: 1 },
    { label: '1,2-二溴乙烷', formula: 'BrCH₂CH₂Br', reagentAbove: 'Br₂', stepIndex: 2 },
    { label: '乙二醇', formula: 'HO(CH₂)₂OH', reagentAbove: 'NaOH/水', reagentBelow: 'Δ', stepIndex: 2 },
    { label: '乙二醛', formula: 'OHC-CHO', reagentAbove: 'O₂/Cu', reagentBelow: 'Δ', stepIndex: 2 },
    { label: '乙二酸', formula: 'HOOC-COOH', reagentAbove: 'O₂/催化', reagentBelow: 'Δ', stepIndex: 2 },
    { label: '乙二酸二乙酯', formula: 'C₆H₁₀O₄', reagentAbove: '浓硫酸', reagentBelow: 'Δ 酯化', stepIndex: 3, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '卤代烃水解与消去条件对比',
      latex:
        '\\begin{aligned} &\\mathrm{R\\text{-}CH_2CH_2Br + NaOH} \\xrightarrow{\\mathrm{H_2O},\\,\\Delta} \\mathrm{R\\text{-}CH_2CH_2OH + NaBr} \\\\[2pt] &\\mathrm{R\\text{-}CH_2CH_2Br + NaOH} \\xrightarrow{\\text{乙醇},\\,\\Delta} \\mathrm{R\\text{-}CH=CH_2 + NaBr + H_2O} \\end{aligned}',
      condition: '水溶液取代，醇溶液消去',
      note: '水、醇介质一字之差，产物截然不同。',
      level: 'core',
    },
  ],
  gaokaoPoints: [
    { text: '由目标分子逆推时，含酯基的分子优先切断 C-O 酯键，还原出羧酸和醇两个前体。', importance: 'gaokao' },
    { text: '卤代烃发生水解必须写明“NaOH 水溶液、加热”，防止误判为醇溶液消去反应。', importance: 'core' },
    { text: '乙二酸二乙酯合成体现了“一元醇 + 二元酸”酯化比例 2:1，脱去 2 mol 水且使用可逆号。', importance: 'basic' },
  ],
  warnings: [
    { text: '1,2-二溴乙烷若误用 NaOH 乙醇溶液加热，会发生消去反应生成乙炔而不是乙二醇。', level: 'danger' },
    { text: '酯化反应属于可逆反应，书写化学方程式时必须使用可逆号 ⇌，不能漏写副产物 H₂O。', level: 'warning' },
  ],
  mnemonic: '酯键切开酸和醇，乙烯水化制乙醇；加溴水解再氧化，可逆酯化莫忘水。',
  teachingPrompt: {
    condition: '以乙烯为唯一有机原料，无机试剂任选；关注水解与消去的溶剂条件差异。',
    questions: [
      '为什么引入两个相邻羟基要先与 Br₂ 加成，而不能直接水化？',
      '1,2-二溴乙烷转化为乙二醇的反应条件若写成“NaOH，加热”会丢分吗？',
    ],
    observation: '观察步骤 1 的酯键逆向切断动画，以及底部路线链如何由乙烯同时分出乙醇与乙二酸。',
  },
  unprotectedCrashDemo: {
    warningTitle: '常见错路警示：卤代烃溶剂写错',
    consequence: '若将 1,2-二溴乙烷转化为乙二醇的条件误写成 NaOH 乙醇溶液加热，则会发生两步消去反应生成乙炔（CH≡CH），导致整个合成路线中断。',
    solution: '水解制醇务必写清“NaOH 水溶液、加热”；消去成烯才写“NaOH 乙醇溶液、加热”。',
  },
}

/**
 * 纯【教材主线】模型二：碳碳双键加 HCl 保护与消去复原（2-丁烯-1,4-二醇 → 丁烯二酸）
 */
export const MODEL_DOUBLE_BOND_PROTECTION: RetrosynthesisModelData = {
  id: 'double-bond-protection',
  shortName: '双键加 HCl 保护与消去',
  title: '碳碳双键加 HCl 保护与消去复原',
  subtitle: '100% 教材主线试剂：对称烯烃加成保护 → 氧化 → 消去酸化',
  targetMolecule: '丁烯二酸',
  targetFormula: 'C₄H₄O₄',
  difficulty: '教材主线',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['烯烃与 HCl 加成保护双键', '酸性 KMnO₄ 氧化伯醇', '卤代烃消去与羧酸盐酸化'],
      basis: '人教版选择性必修3 烯烃加成、醇的氧化与卤代烃消去',
    },
  ],
  description:
    '2-丁烯-1,4-二醇中同时存在碳碳双键与醇羟基。若直接用酸性 KMnO₄ 氧化，双键会被彻底氧化断裂。利用教材基础反应先加成 HCl 饱和保护双键，氧化醇羟基后再用 NaOH 乙醇溶液消去并酸化复原。',
  coreStrategy:
    '先对对称双键加成 HCl 得到唯一产物 2-氯-1,4-丁二醇；酸性 KMnO₄ 氧化两端醇羟基为羧基；最后 NaOH 乙醇溶液加热消去 HCl 复原双键，并补加稀盐酸酸化得到丁烯二酸。',
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'protect',
      stageLabel: '加 HCl 保护',
      title: '第 1 步：碳碳双键加成 HCl（饱和化保护）',
      description: '2-丁烯-1,4-二醇分子结构对称，与 HCl 发生加成反应只生成唯一产物 2-氯-1,4-丁二醇，碳碳双键被暂时转化为单键保护起来。',
      reactants: [
        { name: '2-丁烯-1,4-二醇', formula: 'HOCH₂CH=CHCH₂OH' },
        { name: '氯化氢', formula: 'HCl' },
      ],
      products: [{ name: '2-氯-1,4-丁二醇', formula: 'HOCH₂CHClCH₂CH₂OH' }],
      reagents: 'HCl / 一定条件加成',
      stepFormulaLatex:
        '\\mathrm{HOCH_2\\text{-}CH=CH\\text{-}CH_2OH + HCl} \\xrightarrow{\\text{一定条件}} \\mathrm{HOCH_2\\text{-}CHCl\\text{-}CH_2\\text{-}CH_2OH}',
      protectionStatus: {
        isProtected: true,
        protectedGroup: '碳碳双键 (C=C)',
        protectingAgent: 'HCl',
        reason: '消除双键不饱和性，避免下一步酸性 KMnO₄ 强氧化时双键发生氧化断裂。',
      },
      cutBond: null,
      atomEconomy: 100.0,
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: 'HCl',
        arrowBottom: '一定条件',
        showShieldLock: true,
        reactants: [{ structureKey: 'butenediol', label: '2-丁烯-1,4-二醇', formula: 'HOCH₂CH=CHCH₂OH' }],
        products: [
          {
            structureKey: 'chlorobutanediol',
            label: '2-氯-1,4-丁二醇',
            formula: 'HOCH₂CHClCH₂CH₂OH',
            isProtected: true,
          },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'transform',
      stageLabel: '选择氧化',
      title: '第 2 步：酸性 KMnO₄ 选择性氧化醇羟基为羧基',
      description: '在双键处于一氯代烷保护态下，加入酸性 KMnO₄ 溶液，安全地将两端伯醇羟基氧化为羧基，生成 2-氯丁二酸。',
      reactants: [{ name: '2-氯-1,4-丁二醇', formula: 'HOCH₂CHClCH₂CH₂OH' }],
      products: [{ name: '2-氯丁二酸', formula: 'HOOCCHClCH₂COOH' }],
      reagents: '酸性 KMnO₄ 溶液',
      stepFormulaLatex:
        '\\mathrm{HOCH_2\\text{-}CHCl\\text{-}CH_2\\text{-}CH_2OH} \\xrightarrow{\\text{酸性}\\,\\mathrm{KMnO_4}} \\mathrm{HOOC\\text{-}CHCl\\text{-}CH_2\\text{-}COOH}',
      protectionStatus: {
        isProtected: true,
        protectedGroup: '碳碳双键（仍处一氯代烷保护态）',
        reason: '饱和的 -CHCl-CH₂- 骨架对酸性 KMnO₄ 稳定，实现两端醇羟基的选择性氧化。',
      },
      cutBond: null,
      atomEconomy: null,
      atomEconomyLabel: '小于 100%（含 MnSO₄/H₂O 等无机副产物）',
      atomEconomyNote: '酸性 KMnO₄ 氧化会产生无机副产物，高中化学中只有化合/加成/加聚反应原子利用率才为 100%。',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '酸性 KMnO₄',
        arrowBottom: '氧化醇羟基',
        reactants: [
          {
            structureKey: 'chlorobutanediol',
            label: '2-氯-1,4-丁二醇',
            formula: 'HOCH₂CHClCH₂CH₂OH',
            isProtected: true,
          },
        ],
        products: [
          {
            structureKey: 'chlorobutanedioic',
            label: '2-氯丁二酸',
            formula: 'HOOCCHClCH₂COOH',
            isProtected: true,
          },
        ],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'deprotect',
      stageLabel: '消去酸化',
      title: '第 3 步：NaOH 醇溶液消去脱 HCl 并酸化复原',
      description:
        '加入足量 NaOH 乙醇溶液加热，消去 HCl 复原双键的同时中和两个羧基生成丁烯二酸钠；最后加入稀盐酸酸化得到目标产物丁烯二酸。',
      reactants: [
        { name: '2-氯丁二酸', formula: 'HOOCCHClCH₂COOH' },
        { name: 'NaOH（3 mol）', formula: 'NaOH' },
      ],
      products: [
        { name: '丁烯二酸', formula: 'HOOCCH=CHCOOH' },
        { name: '氯化钠与水', formula: 'NaCl, H₂O' },
      ],
      reagents: '1. NaOH 乙醇溶液 / Δ  2. 稀盐酸酸化',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{HOOC\\text{-}CHCl\\text{-}CH_2\\text{-}COOH + 3NaOH} \\\\[2pt] &\\quad \\xrightarrow{\\text{乙醇},\\,\\Delta} \\mathrm{NaOOC\\text{-}CH=CH\\text{-}COONa + NaCl + 3H_2O} \\\\[2pt] &\\mathrm{NaOOC\\text{-}CH=CH\\text{-}COONa + 2HCl} \\rightarrow \\mathrm{HOOC\\text{-}CH=CH\\text{-}COOH + 2NaCl} \\end{aligned}',
      protectionStatus: {
        isProtected: false,
        deprotectingAgent: '1. NaOH 乙醇溶液 / Δ  2. 稀盐酸',
        reason: '先消去 HCl 复原双键，再经酸化把羧酸钠盐转化为羧酸。',
      },
      cutBond: null,
      atomEconomy: 58.7,
      atomEconomyNote: '按消去中和步丁烯二酸钠计：160.04 / (152.53 + 120.00) = 58.7%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '1. NaOH/乙醇，Δ',
        arrowBottom: '2. 稀盐酸酸化',
        showShieldUnlock: true,
        reactants: [
          {
            structureKey: 'chlorobutanedioic',
            label: '2-氯丁二酸',
            formula: 'HOOCCHClCH₂COOH',
            isProtected: true,
          },
        ],
        products: [
          { structureKey: 'maleic-acid', label: '丁烯二酸', formula: 'HOOCCH=CHCOOH', isTarget: true },
        ],
      },
    },
  ],
  routeChain: [
    { label: '2-丁烯-1,4-二醇', formula: 'HOCH₂CH=CHCH₂OH', stepIndex: 0 },
    { label: '2-氯-1,4-丁二醇', formula: 'C₄H₉ClO₂', reagentAbove: 'HCl', reagentBelow: '一定条件', stepIndex: 0, isProtected: true },
    { label: '2-氯丁二酸', formula: 'C₄H₅ClO₄', reagentAbove: '酸性 KMnO₄', stepIndex: 1, isProtected: true },
    { label: '丁烯二酸', formula: 'HOOCCH=CHCOOH', reagentAbove: '①NaOH/醇,Δ', reagentBelow: '②稀盐酸', stepIndex: 2, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '碳碳双键保护闭环通式（教材主线）',
      latex:
        '\\mathrm{R\\text{-}CH=CH\\text{-}R\'} \\xrightarrow{\\mathrm{HCl}} \\mathrm{R\\text{-}CHCl\\text{-}CH_2\\text{-}R\'} \\xrightarrow{\\mathrm{NaOH}/\\text{乙醇},\\,\\Delta} \\mathrm{R\\text{-}CH=CH\\text{-}R\'}',
      condition: '保护与脱保护必须成对书写',
      note: '若同时存在羧基，消去后务必补写稀盐酸酸化。',
      level: 'core',
    },
  ],
  gaokaoPoints: [
    { text: '碳碳双键遇到酸性 KMnO₄ 会发生氧化断键，氧化醇羟基前必须先保护双键。', importance: 'gaokao' },
    { text: '在 NaOH 乙醇溶液中加热，2-氯丁二酸发生消去的同时两个羧基也会与 NaOH 中和，共耗 3 mol NaOH。', importance: 'hard' },
    { text: '脱保护收尾绝不能漏写“稀盐酸酸化”，否则产物停留在羧酸钠盐而非丁烯二酸。', importance: 'gaokao' },
  ],
  warnings: [
    { text: '第 3 步若误用 NaOH 水溶液加热，会发生水解生成羟基丁二酸，无法复原双键。', level: 'danger' },
    { text: '保护了双键却忘记写消去脱保护步骤，是高考有机合成路线设计最常见的扣分点。', level: 'warning' },
  ],
  mnemonic: '双键遇酸易断链，先加氯化氢来护；氧化醇基成羧酸，醇碱消去再酸化。',
  teachingPrompt: {
    condition: '2-丁烯-1,4-二醇为对称分子，先与 HCl 加成无异构体；氧化剂为强氧化性酸性 KMnO₄。',
    questions: [
      '为什么本题不能直接用酸性 KMnO₄ 氧化 2-丁烯-1,4-二醇？',
      '1 mol 2-氯丁二酸与 NaOH 乙醇溶液充分反应，总共消耗多少 mol NaOH？',
    ],
    observation: '观察步骤 1 绿色保护盾如何锁定双键，以及步骤 3 消去后保护盾解除复原双键。',
  },
  unprotectedCrashDemo: {
    warningTitle: '未保护风险：双键被强氧化剂切断',
    consequence: '若不加 HCl 保护直接加入酸性 KMnO₄，分子中间的碳碳双键会被直接氧化断裂，生成乙二酸或 CO₂，四碳骨架遭到破坏。',
    solution: '先加成 HCl 使双键饱和化保护，氧化醇羟基后再用 NaOH 乙醇溶液加热消去并酸化复原。',
  },
}

/**
 * 纯【教材主线】模型三：酚羟基乙酰化保护与氧化脱保护（对甲基苯酚 → 对羟基苯甲酸）
 */
export const MODEL_PHENOL_PROTECTION_OXIDATION: RetrosynthesisModelData = {
  id: 'phenol-protection-oxidation',
  shortName: '酚羟基保护与侧链氧化',
  title: '酚羟基乙酰化保护与氧化脱保护',
  subtitle: '教材核心闭环：乙酰化护酚 → 氧化甲基 → 碱解酸化复酚',
  targetMolecule: '对羟基苯甲酸',
  targetFormula: 'C₇H₆O₃',
  difficulty: '教材主线',
  syllabusTiers: [
    {
      level: 'textbook',
      techniques: ['酚羟基乙酰化酯化保护', '苯环侧链甲基氧化', '酚酯碱性水解耗 2 mol NaOH 与酸化'],
      basis: '人教版选择性必修3 酚、苯的同系物与酯的性质综合',
    },
    {
      level: 'info-item',
      techniques: ['苯环多取代定位顺序（甲苯制对/间硝基苯甲酸对比）'],
      basis: '甲基为邻对位定位基、羧基为间位定位基，高考常作为路线顺序考点',
    },
  ],
  description:
    '对甲基苯酚中酚羟基还原性极强，若直接用酸性 KMnO₄ 氧化甲基，酚羟基会先被氧化破坏。通过乙酸酐酯化形成乙酸酯保护酚羟基，氧化甲基后再碱性水解并酸化复原。',
  coreStrategy:
    '先与乙酸酐酯化生成乙酸对甲苯酯屏蔽酚羟基；酸性 KMnO₄ 安全氧化甲基为羧基；最后 NaOH 水溶液加热彻底水解（共耗 3 mol NaOH）并稀盐酸酸化得对羟基苯甲酸。',
  steps: [
    {
      stepIndex: 1,
      stepPhase: 'protect',
      stageLabel: '乙酰化护酚',
      title: '第 1 步：对甲基苯酚与乙酸酐酯化保护酚羟基',
      description: '用乙酸酐与酚羟基发生酯化反应，生成耐氧化的乙酸酯（酚酯），消除酚羟基易被氧化的活性。',
      reactants: [
        { name: '对甲基苯酚', formula: 'CH₃-C₆H₄-OH' },
        { name: '乙酸酐', formula: '(CH₃CO)₂O' },
      ],
      products: [
        { name: '乙酸对甲苯酯', formula: 'CH₃-C₆H₄-OOCCH₃' },
        { name: '乙酸', formula: 'CH₃COOH' },
      ],
      reagents: '浓 H₂SO₄ / 加热',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{CH_3\\text{-}C_6H_4\\text{-}OH + (CH_3CO)_2O} \\\\[2pt] &\\quad \\xrightarrow{\\text{浓}\\,\\mathrm{H_2SO_4},\\,\\Delta} \\mathrm{CH_3\\text{-}C_6H_4\\text{-}OOCCH_3 + CH_3COOH} \\end{aligned}',
      protectionStatus: {
        isProtected: true,
        protectedGroup: '酚羟基 (-OH)',
        protectingAgent: '乙酸酐 (CH₃CO)₂O',
        reason: '酯化钝化酚羟基，防止下一步酸性 KMnO₄ 氧化甲基时酚羟基先被氧化。',
      },
      cutBond: null,
      atomEconomy: 71.4,
      atomEconomyNote: '150.17 / (108.14 + 102.09) = 71.4%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '(CH₃CO)₂O',
        arrowBottom: '浓 H₂SO₄，Δ',
        showShieldLock: true,
        reactants: [
          { structureKey: 'p-cresol', label: '对甲基苯酚', formula: 'CH₃-C₆H₄-OH' },
          { structureKey: 'acetic-anhydride', label: '乙酸酐', formula: '(CH₃CO)₂O' },
        ],
        products: [
          {
            structureKey: 'p-cresyl-acetate',
            label: '乙酸对甲苯酯',
            formula: 'CH₃-C₆H₄-OOCCH₃',
            isProtected: true,
          },
        ],
      },
    },
    {
      stepIndex: 2,
      stepPhase: 'transform',
      stageLabel: '氧化甲基',
      title: '第 2 步：酸性 KMnO₄ 选择性氧化对位甲基为羧基',
      description: '在酚羟基处于乙酸酯保护态时，苯环对位含 α-H 的甲基被酸性 KMnO₄ 选择性氧化为羧基，生成对乙酰氧基苯甲酸。',
      reactants: [{ name: '乙酸对甲苯酯', formula: 'CH₃-C₆H₄-OOCCH₃' }],
      products: [{ name: '对乙酰氧基苯甲酸', formula: 'HOOC-C₆H₄-OOCCH₃' }],
      reagents: '酸性 KMnO₄ 溶液',
      stepFormulaLatex:
        '\\mathrm{CH_3\\text{-}C_6H_4\\text{-}OOCCH_3} \\xrightarrow{\\text{酸性}\\,\\mathrm{KMnO_4}} \\mathrm{HOOC\\text{-}C_6H_4\\text{-}OOCCH_3}',
      protectionStatus: {
        isProtected: true,
        protectedGroup: '酚羟基（仍处乙酸酯保护态）',
        reason: '酚酯基耐酸性 KMnO₄ 氧化，仅苯环侧链甲基转化为羧基。',
      },
      cutBond: null,
      atomEconomy: null,
      atomEconomyLabel: '小于 100%（含 MnSO₄/H₂O 等无机副产物）',
      atomEconomyNote: '酸性 KMnO₄ 氧化会产生无机副产物，原子利用率小于 100%。',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '酸性 KMnO₄',
        arrowBottom: '氧化侧链甲基',
        reactants: [
          {
            structureKey: 'p-cresyl-acetate',
            label: '乙酸对甲苯酯',
            formula: 'CH₃-C₆H₄-OOCCH₃',
            isProtected: true,
          },
        ],
        products: [
          {
            structureKey: 'p-acetoxybenzoic',
            label: '对乙酰氧基苯甲酸',
            formula: 'HOOC-C₆H₄-OOCCH₃',
            isProtected: true,
          },
        ],
      },
    },
    {
      stepIndex: 3,
      stepPhase: 'deprotect',
      stageLabel: '水解酸化',
      title: '第 3 步：碱性水解脱保护并稀盐酸酸化复原',
      description:
        '加入足量 NaOH 水溶液加热，1 mol 产物消耗 3 mol NaOH（羧基中和 1 mol + 酚酯水解 2 mol）；再加稀盐酸酸化，同时复原羧基和酚羟基。',
      reactants: [
        { name: '对乙酰氧基苯甲酸', formula: 'HOOC-C₆H₄-OOCCH₃' },
        { name: 'NaOH（3 mol）', formula: 'NaOH' },
      ],
      products: [
        { name: '对羟基苯甲酸', formula: 'HOOC-C₆H₄-OH' },
        { name: '乙酸钠、氯化钠', formula: 'CH₃COONa, NaCl' },
      ],
      reagents: '1. NaOH 水溶液 / Δ  2. 稀盐酸酸化',
      stepFormulaLatex:
        '\\begin{aligned} &\\mathrm{HOOC\\text{-}C_6H_4\\text{-}OOCCH_3 + 3NaOH} \\\\[2pt] &\\quad \\xrightarrow{\\Delta} \\mathrm{NaOOC\\text{-}C_6H_4\\text{-}ONa + CH_3COONa + 2H_2O} \\\\[2pt] &\\mathrm{NaOOC\\text{-}C_6H_4\\text{-}ONa + 2HCl} \\rightarrow \\mathrm{HOOC\\text{-}C_6H_4\\text{-}OH + 2NaCl} \\end{aligned}',
      protectionStatus: {
        isProtected: false,
        deprotectingAgent: '1. NaOH 水溶液 / Δ  2. 稀盐酸',
        reason: '碱性水解彻底断裂酚酯键，稀酸酸化将酚钠与羧酸钠同时复原。',
      },
      cutBond: null,
      atomEconomy: 60.7,
      atomEconomyNote: '按碱解步主产物盐计：182.09 / (180.16 + 120.00) = 60.7%',
      reactionVisual: {
        arrowType: 'forward',
        arrowTop: '1. NaOH(aq)，Δ',
        arrowBottom: '2. 稀盐酸酸化',
        showShieldUnlock: true,
        reactants: [
          {
            structureKey: 'p-acetoxybenzoic',
            label: '对乙酰氧基苯甲酸',
            formula: 'HOOC-C₆H₄-OOCCH₃',
            isProtected: true,
          },
        ],
        products: [
          {
            structureKey: 'p-hydroxybenzoic',
            label: '对羟基苯甲酸',
            formula: 'HOOC-C₆H₄-OH',
            isTarget: true,
          },
        ],
      },
    },
  ],
  routeChain: [
    { label: '对甲基苯酚', formula: 'CH₃-C₆H₄-OH', stepIndex: 0 },
    { label: '乙酸对甲苯酯', formula: 'C₉H₁₀O₂', reagentAbove: '(CH₃CO)₂O', reagentBelow: '浓H₂SO₄,Δ', stepIndex: 0, isProtected: true },
    { label: '对乙酰氧基苯甲酸', formula: 'C₉H₈O₄', reagentAbove: '酸性 KMnO₄', stepIndex: 1, isProtected: true },
    { label: '对羟基苯甲酸', formula: 'C₇H₆O₃', reagentAbove: '①NaOH,Δ', reagentBelow: '②稀盐酸', stepIndex: 2, isTarget: true },
  ],
  extraFormulas: [
    {
      name: '甲苯制对/间硝基苯甲酸（顺序决定产物）',
      latex:
        '\\begin{aligned} &\\text{对位：}\\mathrm{C_6H_5CH_3} \\xrightarrow{\\text{硝化}} \\text{对硝基甲苯} \\xrightarrow{\\text{酸性}\\,\\mathrm{KMnO_4}} \\text{对硝基苯甲酸} \\\\[2pt] &\\text{间位：}\\mathrm{C_6H_5CH_3} \\xrightarrow{\\text{酸性}\\,\\mathrm{KMnO_4}} \\mathrm{C_6H_5COOH} \\xrightarrow{\\text{硝化}} \\text{间硝基苯甲酸} \\end{aligned}',
      condition: '甲基邻对位定位，羧基间位定位',
      note: '信息题常考：氧化与硝化的先后顺序直接决定取代位置。',
      level: 'important',
    },
  ],
  gaokaoPoints: [
    { text: '酚羟基还原性强，遇到酸性 KMnO₄ 易先被氧化，必须先酯化保护再氧化侧链。', importance: 'gaokao' },
    { text: '对乙酰氧基苯甲酸（与阿司匹林互为同分异构体）1 mol 碱性水解同样消耗 3 mol NaOH。', importance: 'hard' },
    { text: '水解完成后必须酸化（用稀盐酸），或通入过量 CO₂ 可选择性只复原酚羟基。', importance: 'core' },
  ],
  warnings: [
    { text: '切勿漏写第 3 步“稀盐酸酸化”，否则最终得到的是酚钠和羧酸钠的混合盐溶液。', level: 'danger' },
    { text: '若用苯酚直接与乙酸酯化难以正向进行，工业与实验室常用乙酸酐提高转化率。', level: 'info' },
  ],
  mnemonic: '酚羟遇氧化易损，先酯保护变酚酯；侧链氧化成羧酸，三碱水解再酸化。',
  teachingPrompt: {
    condition: '对甲基苯酚含游离酚羟基与对位甲基，氧化剂为酸性 KMnO₄。',
    questions: [
      '1 mol 对乙酰氧基苯甲酸完全碱性水解时，为何消耗 3 mol NaOH 而不是 2 mol？',
      '如果将对甲基苯酚直接滴入酸性 KMnO₄ 溶液中，为什么得不到对羟基苯甲酸？',
    ],
    observation: '对比第 1 步和第 3 步的保护盾“上锁/解锁”变化，理解完整保护闭环。',
  },
  unprotectedCrashDemo: {
    warningTitle: '未保护风险：酚羟基先被氧化破坏',
    consequence: '若不保护酚羟基直接加入酸性 KMnO₄，酚羟基比侧链甲基更容易被氧化，会生成醌类等棕色复杂副产物，无法获得对羟基苯甲酸。',
    solution: '先用乙酸酐将酚羟基酯化保护，再氧化甲基，最后碱性水解并酸化复原。',
  },
}
