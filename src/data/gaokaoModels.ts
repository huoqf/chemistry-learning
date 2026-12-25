export type GaokaoModelCategory = 'master-model' | 'memory-matrix' | 'experiment-chain'

export interface GaokaoModelNode {
  id: string
  category: GaokaoModelCategory
  title: string
  subtitle: string
  description: string
  toolRoute: string // 高考专属工具页面路由 '/gaokao-tool/xxx'
  iconName: 'Zap' | 'FlaskConical' | 'Atom' | 'TestTube' | 'Dna' | 'Grid' | 'Split' | 'Layers' | 'GitCompare' | 'Layers3'
  badgeText: string
  badgeColor: string
  relatedKnowledgeIds: string[]
  examPointSummary: string[]
}

/**
 * 19 大高考专属交互动画工具元数据表
 */
export const gaokaoModels: GaokaoModelNode[] = [
  // ── A. 5 大记忆强化交互工具 (memory-matrix) ──
  {
    id: 'model-valence-matrix',
    category: 'memory-matrix',
    title: '专题一：无机元素价类二维图与转化网',
    subtitle: '元素化合物·价态与物质转化全景',
    description: '构建化合价 (-4 至 +7) 与物质类别二维矩阵，全周期覆盖新高考 40 大无机元素 (主族非金属 14 种、主族金属 14 种、过渡与工业金属 12 种)，锁死核心元素横向同价与纵向变价全转化路径。',
    toolRoute: '/gaokao-tool/model-valence-matrix',
    iconName: 'Grid',
    badgeText: '记忆矩阵',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    relatedKnowledgeIds: ['iron', 'copper', 'sulfur', 'nitrogen', 'chlorine', 'aluminum', 'sodium', 'silicon', 'manganese-chromium', 'redox-equation'],
    examPointSummary: [
      '40 大无机元素价类网格全覆盖，11 大高频核心元素横纵转化路径闭环',
      '横向同价 (复分解/酸碱中和/两性溶解) 与纵向变价 (氧化还原/歧化/归中) 分层探究',
      '特征显色反应与离子检验、歧化与归中反应方程式规范书写',
    ],
  },
  {
    id: 'model-ion-matrix',
    category: 'memory-matrix',
    title: '专题二：离子特征检验与共存互斥矩阵',
    subtitle: '无机定性分析·特征鉴别与隐蔽条件',
    description: '收录高考 40 大核心阴阳离子（15 阳 + 25 阴）特征检验特效试剂、现象与干扰排除，内置多离子共存（含阴-阴酸碱与酸性氧化还原陷阱）智能冲突检测引擎。',
    toolRoute: '/gaokao-tool/model-ion-matrix',
    iconName: 'FlaskConical',
    badgeText: '离子检验',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    relatedKnowledgeIds: ['iron', 'aluminum', 'copper', 'sulfur', 'ion-identification', 'ion-coexistence', 'ionic-equation'],
    examPointSummary: [
      'Fe³⁺/Fe²⁺(含 K₃[Fe(CN)₆])/Cr³⁺/NH₄⁺/SO₄²⁻/Cl⁻/I⁻/SCN⁻/Cr₂O₇²⁻ 特征检验与标准答题句式',
      '沉淀、气体、弱电解质、氧化还原、剧烈双水解及络合 (Fe³⁺+SCN⁻) 共存互斥规则排查',
      '溶液颜色限制、酸性催化氧化 (NO₃⁻/Cr₂O₇²⁻+H⁺) 与两性酸式根阴-阴互斥快速甄别',
    ],
  },
  {
    id: 'model-organic-matrix',
    category: 'memory-matrix',
    title: '专题三：官能团定性鉴别与反应计量矩阵',
    subtitle: '有机推断基础·特征反应与摩尔比例',
    description: '结构化展示 17 类核心官能团与特征结构（含苯环）定性鉴别、糖类/油脂/蛋白质鉴别与实时实验现象动画，提供与 Na、NaOH、NaHCO₃、Br₂、H₂ 反应消耗摩尔比即时计算器与全原子 3D 球棍模型。',
    toolRoute: '/gaokao-tool/model-organic-matrix',
    iconName: 'Dna',
    badgeText: '官能团定量',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    relatedKnowledgeIds: ['carboxylic-acid-ester', 'ethylene', 'organic-synthesis', 'alcohol-phenol', 'aldehyde', 'organic-spectroscopy', 'halogenated-hydrocarbon'],
    examPointSummary: [
      '酚羟基 vs 羧基与 Na/NaOH/NaHCO₃ 反应的定性与定量差异 (阿司匹林母题)',
      '1 mol 酚酯水解消耗 2 mol NaOH 极值陷阱与苯环/碳碳不饱和键加氢耗 H₂ 统计',
      '实时试管定性实验动画（银镜、砖红沉淀、FeCl₃ 显色、溴水萃取/加成、放气）',
      '糖类（蔗糖/淀粉水解中和检验）、蛋白质鉴别与酚醛树脂/共轭二烯烃聚合',
      '碳卤键/酰胺基规范命名、醇与醚官能团异构及碳酸酯基水解规律',
    ],
  },
  {
    id: 'model-reagent-step',
    category: 'memory-matrix',
    title: '专题四：试剂滴加先后竞争与沉淀转化',
    subtitle: '竞争排序、互滴鉴别、两性溶解与 Ksp 沉淀转化',
    description: '全景覆盖新高考 8 大试剂滴加竞争与沉淀转化模型：多元阳离子 (H⁺/Fe³⁺/Al³⁺/NH₄⁺) 五段竞争、Al³⁺/[Al(OH)₄]⁻ 互滴 3:1 与 1:3 镜像、Na₂CO₃/HCl 互滴鉴别、FeI₂/FeBr₂ 氧化还原竞争、AgCl→AgI→Ag₂S 与锅炉除垢逆向转化、Fe(OH)₂ 防氧化及 Fe²⁺ 检验顺序。',
    toolRoute: '/gaokao-tool/model-reagent-step',
    iconName: 'TestTube',
    badgeText: '试剂滴加',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    relatedKnowledgeIds: ['iron', 'aluminum', 'copper', 'precipitation-equilibrium', 'ionic-equation', 'salt-hydrolysis'],
    examPointSummary: [
      '多元离子竞争顺序 (中和 H⁺ → Fe³⁺/Al³⁺ 分步沉淀 → NH₄⁺ 平台 → Al(OH)₃ 溶解) 与 Na₂CO₃/HCl 互滴鉴别',
      'Al³⁺/[Al(OH)₄]⁻ 强弱碱对比 (3:1 vs 1:3) 及氧化还原竞争序列 (I⁻ > Fe²⁺ > Br⁻)',
      '沉淀转化本质 (溶解度大→小及高浓度 CO₃²⁻ 逆向转化 CaSO₄/BaSO₄)、AgI→Ag₂S 计量减半与无游离 Ag⁺ 评价',
      'Fe(OH)₂ 防氧化三要素、Cu²⁺ 铜氨络合平面正方形构型与 Fe²⁺ 检验先 KSCN 后氯水顺序',
    ],
  },
  {
    id: 'model-flash-cards',
    category: 'memory-matrix',
    title: '专题五：高考高频易错辨析与实验规范答题',
    subtitle: '高频陷阱排查·规范答题满分模板',
    description:
      '全景覆盖新高考 36 大高频易错盲点与 11 大实验规范答题模板：包含漂白与氧化还原、钝化与变价金属、平衡移动/盐类蒸干/电化学、物质结构与配合物、有机酸碱调向与温度控制，以及沉淀洗涤、滴定终点、微热/液差法气密性、恒压漏斗、防倒吸、结晶与通气赶气全过程动画。',
    toolRoute: '/gaokao-tool/model-flash-cards',
    iconName: 'GitCompare',
    badgeText: '易错辨析',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    relatedKnowledgeIds: [
      'sulfur',
      'nitrogen',
      'separation-purification',
      'titration',
      'experiment-design',
      'lab-safety',
      'ion-identification',
      'chemical-equilibrium',
      'periodic-law',
      'hydrogen-bond',
      'coordination-bond',
      'biomacromolecule',
    ],
    examPointSummary: [
      '沉淀洗涤、洗净检验、滴定终点、微热/液差气密性、防倒吸、结晶、分液定容、通N₂赶气 11 大标准答题模板',
      'SO₂ vs Cl₂ 漂白与混合氧化还原、钝化与卤素氧化金属价态、Na₂O₂ 歧化、Nₐ 标况非气体陷阱',
      '恒容/恒压充 Ar 平衡移动、盐溶液蒸干灼烧、第一电离能反常、氢键与热稳定性、配合物内外界及有机酸碱调节对照',
    ],
  },

  // ── B. 10 大高考解题母题交互工具 (master-model) ──
  {
    id: 'model-titration-balance',
    category: 'master-model',
    title: '母题一：滴定曲线突跃与离子浓度排序',
    subtitle: '水溶液平衡压轴·三大守恒与粒子排序',
    description: '强碱滴定弱酸 / 强酸滴定弱碱 pH 突跃与三大守恒实时比对，并集成二元弱酸 δ-pH 分布曲线与氢氧化物 pM-pH 沉淀溶解平衡直线图谱。',
    toolRoute: '/gaokao-tool/model-titration-balance',
    iconName: 'Zap',
    badgeText: '水溶液平衡',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    relatedKnowledgeIds: ['titration', 'chemical-conservation', 'ph-calculation', 'salt-hydrolysis', 'ionization-equilibrium', 'water-ionization', 'weak-electrolyte'],
    examPointSummary: [
      '滴定突跃点与指示剂选择、水溶液中三大守恒与离子浓度大小排序',
      '二元弱酸 δ-pH 分布交点求 Ka1/Ka2 与酸式盐 (NaHSO₃/NaHCO₃) 酸碱性判据',
      '沉淀溶解平衡 pM-pH 直线斜率与过饱和沉淀/不饱和区定位',
    ],
  },
  {
    id: 'model-electrochemical-twin',
    category: 'master-model',
    title: '母题二：原电池与电解池双池对比模型',
    subtitle: '电化学核心考点·极性判据、燃料电池、膜迁移与腐蚀防护',
    description: '全覆盖高中化学电化学六大双池模型：经典双池与介质反转/粗铜精炼、全钒液流/铅蓄电池充放电、阳/阴/双极膜(BPM)多室电解、串联电路电子守恒定量与复原、H₂/CH₄ 四介质燃料电池及金属析氢/吸氧腐蚀与双池防护。',
    toolRoute: '/gaokao-tool/model-electrochemical-twin',
    iconName: 'Split',
    badgeText: '双池对比',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    relatedKnowledgeIds: ['primary-cell', 'electrolysis', 'electrochemical-application', 'metal-corrosion'],
    examPointSummary: [
      '原电池/电解池电极判定、介质反转 (Mg-Al-NaOH) 与粗铜电解精炼阳极泥',
      '二次电池 (铅蓄电池/全钒液流) 充放电极性反转及 H₂/CH₄ 燃料电池四介质配平',
      '氯碱阳膜与四室双极膜 (BPM) 迁移、串联电子守恒及金属析氢/吸氧腐蚀与双池防护',
    ],
  },
  {
    id: 'model-crystal-3d-split',
    category: 'master-model',
    title: '母题三：3D 晶胞均摊切割与密度计算',
    subtitle: '物质结构大题·均摊定式与空间几何',
    description: '全覆盖四大晶体与四大晶系 12 大典型晶胞（NaCl/CsCl/CaF₂/ZnS/CaTiO₃/FCC/BCC/金刚石/干冰/TiO₂四方/六方平行六面体/正六棱柱），支持 3D 立体剖切、半透明相切、分数坐标测距及 pm/nm 双单位密度推导。',
    toolRoute: '/gaokao-tool/model-crystal-3d-split',
    iconName: 'Atom',
    badgeText: '晶胞均摊',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    relatedKnowledgeIds: ['unit-cell-calculation', 'crystal-structure', 'ionic-crystal', 'atomic-crystal', 'molecular-crystal', 'metallic-crystal'],
    examPointSummary: [
      '均摊法计算单个晶胞内微粒净个数 N（立方/四方/六方平行六面体/正六棱柱）',
      '晶胞边长与原子半径几何相切、同种/异号离子配位数、空隙填充率与分数坐标测距',
      '晶胞密度公式双单位推导（pm 换算 10⁻³⁰ / nm 换算 10⁻²¹）及 Nₐ 关联求解',
    ],
  },
  {
    id: 'model-reaction-principle-nexus',
    category: 'master-model',
    title: '母题四：反应机理能量图与勒夏特列平衡',
    subtitle: '反应原理综合·方向(ΔG)、速率与限度三维闭环',
    description: '统一在“方向 (ΔG=ΔH-TΔS 四象限) · 速率 (活化能与决速步) · 限度 (勒夏特列/先拐先平/火山曲线/平衡标志/投料比/lnK-lnk/Kp)”三维框架下，全覆盖 6 大典型体系与平行竞争选择性。',
    toolRoute: '/gaokao-tool/model-reaction-principle-nexus',
    iconName: 'FlaskConical',
    badgeText: '反应机理',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    relatedKnowledgeIds: ['le-chatelier', 'rate-theory', 'chemical-equilibrium', 'equilibrium-constant', 'kp-calculation', 'rate-factors'],
    examPointSummary: [
      'ΔG = ΔH - TΔS 自发方向四象限（含全非自发 3O₂⇌2O₃）与临界温度 Tc 推演',
      '活化能 Ea、多步决速步、“先拐先平”α-t 与“实测 vs 平衡”火山型曲线',
      '勒夏特列 v-t/c-t 时间轴动画、lnK & lnk(正)/lnk(逆)-1/T 双线、平衡标志与投料比、Kp 三段式',
    ],
  },
  {
    id: 'model-vsepr-hybrid-3d',
    category: 'master-model',
    title: '母题五：VSEPR 理论与杂化轨道空间构型',
    subtitle: '微观构型预测·价层互斥、电负性与键角畸变',
    description: '3D 渲染 37 种高考高频微粒（33 种教材主线微粒 + 4 种信息题电子域素材），动态演示 sp/sp²/sp³ 杂化轨道与未杂化 p 轨道分布、孤电子对挤压键角形变过程。',
    toolRoute: '/gaokao-tool/model-vsepr-hybrid-3d',
    iconName: 'Atom',
    badgeText: '立体构型',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    relatedKnowledgeIds: ['vsepr', 'hybridization', 'molecular-polarity', 'chemical-bond-theory', 'coordination-bond'],
    examPointSummary: [
      '价层电子对互斥模型 (VSEPR) 推导分子/离子空间构型及阴阳离子电荷修正',
      '中心原子杂化类型 (sp, sp², sp³)、未杂化 p 轨道成 π 键及配位前后杂化/键角变化',
      '键角比较三维度（杂化类型 > 孤电子对数 > 中心/配位电负性）与非对称极性分子陷阱',
    ],
  },
  {
    id: 'model-organic-mechanism',
    category: 'master-model',
    title: '母题六：有机反应机理与键位断裂重组',
    subtitle: '有机推断大题·官能团、断键位置与反应条件矩阵',
    description: '演示 12 大有机断键机理（烯烃与共轭二烯加成、卤代烃消去/取代、醇氧化与170℃/140℃脱水、芳香烃四向控向、酯化¹⁸O与酚酯耗2碱、酚溴代与缩聚、肽键缩合/水解、烯烃氧化断键与HCN增碳、含氮转化与高聚物反推、醛基氧化还原、烷烃取代与炔烃加成），附 19 组条件控向总表。',
    toolRoute: '/gaokao-tool/model-organic-mechanism',
    iconName: 'Dna',
    badgeText: '断键重组',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    relatedKnowledgeIds: ['carboxylic-acid-ester', 'ethylene', 'isomerism', 'ethanol', 'acetic-acid', 'alcohol-phenol', 'aldehyde', 'polymerization', 'chirality'],
    examPointSummary: [
      '官能团 × 反应条件（170℃/140℃、FeBr₃/硝化/光照/KMnO₄、醇/水、1,2/1,4-加成）定向断键规律',
      '醛基氧化/加氢、酚酯耗 2 NaOH、¹⁸O 酯化示踪与烯烃 KMnO₄ 氧化断键反推骨架',
      '加聚物与缩聚物断键反推单体及限定条件同分异构体基团组合法',
    ],
  },
  {
    id: 'model-hess-law',
    category: 'master-model',
    title: '母题七：盖斯定律与微观反应热叠加',
    subtitle: '化学反应能量·盖斯循环、键能反求、热化学规范与多步历程',
    description: '全覆盖化学反应热效应四大考域：二/三方程盖斯叠加与能量循环阶梯、微观键能（含吸热与晶体陷阱/已知ΔH反求键能）、聚集态与同素异形体 ΔH 比较、燃烧热与中和热测定误差及放/吸热双峰历程分步焓变叠加。',
    toolRoute: '/gaokao-tool/model-hess-law',
    iconName: 'Zap',
    badgeText: '盖斯定律',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    relatedKnowledgeIds: ['hess-law', 'enthalpy', 'thermochemical-equation', 'reaction-energy'],
    examPointSummary: [
      '盖斯定律二/三式联立乘倍变号、燃烧热间接求 ΔH 与能量循环闭环',
      '微观键能计算（含吸热反应、P₄/SiO₂/金刚石/石墨键数陷阱与反求未知键能）',
      '带符号比较 ΔH 大小、同素异形体稳定性及燃烧热/中和热测定误差分析',
      '放热/吸热反应历程决速步判定与分步焓变叠加 ΔH₁ + ΔH₂ = ΔH总',
    ],
  },
  {
    id: 'model-element-periodic-property',
    category: 'master-model',
    title: '母题八：元素位-构-性推断与电子排布',
    subtitle: '结构推断压轴·洪特规则、电离能/电负性与成键数推断',
    description: '全覆盖前四周期 1~36 号元素基态/激发态/常见离子电子排布、规范连框轨道表示图、第一电离能反常与电负性对比、多维微粒半径及新高考结构式成键数推断。',
    toolRoute: '/gaokao-tool/model-element-periodic-property',
    iconName: 'Atom',
    badgeText: '位构性推断',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
    relatedKnowledgeIds: ['electron-configuration', 'periodic-law', 'periodic-table', 'atomic-structure'],
    examPointSummary: [
      '前四周期 (1~36 号) 基态/激发态/离子电子排布式、价层排布与连框轨道表示图',
      '第一电离能反常 (Be>B, N>O, Mg>Al, P>S, As>Se) 与电负性单调递增辨析',
      '10e⁻/18e⁻/同元素/同周期微粒半径比较、对角线规则及结构式成键数推断法',
    ],
  },
  {
    id: 'model-avogadro-constant',
    category: 'master-model',
    title: '母题九：阿伏加德罗常数 (N_A) 陷阱破译',
    subtitle: '客观题必得分·状态/微粒/守恒/限度/电子辨析',
    description: '全景覆盖新高考阿伏加德罗常数四大核心考域与五步秒杀排查矩阵：标况与非标况聚集态、单原子稀有气体及最简式混合气守恒，晶体均摊、离子晶体无分子、σ/π 键及配合物，弱电解质/盐类水解/缺体积/溶剂水含氧，浓酸变稀/钝化/可逆反应/多步取代及粗铜电解精炼电子转移。',
    toolRoute: '/gaokao-tool/model-avogadro-constant',
    iconName: 'Grid',
    badgeText: 'N_A 陷阱',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    relatedKnowledgeIds: ['avogadro-constant', 'gas-molar-volume', 'ionization-equilibrium', 'amount-of-substance', 'molar-mass', 'molar-concentration', 'redox-electron-transfer', 'salt-hydrolysis'],
    examPointSummary: [
      '标况非气体 (SO₃/HF/CCl₄/新戊烷)、稀有气体单原子分子 (He/Ne/Ar) 与最简式混合气守恒',
      '晶体均摊键数 (SiO₂/P₄/冰)、离子晶体无分子 (NaCl)、σ/π 键与配合物 [Cu(NH₃)₄]²⁺ 及基团 (-OH) 电子数',
      '缺体积/溶剂水含氧、电离与水解限度 (NH₄⁺/ClO⁻)、浓酸变稀/钝化/可逆反应及粗铜电解精炼电子转移',
    ],
  },
  {
    id: 'model-organic-retrosynthesis',
    category: 'master-model',
    title: '母题十：有机逆合成切断与官能团保护',
    subtitle: '选必三压轴大题·教材主线、骨架增减与保护闭环',
    description: '覆盖 6 大核心合成模型（乙烯合成乙二酸二乙酯、双键加 HCl 保护与消去、酚羟基乙酰化保护与侧链氧化、氰基增碳制丁二酸、羟醛缩合、双烯成环与缩醛护醛），配齐保护基策略与苯环定位顺序速查表及真实结构式动画。',
    toolRoute: '/gaokao-tool/model-organic-retrosynthesis',
    iconName: 'Dna',
    badgeText: '逆合成推断',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    relatedKnowledgeIds: ['organic-synthesis', 'carboxylic-acid-ester', 'halogenated-hydrocarbon', 'aldehyde', 'alcohol-phenol', 'polymerization', 'synthetic-polymer'],
    examPointSummary: [
      '教材主线逆合成切断：酯键拆解与烯烃—卤代烃—醇—醛—酸—酯转化网',
      '官能团保护闭环：双键加 HCl 保护+消去酸化、酚羟基乙酰化护酚+水解酸化、缩醛护醛',
      '碳骨架增减与信息迁移：NaCN 增碳、氧化减碳、羟醛缩合、双烯 [4+2] 成环与苯环定位顺序',
    ],
  },
  {
    id: 'model-structure-property-chain',
    category: 'master-model',
    title: '母题十一：构-性因果链（熔沸点·氢键·配合物·大π键）',
    subtitle: '位构性宏观闭环·晶体性质与分子间作用',
    description: '打通“微观结构 → 宏观性质”核心因果链：涵盖四大晶体、跨晶体特例（石墨/AlCl₃/离子液体）与四族氢化物沸点折线、分子间/内氢键与超分子冠醚识别、配合物内外界/胆矾氢键水/螯合配体，以及【信息题素材】大 π 键与酸性排序。',
    toolRoute: '/gaokao-tool/model-structure-property-chain',
    iconName: 'Layers3',
    badgeText: '构性因果',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
    relatedKnowledgeIds: ['intermolecular-force', 'hydrogen-bond', 'coordination-bond', 'molecular-polarity', 'ionic-crystal', 'atomic-crystal', 'molecular-crystal', 'metallic-crystal'],
    examPointSummary: [
      '四大晶体、跨晶体特例 (石墨/AlCl₃/离子液体)、支链效应与 IVA~VIIA 族氢化物沸点折线',
      '分子间/分子内氢键、沸点 vs 热稳定性辨析及 18-冠-6 超分子分子识别',
      '配合物内外界定量沉淀、胆矾氢键水、CN⁻ C端配位、双齿螯合 (en) 与配位能力对比',
      '【信息题素材】大 π 键 (Π₃⁴/Π₄⁶/Π₆⁶/Π₅⁶/2×Π₃⁴)、吡啶/吡咯碱性及含氧酸/羧酸酸性排序',
    ],
  },

  // ── C. 3 大实验综合流程链交互工具 (experiment-chain) ──
  {
    id: 'model-gas-chain',
    category: 'experiment-chain',
    title: '实验一：气体制备/除杂/收集装置全流程链',
    subtitle: '无机实验大题·气路连接与防倒吸原理',
    description: '组合发生装置、洗气瓶、干燥管、收集集气瓶及尾气吸收装置，演示气体流动、杂质吸收与现象检验。',
    toolRoute: '/gaokao-tool/model-gas-chain',
    iconName: 'Layers',
    badgeText: '气路全流程',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    relatedKnowledgeIds: ['gas-preparation', 'separation-purification', 'lab-instruments', 'experiment-design'],
    examPointSummary: [
      '气体制备完整顺序: 发生 → 净化除杂 → 干燥 → 收集 → 尾气处理',
      '洗气瓶长进短出与干燥管大进小出操作原则',
      '防倒吸装置 (倒置漏斗/安全瓶) 的物理学压强平衡原理',
    ],
  },
  {
    id: 'model-industrial-flow',
    category: 'experiment-chain',
    title: '实验二：无机化工工艺流程与沉淀分离',
    subtitle: '化工流程大题·溶浸氧化与 Ksp 调 pH 沉淀',
    description: '交互式展示浸出、酸溶、氧化 (Fe²⁺ → Fe³⁺)、调 pH 沉淀杂质 (Fe³⁺/Al³⁺) 及结晶提纯工序链。',
    toolRoute: '/gaokao-tool/model-industrial-flow',
    iconName: 'Grid',
    badgeText: '工艺流程',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    relatedKnowledgeIds: ['iron', 'aluminum', 'precipitation-equilibrium', 'manganese-chromium', 'copper', 'recrystallization', 'separation-purification', 'hydrolysis-application'],
    examPointSummary: [
      '调 pH 沉淀分离金属离子的 Ksp 计算与沉淀控制范围',
      '浸出率影响因素 (温度/浓度/粉碎粒度/搅拌)',
      '绿色化学与副产物循环利用的工序节点分析',
    ],
  },
  {
    id: 'model-titration-error-purity',
    category: 'experiment-chain',
    title: '实验三：定量滴定误差分析与产率纯度计算',
    subtitle: '定量实验分析·视线误差与返滴定计算',
    description: '演示滴定管读数视线偏差 (仰视/俯视)、未润洗、气泡未赶尽对测定浓度 c 产生的极值影响及纯度 w% 计算。',
    toolRoute: '/gaokao-tool/model-titration-error-purity',
    iconName: 'FlaskConical',
    badgeText: '滴定误差',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    relatedKnowledgeIds: ['titration', 'quantitative-analysis', 'solution-preparation', 'redox-equation'],
    examPointSummary: [
      '滴定管装液前润洗与读数视角仰视俯视误差几何推导',
      '样品纯度 w% 与质量分数规范计算步骤模版',
      '返滴定法 (Back Titration) 的过量反应代数推导',
    ],
  },
]

export const gaokaoModelIndex: Record<string, GaokaoModelNode> = {}
gaokaoModels.forEach(m => {
  gaokaoModelIndex[m.id] = m
})

export function getGaokaoModel(id: string): GaokaoModelNode | undefined {
  return gaokaoModelIndex[id]
}
