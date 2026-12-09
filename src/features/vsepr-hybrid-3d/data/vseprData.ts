import type { VseprMoleculeData } from '../types'
import { BASIC_MOLECULES } from './basicMolecules'
import { ORGANIC_AND_ASYM_MOLECULES } from './organicAndAsymMolecules'
import { ION_SPECIES } from './ionSpecies'
import { EXPANDED_SPECIES } from './expandedSpecies'

/**
 * 37 种分子/离子数据库：33 种【教材主线】必考微粒 + 4 种【信息题素材】超价电子域微粒
 *
 * 【σ/π 计数口径（全库统一，与高考答案一致）】
 *   σ 键数 = `sigmaBonds` = `bonds.length`
 *   π 键数 = `piBonds`，其中离域大 π 键（Π₃⁴ / Π₄⁶，【信息题素材】记号）整体计为 1 个 π 键：
 *     - SO₂ / O₃ / NO₂⁻      : 2σ + 1 个 Π₃⁴      -> piBonds = 1
 *     - SO₃ / CO₃²⁻ / NO₃⁻   : 3σ + 1 个 Π₄⁶      -> piBonds = 1
 *     - CO₂ / CS₂ / HCN / C₂H₂ : 2 个 π 键         -> piBonds = 2
 *     - HCHO / COCl₂ / C₂H₄  : 1 个定域 π 键      -> piBonds = 1
 *   注：SO₄²⁻ / SO₃²⁻ / ClO₄⁻ / ClO₃⁻ 按高中八隅体配位键口径记 `piBonds = 0`。
 *   `bonds[].bondOrder` 为各键键级，整分子满足不变式：Σ bondOrder = sigmaBonds + piBonds。
 */
export const VSEPR_MOLECULE_LIST: VseprMoleculeData[] = [
  ...BASIC_MOLECULES,
  ...ORGANIC_AND_ASYM_MOLECULES,
  ...ION_SPECIES,
  ...EXPANDED_SPECIES,
]

/** 简易 Map 索引 */
export const VSEPR_MOLECULE_MAP: Record<string, VseprMoleculeData> = {}
VSEPR_MOLECULE_LIST.forEach((m) => {
  VSEPR_MOLECULE_MAP[m.id] = m
})
