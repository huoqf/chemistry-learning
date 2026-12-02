export type PropertyChainMode = 'crystal-mp' | 'hydrogen-bond' | 'coordination' | 'pi-acidity'

export interface StructurePropertyParams {
  exploreMode: PropertyChainMode
  crystalGroupId: string
  hbondCaseId: string
  coordComplexId: string
  piParticleId: string
  acidityGroupId: string
}

export interface CrystalSubstancePoint {
  formula: string
  name: string
  meltingPointC: number
  crystalType: string
  dominantForce: string
  reason: string
}

export interface CrystalMeltingGroup {
  id: string
  title: string
  shortLabel: string
  coreRule: string
  examTrap: string
  items: CrystalSubstancePoint[]
}

export interface HydrogenBondCase {
  id: string
  title: string
  shortLabel: string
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

export interface CoordinationComplexPreset {
  id: string
  name: string
  formula: string
  shortLabel: string
  centralIon: string
  emptyOrbitals: string
  ligand: string
  ligandsList: string[]
  donorAtom: string
  coordNumber: number
  geometry: string
  innerSphere: string
  outerSphere: string
  agclRatioPerMol: number
  formationEquation: string
  formationLatex: string
  ionizationEquation: string
  ionizationLatex: string
  phenomenon: string
  examTrap: string
}

export interface DelocalizedPiPreset {
  id: string
  formula: string
  name: string
  notation: string
  atomCountM: number
  electronCountN: number
  hybridization: string
  geometry: string
  totalValenceElectrons: number
  sigmaAndLonePairsElectrons: number
  calculationBreakdown: string
  examNote: string
}

export interface AcidityLadderItem {
  formula: string
  name: string
  pKa: number | null
  pKaDisplay: string
  nonHydroxylOxygen?: number
  inductiveNote: string
}

export interface AcidityLadderGroup {
  id: string
  title: string
  shortLabel: string
  coreRule: string
  items: AcidityLadderItem[]
  examTrap: string
}
