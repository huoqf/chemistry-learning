import { describe, it, expect } from 'vitest'
import { ION_DATA } from '@/features/inorganic-ion-matrix/constants'
import { VALENCE_MATRIX_DATA } from '../valence-matrix'
import { MAIN_GROUP_CONFLICTS } from '@/features/inorganic-ion-matrix/data/conflicts/mainGroupConflicts'
import { TRANSITION_METAL_CONFLICTS } from '@/features/inorganic-ion-matrix/data/conflicts/transitionMetalConflicts'
import { FUNCTIONAL_GROUPS, PROTECTION_GROUPS } from '@/features/organic-functional-matrix/constants'
import { GAS_MATRIX_ITEMS } from '@/features/gas-chain/data/gasMatrixItems'
import { FLASH_CARDS } from '@/features/flash-cards/constants'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '@/features/structure-property-chain/data/structurePropertyData'
import {
  CONDITION_CLEAVAGE_MATRIX,
  ISOMER_COMBINATION_CHEATSHEET,
} from '@/features/organic/mechanism/conditionMatrixData'
import {
  EXTENDED_MECHANISM_DETAILS,
  EXTENDED_CONTRAST_MATRICES,
  EXTENDED_TEACHING_GUIDES,
} from '@/features/organic/mechanism/extendedMechanisms'
import {
  MECHANISM_DETAILS,
  CONTRAST_MATRICES,
  GAOKAO_ADVANCED_TIPS,
  MECHANISM_TEACHING_GUIDES,
} from '@/features/organic/mechanism/constants'
import { REACTION_SYSTEMS } from '@/features/reaction-principle/nexus/hooks/useReactionPrincipleChemistry'
import {
  DIPROTIC_ACIDS,
  PRECIP_HYDROXIDES,
} from '@/features/titration-balance/hooks/useAqueousEquilibria'
import { REAGENT_SCENES } from '@/features/experiment/reagent-step/data/reagentData'
import { VSEPR_MOLECULE_LIST } from '@/features/vsepr-hybrid-3d/data/vseprData'
import {
  HESS_PRESETS,
  BOND_PRESETS,
  THERMO_COMPARE_PRESETS,
  NEUTRALIZATION_CASES,
  ENERGY_PROFILE_PRESETS,
  HESS_TEACHING_GUIDES,
} from '@/features/reaction-principle/hess-law/data/hessLawData'
import {
  PERIODIC_ELEMENTS,
  RADIUS_COMPARE_GROUPS,
  GAOKAO_INFERENCE_CASES,
} from '@/features/element-periodic-property/data/periodicData'
import { AVOGADRO_AUDIT_SAMPLES } from '@/features/avogadro-constant/hooks/avogadroAuditSamples'
import { collectStrings, findClaimViolations } from './helpers/chemistryClaimGuard'

/**
 * 现象/术语“错误表述”守卫（审查项 G9）。
 *
 * `GAOKAO_CHEMISTRY_RULES.md` 第三条禁止失真/超纲现象表述，但原审计只覆盖 `ION_DATA`
 * 一张表（`inorganicChemistryTruthAuditor.test.ts:86-97`），
 * 共存矩阵的文字不在范围内——C2 的“亚硝酸根溶液呈淡蓝色”正是这样漏网的。
 *
 * 本文件把守卫扩展到全部核心内容数据源（价类矩阵、离子共存矩阵、官能团矩阵、气体链、
 * 易错卡、构-性因果链、有机机理与条件断键矩阵），
 * 判定逻辑与错误映射表集中在 `helpers/chemistryClaimGuard.ts`。
 */
const SOURCES: Array<[string, unknown]> = [
  ['VALENCE_MATRIX_DATA', VALENCE_MATRIX_DATA],
  ['ION_DATA', ION_DATA],
  ['MAIN_GROUP_CONFLICTS', MAIN_GROUP_CONFLICTS],
  ['TRANSITION_METAL_CONFLICTS', TRANSITION_METAL_CONFLICTS],
  ['FUNCTIONAL_GROUPS', FUNCTIONAL_GROUPS],
  ['PROTECTION_GROUPS', PROTECTION_GROUPS],
  ['GAS_MATRIX_ITEMS', GAS_MATRIX_ITEMS],
  ['FLASH_CARDS', FLASH_CARDS],
  [
    'STRUCTURE_PROPERTY_DATA',
    {
      CRYSTAL_MELTING_GROUPS,
      HYDROGEN_BOND_CASES,
      COORDINATION_PRESETS,
      DELOCALIZED_PI_PRESETS,
      ACIDITY_LADDER_GROUPS,
    },
  ],
  [
    'ORGANIC_CONDITION_MATRIX',
    {
      CONDITION_CLEAVAGE_MATRIX,
      ISOMER_COMBINATION_CHEATSHEET,
    },
  ],
  [
    'EXTENDED_MECHANISM_DATA',
    {
      EXTENDED_MECHANISM_DETAILS,
      EXTENDED_CONTRAST_MATRICES,
      EXTENDED_TEACHING_GUIDES,
    },
  ],
  [
    'ORGANIC_MECHANISM_CORE',
    {
      MECHANISM_DETAILS,
      CONTRAST_MATRICES,
      GAOKAO_ADVANCED_TIPS,
      MECHANISM_TEACHING_GUIDES,
    },
  ],
  ['REACTION_PRINCIPLE_SYSTEMS', REACTION_SYSTEMS],
  ['AQUEOUS_EQUILIBRIA_PRESETS', { DIPROTIC_ACIDS, PRECIP_HYDROXIDES }],
  ['REAGENT_SCENES', REAGENT_SCENES],
  ['VSEPR_MOLECULE_LIST', VSEPR_MOLECULE_LIST],
  [
    'HESS_LAW_DATA',
    {
      HESS_PRESETS,
      BOND_PRESETS,
      THERMO_COMPARE_PRESETS,
      NEUTRALIZATION_CASES,
      ENERGY_PROFILE_PRESETS,
      HESS_TEACHING_GUIDES,
    },
  ],
  [
    'ELEMENT_PERIODIC_DATA',
    {
      PERIODIC_ELEMENTS,
      RADIUS_COMPARE_GROUPS,
      GAOKAO_INFERENCE_CASES,
    },
  ],
  ['AVOGADRO_AUDIT_SAMPLES', AVOGADRO_AUDIT_SAMPLES],
]

describe('现象/术语错误表述守卫（全数据源）', () => {
  /** 仅采集肯定性/陈述性知识字段，防止后续若引入含错误诱饵选项的字段时被误判 */
  const FACTUAL_FIELDS = new Set([
    'substance',
    'colorText',
    'testReaction',
    'equation',
    'roleDescription',
    'phenomenon',
    'conflictReason',
    'trapNote',
    'description',
    'conclusion',
    'keyPoint',
    'examTip',
    'examTips',
    'examTrap',
    'examNote',
    'notes',
    'purifyReagent',
    'purifyPrinciple',
    'dryingReagent',
    'tailGasReagent',
    'collectMethod',
    'title',
    'explanation',
    'frontTip',
    'backPrinciple',
    'trapExplanation',
    'correctRule',
    'coreRule',
    'summary',
    'mechanismSummary',
    'reason',
    'inductiveNote',
    'pKaDisplay',
    'formationEquation',
    'ionizationEquation',
    'cleavageSite',
    'cleavageFormula',
    'productSummary',
    'ruleTip',
    'memoryTip',
    'condition',
    'rule',
    'example',
    'coreQuestion',
    'observationGuide',
    'reactionA',
    'reactionB',
    'name',
    'subtitle',
    'points',
    'saltReason',
    'hydroxideFormula',
    'protectionReagent',
    'protectionEquation',
    'deprotectionCondition',
    'deprotectionEquation',
    'examSignificance',
    'trapWarning',
    'phaseNote',
    'deviationReason',
    'stateNote',
  ])

  for (const [name, data] of SOURCES) {
    it(`${name} 的文本不得出现已登记的错误表述`, () => {
      const allStrings = collectStrings(data, name)
      const factualStrings = collectStrings(data, name, FACTUAL_FIELDS)
      const strings = factualStrings.length > 0 ? factualStrings : allStrings

      // 反向保护：确保确实扫到了内容，避免字段改名后“空扫描假绿”
      expect(strings.length, `${name} 未采集到任何字符串`).toBeGreaterThan(5)

      const violations: string[] = []
      for (const { source, text } of strings) {
        for (const entry of findClaimViolations(text)) {
          violations.push(`${source}: “${text}” → ${entry.reason}`)
        }
      }

      expect(violations).toEqual([])
    })
  }

  it('守卫必须真的能拦住目标错误表述（自检）', () => {
    // 自检 1：错误表述应被命中
    expect(findClaimViolations('向 NaNO₂ 溶液中滴加稀盐酸，溶液呈淡蓝色，管口产生红棕色气体。').length).toBeGreaterThan(0)
    expect(findClaimViolations('末端炔生成黄色炔银沉淀').length).toBeGreaterThan(0)
    expect(findClaimViolations('乙炔可采用向上排空气法收集').length).toBeGreaterThan(0)
    expect(findClaimViolations('压强增大导致 Kp 增大。').length).toBeGreaterThan(0)
    expect(findClaimViolations('利用吉布斯-亥姆霍兹判据判断反应自发方向。').length).toBeGreaterThan(0)
    expect(findClaimViolations('中心离子采取 dsp² 杂化，属于平面正方形。').length).toBeGreaterThan(0)
    expect(findClaimViolations('高氯酸 \\text{p}K_a = -8，酸性极强。').length).toBeGreaterThan(0)
    expect(findClaimViolations('SO₂ 含 \\Pi^3_4 离域大 π 键。').length).toBeGreaterThan(0)

    // 自检 2：正确表述（含否定/澄清）不应被误伤
    expect(findClaimViolations('亚硝酸盐溶液无色，酸化后逸出无色 NO，管口遇空气变红棕色 NO₂。').length).toBe(0)
    expect(findClaimViolations('过氧化物效应只适用于 HBr，HCl 无此效应，产物仍为 2-氯丙烷。').length).toBe(0)
    expect(findClaimViolations('乙炔不能用向上排空气法收集，应采用排水集气法。').length).toBe(0)
    expect(findClaimViolations('改变压强不影响平衡常数 Kp，Kp 仅与温度有关。').length).toBe(0)
    expect(findClaimViolations('使用 ΔG = ΔH - TΔS 化学反应方向复合判据判定自发性。').length).toBe(0)
    expect(findClaimViolations('乙酸 pK_a = 4.75，属于一元弱酸。').length).toBe(0)
    expect(findClaimViolations('SO₂ 含 \\Pi_3^4 离域大 π 键（3 中心 4 电子）。').length).toBe(0)
  })
})
