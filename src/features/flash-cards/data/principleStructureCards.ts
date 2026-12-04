import type { FlashCard } from '../types'

export const PRINCIPLE_STRUCTURE_CARDS: FlashCard[] = [
  {
    id: 'card-6',
    category: 'equilibrium-electrochem',
    categoryLabel: '平衡与电化学',
    title: 'NO₂ 与 N₂O₄ 平衡体系压缩体积加压变色探究',
    question: '将盛有 NO₂ 和 N₂O₄ 混合气体的注射器活塞迅速向内推（压缩体积），气体颜色如何变化？',
    optionA: '先变深后变浅，最终颜色仍比压缩前深',
    optionB: '持续变浅，因为平衡向生成无色 N₂O₄ 方向移动',
    correctOption: 'A',
    explanation:
      '压缩瞬间体积缩小，c(NO₂) 增大，颜色瞬间变深；随后平衡向气体分子数减小的正反应方向移动，c(NO₂) 减小，颜色变浅；但根据勒夏特列原理，移动不能抵消改变，新平衡 c(NO₂) 仍大于原平衡，故最终颜色比原平衡深！',
    chemicalEquations: [
      '2\\mathrm{NO_2(g)} \\rightleftharpoons \\mathrm{N_2O_4(g)} \\quad \\Delta H < 0 (加压平衡右移，新平衡浓度仍比原平衡大)',
    ],
    warningTip:
      '高考避坑红线：平衡移动只能“减弱”改变，绝对不能“抵消”或“反转”改变！改变压强绝不改变平衡常数 $K_c$ 或 $K_p$。',
    examPoint: '勒夏特列原理深度定量理解与加压变色动态两段演变',
    relatedKnowledgeIds: ['chemical-equilibrium', 'le-chatelier', 'nitrogen'],
    sceneType: 'no2-compress',
    maxTime: 9,
    stages: [
      { label: '1. 初始平衡', time: 0, hint: '常压平衡态，体系呈红棕色' },
      { label: '2. 压缩瞬间', time: 3, hint: '体积骤减，c(NO₂) 突增，颜色瞬间明显变深' },
      { label: '3. 重建平衡', time: 6, hint: '平衡右移颜色略变浅，但最终仍比初始深' },
    ],
  },
  {
    id: 'card-7',
    category: 'equilibrium-electrochem',
    categoryLabel: '平衡与电化学',
    title: 'FeCl₃ 与 KSCN 平衡体系（加固体 KSCN vs 加 NaOH 溶液）',
    question: '在已达平衡的 Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃ 溶液中，加入少量固体 KSCN，溶液颜色如何变化？',
    optionA: '颜色不变，因为固体不影响溶液中的离子平衡',
    optionB: '红色加深，因为增大了反应物 c(SCN⁻)，平衡正向移动',
    correctOption: 'B',
    explanation:
      'KSCN 易溶于水，加入固体 KSCN 溶于溶液中显著增大 c(SCN⁻)，平衡正向移动，生成更多红色的配合物 Fe(SCN)₃，溶液红色加深。注意 KSCN 不是难溶固体！',
    chemicalEquations: [
      '\\mathrm{Fe}^{3+} + 3\\mathrm{SCN^-} \\rightleftharpoons \\mathrm{Fe(SCN)_3} (生成红色配合物)',
    ],
    warningTip:
      '高考避坑红线：易溶盐固体溶于水会急剧改变离子浓度！加入不溶性纯固体或纯液体（非溶剂）不影响浓度；但向溶液加水（溶剂）会稀释降低各离子浓度，导致 Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃ 平衡逆向移动，溶液红色变浅。',
    examPoint: '配合平衡移动与易溶固体投入、加水稀释对均相离子浓度的影响',
    relatedKnowledgeIds: ['chemical-equilibrium', 'iron'],
    sceneType: 'fe-kscn-equilibrium',
    maxTime: 9,
    stages: [
      { label: '1. 初始平衡', time: 0, hint: 'FeCl₃ 与 KSCN 混合呈浅红色平衡态' },
      { label: '2. 投加试剂', time: 3, hint: '左管加入固体 KSCN，右管加入 NaOH 溶液' },
      { label: '3. 平衡移动', time: 6, hint: '左管正移变为深红色，右管逆移变浅并析出沉淀' },
    ],
  },
  {
    id: 'card-23',
    category: 'equilibrium-electrochem',
    categoryLabel: '平衡与电化学',
    title: '恒温恒容 vs 恒温恒压充入惰性气体 (Ar) 对平衡的影响',
    question: '对于气体分子数减小的反应 $2\\mathrm{SO_2(g) + O_2(g) \\rightleftharpoons 2SO_3(g)}$，分别在恒温恒容与恒温恒压下充入 Ar，平衡如何移动？',
    optionA: '恒温恒容充 Ar 平衡不移动；恒温恒压充 Ar 体积增大，平衡逆向移动',
    optionB: '只要体系总压强增大，平衡就一定向气体分子数减小的正向移动',
    correctOption: 'A',
    explanation:
      '判断压强对平衡的影响必须看“各反应组分的浓度（分压）”是否改变。恒温恒容充 Ar，总压增大但容器体积不变，各物质浓度不变，正逆速率不变，平衡不移动；恒温恒压充 Ar，容器体积增大，各气体分压同比例减小，相当于减压，平衡向气体分子数增多的逆向移动。',
    chemicalEquations: [
      '2\\mathrm{SO_2(g)} + \\mathrm{O_2(g)} \\rightleftharpoons 2\\mathrm{SO_3(g)} (恒压充 Ar 等效于减压，平衡逆移)',
    ],
    warningTip:
      '高考避坑红线：充惰性气体不能只看“总压”，必须看各反应组分浓度是否变化！改变压强同样不改变平衡常数。',
    examPoint: '恒容/恒压条件下惰性气体对反应速率与平衡移动的等效减压分析',
    relatedKnowledgeIds: ['chemical-equilibrium', 'le-chatelier'],
    sceneType: 'inert-gas-equilibrium',
    maxTime: 9,
    stages: [
      { label: '1. 初始平衡', time: 0, hint: '左瓶恒容、右瓶恒压，均处于平衡态' },
      { label: '2. 充入 Ar 气', time: 3, hint: '左瓶体积不变总压升；右瓶活塞上移体积增大' },
      { label: '3. 浓度与移动', time: 6, hint: '左瓶分压不变平衡不动；右瓶等效减压平衡逆移' },
    ],
  },
  {
    id: 'card-24',
    category: 'equilibrium-electrochem',
    categoryLabel: '平衡与电化学',
    title: '盐溶液蒸干灼烧产物辨析 (AlCl₃ vs Al₂(SO₄)₃ vs Na₂SO₃)',
    question: '将 AlCl₃ 溶液、Al₂(SO₄)₃ 溶液和 Na₂SO₃ 溶液分别在空气中蒸干并灼烧，最终得到的固体分别是什么？',
    optionA: '三者均得到各自对应的无水原盐固体',
    optionB: 'AlCl₃ 得 Al₂O₃；Al₂(SO₄)₃ 得原盐 Al₂(SO₄)₃；Na₂SO₃ 被氧化得 Na₂SO₄',
    correctOption: 'B',
    explanation:
      'AlCl₃ 水解生成 Al(OH)₃ 和挥发性 HCl，加热促进 HCl 挥发使水解彻底，灼烧得 Al₂O₃；Al₂(SO₄)₃ 水解生成的 H₂SO₄ 不挥发，蒸干仍得原盐；Na₂SO₃ 还原性强，在空气中加热易被 O₂ 氧化为 Na₂SO₄。',
    chemicalEquations: [
      '\\mathrm{AlCl_3} + 3\\mathrm{H_2O} \\rightleftharpoons \\mathrm{Al(OH)_3} + 3\\mathrm{HCl}\\uparrow (HCl 挥发使水解彻底)',
      '2\\mathrm{Al(OH)_3} \\xrightarrow{\\Delta} \\mathrm{Al_2O_3} + 3\\mathrm{H_2O} (灼烧最终产物)',
      '2\\mathrm{Na_2SO_3} + \\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{Na_2SO_4} (空气中易被氧化)',
    ],
    warningTip:
      '高考避坑红线：蒸干盐溶液先看酸根挥发性（HCl/HNO₃ 易挥发 vs H₂SO₄ 难挥发），再看还原性（SO₃²⁻/Fe²⁺ 易被空气氧化）与热稳定性（NaHCO₃ 受热分解）！',
    examPoint: '盐类水解平衡移动与加热蒸干灼烧产物的综合判断',
    relatedKnowledgeIds: ['salt-hydrolysis', 'hydrolysis-application', 'aluminum'],
    sceneType: 'salt-evaporation',
    maxTime: 9,
    stages: [
      { label: '1. 溶液加热', time: 0, hint: '三只蒸发皿分别盛放 AlCl₃、Al₂(SO₄)₃、Na₂SO₃' },
      { label: '2. 挥发与氧化', time: 3, hint: 'HCl 挥发脱离体系；H₂SO₄ 难挥发；SO₃²⁻ 吸氧' },
      { label: '3. 灼烧定型', time: 6, hint: '最终固体：Al₂O₃、Al₂(SO₄)₃、Na₂SO₄' },
    ],
  },
  {
    id: 'card-25',
    category: 'equilibrium-electrochem',
    categoryLabel: '平衡与电化学',
    title: '原电池/电解池导电本质与活性阳极优先溶解',
    question: '在电化学装置中，关于电子与离子的移动方向以及阳极反应优先权，下列说法正确的是？',
    optionA: '电子从负极沿外电路流向正极，绝不进入电解质溶液；溶液中阳离子移向正极（或阴极）',
    optionB: '电子通过盐桥或电解质溶液形成闭合回路',
    correctOption: 'A',
    explanation:
      '电化学铁律“电子不下水，离子不上岸”：电子只能沿外电路金属导线流动，电解质溶液靠阴、阳离子定向移动导电。若电解池采用活性电极（如 Cu、Fe、Ag 等非惰性电极）作阳极，则阳极金属本身优先失电子溶解，而非溶液中的阴离子放电。',
    chemicalEquations: [
      '\\mathrm{Zn} + \\mathrm{Cu}^{2+} = \\mathrm{Zn}^{2+} + \\mathrm{Cu} (原电池：负极 Zn 失电子，电子经导线流向正极)',
    ],
    warningTip:
      '高考避坑红线：电解题第一眼看阳极材料！活性阳极（除 Pt、Au、石墨外常见金属）先于溶液中所有阴离子失电子；阴离子在阳极从不看活性，只看金属本身。',
    examPoint: '原电池与电解池内/外电路电荷载体及活性阳极放电顺序',
    relatedKnowledgeIds: ['primary-cell', 'electrolysis'],
    sceneType: 'electrochem-circuit',
    maxTime: 9,
    stages: [
      { label: '1. 外电路导通', time: 0, hint: '电子从负极/阳极沿金属导线流向正极/阴极' },
      { label: '2. 内电路迁移', time: 3, hint: '溶液中阴、阳离子定向迁移，电子绝不下水' },
      { label: '3. 电极反应', time: 6, hint: '负极失电子氧化，正极表面阳离子得电子还原' },
    ],
  },
  {
    id: 'card-26',
    category: 'structure-property',
    categoryLabel: '物质结构与性质',
    title: '同周期主族元素第一电离能 (I₁) 反常规律',
    question: '第二周期元素 C、N、O 与第三周期元素 Mg、Al、Si、P、S 的第一电离能大小排序，正确的是？',
    optionA: '同周期从左到右第一电离能严格递增，故 O > N、Al > Mg、S > P',
    optionB: '第 IIA 族全满与第 VA 族半满结构更稳定，存在反常：N > O、Be > B、Mg > Al、P > S',
    correctOption: 'B',
    explanation:
      '第二周期 N (2p³ 半满)、Be (2s² 全满) 以及第三周期 P (3p³ 半满)、Mg (3s² 全满) 轨道处于全充满或半充满稳定状态，失去第一个电子所需能量更高，故第一电离能：N > O > C、Be > B、Mg > Al、P > S。',
    chemicalEquations: [],
    warningTip:
      '高考避坑红线：电负性无第 IIA/VA 反常（O > N），而第一电离能必考 Be > B、N > O、Mg > Al、P > S 四组反常！',
    examPoint: '核外电子排布半满/全满稳定结构与第一电离能周期性反常',
    relatedKnowledgeIds: ['periodic-law', 'electron-configuration'],
    sceneType: 'ionization-energy',
    maxTime: 9,
    stages: [
      { label: '1. 价层排布', time: 0, hint: '展示第二周期 Be~O 的 2s/2p 轨道电子排布' },
      { label: '2. 稳定构型', time: 3, hint: 'Be(2s²全满) 与 N(2p³半满) 呈现对称稳定结构' },
      { label: '3. 折线反常', time: 6, hint: '第一电离能折线出现两处高点：Be > B、N > O' },
    ],
  },
  {
    id: 'card-27',
    category: 'structure-property',
    categoryLabel: '物质结构与性质',
    title: '分子间氢键 vs 分子内氢键及热稳定性决定因素',
    question: '关于氢键对物质性质的影响，下列说法完全符合教材原理的是？',
    optionA: 'H₂O 比 H₂S 热稳定性强，是因为水分子间存在氢键',
    optionB: '分子间氢键使物质熔沸点升高；分子内氢键（如邻羟基苯甲醛）使熔沸点低于对位异构体；热稳定性由共价键键能决定',
    correctOption: 'B',
    explanation:
      '氢键属于分子间作用力（远弱于共价键），影响物质的熔沸点和溶解度，不决定分子的热稳定性！分子的热稳定性取决于分子内共价键的键能（O-H 键能 > S-H 键能）。邻羟基苯甲醛易形成分子内氢键，削弱了分子间作用力，故沸点低于形成分子间氢键的对羟基苯甲醛。',
    chemicalEquations: [],
    warningTip:
      '高考避坑红线：把“热稳定性”归因于“氢键”是高频扣分陷阱！记忆口诀：熔沸点看氢键/范德华力，热稳定性看共价键。',
    examPoint: '分子间氢键与分子内氢键对熔沸点的相反影响及共价键键能区分',
    relatedKnowledgeIds: ['hydrogen-bond', 'intermolecular-force'],
    sceneType: 'hydrogen-bond-compare',
    maxTime: 9,
    stages: [
      { label: '1. 两种氢键', time: 0, hint: '对比邻羟基苯甲醛（分子内）与对羟基苯甲醛（分子间）' },
      { label: '2. 熔沸点差异', time: 3, hint: '分子间氢键拉近分子间联系，沸点显著高于分子内氢键' },
      { label: '3. 稳定性归因', time: 6, hint: '热稳定性取决于分子内共价键键能，与氢键无关' },
    ],
  },
  {
    id: 'card-28',
    category: 'structure-property',
    categoryLabel: '物质结构与性质',
    title: '化学键与晶体类型陷阱：AlCl₃ 与 NH₄Cl 辨析',
    question: '关于 AlCl₃ 和 NH₄Cl 的化学键与晶体类型，下列判断正确的是？',
    optionA: 'AlCl₃ 含金属元素故为离子晶体；NH₄Cl 全由非金属元素组成故为分子晶体',
    optionB: 'AlCl₃ 熔沸点低且易升华，属于共价化合物（分子晶体）；NH₄Cl 由 NH₄⁺ 和 Cl⁻ 构成，属于离子晶体',
    correctOption: 'B',
    explanation:
      'AlCl₃ 中 Al 与 Cl 电负性差值较小，形成极性共价键，固态以二聚分子 Al₂Cl₆ 存在，熔融不导电，属于共价化合物与分子晶体；NH₄Cl 虽然全由非金属元素组成，但含有离子键（NH₄⁺ 与 Cl⁻）和极性共价键/配位键，属于离子化合物与离子晶体。',
    chemicalEquations: [],
    warningTip:
      '高考避坑红线：不要用“是否含金属元素”机械判断离子化合物！特例必背：AlCl₃/BeCl₂ 是共价化合物，铵盐（NH₄Cl、NH₄NO₃）是离子化合物。',
    examPoint: '离子晶体与分子晶体的本质判据（熔融导电性）及典型特例',
    relatedKnowledgeIds: ['ionic-crystal', 'molecular-crystal', 'chemical-bond-theory'],
    sceneType: 'bond-crystal-trap',
    maxTime: 9,
    stages: [
      { label: '1. 晶体结构', time: 0, hint: '左侧展示 Al₂Cl₆ 分子单元，右侧展示 NH₄⁺/Cl⁻ 晶格' },
      {
        label: '2. 熔融对比',
        time: 3,
        hint: 'AlCl₃ 熔融无自由移动离子不导电；NH₄Cl 受热易分解，水溶液中完全电离为 NH₄⁺ 与 Cl⁻',
      },
      { label: '3. 归属结论', time: 6, hint: 'AlCl₃ 为共价化合物(分子晶体)，NH₄Cl 为离子晶体' },
    ],
  },
  {
    id: 'card-29',
    category: 'structure-property',
    categoryLabel: '物质结构与性质',
    title: '配合物内界与外界辨析 ([Co(NH₃)₅Cl]Cl₂ 沉淀计量)',
    question: '将 1 mol 配合物 [Co(NH₃)₅Cl]Cl₂ 溶于水后加入足量 AgNO₃ 溶液，生成 AgCl 沉淀的物质的量是？',
    optionA: '3 mol，因为化学式中一共含有 3 个氯原子',
    optionB: '2 mol，仅外界的 2 个 Cl⁻ 可在水中电离并与 Ag⁺ 沉淀，内界配体 Cl⁻ 不电离',
    correctOption: 'B',
    explanation:
      '配合物由内界 [Co(NH₃)₅Cl]²⁺ 和外界 2 个 Cl⁻ 组成。配位键较强，内界中的 Cl⁻ 作为配体紧连中心离子 Co³⁺，在水中不能自由电离；只有外界的 2 mol Cl⁻ 能电离并与 Ag⁺ 结合生成 2 mol AgCl 沉淀。',
    chemicalEquations: [
      '[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2} = [\\mathrm{Co(NH_3)_5Cl}]^{2+} + 2\\mathrm{Cl^-} (仅外界 Cl⁻ 电离)',
      '\\mathrm{Ag^+} + \\mathrm{Cl^-} = \\mathrm{AgCl}\\downarrow (1 mol 配合物生成 2 mol AgCl)',
    ],
    warningTip:
      '高考避坑红线：数配位数看内界配体总数（5 个 NH₃ + 1 个 Cl⁻ = 6 配位），算沉淀量只看外界可电离离子！',
    examPoint: '配合物内界与外界的电离差异、配位数计算及离子检验定量',
    relatedKnowledgeIds: ['coordination-bond', 'ion-identification'],
    sceneType: 'complex-inner-outer',
    maxTime: 9,
    stages: [
      { label: '1. 配合物结构', time: 0, hint: '区分内界 [Co(NH₃)₅Cl]²⁺ 与外界 2 个 Cl⁻' },
      { label: '2. 溶于水电离', time: 3, hint: '内界整体保持不解离，仅外界 2 个 Cl⁻ 游离入水' },
      { label: '3. 加 AgNO₃', time: 6, hint: '1 mol 配合物定量生成 2 mol 白色 AgCl 沉淀' },
    ],
  },
]
