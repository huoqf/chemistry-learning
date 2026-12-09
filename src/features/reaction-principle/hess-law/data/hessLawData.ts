import type {
  HessGroupPreset,
  MoleculeBondPreset,
  ThermoComparePreset,
  NeutralizationCase,
  EnergyProfilePreset,
  HessTeachingGuide,
  HessTabMode,
} from '../types'

/**
 * 统一格式化反应热 ΔH：
 * - 正值（吸热）强制带 `+` 号（符合高中热化学规范）
 * - 负值带 `-` 号
 * - 消除 `-0.0`
 */
export function formatDeltaH(val: number, decimals = 1): string {
  const fixed = Number(val.toFixed(decimals))
  if (Object.is(fixed, -0) || fixed === 0) {
    return decimals > 0 ? (0).toFixed(decimals) : '0'
  }
  const absStr = Math.abs(fixed).toFixed(decimals)
  return fixed > 0 ? `+${absStr}` : `-${absStr}`
}

/** 预设盖斯定律反应组（含 2 式与 3 式含干扰方程、燃烧热间接推导） */
export const HESS_PRESETS: HessGroupPreset[] = [
  {
    id: 'co-formation',
    title: 'CO 反应热间接推导',
    targetFormula: 'C(s) + ½O₂(g) = CO(g)',
    targetDeltaH: -110.5,
    explanation: 'C(s) 不完全燃烧极易混入 CO₂，难以直接测定。利用 C 完全燃烧与 CO 燃烧的热化学方程式（方程②为 2 mol CO，ΔH 为 CO 燃烧热的 2 倍）代数消去 CO₂(g) 即可求得。',
    equations: [
      {
        id: 'eq-1',
        label: 'C(s) + O₂(g) = CO₂(g)',
        equation: 'C(s) + O₂(g) = CO₂(g)',
        reactantsText: 'C(s) + O₂(g)',
        productsText: 'CO₂(g)',
        deltaH: -393.5,
        defaultK: 1,
      },
      {
        id: 'eq-2',
        label: '2CO(g) + O₂(g) = 2CO₂(g)',
        equation: '2CO(g) + O₂(g) = 2CO₂(g)',
        reactantsText: '2CO(g) + O₂(g)',
        productsText: '2CO₂(g)',
        deltaH: -566.0,
        defaultK: -0.5,
      },
    ],
    cycleSteps: {
      startLabel: 'C(s) + O₂(g)',
      intermediateLabel: 'CO(g) + ½O₂(g)',
      endLabel: 'CO₂(g)',
      directDeltaH: -393.5,
      pathSteps: [
        { label: 'C(s) + ½O₂(g) → CO(g)', deltaH: -110.5 },
        { label: 'CO(g) + ½O₂(g) → CO₂(g)', deltaH: -283.0 },
      ],
    },
  },
  {
    id: 'carbon-elimination',
    title: '高炉消碳三式联立',
    targetFormula: 'CO₂(g) + C(s) = 2CO(g)',
    targetDeltaH: 172.5,
    explanation: '三式含干扰项 ①（CH₄ 裂解）不参与消碳主循环，仅用 ② + 2×③ 消去 H₂O(g) 与 H₂(g) 即得目标吸热反应。',
    equations: [
      {
        id: 'eq-1',
        label: 'CH₄(g) = C(s) + 2H₂(g)',
        equation: 'CH₄(g) = C(s) + 2H₂(g)',
        reactantsText: 'CH₄(g)',
        productsText: 'C(s) + 2H₂(g)',
        deltaH: 74.8,
        defaultK: 0,
      },
      {
        id: 'eq-2',
        label: 'CO₂(g) + 2H₂(g) = C(s) + 2H₂O(g)',
        equation: 'CO₂(g) + 2H₂(g) = C(s) + 2H₂O(g)',
        reactantsText: 'CO₂(g) + 2H₂(g)',
        productsText: 'C(s) + 2H₂O(g)',
        deltaH: -90.1,
        defaultK: 1,
      },
      {
        id: 'eq-3',
        label: 'C(s) + H₂O(g) = CO(g) + H₂(g)',
        equation: 'C(s) + H₂O(g) = CO(g) + H₂(g)',
        reactantsText: 'C(s) + H₂O(g)',
        productsText: 'CO(g) + H₂(g)',
        deltaH: 131.3,
        defaultK: 2,
      },
    ],
    cycleSteps: {
      startLabel: 'CO₂(g) + C(s) + 2H₂(g)',
      intermediateLabel: '2C(s) + 2H₂O(g)',
      endLabel: '2CO(g) + 2H₂(g)',
      directDeltaH: 172.5,
      pathSteps: [
        { label: '② CO₂ + 2H₂ → C + 2H₂O(g)', deltaH: -90.1 },
        { label: '2×③ 2C + 2H₂O(g) → 2CO + 2H₂', deltaH: 262.6 },
      ],
    },
  },
  {
    id: 'water-phase-change',
    title: '液态水生成反应热推导',
    targetFormula: 'H₂(g) + ½O₂(g) = H₂O(l)',
    targetDeltaH: -285.8,
    explanation: '结合生成气态水的反应热与水蒸气液化放热，推导燃烧热中生成稳定态 H₂O(l) 的焓变。',
    equations: [
      {
        id: 'eq-1',
        label: 'H₂(g) + ½O₂(g) = H₂O(g)',
        equation: 'H₂(g) + ½O₂(g) = H₂O(g)',
        reactantsText: 'H₂(g) + ½O₂(g)',
        productsText: 'H₂O(g)',
        deltaH: -241.8,
        defaultK: 1,
      },
      {
        id: 'eq-2',
        label: 'H₂O(g) = H₂O(l)',
        equation: 'H₂O(g) = H₂O(l)',
        reactantsText: 'H₂O(g)',
        productsText: 'H₂O(l)',
        deltaH: -44.0,
        defaultK: 1,
      },
    ],
    cycleSteps: {
      startLabel: 'H₂(g) + ½O₂(g)',
      intermediateLabel: 'H₂O(g)',
      endLabel: 'H₂O(l)',
      directDeltaH: -285.8,
      pathSteps: [
        { label: '生成气态水 H₂O(g)', deltaH: -241.8 },
        { label: '水蒸气液化 H₂O(g) → H₂O(l)', deltaH: -44.0 },
      ],
    },
  },
  {
    id: 'methane-combustion',
    title: '甲烷燃烧热推导',
    targetFormula: 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(l)',
    targetDeltaH: -890.3,
    explanation: '燃烧热要求 1 mol 可燃物完全燃烧生成指定产物 CO₂(g) 与 H₂O(l)；由气态水反应热叠加 2 倍液化放热即可求得。',
    equations: [
      {
        id: 'eq-1',
        label: 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(g)',
        equation: 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(g)',
        reactantsText: 'CH₄(g) + 2O₂(g)',
        productsText: 'CO₂(g) + 2H₂O(g)',
        deltaH: -802.3,
        defaultK: 1,
      },
      {
        id: 'eq-2',
        label: 'H₂O(g) = H₂O(l)',
        equation: 'H₂O(g) = H₂O(l)',
        reactantsText: 'H₂O(g)',
        productsText: 'H₂O(l)',
        deltaH: -44.0,
        defaultK: 2,
      },
    ],
    cycleSteps: {
      startLabel: 'CH₄(g) + 2O₂(g)',
      intermediateLabel: 'CO₂(g) + 2H₂O(g)',
      endLabel: 'CO₂(g) + 2H₂O(l)',
      directDeltaH: -890.3,
      pathSteps: [
        { label: '燃烧生成气态水', deltaH: -802.3 },
        { label: '2 mol 水蒸气液化', deltaH: -88.0 },
      ],
    },
  },
  {
    id: 'methanol-synthesis',
    title: '燃烧热间接求合成焓',
    targetFormula: 'CO(g) + 2H₂(g) = CH₃OH(l)',
    targetDeltaH: -128.1,
    explanation: '利用已知燃烧热公式 ΔH = ∑ΔH燃烧(反应物) - ∑ΔH燃烧(生成物)，等价于 ① + 2×② - ③ 消去 O₂、CO₂ 与 H₂O(l)。',
    equations: [
      {
        id: 'eq-1',
        label: 'CO(g) + ½O₂(g) = CO₂(g)',
        equation: 'CO(g) + ½O₂(g) = CO₂(g)',
        reactantsText: 'CO(g) + ½O₂(g)',
        productsText: 'CO₂(g)',
        deltaH: -283.0,
        defaultK: 1,
      },
      {
        id: 'eq-2',
        label: 'H₂(g) + ½O₂(g) = H₂O(l)',
        equation: 'H₂(g) + ½O₂(g) = H₂O(l)',
        reactantsText: 'H₂(g) + ½O₂(g)',
        productsText: 'H₂O(l)',
        deltaH: -285.8,
        defaultK: 2,
      },
      {
        id: 'eq-3',
        label: 'CH₃OH(l) + 3/2O₂(g) = CO₂(g) + 2H₂O(l)',
        equation: 'CH₃OH(l) + 3/2O₂(g) = CO₂(g) + 2H₂O(l)',
        reactantsText: 'CH₃OH(l) + 3/2O₂(g)',
        productsText: 'CO₂(g) + 2H₂O(l)',
        deltaH: -726.5,
        defaultK: -1,
      },
    ],
    cycleSteps: {
      startLabel: 'CO(g) + 2H₂(g) + 3/2O₂(g)',
      intermediateLabel: 'CO₂(g) + 2H₂O(l)',
      endLabel: 'CH₃OH(l) + 3/2O₂(g)',
      directDeltaH: -128.1,
      pathSteps: [
        { label: '反应物完全燃烧 (① + 2×②)', deltaH: -854.6 },
        { label: '生成物燃烧逆过程 (-③)', deltaH: 726.5 },
      ],
    },
  },
]

/** 预设分子键能统计数据（覆盖放热、吸热及高频立体晶体/有机陷阱） */
export const BOND_PRESETS: MoleculeBondPreset[] = [
  {
    id: 'h2-cl2-hcl',
    name: 'HCl 的形成反应',
    formula: 'H₂(g) + Cl₂(g) = 2HCl(g)',
    equation: 'H₂(g) + Cl₂(g) = 2HCl(g)',
    topologyType: 'diatomic',
    reactantBonds: [
      { name: 'H-H 键', bondEnergy: 436, count: 1 },
      { name: 'Cl-Cl 键', bondEnergy: 243, count: 1 },
    ],
    productBonds: [{ name: 'H-Cl 键', bondEnergy: 431, count: 2 }],
    calculatedDeltaH: -183,
    trapWarning: '基础分子：1 mol H₂ 含 1 mol H-H 键，2 mol HCl 含 2 mol H-Cl 键。',
    unknownBondTarget: { side: 'product', index: 0, promptLabel: 'E(H-Cl)' },
  },
  {
    id: 'n2-h2-nh3',
    name: '合成氨反应',
    formula: 'N₂(g) + 3H₂(g) = 2NH₃(g)',
    equation: 'N₂(g) + 3H₂(g) = 2NH₃(g)',
    topologyType: 'nh3',
    reactantBonds: [
      { name: 'N≡N 三键', bondEnergy: 946, count: 1 },
      { name: 'H-H 键', bondEnergy: 436, count: 3 },
    ],
    productBonds: [{ name: 'N-H 键', bondEnergy: 391, count: 6 }],
    calculatedDeltaH: -92,
    trapWarning: '1 mol NH₃ 含 3 mol N-H 键，故 2 mol NH₃ 共含 6 mol N-H 键；N≡N 三键键能极大。',
    unknownBondTarget: { side: 'product', index: 0, promptLabel: 'E(N-H)' },
  },
  {
    id: 'n2-o2-no',
    name: '氮气与氧气化合',
    formula: 'N₂(g) + O₂(g) = 2NO(g)',
    equation: 'N₂(g) + O₂(g) = 2NO(g)',
    topologyType: 'no',
    reactantBonds: [
      { name: 'N≡N 三键', bondEnergy: 946, count: 1 },
      { name: 'O=O 双键', bondEnergy: 498, count: 1 },
    ],
    productBonds: [{ name: 'N=O 键', bondEnergy: 632, count: 2 }],
    calculatedDeltaH: 180,
    trapWarning: '典型吸热反应：断键吸热 1444 kJ 大于成键放热 1264 kJ，故 ΔH = +180 kJ/mol，需高温/放电条件触发。',
    unknownBondTarget: { side: 'product', index: 0, promptLabel: 'E(N=O)' },
  },
  {
    id: 'silicon-combustion',
    name: '晶体硅完全燃烧',
    formula: 'Si(s) + O₂(g) = SiO₂(s)',
    equation: 'Si(s) + O₂(g) = SiO₂(s)',
    topologyType: 'silicon-network',
    reactantBonds: [
      { name: 'Si-Si 键 (1mol 硅)', bondEnergy: 222, count: 2 },
      { name: 'O=O 双键', bondEnergy: 498, count: 1 },
    ],
    productBonds: [{ name: 'Si-O 键 (1mol SiO₂)', bondEnergy: 460, count: 4 }],
    calculatedDeltaH: -898,
    trapWarning: '1 mol 晶体硅（金刚石型）含 2 mol Si-Si 键；1 mol SiO₂ 网状结构含 4 mol Si-O 键。',
    unknownBondTarget: { side: 'product', index: 0, promptLabel: 'E(Si-O)' },
  },
  {
    id: 'p4-combustion',
    name: '白磷完全燃烧生成 P₄O₁₀',
    formula: 'P₄(s) + 5O₂(g) = P₄O₁₀(s)',
    equation: 'P₄(s) + 5O₂(g) = P₄O₁₀(s)',
    topologyType: 'p4-tetrahedron',
    reactantBonds: [
      { name: 'P-P 键 (1mol P₄)', bondEnergy: 198, count: 6 },
      { name: 'O=O 双键', bondEnergy: 498, count: 5 },
    ],
    productBonds: [
      { name: 'P-O 桥键 (1mol P₄O₁₀)', bondEnergy: 360, count: 12 },
      { name: 'P=O 顶键 (1mol P₄O₁₀)', bondEnergy: 585, count: 4 },
    ],
    calculatedDeltaH: -2982,
    phaseNote: '注：P₄(s) 与 P₄O₁₀(s) 为分子晶体，高中键能估算题目默认忽略分子晶体升华/凝华热。',
    canvasPhaseNote: '已按教材约定忽略分子晶体升华热',
    trapWarning: '【信息题素材】P₄O₁₀ 构型由题图给出、不要求死记，重点掌握 1 mol P₄ 正四面体含 6 mol P-P 键与看图数键（12 mol P-O 单键 + 4 mol P=O 双键）。',
    unknownBondTarget: { side: 'product', index: 1, promptLabel: 'E(P=O)' },
  },
  {
    id: 'diamond-combustion',
    name: '金刚石完全燃烧',
    formula: 'C(s，金刚石) + O₂(g) = CO₂(g)',
    equation: 'C(s，金刚石) + O₂(g) = CO₂(g)',
    topologyType: 'diamond-network',
    reactantBonds: [
      { name: 'C-C 键 (1mol 金刚石)', bondEnergy: 347, count: 2 },
      { name: 'O=O 双键', bondEnergy: 498, count: 1 },
    ],
    productBonds: [{ name: 'C=O 双键 (1mol CO₂)', bondEnergy: 799, count: 2 }],
    calculatedDeltaH: -406,
    phaseNote: '注：键能为平均值，估算结果（-406）与实测金刚石燃烧热（-395.4 kJ/mol）略有差异，解题以题给键能为准。',
    canvasPhaseNote: '键能为平均值，估算值与实测燃烧热略有差异',
    trapWarning: '碳单质键数陷阱：1 mol 金刚石含 2 mol C-C 键（均摊 4×½），而 1 mol 石墨层内含 1.5 mol C-C 键（均摊 3×½）。',
    unknownBondTarget: { side: 'reactant', index: 0, promptLabel: 'E(C-C)' },
  },
  {
    id: 'ch4-combustion',
    name: '甲烷完全燃烧',
    formula: 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(g)',
    equation: 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(g)',
    topologyType: 'methane',
    reactantBonds: [
      { name: 'C-H 键 (1mol CH₄)', bondEnergy: 413, count: 4 },
      { name: 'O=O 双键', bondEnergy: 498, count: 2 },
    ],
    productBonds: [
      { name: 'C=O 双键 (1mol CO₂)', bondEnergy: 799, count: 2 },
      { name: 'O-H 键 (2mol H₂O)', bondEnergy: 463, count: 4 },
    ],
    calculatedDeltaH: -802,
    trapWarning: '1 mol CO₂ 含 2 mol C=O 双键；2 mol H₂O(g) 共含 4 mol O-H 键，且产物为气态水非液态水。',
    unknownBondTarget: { side: 'product', index: 0, promptLabel: 'E(C=O)' },
  },
]

/** 热化学规范与 ΔH 带符号比较专题数据 */
export const THERMO_COMPARE_PRESETS: ThermoComparePreset[] = [
  {
    id: 'phase-and-incomplete',
    title: '聚集态与燃烧程度 ΔH 比较',
    category: 'phase',
    summaryFormula: 'ΔH(生成液态水) < ΔH(生成气态水) < 0；ΔH(完全燃烧) < ΔH(不完全燃烧) < 0',
    conclusion: '放热反应 ΔH 为负值：放出热量越多，ΔH 数值越小！',
    items: [
      {
        label: 'H₂ 燃烧生成气态水',
        equation: 'H₂(g) + ½O₂(g) = H₂O(g)',
        deltaH: -241.8,
        stateNote: 'H₂O 为气态，放热较少',
        energyLevel: 44,
      },
      {
        label: 'H₂ 燃烧生成液态水',
        equation: 'H₂(g) + ½O₂(g) = H₂O(l)',
        deltaH: -285.8,
        stateNote: '气→液额外放热 44.0 kJ，ΔH 更小',
        energyLevel: 0,
      },
      {
        label: 'C 不完全燃烧生成 CO',
        equation: 'C(s) + ½O₂(g) = CO(g)',
        deltaH: -110.5,
        stateNote: '不完全燃烧，放热较少',
        energyLevel: 283,
      },
      {
        label: 'C 完全燃烧生成 CO₂',
        equation: 'C(s) + O₂(g) = CO₂(g)',
        deltaH: -393.5,
        stateNote: '完全燃烧放热更多，ΔH 更小',
        energyLevel: 0,
      },
    ],
  },
  {
    id: 'allotrope-stability',
    title: '同素异形体能量与稳定性',
    category: 'allotrope',
    summaryFormula: 'C(s, 石墨) = C(s, 金刚石)  ΔH = +1.9 kJ/mol',
    conclusion: '石墨能量低于金刚石，因此石墨更稳定（白磷能量高于红磷，红磷更稳定）。',
    items: [
      {
        label: '石墨完全燃烧',
        equation: 'C(s，石墨) + O₂(g) = CO₂(g)',
        deltaH: -393.5,
        stateNote: '石墨基准能级较低（更稳定）',
        energyLevel: 393.5,
      },
      {
        label: '金刚石完全燃烧',
        equation: 'C(s，金刚石) + O₂(g) = CO₂(g)',
        deltaH: -395.4,
        stateNote: '金刚石能量比石墨高 1.9 kJ/mol',
        energyLevel: 395.4,
      },
    ],
  },
  {
    id: 'combustion-heat-rules',
    title: '燃烧热标准写法判别',
    category: 'combustion',
    summaryFormula: '25℃、101 kPa 时 1 mol 纯物质完全燃烧生成指定稳定产物',
    conclusion: '稳定产物基准：C → CO₂(g)，H → H₂O(l)，S → SO₂(g)，N → N₂(g)。',
    items: [
      {
        label: '规范正例：H₂ 燃烧热',
        equation: 'H₂(g) + ½O₂(g) = H₂O(l)',
        deltaH: -285.8,
        stateNote: '1 mol H₂ 且生成液态 H₂O(l)',
        isStandard: true,
      },
      {
        label: '错例 1：系数非 1 mol',
        equation: '2H₂(g) + O₂(g) = 2H₂O(l)',
        deltaH: -571.6,
        stateNote: '可燃物化学计量数未定为 1',
        isStandard: false,
        errorReason: '可燃物不是 1 mol',
      },
      {
        label: '错例 2：产物未达稳定态',
        equation: 'H₂(g) + ½O₂(g) = H₂O(g)',
        deltaH: -241.8,
        stateNote: 'H₂O 必须为液态 (l)',
        isStandard: false,
        errorReason: '产物水未标 (l)',
      },
      {
        label: '错例 3：不完全燃烧产物',
        equation: 'C(s) + ½O₂(g) = CO(g)',
        deltaH: -110.5,
        stateNote: 'C 稳定氧化物应为 CO₂(g)',
        isStandard: false,
        errorReason: '未生成 CO₂(g)',
      },
    ],
  },
  {
    id: 'neutralization-heat',
    title: '中和热测定与误差分析',
    category: 'neutralization',
    summaryFormula: 'H⁺(aq) + OH⁻(aq) = H₂O(l)  ΔH = -57.3 kJ/mol',
    conclusion: '弱酸/弱碱电离吸热使 |ΔH| 偏小（ΔH > -57.3）；浓硫酸稀释或生成 BaSO₄ 沉淀放热使 |ΔH| 偏大（ΔH < -57.3）。',
    isIndicative: true,
    items: [],
  },
]

/** 中和热测定 4 种典型酸碱情境（非基准偏离值标记 isIndicative: true） */
export const NEUTRALIZATION_CASES: NeutralizationCase[] = [
  {
    id: 'strong-acid-base',
    title: '稀 HCl + 稀 NaOH',
    reagents: '50 mL 0.50 mol/L HCl + 50 mL 0.55 mol/L NaOH',
    equation: 'H⁺(aq) + OH⁻(aq) = H₂O(l)',
    deltaH: -57.3,
    tempRiseIndicative: 3.4,
    deviationReason: '强酸强碱稀溶液充分中和，碱略过量保证酸完全反应，测得标准中和热 ΔH = -57.3 kJ/mol。',
    isBenchmark: true,
    isIndicative: false,
  },
  {
    id: 'weak-acid-strong-base',
    title: '稀 CH₃COOH + 稀 NaOH',
    reagents: '50 mL 0.50 mol/L CH₃COOH + 50 mL 0.55 mol/L NaOH',
    equation: 'CH₃COOH(aq) + OH⁻(aq) = CH₃COO⁻(aq) + H₂O(l)',
    deltaH: -53.0,
    tempRiseIndicative: 3.1,
    deviationReason: '弱酸 CH₃COOH 电离吸热，导致实际放热小于 57.3 kJ，故 ΔH > -57.3 kJ/mol（示意量级）。',
    isBenchmark: false,
    isIndicative: true,
  },
  {
    id: 'conc-h2so4-naoh',
    title: '浓 H₂SO₄ + 稀 NaOH',
    reagents: '浓硫酸（含水稀释）+ 稀 NaOH 溶液',
    equation: '½H₂SO₄(浓) + NaOH(aq) = ½Na₂SO₄(aq) + H₂O(l)',
    deltaH: -64.0,
    tempRiseIndicative: 3.8,
    deviationReason: '浓硫酸稀释过程额外放出大量热，实际总放热大于 57.3 kJ，故 ΔH < -57.3 kJ/mol（示意量级）。',
    isBenchmark: false,
    isIndicative: true,
  },
  {
    id: 'h2so4-baoh2',
    title: '稀 H₂SO₄ + 稀 Ba(OH)₂',
    reagents: '稀 H₂SO₄ + 稀 Ba(OH)₂ 溶液',
    equation: '½Ba²⁺(aq) + OH⁻(aq) + H⁺(aq) + ½SO₄²⁻(aq) = ½BaSO₄(s) + H₂O(l)',
    deltaH: -68.0,
    tempRiseIndicative: 4.1,
    deviationReason: '生成 BaSO₄ 沉淀伴随额外放热，每生成 1 mol H₂O(l) 实际放热大于 57.3 kJ，ΔH < -57.3 kJ/mol（示意量级）。',
    isBenchmark: false,
    isIndicative: true,
  },
]

/** 反应历程高程预设（放热与吸热双体系，严格满足 ΔH = ΔH₁ + ΔH₂ 且决速步活化能最高） */
export const ENERGY_PROFILE_PRESETS: EnergyProfilePreset[] = [
  {
    id: 'exothermic-cat',
    title: '放热反应历程',
    reactionType: 'exothermic',
    equation: 'A(g) + B(g) = C(g)',
    reactantEnergy: 150,
    productEnergy: 60,
    uncatalyzedEa: 240, // Ea(正) = 90, Ea(逆) = 180, ΔH = -90
    catalyzedEaStep1: 190, // Ea1 = 40
    intermediateEnergy: 160, // ΔH1 = +10
    catalyzedEaStep2: 215, // Ea2 = 55 (决速步), ΔH2 = -100, ΔH1+ΔH2 = -90
  },
  {
    id: 'endothermic-cat',
    title: '吸热反应历程',
    reactionType: 'endothermic',
    equation: 'X(g) + Y(g) = Z(g)',
    reactantEnergy: 80,
    productEnergy: 150,
    uncatalyzedEa: 230, // Ea(正) = 150, Ea(逆) = 80, ΔH = +70
    catalyzedEaStep1: 170, // Ea1 = 90 (决速步)
    intermediateEnergy: 115, // ΔH1 = +35
    catalyzedEaStep2: 185, // Ea2 = 70, ΔH2 = +35, ΔH1+ΔH2 = +70
  },
]

/** 向后兼容导出默认反应历程高程 */
export const DEFAULT_ENERGY_PROFILE: EnergyProfilePreset = ENERGY_PROFILE_PRESETS[0]

/** 左屏结构化教学提示字典 */
export const HESS_TEACHING_GUIDES: Record<HessTabMode, HessTeachingGuide> = {
  'hess-overlay': {
    condition: '各热化学方程式处于相同温度与压强，物质须写明聚集状态 (s/l/g/aq)。',
    coreQuestion: '为何热化学方程式加减乘倍时，ΔH 必须同步乘倍并反向变号？',
    observationGuide: '调节 k₁、k₂（及 k₃）消去中间产物，观察左侧变换式与右侧盖斯能量循环阶梯的闭合关系。',
  },
  'bond-energy': {
    condition: '断裂化学键吸收能量 (Q吸 > 0)，形成化学键释放能量 (Q放 > 0)，以气态分子断/成键为基准。',
    coreQuestion: '晶体硅、P₄ 与金刚石中，1 mol 物质分别含有多少 mol 共价键？',
    observationGuide: '观察反应物断键升至气态原子能级再成键降落的高程差，并尝试切换“反求未知键能”模式。',
  },
  'thermo-compare': {
    condition: '25℃、101 kPa 下测定燃烧热与中和热，比较 ΔH 时必须连同正负号一起比较。',
    coreQuestion: '为什么放出热量越多，对应反应的 ΔH 反而越小？',
    observationGuide: '对比不同聚集态、同素异形体能级阶梯，并切换中和热 4 种酸碱情境观察误差来源。',
  },
  'energy-profile': {
    condition: '催化剂改变反应途径（单步变多步）并降低各步活化能，但不改变始末态能量差。',
    coreQuestion: '多步催化反应的总速率由哪一步决定？为何说分步反应焓变满足 ΔH₁ + ΔH₂ = ΔH总？',
    observationGuide: '对比放热/吸热体系中决速步粒子越垒节奏，核对右侧 ΔH₁ + ΔH₂ 与 Eₐ(正) - Eₐ(逆) 的守恒关系。',
  },
}
