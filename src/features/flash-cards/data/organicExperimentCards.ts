import type { FlashCard } from '../types'

export const ORGANIC_EXPERIMENT_CARDS: FlashCard[] = [
  {
    id: 'card-11',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '检验卤代烃中卤素原子加硝酸酸化的必要性',
    question: '检验 1-溴丁烷中溴元素时，水解后加入 AgNO₃ 溶液之前，必须进行的关键操作是？',
    optionA: '无需酸化，直接滴加 AgNO₃ 溶液即可',
    optionB: '必须先加入过量稀硝酸酸化，中和过量的 NaOH',
    correctOption: 'B',
    explanation:
      '卤代烃水解在强碱性条件下进行，溶液中含有大量 OH⁻。若不加硝酸酸化直接滴入 AgNO₃，OH⁻ 会与 Ag⁺ 反应生成棕黑色的 Ag₂O 沉淀，严重干扰对淡黄色 AgBr 沉淀的判断！',
    chemicalEquations: [
      '\\mathrm{CH_3CH_2CH_2CH_2Br} + \\mathrm{NaOH} \\xrightarrow{\\mathrm{H_2O},\\ \\Delta} \\mathrm{CH_3CH_2CH_2CH_2OH} + \\mathrm{NaBr} (强碱性水解)',
      '\\mathrm{H^+} + \\mathrm{OH^-} = \\mathrm{H_2O} (加稀硝酸中和过量碱)',
      '\\mathrm{Ag^+} + \\mathrm{Br^-} = \\mathrm{AgBr}\\downarrow (淡黄色沉淀)',
    ],
    warningTip:
      '高考避坑红线：未酸化直接加 AgNO₃ 产生棕黑色 Ag₂O 沉淀是常见丢分点！切记必须用“稀硝酸”，不能用盐酸酸化！',
    examPoint: '卤代烃水解检验链：NaOH 水解 → 稀 HNO₃ 酸化 → 加 AgNO₃',
    relatedKnowledgeIds: ['halogenated-hydrocarbon', 'chlorine'],
    sceneType: 'haloalkane-test',
    maxTime: 9,
    stages: [
      { label: '1. 水解含碱', time: 0, hint: '1-溴丁烷与 NaOH 共热后含大量过量 OH⁻' },
      { label: '2. 对照酸化', time: 3, hint: '左管直接加 AgNO₃；右管先加稀 HNO₃ 中和 OH⁻' },
      { label: '3. 沉淀对照', time: 6, hint: '左管生成棕黑 Ag₂O 干扰；右管现淡黄 AgBr↓' },
    ],
  },
  {
    id: 'card-30',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '淀粉/蔗糖酸催化水解检验葡萄糖前必须调碱',
    question: '淀粉或蔗糖在稀硫酸催化下加热水解后，直接向水解液中加入新制 Cu(OH)₂ 悬浊液并加热，能否观察到砖红色沉淀？',
    optionA: '不能，因为未加 NaOH 中和稀硫酸，酸性条件会溶解新制 Cu(OH)₂（或破坏银氨溶液）',
    optionB: '能，稀硫酸不影响新制 Cu(OH)₂ 与醛基的反应',
    correctOption: 'A',
    explanation:
      '检验还原糖（葡萄糖）的银镜反应或新制 Cu(OH)₂ 悬浊液反应必须在碱性条件下进行！由于糖类水解使用稀硫酸作催化剂，检验前必须先加入足量 NaOH 溶液中和稀硫酸并调至溶液呈碱性。',
    chemicalEquations: [
      '\\mathrm{C_{12}H_{22}O_{11}}(\\text{蔗糖}) + \\mathrm{H_2O} \\xrightarrow{\\text{稀}\\mathrm{H_2SO_4},\\ \\Delta} \\mathrm{C_6H_{12}O_6}(\\text{葡萄糖}) + \\mathrm{C_6H_{12}O_6}(\\text{果糖})',
      '\\mathrm{H^+} + \\mathrm{OH^-} = \\mathrm{H_2O} (检验前先加 NaOH 调至碱性)',
    ],
    warningTip:
      '高考避坑红线：对比记忆“卤代烃水解加稀 HNO₃ 调酸” vs “糖类水解加 NaOH 调碱”！两者酸碱方向恰好相反。',
    examPoint: '糖类水解产物检验前的酸碱调节与两类水解检验条件对比',
    relatedKnowledgeIds: ['biomacromolecule', 'aldehyde'],
    sceneType: 'sugar-hydrolysis-test',
    maxTime: 9,
    stages: [
      { label: '1. 酸催化水解', time: 0, hint: '淀粉/蔗糖在稀 H₂SO₄ 中加热水解，溶液呈酸性' },
      { label: '2. 调碱对照', time: 3, hint: '左管未调碱直接加 Cu(OH)₂ 溶解；右管先加 NaOH 调碱' },
      { label: '3. 加热显色', time: 6, hint: '左管呈蓝色溶液失败；右管产生砖红色 Cu₂O↓' },
    ],
  },
  {
    id: 'card-12',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '乙醇消去反应 (170℃) 与分子间脱水 (140℃) 温度控制',
    question: '实验室制备乙烯时，温度计水银球的位置以及温度控制的核心要点是什么？',
    optionA: '水银球必须插入反应液液面以下；迅速升温至 170℃，防止 140℃ 生成乙醚副产物',
    optionB: '水银球放在蒸馏烧瓶支管口处；缓慢升温至 140℃',
    correctOption: 'A',
    explanation:
      '乙醇在浓硫酸催化下，140℃ 发生分子间脱水生成乙醚；170℃ 发生分子内消去脱水生成乙烯。测定反应混合液温度，水银球必须浸入液面以下，且要迅速升温至 170℃ 减少副反应。',
    chemicalEquations: [
      '\\mathrm{CH_3CH_2OH} \\xrightarrow{\\text{浓}\\mathrm{H_2SO_4},\\ 170^\\circ\\mathrm{C}} \\mathrm{CH_2=CH_2}\\uparrow + \\mathrm{H_2O} (分子内消去)',
      '2\\mathrm{CH_3CH_2OH} \\xrightarrow{\\text{浓}\\mathrm{H_2SO_4},\\ 140^\\circ\\mathrm{C}} \\mathrm{CH_3CH_2OCH_2CH_3} + \\mathrm{H_2O} (分子间脱水)',
    ],
    warningTip:
      '高考避坑红线：温度计水银球测反应液温度（浸入液体中）vs 测馏分沸点（位于蒸馏烧瓶支管口下沿）必须严格区分！',
    examPoint: '有机反应温度控制对产物选择性的影响及温度计水银球位置',
    relatedKnowledgeIds: ['ethanol', 'ethylene'],
    sceneType: 'ethanol-temp-control',
    maxTime: 9,
    stages: [
      { label: '1. 装置与温度计', time: 0, hint: '温度计水银球插入乙醇/浓硫酸混合液液面以下' },
      { label: '2. 140℃ 副反应', time: 3, hint: '若停留在 140℃ 会发生分子间脱水生成乙醚' },
      { label: '3. 170℃ 主反应', time: 6, hint: '迅速升温至 170℃，分子内消去生成乙烯气体↑' },
    ],
  },
  {
    id: 'card-13',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '乙醇催化氧化条件与叔醇 (无 α-H) 无法氧化',
    question: '伯醇、仲醇、叔醇在铜催化加热条件下，氧化反应规律是？',
    optionA: '所有醇类均能被催化氧化为羧酸',
    optionB: '伯醇催化氧化为醛，仲醇催化氧化为酮，叔醇因连接羟基的碳上无氢 (无 α-H) 不能催化氧化',
    correctOption: 'B',
    explanation:
      '醇的催化氧化断键机理是：脱去羟基上的氢原子和羟基所在碳原子 (α-C) 上的氢原子形成 C=O 双键。叔醇的 α-C 上没有氢原子，因此不能发生催化氧化。',
    chemicalEquations: [
      '2\\mathrm{R\\text{-}CH_2OH} + \\mathrm{O_2} \\xrightarrow{\\mathrm{Cu},\\ \\Delta} 2\\mathrm{R\\text{-}CHO} + 2\\mathrm{H_2O} (伯醇氧化为醛)',
      '\\mathrm{R_3C\\text{-}OH} + \\mathrm{O_2} \\xrightarrow{\\mathrm{Cu},\\ \\Delta} \\text{不反应} (叔醇连接羟基的碳上无氢)',
    ],
    warningTip:
      '高考避坑红线：断键机理是脱去“O-H”键与“α-C-H”键！同理，醇消去反应要求邻位碳上有氢 (β-H)。',
    examPoint: '醇催化氧化的微观断键模型及叔醇不发生催化氧化的判断',
    relatedKnowledgeIds: ['ethanol', 'aldehyde'],
    sceneType: 'alcohol-catalytic-ox',
    maxTime: 9,
    stages: [
      { label: '1. 对比结构', time: 0, hint: '对比伯醇（有 α-H）与叔醇（无 α-H）分子结构' },
      { label: '2. 断键位置', time: 3, hint: 'Cu 催化加热时，伯醇脱去 O-H 与 α-C-H 形成双键' },
      { label: '3. 反应结果', time: 6, hint: '伯醇生成醛，叔醇无 α-H 无法形成 C=O 而不反应' },
    ],
  },
  {
    id: 'card-14',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '苯与甲苯对酸性 KMnO₄ 溶液反应与侧链活化',
    question: '苯不能使酸性高锰酸钾溶液褪色，而甲苯能使其褪色生成苯甲酸，这体现了什么结构影响？',
    optionA: '苯环对侧链甲基产生影响，使甲基变得活泼易被氧化',
    optionB: '甲基对苯环产生影响，使苯环容易开环氧化',
    correctOption: 'A',
    explanation:
      '烷烃通常不与酸性高锰酸钾反应，苯也不与酸性高锰酸钾反应；但当甲基连接在苯环上时，苯环对侧链甲基产生影响，使侧链碳氢键更易被强氧化剂氧化为羧基 (-COOH)。注意：直接与苯环相连的碳上必须有氢才能被氧化！',
    chemicalEquations: [
      '5\\mathrm{C_6H_5CH_3} + 6\\mathrm{MnO_4^-} + 18\\mathrm{H^+} \\rightarrow 5\\mathrm{C_6H_5COOH} + 6\\mathrm{Mn}^{2+} + 14\\mathrm{H_2O} (苯环影响侧链被氧化)',
    ],
    warningTip:
      '高考避坑红线：芳香烃基团相互影响包括两面：苯环影响侧链（使侧链易氧化）；侧链影响苯环（使苯环邻对位氢更易被硝化/溴代）。',
    examPoint: '有机物分子中基团间相互影响的双向性及 α-H 氧化条件',
    relatedKnowledgeIds: ['benzene', 'carboxylic-acid-ester'],
    sceneType: 'benzene-toluene-kmno4',
    maxTime: 9,
    stages: [
      { label: '1. 滴加 KMnO₄', time: 0, hint: '分别向苯与甲苯试管中滴入紫红色酸性 KMnO₄' },
      { label: '2. 振荡对比', time: 3, hint: '苯管分层不褪色；甲苯管侧链受苯环影响发生氧化' },
      { label: '3. 现象定格', time: 6, hint: '甲苯管紫红色褪去生成苯甲酸，苯管仍保持紫红' },
    ],
  },
  {
    id: 'card-31',
    category: 'organic-experiment',
    categoryLabel: '有机机理与实验',
    title: '乙酸乙酯制备中饱和 Na₂CO₃ 溶液作用与防倒吸',
    question: '实验室制备乙酸乙酯时，收集装置中饱和 Na₂CO₃ 溶液的作用及导气管位置要求是？',
    optionA: '中和乙酸、溶解乙醇、降低乙酸乙酯溶解度；导气管口应置于液面上方防倒吸',
    optionB: '用 NaOH 溶液代替更好；导气管必须深插入液面以下以充分吸收',
    correctOption: 'A',
    explanation:
      '饱和 Na₂CO₃ 溶液有三大核心作用：① 与挥发出的乙酸反应（中和乙酸，消除香味干扰）；② 溶解挥发出的乙醇；③ 降低乙酸乙酯在水中的溶解度，便于分层。导气管不能伸入液面以下，防止乙醇/乙酸溶解引起倒吸！也不能用 NaOH 替代，否则会导致乙酸乙酯碱性水解。',
    chemicalEquations: [
      '\\mathrm{CH_3COOH} + \\mathrm{CH_3CH_2OH} \\xrightleftharpoons{\\text{浓}\\mathrm{H_2SO_4},\\ \\Delta} \\mathrm{CH_3COOCH_2CH_3} + \\mathrm{H_2O} (酯化反应可逆)',
    ],
    warningTip:
      '高考避坑红线：饱和 Na₂CO₃ 溶液三作用缺一不可；严禁改用 NaOH（会使酯水解）且导管口严禁插入液面以下！',
    examPoint: '乙酸乙酯制备的试剂选择、分离提纯与防倒吸装置细节',
    relatedKnowledgeIds: ['carboxylic-acid-ester', 'ethanol'],
    sceneType: 'ester-prep-trap',
    maxTime: 9,
    stages: [
      { label: '1. 加热酯化', time: 0, hint: '反应管加热蒸出乙酸乙酯、乙酸与乙醇混合蒸气' },
      { label: '2. 液面之上', time: 3, hint: '导管口置于饱和 Na₂CO₃ 液面上方，安全防倒吸' },
      { label: '3. 分层提纯', time: 6, hint: '中和乙酸、溶解乙醇，上层析出无色油状乙酸乙酯' },
    ],
  },
]
