import type {
  ProtectionGroupItem,
  PolymerizationMatrixItem,
  BiomoleculeTestItem,
} from '../types'

export const PROTECTION_GROUPS: ProtectionGroupItem[] = [
  {
    id: 'phenol-benzyl-protect',
    name: '酚羟基的苄基化保护 (Bn-保护)',
    targetGroup: '酚羟基 (Ar-OH)',
    protectionReagent: '苄溴 (BnBr) + K₂CO₃ 弱碱',
    protectionEquation:
      'Ar-OH + C_6H_5CH_2Br + K_2CO_3 \\xrightarrow{\\Delta} Ar-O-CH_2C_6H_5 + KBr + KHCO_3',
    deprotectionCondition: 'H₂ / Pd-C 催化氢解还原',
    deprotectionEquation: 'Ar-O-CH_2C_6H_5 + H_2 \\xrightarrow{Pd-C} Ar-OH + C_6H_5CH_3',
    examSignificance:
      '防止酚羟基在后续强氧化（如 KMnO₄）或强碱性烷基化条件下发生副反应，合成后温和脱除。【层级】酚羟基保护策略本身属【教材主线】（选必三官能团保护思路）；具体的苄溴烷基化条件与 Pd/C 催化氢解试剂属【信息题素材】，教材未作要求。',
  },
  {
    id: 'amino-acetyl-protect',
    name: '氨基的乙酰化保护 (Ac-保护)',
    targetGroup: '芳香胺基 (Ar-NH₂)',
    protectionReagent: '乙酸酐 (Ac₂O) 或 乙酰氯',
    protectionEquation: 'Ar-NH_2 + (CH_3CO)_2O \\rightarrow Ar-NHCOCH_3 + CH_3COOH',
    deprotectionCondition: 'NaOH 溶液或稀盐酸加热水解',
    deprotectionEquation: 'Ar-NHCOCH_3 + NaOH \\xrightarrow{\\Delta} Ar-NH_2 + CH_3COONa',
    examSignificance:
      '苯胺硝化/卤代核心母题：苯胺直接硝化易被氧化破坏且生成多取代产物，通过乙酰化降低邻对位活化能力，定向对位取代后再水解脱保护。【层级】保护思路属【教材主线】（选必三官能团保护），具体用乙酸酐乙酰化保护苯胺再硝化属新高考高频【信息题素材】。',
  },
  {
    id: 'carbonyl-acetal-protect',
    name: '醛/酮羰基的缩醛/缩酮保护',
    targetGroup: '醛/酮羰基 (>C=O / -CHO)',
    protectionReagent: '乙二醇 (HO-CH₂CH₂-OH) + 干燥酸催化',
    protectionEquation: 'R_2C=O + HO-CH_2CH_2-OH \\xrightarrow{H^+} R_2C(OCH_2CH_2O) + H_2O',
    deprotectionCondition: '稀酸水溶液加热水解 (H₃O⁺ / Δ)',
    deprotectionEquation: 'R_2C(OCH_2CH_2O) + H_2O \\xrightarrow{H^+, \\Delta} R_2C=O + HO-CH_2CH_2-OH',
    examSignificance:
      '防止羰基在 LiAlH₄ 强还原、格氏反应或强碱性烷基化过程中被优先加成破坏。【层级】羰基保护策略本身属【教材主线】（选必三官能团保护）；缩醛/缩酮的具体制备条件与 LiAlH₄、格氏试剂属【信息题素材】，教材未作要求。',
  },
  {
    id: 'carboxyl-ester-protect',
    name: '羧基的甲酯/乙酯化保护',
    targetGroup: '羧基 (-COOH)',
    protectionReagent: '甲醇 (CH₃OH) + 浓硫酸催化加热',
    protectionEquation:
      'R-COOH + CH_3OH \\xrightleftharpoons{\\text{浓}H_2SO_4, \\Delta} R-COOCH_3 + H_2O',
    deprotectionCondition: '稀酸催化水解 (或稀 NaOH 水解后加酸酸化)',
    deprotectionEquation: 'R-COOCH_3 + H_2O \\xrightleftharpoons{H^+, \\Delta} R-COOH + CH_3OH',
    examSignificance:
      '掩盖活泼酸性质子，防止羧基与有机金属试剂（如格氏试剂 RMgX）剧烈反应释放烷烃。【层级】羧基保护策略本身属【教材主线】；与有机金属试剂（RMgX）联用的系统保护场景属【信息题素材】。',
  },
]

export const POLYMERIZATION_MODELS: PolymerizationMatrixItem[] = [
  {
    id: 'poly-pet',
    polymerName: '聚对苯二甲酸乙二醇酯 (PET, 涤纶)',
    category: 'condensation',
    monomers: [
      { name: '对苯二甲酸', formula: 'HOOC-C₆H₄-COOH', groups: ['二元羧酸 (-COOH × 2)'] },
      { name: '乙二醇', formula: 'HO-CH₂CH₂-OH', groups: ['二元醇 (-OH × 2)'] },
    ],
    reactionEquation:
      'n HOOC-C_6H_4-COOH + n HO-CH_2CH_2-OH \\xrightarrow{\\text{催化剂}, \\Delta} H-[O-CH_2CH_2O-OC-C_6H_4-CO]_n-OH + (2n-1) H_2O',
    smallMoleculeOutput: '生成 (2n - 1) mol H₂O',
    examPoints: '端基分析：两端分别保留 1 个 -OH 与 1 个 -COOH，脱去水分子摩尔数为 (2n - 1)。',
  },
  {
    id: 'poly-nylon-66',
    polymerName: '聚己二酰己二胺 (尼龙-66, 锦纶-66)',
    category: 'condensation',
    monomers: [
      { name: '己二酸', formula: 'HOOC-(CH₂)₄-COOH', groups: ['二元羧酸 (-COOH × 2)'] },
      { name: '己二胺', formula: 'H₂N-(CH₂)₆-NH₂', groups: ['二元伯胺 (-NH₂ × 2)'] },
    ],
    reactionEquation:
      'n HOOC-(CH_2)_4-COOH + n H_2N-(CH_2)_6-NH_2 \\xrightarrow{\\Delta} H-[NH-(CH_2)_6-NHCO-(CH_2)_4-CO]_n-OH + (2n-1) H_2O',
    smallMoleculeOutput: '生成 (2n - 1) mol H₂O',
    examPoints: '形成酰胺基/肽键，主链含 6+6=12 碳链节，具有强极性与分子间氢键作用。',
  },
  {
    id: 'poly-pla',
    polymerName: '聚乳酸 (PLA, 可生物降解材料)',
    category: 'condensation',
    monomers: [
      { name: '乳酸 (2-羟基丙酸)', formula: 'CH₃-CH(OH)-COOH', groups: ['羟基酸 (-OH + -COOH)'] },
    ],
    reactionEquation:
      'n CH_3CH(OH)COOH \\xrightarrow{\\text{催化剂}, \\Delta} H-[O-CH(CH_3)-CO]_n-OH + (n-1) H_2O',
    smallMoleculeOutput: '单体自缩聚生成 (n - 1) mol H₂O',
    examPoints: '单一单体羟基与羧基自缩聚脱去 (n - 1) 水，或两分子乳酸脱 2 水生成交酯再开环聚合。',
  },
  {
    id: 'poly-phenolic',
    polymerName: '酚醛树脂 (电木, 线型酸催化)',
    category: 'condensation',
    monomers: [
      { name: '苯酚', formula: 'C₆H₅OH', groups: ['酚羟基邻位活化 (× 2)'] },
      { name: '甲醛', formula: 'HCHO', groups: ['醛基 (-CHO)'] },
    ],
    reactionEquation:
      'n C_6H_5OH + n HCHO \\xrightarrow{\\text{酸催化}, \\Delta} H-[C_6H_3(OH)-CH_2]_n-OH + (n-1) H_2O',
    smallMoleculeOutput: '生成 (n - 1) mol H₂O',
    examPoints:
      '选必三第五章必考：在酚羟基邻位发生缩聚，沸水浴酸催化生成热塑性线型酚醛树脂，脱去 (n - 1) mol H₂O；若碱催化则交联生成热固性网状酚醛树脂。',
  },
  {
    id: 'poly-pe',
    polymerName: '聚乙烯 / 聚丙烯 / 聚苯乙烯 (烯烃加聚)',
    category: 'addition',
    monomers: [
      { name: '乙烯 / 单取代烯烃', formula: 'CH₂=CH-R', groups: ['碳碳双键 (C=C)'] },
    ],
    reactionEquation: 'n CH_2=CH-R \\xrightarrow{\\text{引发剂}} -[CH_2-CH(R)]_n-',
    smallMoleculeOutput: '0 (无小分子脱除)',
    examPoints: '加聚反应原子利用率 100%，生成物摩尔质量等于单体摩尔质量 × n。',
  },
  {
    id: 'poly-butadiene',
    polymerName: '聚 1,3-丁二烯 (顺丁橡胶, 1,4-加聚)',
    category: 'addition',
    monomers: [
      { name: '1,3-丁二烯', formula: 'CH₂=CH-CH=CH₂', groups: ['共轭双键 (C=C-C=C)'] },
    ],
    reactionEquation: 'n CH_2=CH-CH=CH_2 \\xrightarrow{\\text{催化剂}} -[CH_2-CH=CH-CH_2]_n-',
    smallMoleculeOutput: '0 (无小分子脱除)',
    examPoints:
      '选必三重点：共轭二烯烃 1,4-加聚时，两个端双键打开，在中间 2,3 号碳之间形成新的碳碳双键；高聚物链节仍含 C=C，能使溴水和酸性 KMnO₄ 褪色。',
  },
]

export const BIOMOLECULE_TESTS: BiomoleculeTestItem[] = [
  {
    id: 'reducing-sugar',
    name: '还原糖的弱氧化剂鉴别',
    category: 'sugar',
    representatives: '葡萄糖、果糖、麦芽糖（单糖与还原性二糖）',
    testReagents: ['银氨溶液 (水浴加热)', '新制 Cu(OH)₂ 悬浊液 (加热煮沸)'],
    phenomenon: '试管内壁析出光亮银镜 / 产生砖红色 Cu₂O 沉淀',
    keyOperation: '反应必须在碱性条件下进行，银氨需 60℃ 温水浴加热，新制 Cu(OH)₂ 需加热煮沸。',
    equation:
      'CH_2OH(CHOH)_4CHO + 2[Ag(NH_3)_2]OH \\xrightarrow{\\Delta} CH_2OH(CHOH)_4COONH_4 + 2Ag\\downarrow + 3NH_3 + H_2O',
    examTraps:
      '易错点：葡萄糖、果糖、麦芽糖均属还原糖，蔗糖属非还原糖。果糖分子虽含酮羰基而非醛基，但在银氨或新制 Cu(OH)₂ 的碱性检验条件下仍显还原性（按教材结论直接记忆，不要求掌握异构化机理）。',
  },
  {
    id: 'sucrose-hydrolysis',
    name: '非还原糖（蔗糖）及水解产物检验',
    category: 'sugar',
    representatives: '蔗糖（自身无醛基，非还原糖）',
    testReagents: ['稀 H₂SO₄ (水解催化剂)', 'NaOH 溶液 (中和酸)', '银氨溶液 / 新制 Cu(OH)₂'],
    phenomenon: '蔗糖直接检验无现象；酸水解并加碱中和后，再加银氨溶液或新制 Cu(OH)₂ 出现银镜或砖红沉淀',
    keyOperation: '稀硫酸水解冷却后，必须先滴加足量 NaOH 溶液中和至溶液呈碱性，再加入银氨溶液或新制 Cu(OH)₂！',
    equation:
      'C_{12}H_{22}O_{11}(\\text{蔗糖}) + H_2O \\xrightarrow{\\text{稀}H_2SO_4, \\Delta} C_6H_{12}O_6(\\text{葡萄糖}) + C_6H_{12}O_6(\\text{果糖})',
    examTraps:
      '阅卷头号采分点：未用 NaOH 中和催化剂硫酸就直接加银氨溶液或新制 Cu(OH)₂，酸会破坏试剂导致实验彻底失败！',
  },
  {
    id: 'starch-iodine',
    name: '淀粉特征显色与水解程度三态判断',
    category: 'sugar',
    representatives: '淀粉（天然高分子多糖）',
    testReagents: ['碘水 (检验淀粉)', '稀 H₂SO₄ + NaOH 中和 + 银氨溶液 / 新制 Cu(OH)₂ (检验葡萄糖)'],
    phenomenon: '淀粉遇碘水立即显蓝色；水解完全后加碘水不再变蓝',
    keyOperation:
      '取两份水解液：① 一份直接滴加碘水（勿在加 NaOH 后滴碘水，因 I₂ 会与 NaOH 反应！）；② 另一份先加 NaOH 调至碱性再做银镜/砖红沉淀检验。',
    equation:
      '(C_6H_{10}O_5)_n(\\text{淀粉}) + nH_2O \\xrightarrow{\\text{稀}H_2SO_4, \\Delta} nC_6H_{12}O_6(\\text{葡萄糖})',
    examTraps:
      '三态判据表：① 未水解：碘水变蓝 + 无银镜；② 部分水解：碘水变蓝 + 有银镜；③ 完全水解：碘水不变蓝 + 有银镜。切忌向碱化后的溶液中滴加碘水！',
  },
  {
    id: 'protein-tests',
    name: '蛋白质的四大特征鉴别与盐析/变性',
    category: 'protein',
    representatives: '鸡蛋清、酶、丝绸/羊毛（含苯环与多肽链）',
    testReagents: ['浓 HNO₃ (微热)', '双缩脲试剂 (碱性 CuSO₄)', '灼烧', '饱和 (NH₄)₂SO₄ vs 重金属盐'],
    phenomenon: '浓硝酸微热显黄色；双缩脲显紫玫瑰色；灼烧有烧焦羽毛气味',
    keyOperation:
      '区分可逆与不可逆：加入饱和 (NH₄)₂SO₄ / Na₂SO₄ 轻金属盐产生盐析（加水可复溶，保持生理活性）；加热、强酸碱、重金属盐 (Cu²⁺/Pb²⁺)、乙醇、甲醛引起变性（不可逆）。',
    examTraps:
      '① 仅含苯环的蛋白质遇浓 HNO₃ 显黄色（并非所有氨基酸均显黄）；② 双缩脲反应需 ≥2 个肽键（三肽及以上），二肽与氨基酸不显色；③ 灼烧焦羽毛味可鉴别真丝/羊毛（蛋白质）与人造丝/棉麻（纤维素）。',
  },
  {
    id: 'lipid-vs-mineral-oil',
    name: '油脂（植物油/动物脂肪）与矿物油鉴别',
    category: 'lipid',
    representatives: '植物油（不饱和高级脂肪酸甘油酯）vs 煤油/石蜡（烃类）',
    testReagents: ['含酚酞的 NaOH 溶液 (加热皂化)', '溴水 (鉴别不饱和植物油)'],
    phenomenon: '油脂与含酚酞的 NaOH 共热后分层消失、红色变浅；矿物油仍分层且红色不褪',
    keyOperation:
      '植物油含较多碳碳双键，常温呈液态，可使溴水褪色，工业上通过催化加氢（油脂的氢化/硬化）转化为人造奶油；1 mol 油脂（甘油三酯）皂化反应消耗 3 mol NaOH 生成 3 mol 高级脂肪酸钠和 1 mol 甘油。',
    equation:
      '(C_{17}H_{33}COO)_3C_3H_5 + 3NaOH \\xrightarrow{\\Delta} 3C_{17}H_{33}COONa + C_3H_5(OH)_3',
    examTraps:
      '① 油脂不属于高分子化合物（相对分子质量 < 10000）；② 矿物油（汽油、煤油）是烃的混合物，不能发生皂化反应；③ 裂化汽油虽也是烃但含烯烃，能使溴水褪色，不可用溴水区分植物油与裂化汽油，须用含酚酞的 NaOH 溶液加热鉴别！',
  },
]
