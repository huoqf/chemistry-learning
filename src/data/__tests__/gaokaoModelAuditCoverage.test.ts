import { describe, it, expect } from 'vitest'
import { gaokaoModels } from '../gaokaoModels'
import { findClaimViolations } from './helpers/chemistryClaimGuard'

const ALL_TEST_FILES = new Set(
  Object.keys(import.meta.glob('/src/**/*.test.{ts,tsx}')).map((p) =>
    p.replace(/^\//, '')
  )
)

const CLAIM_GUARD_TEST_SRC =
  Object.values(
    import.meta.glob<string>('./chemistryClaimGuard.test.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
  )[0] ?? ''

const BALANCE_SCAN_TEST_SRC =
  Object.values(
    import.meta.glob<string>('./equationsBalanceScan.coverage.test.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
  )[0] ?? ''

/**
 * 19 大高考母题专属科学性/单测覆盖元守卫（防止新增或改造母题漏接测试）。
 *
 * 每个已注册在 `gaokaoModels` 中的母题 ID 都必须在此映射至少一个真实存在于源码树中的单测文件。
 */
const MODEL_TEST_COVERAGE_MAP: Record<string, string[]> = {
  'model-valence-matrix': [
    'src/data/__tests__/valenceMatrixChemistryAudit.test.ts',
    'src/data/__tests__/valenceMatrixData.test.ts',
  ],
  'model-ion-matrix': [
    'src/features/inorganic-ion-matrix/__tests__/inorganicChemistryTruthAuditor.test.ts',
  ],
  'model-organic-matrix': [
    'src/features/organic-functional-matrix/__tests__/chemistryTruthAuditor.test.ts',
  ],
  'model-reagent-step': [
    'src/features/experiment/reagent-step/__tests__/useReagentChemistry.test.ts',
  ],
  'model-flash-cards': [
    'src/features/flash-cards/__tests__/flashCardsEquation.test.ts',
  ],
  'model-titration-balance': [
    'src/features/titration-balance/__tests__/titrationTruthAuditor.test.ts',
  ],
  'model-electrochemical-twin': [
    'src/features/electrochemical-twin/__tests__/electrochemicalTruthAuditor.test.ts',
  ],
  'model-crystal-3d-split': [
    'src/features/crystal-3d-split/hooks/__tests__/useCrystalChemistry.test.ts',
  ],
  'model-reaction-principle-nexus': [
    'src/features/reaction-principle/nexus/__tests__/useReactionPrincipleChemistry.test.ts',
  ],
  'model-vsepr-hybrid-3d': [
    'src/features/vsepr-hybrid-3d/__tests__/vseprChemistryTruthAuditor.test.ts',
  ],
  'model-organic-mechanism': [
    'src/features/organic/mechanism/__tests__/OrganicMechanismCanvas.test.tsx',
    'src/features/organic/mechanism/__tests__/organicMechanismTruthAuditor.test.tsx',
  ],
  'model-hess-law': [
    'src/features/reaction-principle/hess-law/hooks/__tests__/useHessLawChemistry.test.ts',
    'src/features/reaction-principle/hess-law/__tests__/hessLawTruthAuditor.test.tsx',
  ],
  'model-element-periodic-property': [
    'src/features/element-periodic-property/__tests__/elementPeriodicChemistry.test.ts',
  ],
  'model-avogadro-constant': [
    'src/features/avogadro-constant/hooks/__tests__/useAvogadroChemistry.test.ts',
    'src/features/avogadro-constant/__tests__/avogadroTruthAuditor.test.ts',
  ],
  'model-organic-retrosynthesis': [
    'src/features/organic-retrosynthesis/__tests__/organicRetrosynthesisChemistry.test.ts',
  ],
  'model-structure-property-chain': [
    'src/features/structure-property-chain/__tests__/structurePropertyTruthAuditor.test.tsx',
  ],
  'model-gas-chain': [
    'src/features/gas-chain/__tests__/GasChainChemistry.test.ts',
  ],
  'model-industrial-flow': [
    'src/features/industrial-flow/__tests__/industrialChemistryTruthAuditor.test.ts',
  ],
  'model-titration-error-purity': [
    'src/features/titration-error-purity/__tests__/consistencyGuards.test.ts',
  ],
}

describe('高考母题科学性覆盖与数据源守卫元审计', () => {
  it('每个已注册高考母题都必须绑定至少 1 个真实存在的专属科学性单测', () => {
    expect(ALL_TEST_FILES.size).toBeGreaterThan(50)
    const missingRegistrations: string[] = []
    const missingFiles: string[] = []

    for (const model of gaokaoModels) {
      const testPaths = MODEL_TEST_COVERAGE_MAP[model.id]
      if (!testPaths || testPaths.length === 0) {
        missingRegistrations.push(model.id)
        continue
      }
      for (const relPath of testPaths) {
        if (!ALL_TEST_FILES.has(relPath)) {
          missingFiles.push(`${model.id} -> ${relPath}`)
        }
      }
    }

    expect(missingRegistrations, '存在未登记科学性单测的母题 ID').toEqual([])
    expect(missingFiles, '映射的科学性单测文件不存在').toEqual([])
  })

  it('gaokaoModels 元数据描述与考点汇总不得出现超纲或失真表述', () => {
    const violations: string[] = []
    for (const model of gaokaoModels) {
      const texts = [model.title, model.subtitle, model.description, ...model.examPointSummary]
      for (const text of texts) {
        for (const v of findClaimViolations(text)) {
          violations.push(`[${model.id}] “${text}” -> ${v.reason}`)
        }
      }
    }

    expect(violations).toEqual([])
  })

  it('方程式守恒扫描与错误表述守卫必须覆盖全部关键新增数据源', () => {
    expect(CLAIM_GUARD_TEST_SRC.length).toBeGreaterThan(200)
    expect(BALANCE_SCAN_TEST_SRC.length).toBeGreaterThan(200)

    for (const key of [
      'VALENCE_MATRIX_DATA',
      'STRUCTURE_PROPERTY_DATA',
      'ORGANIC_CONDITION_MATRIX',
      'EXTENDED_MECHANISM_DATA',
      'ORGANIC_MECHANISM_CORE',
      'REACTION_PRINCIPLE_SYSTEMS',
      'AQUEOUS_EQUILIBRIA_PRESETS',
      'HESS_LAW_DATA',
    ]) {
      expect(CLAIM_GUARD_TEST_SRC, `chemistryClaimGuard.test.ts 缺少数据源 ${key}`).toContain(key)
    }

    for (const key of [
      'VALENCE_MATRIX_DATA',
      'COORDINATION_PRESETS',
      'CONDITION_CLEAVAGE_MATRIX',
      'HESS_LAW_DATA',
      'modelQuizMap',
    ]) {
      expect(BALANCE_SCAN_TEST_SRC, `equationsBalanceScan.coverage.test.ts 缺少数据源 ${key}`).toContain(key)
    }
  })
})
