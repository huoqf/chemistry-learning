export type PropertyChainMode = 'crystal-mp' | 'hydrogen-bond' | 'coordination' | 'pi-acidity'

export interface StructurePropertyParams {
  exploreMode: PropertyChainMode
  crystalGroupId: string
  hbondCaseId: string
  coordComplexId: string
  piParticleId: string
  acidityGroupId: string
}

export type CrystalPhaseLabel = '熔点' | '沸点' | '升华点'
export type CrystalParticleKind = 'covalent' | 'ionic' | 'metallic' | 'molecular' | 'layered'

export interface CrystalSubstancePoint {
  formula: string
  name: string
  meltingPointC: number
  displayValue: string
  phaseLabel: CrystalPhaseLabel
  particleKind: CrystalParticleKind
  crystalType: string
  dominantForce: string
  reason: string
}

export interface CrystalMeltingGroup {
  id: string
  title: string
  shortLabel: string
  metricType: 'melting' | 'boiling'
  isHydrideChart?: boolean
  coreRule: string
  examTrap: string
  items: CrystalSubstancePoint[]
}

export interface HydridePeriodPoint {
  period: number
  formula: string
  bpC: number
}

export interface HydrideFamilySeries {
  family: string
  label: string
  colorKey: 'acid' | 'reactionRate' | 'rateForward' | 'mass'
  points: HydridePeriodPoint[]
}

export type HydrogenBondDiagramKind =
  | 'inter-vs-intra'
  | 'h2o-vs-hf'
  | 'ice-vs-water'
  | 'ethanol-vs-ethane'
  | 'bp-vs-stability'
  | 'supramolecule-crown'

export interface HydrogenBondCase {
  id: string
  title: string
  shortLabel: string
  diagramKind: HydrogenBondDiagramKind
  isIndicative?: boolean
  pairA: {
    name: string
    formula: string
    valueLabel: string
    numericValue: number
    bondType: string
    diagramCaption: string
  }
  pairB: {
    name: string
    formula: string
    valueLabel: string
    numericValue: number
    bondType: string
    diagramCaption: string
  }
  mechanismSummary: string
  examTrap: string
}

export type CoordinationGeometryKind =
  | 'linear-2'
  | 'square-4'
  | 'octahedral-6'
  | 'chelate-4'
  | 'hydrate-hbond-4'

export interface CoordinationComplexPreset {
  id: string
  name: string
  formula: string
  shortLabel: string
  innerFormula: string
  centralIon: string
  emptyOrbitals: string
  ligand: string
  ligandsList: string[]
  donorAtom: string
  coordNumber: number
  geometry: string
  geometryKind: CoordinationGeometryKind
  innerSphere: string
  outerSphere: string
  outerSphereSymbol: string
  hasOuterChloride: boolean
  agclRatioPerMol: number
  testReagentLabel: string
  testResultSummary: string
  sigmaBondCount?: number
  ligandCompareNote?: string
  formationEquation: string
  formationLatex: string
  ionizationEquation: string
  ionizationLatex: string
  phenomenon: string
  examTrap: string
}

export type DelocalizedPiGeometryKind =
  | 'bent-3'
  | 'trigonal-4'
  | 'ring-6'
  | 'pyridine-6'
  | 'pyrrole-5'
  | 'linear-double-3'

export interface DelocalizedPiPreset {
  id: string
  formula: string
  name: string
  notation: string
  atomCountM: number
  electronCountN: number
  piSystemCount: number
  geometryKind: DelocalizedPiGeometryKind
  syllabusTier: '【信息题素材】'
  hybridization: string
  geometry: string
  totalValenceElectrons: number
  sigmaAndLonePairsElectrons: number
  calculationBreakdown: string
  basicityNote?: string
  examNote: string
}

export interface AcidityLadderItem {
  formula: string
  name: string
  pKa: number | null
  pKaDisplay: string
  nonHydroxylOxygen?: number
  electronDirection: 'withdraw' | 'donate' | 'oxo'
  inductiveNote: string
}

export interface AcidityLadderGroup {
  id: string
  title: string
  shortLabel: string
  metricHint: string
  coreRule: string
  items: AcidityLadderItem[]
  examTrap: string
}
