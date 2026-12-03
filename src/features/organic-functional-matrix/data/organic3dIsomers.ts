import { ATOM_COLORS } from '@/theme'
import {
  type Organic3DMolecule,
  createMultiBonds,
  createBenzeneRing,
  createMethylGroup,
  createMethyleneGroup,
} from './organic3dTypes'

export const ISOMER_3D_MOLECULES: Record<string, Organic3DMolecule> = {
  // 1-B. 顺-2-丁烯 (Cis-2-butene)
  'alkene-cis-2-butene': {
    id: 'alkene-cis-2-butene',
    name: '顺-2-丁烯 (Cis-2-butene)',
    formula: 'cis-CH₃CH=CHCH₃',
    categoryName: '顺反异构体 / 极性构型',
    relatedGroupId: 'alkene-c=c',
    description: '两个甲基 (-CH₃) 处于双键平面的同侧。由于空间位阻使分子产生偶极矩，沸点 (3.7℃) 高于反式 (0.9℃)。',
    spatialContrastNote:
      '【顺反构型关键】：两个甲基同在上方（同侧），使得电荷分布不对称，极性较大。',
    variants: [
      { id: 'alkene-c=c', label: '基准：乙烯', formula: 'CH₂=CH₂', differenceHint: '无取代基', targetMoleculeId: 'alkene-c=c' },
      { id: 'alkene-cis-2-butene', label: '顺-2-丁烯 (Cis)', formula: '顺-CH₃CH=CHCH₃', differenceHint: '甲基同侧 (极性分子)', targetMoleculeId: 'alkene-cis-2-butene' },
      { id: 'alkene-trans-2-butene', label: '反-2-丁烯 (Trans)', formula: '反-CH₃CH=CHCH₃', differenceHint: '甲基异侧 (对称非极性)', targetMoleculeId: 'alkene-trans-2-butene' },
    ],
    geometryFeatures: {
      hybridization: '双键碳为 sp² 平面，甲基碳为 sp³ 四面体',
      coplanarInfo: 'C-C=C-C 4 个碳原子与 2 个双键氢原子严格共平面 (6原子共面)',
      reactionSite: 'C=C 双键加成 (耗 1 Br₂ / 1 H₂)',
    },
    keyPoints: [
      '高考高频顺反异构：存在顺反异构的前提是双键两端每个碳连接两个不同的原子/基团',
      '顺式构型两甲基同侧，极性大，沸点高于反式',
    ],
    atoms: [
      { id: 'c2', symbol: 'C', elementName: '双键碳 (sp²)', position: [-0.67, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp²', isFunctionalGroup: true },
      { id: 'c3', symbol: 'C', elementName: '双键碳 (sp²)', position: [0.67, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp²', isFunctionalGroup: true },
      { id: 'c1', symbol: 'C', elementName: '顺式甲基碳 (sp³)', position: [-1.6, 1.1, 0], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'c4', symbol: 'C', elementName: '顺式甲基碳 (sp³)', position: [1.6, 1.1, 0], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'h2', symbol: 'H', elementName: '氢 (下侧)', position: [-0.9, -1.0, 0], color: ATOM_COLORS.H, radius: 0.22 },
      { id: 'h3', symbol: 'H', elementName: '氢 (下侧)', position: [0.9, -1.0, 0], color: ATOM_COLORS.H, radius: 0.22 },
      ...createMethylGroup([-1.6, 1.1, 0], [-1.0, 1.1, 0], 'cis-me1').atoms,
      ...createMethylGroup([1.6, 1.1, 0], [1.0, 1.1, 0], 'cis-me2').atoms,
    ],
    bonds: [
      ...createMultiBonds([-0.67, 0, 0], [0.67, 0, 0], 2, 'cis-c=c'),
      { id: 'c2-c1', start: [-0.67, 0, 0], end: [-1.6, 1.1, 0], order: 1 },
      { id: 'c3-c4', start: [0.67, 0, 0], end: [1.6, 1.1, 0], order: 1 },
      { id: 'c2-h2', start: [-0.67, 0, 0], end: [-0.9, -1.0, 0], order: 1 },
      { id: 'c3-h3', start: [0.67, 0, 0], end: [0.9, -1.0, 0], order: 1 },
      ...createMethylGroup([-1.6, 1.1, 0], [-1.0, 1.1, 0], 'cis-me1').bonds,
      ...createMethylGroup([1.6, 1.1, 0], [1.0, 1.1, 0], 'cis-me2').bonds,
    ],
  },

  // 1-C. 反-2-丁烯 (Trans-2-butene)
  'alkene-trans-2-butene': {
    id: 'alkene-trans-2-butene',
    name: '反-2-丁烯 (Trans-2-butene)',
    formula: 'trans-CH₃CH=CHCH₃',
    categoryName: '顺反异构体 / 对称构型',
    relatedGroupId: 'alkene-c=c',
    description: '两个甲基 (-CH₃) 处于双键平面的异侧。分子呈中心对称，偶极矩为 0，晶体堆积紧密，熔点 (-105.5℃) 高于顺式 (-138.9℃)。',
    spatialContrastNote:
      '【反式构型空间关键】：左上一个甲基，右下一个甲基（异侧对角），空间对称性极高，反式极性相互抵消。',
    variants: [
      { id: 'alkene-c=c', label: '基准：乙烯', formula: 'CH₂=CH₂', differenceHint: '无取代基', targetMoleculeId: 'alkene-c=c' },
      { id: 'alkene-cis-2-butene', label: '顺-2-丁烯 (Cis)', formula: '顺-CH₃CH=CHCH₃', differenceHint: '甲基同侧', targetMoleculeId: 'alkene-cis-2-butene' },
      { id: 'alkene-trans-2-butene', label: '反-2-丁烯 (Trans)', formula: '反-CH₃CH=CHCH₃', differenceHint: '甲基异侧 (对称非极性)', targetMoleculeId: 'alkene-trans-2-butene' },
    ],
    geometryFeatures: {
      hybridization: '双键碳为 sp² 平面，甲基碳为 sp³ 四面体',
      coplanarInfo: 'C-C=C-C 4 个碳原子与 2 个氢严格共面 (反式中心对称)',
      reactionSite: 'C=C 双键加成 (耗 1 Br₂ / 1 H₂)',
    },
    keyPoints: [
      '反式构型中心对称，极性为零，分子晶体堆积更紧密，熔点高于顺式',
      '与顺-2-丁烯互为顺反立体异构体',
    ],
    atoms: [
      { id: 'c2', symbol: 'C', elementName: '双键碳 (sp²)', position: [-0.67, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp²', isFunctionalGroup: true },
      { id: 'c3', symbol: 'C', elementName: '双键碳 (sp²)', position: [0.67, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp²', isFunctionalGroup: true },
      { id: 'c1', symbol: 'C', elementName: '反式甲基碳 (左上)', position: [-1.6, 1.1, 0], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'c4', symbol: 'C', elementName: '反式甲基碳 (右下)', position: [1.6, -1.1, 0], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'h2', symbol: 'H', elementName: '氢 (左下)', position: [-0.9, -1.0, 0], color: ATOM_COLORS.H, radius: 0.22 },
      { id: 'h3', symbol: 'H', elementName: '氢 (右上)', position: [0.9, 1.0, 0], color: ATOM_COLORS.H, radius: 0.22 },
      ...createMethylGroup([-1.6, 1.1, 0], [-1.0, 1.1, 0], 'trans-me1').atoms,
      ...createMethylGroup([1.6, -1.1, 0], [1.0, -1.1, 0], 'trans-me2').atoms,
    ],
    bonds: [
      ...createMultiBonds([-0.67, 0, 0], [0.67, 0, 0], 2, 'trans-c=c'),
      { id: 'c2-c1', start: [-0.67, 0, 0], end: [-1.6, 1.1, 0], order: 1 },
      { id: 'c3-c4', start: [0.67, 0, 0], end: [1.6, -1.1, 0], order: 1 },
      { id: 'c2-h2', start: [-0.67, 0, 0], end: [-0.9, -1.0, 0], order: 1 },
      { id: 'c3-h3', start: [0.67, 0, 0], end: [0.9, 1.0, 0], order: 1 },
      ...createMethylGroup([-1.6, 1.1, 0], [-1.0, 1.1, 0], 'trans-me1').bonds,
      ...createMethylGroup([1.6, -1.1, 0], [1.0, -1.1, 0], 'trans-me2').bonds,
    ],
  },

  // 4-B. 苯甲醇 (芳香醇 vs 酚羟基对比分子)
  'benzyl-alcohol': {
    id: 'benzyl-alcohol',
    name: '苯甲醇 (C₆H₅-CH₂OH)',
    formula: 'C₆H₅-CH₂OH',
    categoryName: '芳香醇 / 醇羟基辨析',
    relatedGroupId: 'alcohol-oh',
    description: '羟基连接在饱和 sp³ 杂化的苄位碳原子 (-CH₂-) 上，而非苯环 sp² 碳。中间隔着 -CH₂- 使羟基不受苯环直接影响，因此表现为典型的醇类中性特征，绝不与 NaOH 反应！',
    spatialContrastNote:
      '【醇 vs 酚本质辨析】：注意观察 -OH 与苯环之间插入的 -CH₂- (sp³ 杂化四面体构型)，正是这个亚甲基使羟基不受苯环直接影响，失去酚酸性！',
    variants: [
      { id: 'phenol-oh', label: '苯酚 (酚类基准)', formula: 'C₆H₅-OH', differenceHint: '-OH 直连苯环 (弱酸性)', targetMoleculeId: 'phenol-oh' },
      { id: 'benzyl-alcohol', label: '苯甲醇 (芳香醇)', formula: 'C₆H₅-CH₂OH', differenceHint: '-OH 连 sp³ 碳 (中性醇)', targetMoleculeId: 'benzyl-alcohol' },
    ],
    geometryFeatures: {
      hybridization: '苯环碳为 sp²，苄位碳为 sp³ 四面体，氧为 sp³',
      coplanarInfo: '苯环 6 碳共面，-CH₂OH 中的原子发生立体旋转偏离苯环平面',
      reactionSite: '苄位 -CH₂OH 可催化氧化为苯甲醛 (-CHO) / 苯甲酸 (-COOH)',
    },
    keyPoints: [
      '高考头号易混考点：苯甲醇是醇而非酚，遇 FeCl₃ 绝不显紫色，遇 NaOH 绝不反应！',
      '与金属 Na 反应放 H₂，与羧酸发生酯化反应',
    ],
    atoms: [
      ...createBenzeneRing([-0.6, 0, 0], 1.35, 'benzyl-ring', [0]).atoms,
      { id: 'c_benzyl', symbol: 'C', elementName: '苄位碳 (sp³)', position: [1.6, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp³', isFunctionalGroup: true },
      { id: 'o_benzyl', symbol: 'O', elementName: '醇羟基氧', position: [2.3, 1.1, 0.3], color: ATOM_COLORS.O, radius: 0.32, isFunctionalGroup: true },
      { id: 'h_benzyl_oh', symbol: 'H', elementName: '醇活泼氢', position: [3.1, 0.9, 0.1], color: ATOM_COLORS.H, radius: 0.22, isFunctionalGroup: true },
      ...createMethyleneGroup([1.6, 0, 0], [0.75, 0, 0], [2.3, 1.1, 0.3], 'benzyl-ch2').atoms,
    ],
    bonds: [
      ...createBenzeneRing([-0.6, 0, 0], 1.35, 'benzyl-ring', [0]).bonds,
      { id: 'ring-c_benzyl', start: [0.75, 0, 0], end: [1.6, 0, 0], order: 1 },
      { id: 'c_benzyl-o', start: [1.6, 0, 0], end: [2.3, 1.1, 0.3], order: 1 },
      { id: 'o-h', start: [2.3, 1.1, 0.3], end: [3.1, 0.9, 0.1], order: 1 },
      ...createMethyleneGroup([1.6, 0, 0], [0.75, 0, 0], [2.3, 1.1, 0.3], 'benzyl-ch2').bonds,
    ],
  },

  // 13-A. 乳酸（对映体 I · 原像）
  'lactic-acid-chiral': {
    id: 'lactic-acid-chiral',
    name: '乳酸（对映体 I · 原像，*C 手性分子）',
    formula: 'CH₃-*CH(OH)-COOH',
    categoryName: '手性碳 / 对映立体异构',
    relatedGroupId: 'carboxyl-cooh',
    description: '中央 2 号碳原子连接了 4 个完全不同的基团（-H, -OH, -CH₃, -COOH），为标准【手性碳原子 (*C)】，具有实物与镜像不能重合的对映异构体。',
    spatialContrastNote:
      '【手性碳判别铁律】：只要饱和 sp³ 碳上连接 4 个各不相同的基团，该碳即为手性碳 (*C)。两种对映异构体如左手与右手般呈镜像对称但不能重合！',
    variants: [
      { id: 'lactic-acid-chiral', label: '乳酸（对映体 I · 原像）', formula: 'CH₃*CH(OH)COOH', differenceHint: '原像构型（手性碳 *C）', targetMoleculeId: 'lactic-acid-chiral' },
      { id: 'd-lactic-acid-chiral', label: '乳酸（对映体 II · 镜像）', formula: 'CH₃*CH(OH)COOH', differenceHint: '镜像异构体（无法重合）', targetMoleculeId: 'd-lactic-acid-chiral' },
    ],
    geometryFeatures: {
      hybridization: '手性碳与甲基碳为 sp³ 四面体，羧基碳为 sp² 平面',
      coplanarInfo: '手性碳中心使分子四面体非共面，无对称面/对称中心',
      reactionSite: '羧基中和 (耗 1 NaOH) + 醇羟基置换 (耗 1 Na) + 羟基酸脱水缩聚',
    },
    keyPoints: [
      '高考高频手性碳标记：2号碳连接 -H, -OH, -CH₃, -COOH 4 个不同基团',
      '¹H-NMR 显示 4 组吸收峰，面积比为 1:1:1:3',
      '两分子乳酸加热可脱水生成六元环状交酯，或缩聚生成聚乳酸 (PLA)',
    ],
    relatedKnowledgeNode: {
      id: 'anim-chirality',
      name: '手性分子与立体异构 3D 对比',
      routeHash: '/animation/anim-chirality',
    },
    atoms: [
      { id: 'c_chiral', symbol: 'C', elementName: '手性碳原子 (*C)', position: [0, 0, 0], color: ATOM_COLORS.C, radius: 0.38, hybridization: 'sp³', isChiral: true, isFunctionalGroup: true },
      { id: 'c_cooh', symbol: 'C', elementName: '羧基碳 (sp²)', position: [1.3, 0.4, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp²', isFunctionalGroup: true },
      { id: 'o_carbonyl', symbol: 'O', elementName: '羰基氧', position: [1.8, 1.5, 0], color: ATOM_COLORS.O, radius: 0.33, isFunctionalGroup: true },
      { id: 'o_cooh', symbol: 'O', elementName: '羧羟基氧', position: [2.1, -0.65, 0], color: ATOM_COLORS.O, radius: 0.32, isFunctionalGroup: true },
      { id: 'h_cooh', symbol: 'H', elementName: '羧基氢', position: [2.9, -0.4, 0], color: ATOM_COLORS.H, radius: 0.22, isFunctionalGroup: true },
      { id: 'o_oh', symbol: 'O', elementName: '醇羟基氧', position: [-0.4, 1.25, 0.4], color: ATOM_COLORS.O, radius: 0.33, isFunctionalGroup: true },
      { id: 'h_oh', symbol: 'H', elementName: '醇羟基氢', position: [-0.1, 1.9, -0.1], color: ATOM_COLORS.H, radius: 0.22, isFunctionalGroup: true },
      { id: 'c_me', symbol: 'C', elementName: '甲基碳', position: [-1.2, -0.8, -0.3], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'h_chiral', symbol: 'H', elementName: '手性中心氢', position: [0.2, -0.5, 0.85], color: ATOM_COLORS.H, radius: 0.22 },
      ...createMethylGroup([-1.2, -0.8, -0.3], [-1.2, -0.8, -0.3], 'lac-l-me').atoms,
    ],
    bonds: [
      { id: 'c_chiral-c_cooh', start: [0, 0, 0], end: [1.3, 0.4, 0], order: 1 },
      ...createMultiBonds([1.3, 0.4, 0], [1.8, 1.5, 0], 2, 'lac-cooh-c=o'),
      { id: 'c_cooh-o_cooh', start: [1.3, 0.4, 0], end: [2.1, -0.65, 0], order: 1 },
      { id: 'o_cooh-h_cooh', start: [2.1, -0.65, 0], end: [2.9, -0.4, 0], order: 1 },
      { id: 'c_chiral-o_oh', start: [0, 0, 0], end: [-0.4, 1.25, 0.4], order: 1 },
      { id: 'o_oh-h_oh', start: [-0.4, 1.25, 0.4], end: [-0.1, 1.9, -0.1], order: 1 },
      { id: 'c_chiral-c_me', start: [0, 0, 0], end: [-1.2, -0.8, -0.3], order: 1 },
      { id: 'c_chiral-h_chiral', start: [0, 0, 0], end: [0.2, -0.5, 0.85], order: 1 },
      ...createMethylGroup([-1.2, -0.8, -0.3], [-1.2, -0.8, -0.3], 'lac-l-me').bonds,
    ],
  },

  // 13-B. 乳酸（对映体 II · 镜像）
  'd-lactic-acid-chiral': {
    id: 'd-lactic-acid-chiral',
    name: '乳酸（对映体 II · 镜像，*C 手性分子）',
    formula: 'CH₃-*CH(OH)-COOH',
    categoryName: '手性对映体 / 镜像立体异构',
    relatedGroupId: 'carboxyl-cooh',
    description: '与对映体 I 互为实物与镜像不能重合的对映异构体。两者在熔点、沸点等常规物理性质与一般化学反应中基本相同，但在手性环境中表现不同。',
    spatialContrastNote:
      '【镜像对称观察】：与原像构型相比，手性中心碳上的 -OH 与 -H 空间朝向发生镜像反转，无法通过空间平移或旋转重合！',
    variants: [
      { id: 'lactic-acid-chiral', label: '乳酸（对映体 I · 原像）', formula: 'CH₃*CH(OH)COOH', differenceHint: '原像构型（手性碳 *C）', targetMoleculeId: 'lactic-acid-chiral' },
      { id: 'd-lactic-acid-chiral', label: '乳酸（对映体 II · 镜像）', formula: 'CH₃*CH(OH)COOH', differenceHint: '镜像异构体（无法重合）', targetMoleculeId: 'd-lactic-acid-chiral' },
    ],
    geometryFeatures: {
      hybridization: '手性碳与甲基碳为 sp³，羧基碳为 sp²',
      coplanarInfo: '手性中心不存在对称面与对称中心',
      reactionSite: '手性碳中心 (*C) 构成镜像对映异构',
    },
    keyPoints: [
      '对映异构体熔点、沸点、密度等常规物理性质相同，互为实物与镜像且不能重合',
      '判断手性碳 (*C)：饱和碳连接 4 个不同的原子或基团',
    ],
    relatedKnowledgeNode: {
      id: 'anim-chirality',
      name: '手性分子与立体异构 3D 对比',
      routeHash: '/animation/anim-chirality',
    },
    atoms: [
      { id: 'c_chiral', symbol: 'C', elementName: '手性碳 (*C)', position: [0, 0, 0], color: ATOM_COLORS.C, radius: 0.38, hybridization: 'sp³', isChiral: true, isFunctionalGroup: true },
      { id: 'c_cooh', symbol: 'C', elementName: '羧基碳', position: [1.3, 0.4, 0], color: ATOM_COLORS.C, radius: 0.35, isFunctionalGroup: true },
      { id: 'o_cooh1', symbol: 'O', elementName: '羰基氧', position: [1.8, 1.5, 0], color: ATOM_COLORS.O, radius: 0.33, isFunctionalGroup: true },
      { id: 'o_cooh2', symbol: 'O', elementName: '羧羟基氧', position: [2.1, -0.65, 0], color: ATOM_COLORS.O, radius: 0.32, isFunctionalGroup: true },
      { id: 'h_cooh', symbol: 'H', elementName: '羧基活泼氢', position: [2.9, -0.4, 0], color: ATOM_COLORS.H, radius: 0.22, isFunctionalGroup: true },
      { id: 'o_oh', symbol: 'O', elementName: '醇羟基氧', position: [-0.4, 1.25, -0.4], color: ATOM_COLORS.O, radius: 0.32, isFunctionalGroup: true },
      { id: 'h_oh', symbol: 'H', elementName: '醇羟基氢', position: [-0.1, 1.9, 0.1], color: ATOM_COLORS.H, radius: 0.22, isFunctionalGroup: true },
      { id: 'c_me', symbol: 'C', elementName: '甲基碳', position: [-1.2, -0.8, 0.3], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'h_chiral', symbol: 'H', elementName: '手性中心氢', position: [0.2, -0.5, -0.85], color: ATOM_COLORS.H, radius: 0.22 },
      ...createMethylGroup([-1.2, -0.8, 0.3], [-1.2, -0.8, 0.3], 'lac-d-me').atoms,
    ],
    bonds: [
      { id: 'c_chiral-c_cooh', start: [0, 0, 0], end: [1.3, 0.4, 0], order: 1 },
      ...createMultiBonds([1.3, 0.4, 0], [1.8, 1.5, 0], 2, 'd-lac-cooh-c=o'),
      { id: 'c_cooh-o_cooh', start: [1.3, 0.4, 0], end: [2.1, -0.65, 0], order: 1 },
      { id: 'o_cooh-h_cooh', start: [2.1, -0.65, 0], end: [2.9, -0.4, 0], order: 1 },
      { id: 'c_chiral-o_oh', start: [0, 0, 0], end: [-0.4, 1.25, -0.4], order: 1 },
      { id: 'o_oh-h_oh', start: [-0.4, 1.25, -0.4], end: [-0.1, 1.9, 0.1], order: 1 },
      { id: 'c_chiral-c_me', start: [0, 0, 0], end: [-1.2, -0.8, 0.3], order: 1 },
      { id: 'c_chiral-h_chiral', start: [0, 0, 0], end: [0.2, -0.5, -0.85], order: 1 },
      ...createMethylGroup([-1.2, -0.8, 0.3], [-1.2, -0.8, 0.3], 'lac-d-me').bonds,
    ],
  },

  // 14. 2-氯丁烷 (手性卤代烃)
  '2-chlorobutane-chiral': {
    id: '2-chlorobutane-chiral',
    name: '2-氯丁烷 (CH₃-*CH(Cl)-CH₂CH₃)',
    formula: 'CH₃-*CH(Cl)-CH₂CH₃',
    categoryName: '手性卤代烃 / 消去与水解',
    relatedGroupId: 'halo-alkane-x',
    description: '2 号碳连接 -H, -Cl, -CH₃, -CH₂CH₃ 4 个不同基团，具有手性。在 NaOH 醇溶液加热下消去主要生成 2-丁烯（顺/反异构体）。',
    geometryFeatures: {
      hybridization: '4 个碳原子均为 sp³ 杂化',
      coplanarInfo: '最多 3 个碳原子在同一平面上',
      reactionSite: '手性 C-Cl 键水解生成手性 2-丁醇；消去生成 2-丁烯 (失去手性)',
    },
    keyPoints: [
      '高考手性消失考点：2-氯丁烷发生消去反应生成 2-丁烯后，手性碳消失！',
      '水解生成 2-丁醇（保持手性碳）',
    ],
    atoms: [
      { id: 'c_chiral', symbol: 'C', elementName: '手性碳 (*C)', position: [0, 0, 0], color: ATOM_COLORS.C, radius: 0.38, hybridization: 'sp³', isChiral: true, isFunctionalGroup: true },
      { id: 'c1', symbol: 'C', elementName: '1号甲基碳', position: [-1.3, -0.5, 0], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'cl', symbol: 'Cl', elementName: '氯原子', position: [0.2, 1.5, 0.2], color: ATOM_COLORS.Cl, radius: 0.42, isFunctionalGroup: true },
      { id: 'c3', symbol: 'C', elementName: '3号亚甲基碳', position: [1.1, -0.7, 0.4], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp³' },
      { id: 'c4', symbol: 'C', elementName: '4号甲基碳', position: [2.3, 0.1, -0.1], color: ATOM_COLORS.C, radius: 0.34, hybridization: 'sp³' },
      { id: 'h_chiral', symbol: 'H', elementName: '手性氢', position: [-0.1, 0.2, -1.0], color: ATOM_COLORS.H, radius: 0.22 },
      ...createMethylGroup([-1.3, -0.5, 0], [-1.3, -0.5, 0], 'cb-me1').atoms,
      ...createMethyleneGroup([1.1, -0.7, 0.4], [0, 0, 0], [2.3, 0.1, -0.1], 'cb-ch2').atoms,
      ...createMethylGroup([2.3, 0.1, -0.1], [1.2, 0.8, -0.5], 'cb-me4').atoms,
    ],
    bonds: [
      { id: 'c_chiral-c1', start: [0, 0, 0], end: [-1.3, -0.5, 0], order: 1 },
      { id: 'c_chiral-cl', start: [0, 0, 0], end: [0.2, 1.5, 0.2], order: 1 },
      { id: 'c_chiral-c3', start: [0, 0, 0], end: [1.1, -0.7, 0.4], order: 1 },
      { id: 'c3-c4', start: [1.1, -0.7, 0.4], end: [2.3, 0.1, -0.1], order: 1 },
      { id: 'c_chiral-h_chiral', start: [0, 0, 0], end: [-0.1, 0.2, -1.0], order: 1 },
      ...createMethylGroup([-1.3, -0.5, 0], [-1.3, -0.5, 0], 'cb-me1').bonds,
      ...createMethyleneGroup([1.1, -0.7, 0.4], [0, 0, 0], [2.3, 0.1, -0.1], 'cb-ch2').bonds,
      ...createMethylGroup([2.3, 0.1, -0.1], [1.2, 0.8, -0.5], 'cb-me4').bonds,
    ],
  },

  // 15. 甲苯 (苯的同系物)
  toluene: {
    id: 'toluene',
    name: '甲苯 (C₆H₅-CH₃)',
    formula: 'C₆H₅-CH₃',
    categoryName: '苯的同系物 / α-H 氧化对比',
    relatedGroupId: 'benzene-ring',
    description: '苯环上的一个氢被甲基取代。甲基碳为 sp³ 四面体构型，其中与苯环直接相连的碳上有 α-H，能被酸性 KMnO₄ 溶液氧化为苯甲酸。',
    spatialContrastNote:
      '【共面与 α-H 考点】：甲苯分子中苯环 12 原子（含甲基碳原子，即取代了原苯环 H 的位置）共平面；甲基上的 3 个 H 中最多有 1 个可旋转进入苯环平面，故最多 13 个原子共面！',
    variants: [
      { id: 'benzene-ring', label: '苯 (C₆H₆)', formula: 'C₆H₆', differenceHint: '12 原子共面，不能使 KMnO₄ 褪色', targetMoleculeId: 'benzene-ring' },
      { id: 'toluene', label: '甲苯 (C₆H₅-CH₃)', formula: 'C₆H₅-CH₃', differenceHint: '含 α-H，使酸性 KMnO₄ 褪色', targetMoleculeId: 'toluene' },
    ],
    geometryFeatures: {
      hybridization: '苯环碳为 sp² 平面，甲基碳为 sp³ 四面体',
      coplanarInfo: '至少 12 个原子共面，最多 13 个原子共平面',
      reactionSite: '甲基 α-H 被酸性 KMnO₄ 氧化；苯环邻对位发生硝化/卤代；催化加氢耗 3 H₂',
    },
    keyPoints: [
      '甲苯使酸性 KMnO₄ 溶液褪色生成苯甲酸，而苯不褪色',
      '1 mol 甲苯最多与 3 mol H₂ 加成生成甲基环己烷',
      '共面原子数：至少 12 个，最多 13 个',
    ],
    relatedKnowledgeNode: {
      id: 'anim-isomerism',
      name: '芳香族同分异构体与等效氢',
      routeHash: '/animation/anim-isomerism',
    },
    atoms: [
      ...createBenzeneRing([0, 0, 0], 1.35, 'tol-ring', [0]).atoms,
      { id: 'c_me', symbol: 'C', elementName: '甲基碳 (sp³)', position: [2.45, 0, 0], color: ATOM_COLORS.C, radius: 0.35, hybridization: 'sp³', isFunctionalGroup: true },
      ...createMethylGroup([2.45, 0, 0], [1.1, 0, 0], 'tol-me').atoms,
    ],
    bonds: [
      ...createBenzeneRing([0, 0, 0], 1.35, 'tol-ring', [0]).bonds,
      { id: 'ring-c_me', start: [1.35, 0, 0], end: [2.45, 0, 0], order: 1 },
      ...createMethylGroup([2.45, 0, 0], [1.1, 0, 0], 'tol-me').bonds,
    ],
  },
}
