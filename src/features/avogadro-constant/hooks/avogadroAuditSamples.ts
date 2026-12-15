import type {
  AvogadroParams,
  AvogadroResult,
  ElectrolyteTrapItem,
  RedoxTrapItem,
  StateTrapItem,
  StructureTrapItem,
} from '../types'
import { calculateStateVolumeTrap } from './avogadroStateCalculations'
import { calculateStructureBondsTrap } from './avogadroStructureCalculations'
import { calculateElectrolyteHydrolysisTrap } from './avogadroSolutionCalculations'
import { calculate5StepMatrix, calculateRedoxElectronTrap } from './avogadroRedoxCalculations'

export const STATE_ITEMS: StateTrapItem[] = [
  'SO3',
  'CCl4',
  'H2O',
  'CH3OH',
  'HF',
  'Cl2',
  'O2',
  'He',
  'neopentane',
  'O2-O3-mix',
  'CO-N2-mix',
]

export const STRUCTURE_ITEMS: StructureTrapItem[] = [
  'P4',
  'diamond',
  'graphite',
  'SiO2',
  'Na2O2',
  'D2O',
  'T2O',
  'S8',
  'ice',
  'NH4Cl',
  'benzene',
  'ethylene',
  'Cu-NH3-4',
  'OH-radical',
]

export const ELECTROLYTE_ITEMS: ElectrolyteTrapItem[] = [
  'CH3COOH',
  'FeCl3',
  'Na2CO3',
  'NH4Cl',
  'NaHSO4-molten',
  'pureH2O',
  'missing-volume',
  'solvent-oxygen',
]

export const REDOX_ITEMS: RedoxTrapItem[] = [
  'Cl2-NaOH',
  'Na2O2-H2O',
  'NO2-H2O',
  'Cu-S',
  'SO2-O2-reversible',
  'NO2-N2O4-reversible',
  'Fe-HNO3',
  'Cl2-H2O',
  'MnO2-concHCl',
  'Fe-passivation',
  'CH4-Cl2-sub',
  'electrolysis-Cu',
]

export interface AvogadroRawAuditSample {
  id: string
  result: AvogadroResult
}

/**
 * 从真实 formulaLatex 自动提取纯化学反应方程式（剔除 \overset 价态标注、\implies 推导与非方程式箭头），
 * 避免手工维护方程式副本导致与计算层漂移。
 */
export function extractPureEquations(formulaLatex: string): string[] {
  const segments = formulaLatex.split(/\\quad\s*\|\s*\\quad/)
  const equations: string[] = []

  for (const rawSeg of segments) {
    // 取 \implies 左侧（若有）
    const beforeImplies = rawSeg.split(/\\implies/)[0]?.trim() ?? ''
    if (!beforeImplies) continue

    // 剥离 \overset{...}{\text{...}} 与 \overset{...}{...}
    let cleaned = beforeImplies
      .replace(/\\overset\{[^{}]*\}\{\\text\{([^{}]*)\}\}/g, '\\text{$1}')
      .replace(/\\overset\{[^{}]*\}\{([^{}]*)\}/g, '$1')
      .replace(/\\text\{(?:熔融|水溶液):\s*([^}]*)\}/g, '\\text{$1}')
      .replace(/\s*\(\\text\{[^}]*\}[^)]*\)\s*$/g, '')
      .trim()

    // 剥离末尾类似 (伴随多步取代... 的未闭合或说明括号
    cleaned = cleaned.replace(/\s*\([^)]*$/g, '').trim()

    const hasReactionOp = /=|\\xlongequal|\\rightleftharpoons|\\xrightarrow/.test(cleaned)
    if (!hasReactionOp) continue
    // 排除数学定义式（M(...) =, N(...) =, N_A, g/mol）与纯定性文字说明
    if (/表面生成|固体|液体|气态|标况|常温|g\/mol|N_\{\\text\{A\}\}|\\text\{[NM]\}\(|[NM]\(/.test(cleaned)) continue

    equations.push(cleaned)
  }

  return equations
}

function buildRawAuditSamples(): AvogadroRawAuditSample[] {
  const samples: AvogadroRawAuditSample[] = []
  const baseParams: AvogadroParams = {
    trapCategory: 'state-volume',
    stateItem: 'SO3',
    structureItem: 'P4',
    electrolyteItem: 'CH3COOH',
    redoxItem: 'Cl2-NaOH',
    amountValue: 22.4,
    amountUnit: 'L',
    temperatureCondition: 'standard',
    solutionVolume: 1,
    solutionConcentration: 0.1,
    matrixStepIndex: 0,
  }

  for (const item of STATE_ITEMS) {
    for (const cond of ['standard', 'ambient'] as const) {
      const vm = cond === 'standard' ? 22.4 : 24.5
      samples.push({
        id: `state:${item}:${cond}:L`,
        result: calculateStateVolumeTrap(item, 22.4, 'L', cond, vm),
      })
      samples.push({
        id: `state:${item}:${cond}:g`,
        result: calculateStateVolumeTrap(item, 48, 'g', cond, vm),
      })
    }
  }

  for (const item of STRUCTURE_ITEMS) {
    samples.push({
      id: `structure:${item}:mol`,
      result: calculateStructureBondsTrap(item, 1, 'mol'),
    })
    samples.push({
      id: `structure:${item}:g`,
      result: calculateStructureBondsTrap(item, 60, 'g'),
    })
  }

  for (const item of ELECTROLYTE_ITEMS) {
    samples.push({
      id: `solution:${item}:g`,
      result: calculateElectrolyteHydrolysisTrap(item, 1, 0.1, 100, 'g'),
    })
    if (item === 'NaHSO4-molten') {
      samples.push({
        id: `solution:${item}:mol`,
        result: calculateElectrolyteHydrolysisTrap(item, 1, 0.1, 1, 'mol'),
      })
    }
  }

  for (const item of REDOX_ITEMS) {
    samples.push({
      id: `redox:${item}:standard:mol`,
      result: calculateRedoxElectronTrap(item, 1, 'mol', 'standard', 22.4),
    })
    samples.push({
      id: `redox:${item}:ambient:L`,
      result: calculateRedoxElectronTrap(item, 24.5, 'L', 'ambient', 24.5),
    })
    samples.push({
      id: `redox:${item}:standard:g`,
      result: calculateRedoxElectronTrap(item, 71, 'g', 'standard', 22.4),
    })
  }

  for (let i = 0; i < 5; i++) {
    samples.push({
      id: `matrix:${i}`,
      result: calculate5StepMatrix({ ...baseParams, trapCategory: '5-step-matrix', matrixStepIndex: i }, 22.4),
    })
  }

  return samples
}

export const AVOGADRO_RAW_AUDIT_SAMPLES: AvogadroRawAuditSample[] = buildRawAuditSamples()

/**
 * 全量阿伏加德罗常数子模型审计样本，接入 chemistryClaimGuard 与 equationsBalanceScan
 */
export const AVOGADRO_AUDIT_SAMPLES = AVOGADRO_RAW_AUDIT_SAMPLES.map((sample) => ({
  id: sample.id,
  title: sample.result.title,
  subtitle: sample.result.subtitle,
  keyPointAnalysis: sample.result.keyPointAnalysis,
  substanceWarnings: sample.result.substanceWarnings,
  correctAnswerSummary: sample.result.correctAnswerSummary,
  teachingPrompt: sample.result.teachingPrompt,
  trapExplanations: sample.result.particleStats.map((s) => s.trapExplanation).filter(Boolean),
  stepByStepMatrix: sample.result.stepByStepMatrix,
  chemicalEquations: extractPureEquations(sample.result.formulaLatex),
}))
