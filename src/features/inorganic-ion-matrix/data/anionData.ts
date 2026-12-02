import type { IonItem } from '../types'
import { HALOGEN_ANIONS } from './halogenAnions'
import { OXOACID_ANIONS } from './oxoacidAnions'
import { GAOKAO_EXTENDED_ANIONS } from './gaokaoExtendedAnions'

export { HALOGEN_ANIONS } from './halogenAnions'
export { OXOACID_ANIONS } from './oxoacidAnions'
export { GAOKAO_EXTENDED_ANIONS } from './gaokaoExtendedAnions'

/** 高中化学 25 种核心阴离子全集数据库 (5 种卤素/无氧酸根 + 14 种含氧酸根/弱酸根 + 6 种新高考高频增补阴离子) */
export const ANION_DATA: IonItem[] = [
  // 核心硫酸根与含氧酸根
  OXOACID_ANIONS[0], // SO42-
  // 卤素与无氧酸根
  HALOGEN_ANIONS[0], // Cl-
  HALOGEN_ANIONS[1], // Br-
  HALOGEN_ANIONS[2], // I-
  HALOGEN_ANIONS[3], // F-
  HALOGEN_ANIONS[4], // S2-
  // 其余含氧酸根与弱酸根
  ...OXOACID_ANIONS.slice(1),
  // 新高考高频增补阴离子 (SCN-, HSO3-, HS-, Cr2O72-, CrO42-, C2O42-)
  ...GAOKAO_EXTENDED_ANIONS,
]
