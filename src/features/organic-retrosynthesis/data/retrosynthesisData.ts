import type { RetrosynthesisModelId, RetrosynthesisModelData } from '../types'
import {
  GAOKAO_PROTECTION_CHEAT_SHEET,
  BENZENE_DIRECTING_RULES,
} from './retrosynthesisCheatSheet'
import {
  MODEL_TEXTBOOK_ESTER_ROUTE,
  MODEL_DOUBLE_BOND_PROTECTION,
  MODEL_PHENOL_PROTECTION_OXIDATION,
} from './textbookSynthesisModels'
import {
  MODEL_CYANO_CHAIN_EXTENSION,
  MODEL_CARBON_CARBON_BUILDER,
  MODEL_DIELS_ALDER_ACETAL,
} from './carbonChainBuilderModels'

export { GAOKAO_PROTECTION_CHEAT_SHEET, BENZENE_DIRECTING_RULES }

export const RETRO_MODEL_ORDER: RetrosynthesisModelId[] = [
  'textbook-ester-route',
  'double-bond-protection',
  'phenol-protection-oxidation',
  'cyano-chain-extension',
  'carbon-carbon-builder',
  'diels-alder-acetal',
]

export const RETRO_MODELS_DATA: Record<RetrosynthesisModelId, RetrosynthesisModelData> = {
  'textbook-ester-route': MODEL_TEXTBOOK_ESTER_ROUTE,
  'double-bond-protection': MODEL_DOUBLE_BOND_PROTECTION,
  'phenol-protection-oxidation': MODEL_PHENOL_PROTECTION_OXIDATION,
  'cyano-chain-extension': MODEL_CYANO_CHAIN_EXTENSION,
  'carbon-carbon-builder': MODEL_CARBON_CARBON_BUILDER,
  'diels-alder-acetal': MODEL_DIELS_ALDER_ACETAL,
}
