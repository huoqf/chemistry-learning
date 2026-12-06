import type { CellParams } from '@/components/Chemistry3D'

/** 原子均摊类型 */
export type AtomLocationType = 'corner' | 'edge' | 'face' | 'body' | 'internal'

/** 晶体四大类型 */
export type CrystalCategory = 'ionic' | 'metallic' | 'covalent' | 'molecular'

/** 晶胞几何类型 */
export type CellGeometryType =
  | 'cubic'
  | 'tetragonal'
  | 'hexagonal-parallelepiped'
  | 'hexagonal-prism'

/** 晶胞边长展示/计算单位 */
export type LengthUnit = 'pm' | 'nm'

/** 原子位点规格 */
export type AtomSpec = {
  id: string
  element: string
  fracPos: [number, number, number]
  locationType: AtomLocationType
  /** 均摊份额 (如 1/8, 1/4, 1/2, 1) */
  sharingRatio: number
  /** 位置说明 (如 '顶点 (1/8)') */
  sharingLabel: string
  color: string
  radius: number
  /** 紧密堆积真实相切刚球半径 (如 Cu 约为 0.3535，Fe 约为 0.433) */
  tangentRadius?: number
  label?: string
  /** 是否在均摊统计表中排除（如 CO₂ 分子的装饰性 O 原子，避免重复计入分子个数） */
  excludeFromCount?: boolean
  /** excludeFromCount 为 true 时记录所属分子/微粒，用于透视筛选联动 */
  parentElement?: string
}

/** 键/晶格连线规格 */
export type BondSpec = {
  fromIndex: number
  toIndex: number
  color?: string
}

/** 晶胞类型标识 (12 大高考典型晶胞) */
export type CrystalTypeId =
  | 'nacl'
  | 'cscl'
  | 'caf2'
  | 'zns'
  | 'catio3'
  | 'cu-fcc'
  | 'fe-bcc'
  | 'diamond'
  | 'co2'
  | 'tio2-tetragonal'
  | 'hcp-mg'
  | 'hex-prism-mg'

/** 单种元素均摊统计 */
export type ElementCountDetail = {
  element: string
  color: string
  cornerCount: number
  edgeCount: number
  faceCount: number
  bodyCount: number
  internalCount: number
  netCount: number // 归一化后的净个数 N
  cornerDetailFormula?: string // 如 "4×1/12 + 4×1/6" 或 "8×1/8"
  cornerUnitLabel?: string // 如 '1/8'、'1/12, 1/6'、'1/6'
}

/** 展示/切割模式 */
export type DisplayMode = 'default' | 'exploded' | 'cutting' | 'geometry'

/** 模型视觉呈现风格：晶格骨架点阵 vs 紧密堆积刚球相切 */
export type ModelStyle = 'ball-stick' | 'space-filling'

/** 相切几何辅助线规格 */
export type TangentLineSpec = {
  startFrac: [number, number, number]
  endFrac: [number, number, number]
  label?: string
  color?: string
}

/** 晶胞完整数据定义 */
export type CrystalTypeData = {
  id: CrystalTypeId
  name: string
  chemicalFormula: string
  crystalCategory: CrystalCategory
  cellGeometryType: CellGeometryType
  description: string
  cellParams: CellParams
  defaultEdgeLengthPm: number
  defaultHeightPm?: number // 针对四方/六方晶胞的 c
  molarMass: number // g/mol
  atoms: AtomSpec[]
  bonds: BondSpec[]
  /** 几何相切或比例关系说明 (如 4r = √2 a) */
  tangentFormulaLatex: string
  tangentDescription: string
  coordNumberDescription: string
  /** 同种微粒最近邻配位数 */
  sameIonCoordDescription?: string
  /** 四面体/八面体空隙填充率说明 */
  voidFillingDescription?: string
  /** 原点平移等价晶胞说明 */
  originShiftNote?: string
  /** 课标三层归属标注说明 */
  syllabusTierNote?: string
  /** 专属相切几何辅助线段 */
  tangentLines?: TangentLineSpec[]
  /** 各元素紧密堆积真实相切半径 (微观相切几何真实比例) */
  tangentRadii: Record<string, number>
}

/** 高考求解模式：代数符号推导 vs 真实常数代入 */
export type CalculationMode = 'algebraic' | 'numerical'

/** 计算导出结果 */
export type CrystalCalculationResult = {
  calculationMode: CalculationMode
  lengthUnit: LengthUnit
  unitScaleExponent: -30 | -21
  edgeLengthDisplay: string
  heightDisplay?: string
  elementDetails: ElementCountDetail[]
  formulaRatioStr: string // 如 "Na₄Cl₄ ➔ 4 NaCl"
  totalZ: number // 净公式单位数 Z
  cellMassGram: number // 单个晶胞质量 (g)
  cellMassLatex: string // 质量公式 Latex
  cellVolumeCm3: number // 晶胞体积 (cm³)
  cellVolumeLatex: string // 体积公式 Latex
  densityValue: number // 晶胞密度 (g/cm³)
  densityLatex: string // 当前模式下的密度公式 Latex
  densityAlgebraicLatex: string // 纯字母代数式 (高考标准采分)
  densityNumericalLatex: string // 真实数值代入式 (含 10^-30 / 10^-21 换算)
  naReverseFormulaLatex: string // N_A 反推代数表达式
  spaceOccupancyPercent?: number // 空间利用率 %
  spaceOccupancyLatex?: string // 空间利用率 Latex Formula
}
