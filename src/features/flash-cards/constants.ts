import type { FlashCard } from './types'
import { INORGANIC_REDOX_CARDS } from './data/inorganicRedoxCards'
import { PRINCIPLE_STRUCTURE_CARDS } from './data/principleStructureCards'
import { ORGANIC_EXPERIMENT_CARDS } from './data/organicExperimentCards'
import { EXPERIMENT_TEMPLATE_CARDS } from './data/experimentTemplateCards'

export const FLASH_CARDS: FlashCard[] = [
  ...INORGANIC_REDOX_CARDS,
  ...PRINCIPLE_STRUCTURE_CARDS,
  ...ORGANIC_EXPERIMENT_CARDS,
  ...EXPERIMENT_TEMPLATE_CARDS,
]

export const FLASH_CARD_CATEGORIES = [
  { value: 'all', label: '全部专题 (36)' },
  { value: 'experiment-templates', label: '实验规范 (11)' },
  { value: 'bleaching-redox', label: '漂白与氧化' },
  { value: 'passivation-acid', label: '钝化与强酸' },
  { value: 'equilibrium-electrochem', label: '平衡与电化学' },
  { value: 'structure-property', label: '物质结构' },
  { value: 'inorganic-facts', label: '无机与 Nₐ' },
  { value: 'organic-experiment', label: '有机实验' },
] as const
