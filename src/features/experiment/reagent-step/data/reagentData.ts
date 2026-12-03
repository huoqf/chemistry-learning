import type { ReagentSceneId, ReagentSceneConfig } from '../types'
import { COMPETITION_SCENES } from './competitionScenes'
import { CONVERSION_SCENES } from './conversionScenes'

export const REAGENT_SCENES: Record<ReagentSceneId, ReagentSceneConfig> = {
  'multi-cation-comp': COMPETITION_SCENES['multi-cation-comp'],
  'al-amphoteric': COMPETITION_SCENES['al-amphoteric'],
  'carbonate-hcl': COMPETITION_SCENES['carbonate-hcl'],
  'redox-comp': COMPETITION_SCENES['redox-comp'],
  'ag-trans': CONVERSION_SCENES['ag-trans'],
  'fe-air-ox': CONVERSION_SCENES['fe-air-ox'],
  'cu-ammonia': CONVERSION_SCENES['cu-ammonia'],
  'fe-test': CONVERSION_SCENES['fe-test'],
}

export const REAGENT_SCENE_LIST: ReagentSceneConfig[] = Object.values(REAGENT_SCENES)
