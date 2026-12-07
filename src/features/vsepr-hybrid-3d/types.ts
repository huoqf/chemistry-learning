/**
 * VSEPR 与杂化轨道 3D 几何工具类型定义
 */

/** 高中课标杂化轨道类型（超价信息题素材统一使用 'none'，仅按 VSEPR 电子域推断） */
export type HybridizationType = 'sp' | 'sp2' | 'sp3' | 'none'

/** 课标层级归属 */
export type SyllabusTier = 'curriculum' | 'info-material'

/** 微粒分组类别 */
export type MoleculeCategory = 'Basic' | 'Organic_Asym' | 'Ion' | 'Expanded'

/** VSEPR 电子对构型类型 */
export type VseprGeometryType =
  | 'linear'
  | 'trigonal_planar'
  | 'tetrahedral'
  | 'trigonal_bipyramidal'
  | 'octahedral'

/** 分子实际空间构型 */
export type MolecularGeometryType =
  | 'linear'
  | 'trigonal_planar'
  | 'bent'
  | 'tetrahedral'
  | 'trigonal_pyramidal'
  | 'square_planar'
  | 'trigonal_bipyramidal'
  | 'octahedral'

/** 3D 显示模式 */
export type DisplayMode = 'ball_stick' | 'vsepr_cloud' | 'hybrid_orbital' | 'repulsion_demo'

/** 杂化类型统一格式化为高中化学规范上标字符串 */
export function formatHybridization(h: HybridizationType): string {
  switch (h) {
    case 'sp':
      return 'sp'
    case 'sp2':
      return 'sp²'
    case 'sp3':
      return 'sp³'
    case 'none':
      return '仅电子域模型（不要求杂化）'
  }
}

/** 异种配位原子电子需求项（如 HCHO、HCN、CH₃Cl、C₂H₄、C₂H₂） */
export interface LigandDemandTerm {
  symbol: string
  count: number
  need: number
}

/** 未杂化 p 轨道方向节点（用于 π 键来源可视化） */
export interface UnhybridizedPOrbital {
  atomId: string
  direction: [number, number, number]
}

/** 元素原子 3D 节点参数 */
export interface AtomNode {
  id: string
  symbol: string
  elementName: string
  role: 'center' | 'terminal'
  /** 相对场景原点的 3D 逻辑笛卡尔坐标 [x, y, z] */
  position: [number, number, number]
  color: string
  radius: number
}

/** 孤电子对 3D 节点参数 */
export interface LonePairNode {
  id: string
  /** 孤电子对的方向向量 [x, y, z] */
  direction: [number, number, number]
  label: string
  /** 所属中心原子 ID（默认取第一个 center） */
  atomId?: string
}

/**
 * σ 骨架键（每个成键原子对一条边，无方向性区分）
 *
 * 口径约定（与 `sigmaBonds` / `piBonds` 严格一致）：
 *   - 一条边 = 一对相邻成键原子之间的 σ 键；
 *   - `bondOrder` 为平均键级 = (σ 键数 + π 键数) / 边数（多中心分子单边按各自键级表示，整分子 Σ bondOrder = σ + π）；
 *     离域 π 键（如 SO₂/O₃/NO₂⁻ 的 Π₃⁴、SO₃/CO₃²⁻/NO₃⁻ 的 Π₄⁶）按整体计 1 个 π 键，
 *     因此其平均键级可为非整数（1.5 或 4/3）。
 *   - 恒有不变式：Σ bondOrder = sigmaBonds + piBonds，且 bonds.length = sigmaBonds。
 */
export interface BondEdge {
  id: string
  fromAtomId: string
  toAtomId: string
  /** 平均键级；非整数表示离域 π 键均摊（如 1.5、4/3） */
  bondOrder: number
}

/** 键角标注节点 */
export interface BondAngleData {
  id: string
  atom1Id: string
  centerAtomId: string
  atom2Id: string
  angleDegree: number
  displayLabel: string
}

/** 必考分子/离子数据节点 */
export interface VseprMoleculeData {
  id: string
  formula: string
  name: string
  syllabusTier: SyllabusTier
  category: MoleculeCategory
  centerAtomSymbol: string
  /** 中心原子价电子数 a (主族元素即最外层电子数) */
  centerValenceElectrons: number
  /** 配位原子数 x (单中心时等于 σ 键数；多中心时为所聚焦中心原子的配位原子数) */
  terminalAtomCount: number
  /** 每个配位原子最多能结合的电子数 b (H/卤素为 1, O/S 为 2, N 为 3) */
  terminalAtomElectronNeed: number
  /** 异种配位原子或含碳碳多重键时，分项列出各配位原子的电子需求 */
  ligandTerms?: LigandDemandTerm[]
  /** 离子电荷 q (阴离子为负，阳离子为正) */
  charge: number

  /** 是否为多中心分子（如 C₂H₄、C₂H₂），VSEPR 计算聚焦于单个中心碳原子 */
  isMultiCenter?: boolean
  /** 多中心分子的 VSEPR 聚焦中心原子 ID */
  focusCenterAtomId?: string

  /** 价层电子对数 x + (a ± q - xb) / 2 */
  vseprPairs: number
  /** 孤电子对数 (a ± q - xb) / 2 */
  lonePairs: number
  /** 聚焦中心原子的 σ 键电子对数 x */
  bondPairs: number
  hybridization: HybridizationType
  vseprGeometry: VseprGeometryType
  vseprGeometryName: string
  molecularGeometry: MolecularGeometryType
  molecularGeometryName: string
  theoreticalAngle: number
  actualAngle: number

  atoms: AtomNode[]
  bonds: BondEdge[]
  lonePairNodes: LonePairNode[]
  angles: BondAngleData[]
  unhybridizedPOrbitals?: UnhybridizedPOrbital[]
  /** 理想 VSEPR 角度下的原子坐标（用于静电排斥压缩动画插值） */
  idealAtomPositions?: Record<string, [number, number, number]>

  examNotes: string

  /** 整分子 σ 键总数 (高考必考) */
  sigmaBonds: number
  /** 整分子 π 键总数 (高考必考) */
  piBonds: number
  /** π 键类型说明（如离域大 π 键 Π₃⁴ / Π₄⁶ 或定域 π 键） */
  piBondNote?: string
  /** 分子极性判断（仅中性分子表征极性/非极性；离子表征空间对称/非对称） */
  polarity: 'polar' | 'nonpolar'
  /** 极性/对称性判断理由 */
  polarityReason: string
  /** 键角多值或特殊标注 (如 PCl₅ 为 90° / 120°) */
  angleDisplay?: string
}

/** 化学计算 Hook 导出结果 */
export interface VseprChemistryResult {
  currentMolecule: VseprMoleculeData
  vseprFormulaText: string
  vseprCalculationSteps: string
  lonePairRepulsionDescription: string
}
