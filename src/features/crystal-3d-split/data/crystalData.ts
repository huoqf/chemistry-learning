import type { CrystalTypeData, CrystalTypeId } from '../types'
import { CUBIC_IONIC_CRYSTALS } from './cubicIonicCrystals'
import { METALLIC_COVALENT_MOLECULAR_CRYSTALS } from './metallicAndCovalentCrystals'
import { NON_CUBIC_CRYSTALS } from './nonCubicCrystals'

/** 12 大高考典型晶胞预设数据库 (离子 / 金属 / 共价 / 分子四大晶体 + 四大晶系全覆盖) */
export const CRYSTAL_DATA_MAP: Record<CrystalTypeId, CrystalTypeData> = {
  ...CUBIC_IONIC_CRYSTALS,
  ...METALLIC_COVALENT_MOLECULAR_CRYSTALS,
  ...NON_CUBIC_CRYSTALS,
}
