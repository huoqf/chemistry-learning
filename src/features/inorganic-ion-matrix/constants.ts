import type { IonItem } from './types'
import { CATION_DATA } from './data/cationData'
import { ANION_DATA } from './data/anionData'

export { CATION_DATA } from './data/cationData'
export { ANION_DATA } from './data/anionData'
export { COEXISTENCE_CONFLICTS } from './data/coexistenceConflicts'

/** 高中化学 40 种核心阴阳离子全集 (15 阳离子 + 25 阴离子) */
export const ION_DATA: IonItem[] = [...CATION_DATA, ...ANION_DATA]
