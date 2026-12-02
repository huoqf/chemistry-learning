import type { ValenceSubstanceNode, ValenceTransformation } from '@/data/valence-matrix'
import type { KnowledgeNode } from '@/data/types'
import { getKnowledgeNode } from '@/data/knowledgeTree'

/**
 * 格式化化合价显示标签（支持 Fe₃O₄ 的 +2/+3 混合价态标注）
 */
export function formatValenceLabel(valence: number): string {
  if (Math.abs(valence - 2.67) < 0.02) {
    return '+2/+3 (均 +8/3)'
  }
  return valence > 0 ? `+${valence}` : `${valence}`
}

/**
 * 精确化学式与别名语义归一化（剥离中文注释，严格保留配合物/原子团括号，角标对齐）
 */
export function normalizeChemicalFormula(raw: string): string {
  if (!raw) return ''
  return raw
    .trim()
    .replace(/\([^)]*[\u4e00-\u9fa5]+[^)]*\)/g, '')
    .replace(/（[^）]*[\u4e00-\u9fa5]+[^）]*）/g, '')
    .replace(/₀/g, '0').replace(/₁/g, '1').replace(/₂/g, '2')
    .replace(/₃/g, '3').replace(/₄/g, '4').replace(/₅/g, '5')
    .replace(/₆/g, '6').replace(/₇/g, '7').replace(/₈/g, '8')
    .replace(/₉/g, '9').replace(/⁺/g, '+').replace(/⁻/g, '-')
    .replace(/\s+/g, '')
}

export function extractSubstanceTokens(str: string): string[] {
  if (!str) return []
  return str
    .split(/[/,，、或|]/)
    .map(s => normalizeChemicalFormula(s))
    .filter(Boolean)
}

/**
 * 精确化学物质匹配函数（双向 Token 化交集比对，彻底消除带斜杠/别名断联与穿透误匹配）
 */
export function matchesSubstance(field: string, targetSubstance: string): boolean {
  if (!field || !targetSubstance) return false
  const fieldTokens = new Set(extractSubstanceTokens(field))
  const targetTokens = extractSubstanceTokens(targetSubstance)
  return targetTokens.some(t => fieldTokens.has(t))
}

/**
 * 统计元素转化路径中的横向同价（含非氧化还原与同价伴随氧化还原）与纵向变价数量
 */
export function summarizeTransformationDirections(
  items: ValenceSubstanceNode[],
  transformations: ValenceTransformation[]
): { sameValenceCount: number; redoxShiftCount: number; sameValenceCompanionRedoxCount: number } {
  let sameValenceCount = 0
  let redoxShiftCount = 0
  let sameValenceCompanionRedoxCount = 0

  for (const t of transformations) {
    const fromItem = items.find(i => matchesSubstance(t.fromSubstance, i.substance))
    const toItem = items.find(i => matchesSubstance(t.toSubstance, i.substance))
    if (fromItem && toItem && fromItem.valence === toItem.valence) {
      sameValenceCount++
      if (t.type !== 'other') {
        sameValenceCompanionRedoxCount++
      }
    } else {
      redoxShiftCount++
    }
  }

  return { sameValenceCount, redoxShiftCount, sameValenceCompanionRedoxCount }
}

/**
 * 基于广度优先搜索（BFS）推导两个物质间的最短多步转化链（2~3 步）
 */
export function findShortestTransformationPath(
  items: ValenceSubstanceNode[],
  transformations: ValenceTransformation[],
  fromSubstance: string,
  toSubstance: string,
  maxHops = 3
): ValenceTransformation[] | null {
  const startNode = items.find(i => matchesSubstance(fromSubstance, i.substance))
  const endNode = items.find(i => matchesSubstance(toSubstance, i.substance))
  if (!startNode || !endNode || startNode.substance === endNode.substance) {
    return null
  }

  const visited = new Set<string>([startNode.substance])
  const queue: { substance: string; path: ValenceTransformation[] }[] = [
    { substance: startNode.substance, path: [] },
  ]

  while (queue.length > 0) {
    const current = queue.shift()!
    if (current.path.length >= maxHops) continue

    const outgoing = transformations.filter(t => matchesSubstance(t.fromSubstance, current.substance))
    for (const trans of outgoing) {
      const nextNode = items.find(i => matchesSubstance(trans.toSubstance, i.substance))
      if (!nextNode) continue
      const nextPath = [...current.path, trans]
      if (nextNode.substance === endNode.substance) {
        return nextPath
      }
      if (!visited.has(nextNode.substance)) {
        visited.add(nextNode.substance)
        queue.push({ substance: nextNode.substance, path: nextPath })
      }
    }
  }

  return null
}

/**
 * 计算有向转化边沿当前方向左法线 (nx, ny) 的贝塞尔曲线控制点偏移量。
 * 由于反向边 (B -> A) 的向量与法向量本身已相对 (A -> B) 自动取反，
 * 双方均沿各自正向法线偏移即可自然分居连线两侧，避免负负得正重合。
 */
export function computeEdgeCurveOffset(
  totalSameDir: number,
  idxInSameDir: number,
  hasReverseEdge: boolean
): number {
  const baseCurve = totalSameDir > 1 || hasReverseEdge ? 22 : 14
  return baseCurve + idxInSameDir * 18
}

/**
 * 严格按照高中化学常温常压物理常识与精确实体比对判定物质聚集相态
 */
export function getSubstancePhysicalState(node: ValenceSubstanceNode): string {
  // 1. 如果节点本身显式标注了 physicalState，直接映射
  if (node.physicalState === 'gas') return '气态分子 (气体)'
  if (node.physicalState === 'precipitate') return '难溶沉淀 / 胶体'
  if (node.physicalState === 'solid') return '固体粉末 / 晶体'
  if (node.physicalState === 'solution') return '澄清离子水溶液'

  // 2. 先剥离括号注释再按分隔符切分纯净化学式列表（避免 (胂/砷化氢) 被斜杠切分）
  const cleanedSubstance = node.substance.replace(/\([^)]*\)|（[^）]*）/g, '')
  const formulas = cleanedSubstance
    .split(/[/,，、或|]/)
    .map(s => s.trim())
    .filter(Boolean)

  // 3. 常温液态常识清单 (精准实体匹配)
  const LIQUIDS = new Set([
    'Br2', 'Br₂', 'Hg', 'H2O', 'H₂O', 'CCl4', 'CCl₄', 'CS2', 'CS₂',
    '浓H2SO4', '浓H₂SO₄', '浓HNO3', '浓HNO₃'
  ])
  if (formulas.some(f => LIQUIDS.has(f))) {
    return '纯净液体 / 浓溶液'
  }

  // 4. 常温气态单质与化合物常识清单 (精准实体匹配)
  const GASES = new Set([
    'H2', 'H₂', 'O2', 'O₂', 'O3', 'O₃', 'N2', 'N₂', 'F2', 'F₂', 'Cl2', 'Cl₂',
    'CO', 'CO2', 'CO₂', 'NO', 'NO2', 'NO₂', 'N2O', 'N₂O', 'SO2', 'SO₂', 'ClO2', 'ClO₂',
    'NH3', 'NH₃', 'PH3', 'PH₃', 'AsH3', 'AsH₃', 'H2S', 'H₂S', 'H2Se', 'H₂Se', 'CH4', 'CH₄',
    'HCl', 'HF', 'HBr', 'HI', 'SiH4', 'SiH₄', 'GeH4', 'GeH₄', 'B2H6', 'B₂H₆'
  ])
  if (formulas.some(f => GASES.has(f))) {
    return '气态分子 (气体)'
  }

  // 5. 难溶沉淀常识清单 (精确匹配或包含“沉淀”字样)
  if (
    node.colorText.includes('沉淀') ||
    node.precipitateType === 'transient-feoh2' ||
    node.precipitateType === 'red-brown'
  ) {
    return '难溶沉淀 / 胶体'
  }

  const PRECIPITATES = new Set([
    'Fe(OH)2', 'Fe(OH)₂', 'Fe(OH)3', 'Fe(OH)₃', 'Cu(OH)2', 'Cu(OH)₂',
    'Al(OH)3', 'Al(OH)₃', 'Mg(OH)2', 'Mg(OH)₂', 'Mn(OH)2', 'Mn(OH)₂',
    'Co(OH)2', 'Co(OH)₂', 'Co(OH)3', 'Co(OH)₃', 'Ni(OH)2', 'Ni(OH)₂',
    'Zn(OH)2', 'Zn(OH)₂', 'Pb(OH)2', 'Pb(OH)₂', 'Bi(OH)3', 'Bi(OH)₃',
    'BaSO4', 'BaSO₄', 'BaCO3', 'BaCO₃', 'BaSO3', 'BaSO₃',
    'CaCO3', 'CaCO₃', 'CaSO4', 'CaSO₄', 'CaSO3', 'CaSO₃',
    'AgCl', 'AgBr', 'AgI', 'Ag2O', 'Ag₂O', 'Ag2S', 'Ag₂S',
    'PbSO4', 'PbSO₄', 'PbI2', 'PbI₂', 'PbS',
    'CuS', 'Cu2S', 'Cu₂S', 'Cu2O', 'Cu₂O', 'CuO',
    'FeS', 'FeS2', 'FeS₂', 'FeAsO4', 'FeAsO₄',
    'H2SiO3', 'H₂SiO₃', 'H4SiO4', 'H₄SiO₄', 'H2MoO4', 'H₂MoO₄', 'H2WO4', 'H₂WO₄'
  ])
  if (formulas.some(f => PRECIPITATES.has(f))) {
    return '难溶沉淀 / 胶体'
  }

  // 6. 固体金属与非金属单质、固体氧化物 (固态晶体/粉末)
  if (node.category === '单质') {
    return '固体粉末 / 晶体'
  }

  if (node.category === '氧化物') {
    return '固体粉末 / 晶体'
  }

  // 7. 若 colorText 显式说明聚集状态，优先按外观描述兜底
  if (node.colorText.includes('气体') && !node.colorText.includes('溶液')) {
    return '气态分子 (气体)'
  }
  if (node.colorText.includes('液体') && !node.colorText.includes('溶液')) {
    return '纯净液体 / 浓溶液'
  }
  if (/(?:粉末|晶体|固体|矿物|金属|块状)/.test(node.colorText) && !node.colorText.includes('溶液')) {
    return '固体粉末 / 晶体'
  }

  // 8. 易溶强碱（如 NaOH, KOH, Ba(OH)₂）与可溶性盐/水溶液
  return '澄清离子水溶液'
}

/**
 * 获取当前元素专属关联的课标教材章节节点
 */
export function getElementKnowledgeNodes(symbol: string): KnowledgeNode[] {
  const directNodeMap: Record<string, string[]> = {
    Fe: ['iron', 'redox-basic'],
    Cu: ['copper', 'redox-basic'],
    Al: ['aluminum', 'redox-basic'],
    Na: ['sodium', 'redox-basic'],
    K: ['sodium', 'redox-basic'],
    Li: ['sodium', 'redox-basic'],
    Mg: ['aluminum', 'redox-basic'],
    Ca: ['sodium', 'redox-basic'],
    Ba: ['aluminum', 'precipitation-equilibrium'],
    S: ['sulfur', 'redox-basic'],
    N: ['nitrogen', 'redox-basic'],
    P: ['nitrogen', 'redox-basic'],
    As: ['nitrogen', 'redox-basic'],
    Cl: ['chlorine', 'redox-basic'],
    Br: ['chlorine', 'redox-basic'],
    I: ['chlorine', 'redox-basic'],
    F: ['chlorine', 'redox-basic'],
    Si: ['silicon', 'chemical-bond'],
    C: ['silicon', 'redox-basic'],
    Mn: ['manganese-chromium', 'redox-basic'],
    Cr: ['manganese-chromium', 'redox-basic'],
    Ti: ['manganese-chromium', 'redox-basic'],
    V: ['manganese-chromium', 'redox-basic'],
    Co: ['iron', 'redox-basic'],
    Ni: ['iron', 'redox-basic'],
    Zn: ['aluminum', 'redox-basic'],
    Ag: ['copper', 'precipitation-equilibrium'],
    Mo: ['manganese-chromium', 'redox-basic'],
    W: ['manganese-chromium', 'redox-basic'],
    Pb: ['aluminum', 'redox-basic'],
    Bi: ['nitrogen', 'redox-basic'],
    Sn: ['silicon', 'redox-basic'],
    Sb: ['nitrogen', 'redox-basic'],
    Se: ['sulfur', 'redox-basic'],
    Be: ['aluminum', 'redox-basic'],
    Ge: ['silicon', 'redox-basic'],
    B: ['silicon', 'chemical-bond'],
    Ga: ['aluminum', 'redox-basic'],
    H: ['redox-basic', 'chemical-bond'],
    O: ['redox-basic', 'chemical-bond'],
  }

  const nodeIds = directNodeMap[symbol] || ['redox-basic']
  return nodeIds
    .map(id => getKnowledgeNode(id))
    .filter((node): node is NonNullable<typeof node> => Boolean(node))
}
