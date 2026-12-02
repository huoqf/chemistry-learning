import type { IonPairCell, MatrixConflictCategory } from '../types'
import { CONFLICT_MAP } from './coexistenceConflictMap'

export interface MatrixIonItem {
  id: string
  name: string
  formula: string
  charge: number
  colorNote?: string
}

/** 高中化学 15 种核心阳离子矩阵维度 */
export const MATRIX_CATIONS: MatrixIonItem[] = [
  { id: 'H+', name: '氢离子', formula: 'H^+', charge: 1, colorNote: '酸性介质' },
  { id: 'Na+', name: '钠离子', formula: 'Na^+', charge: 1, colorNote: '黄色焰色/全共存' },
  { id: 'K+', name: '钾离子', formula: 'K^+', charge: 1, colorNote: '紫色焰色/全共存' },
  { id: 'NH4+', name: '铵根离子', formula: 'NH_4^+', charge: 1, colorNote: '弱碱阳离子' },
  { id: 'Mg2+', name: '镁离子', formula: 'Mg^{2+}', charge: 2, colorNote: '无色' },
  { id: 'Ca2+', name: '钙离子', formula: 'Ca^{2+}', charge: 2, colorNote: '微溶陷阱/砖红' },
  { id: 'Ba2+', name: '钡离子', formula: 'Ba^{2+}', charge: 2, colorNote: '硫酸根特效/黄绿' },
  { id: 'Al3+', name: '铝离子', formula: 'Al^{3+}', charge: 3, colorNote: '氢氧化物具两性/双水解' },
  { id: 'Zn2+', name: '锌离子', formula: 'Zn^{2+}', charge: 2, colorNote: '氢氧化物具两性' },
  { id: 'Fe2+', name: '亚铁离子', formula: 'Fe^{2+}', charge: 2, colorNote: '浅绿/强还原' },
  { id: 'Fe3+', name: '铁离子', formula: 'Fe^{3+}', charge: 3, colorNote: '棕黄/强氧化' },
  { id: 'Cu2+', name: '铜离子', formula: 'Cu^{2+}', charge: 2, colorNote: '蓝色' },
  { id: 'Ag+', name: '银离子', formula: 'Ag^+', charge: 1, colorNote: '卤素特效沉淀' },
  { id: 'Mn2+', name: '锰离子', formula: 'Mn^{2+}', charge: 2, colorNote: '极浅肉粉/易氧化' },
  { id: 'Cr3+', name: '铬离子', formula: 'Cr^{3+}', charge: 3, colorNote: '绿色/氢氧化物具两性' },
]

/** 高中化学 25 种核心阴离子矩阵维度 */
export const MATRIX_ANIONS: MatrixIonItem[] = [
  { id: 'OH-', name: '氢氧根', formula: 'OH^-', charge: -1, colorNote: '碱性介质' },
  { id: 'Cl-', name: '氯离子', formula: 'Cl^-', charge: -1, colorNote: '白沉淀' },
  { id: 'Br-', name: '溴离子', formula: 'Br^-', charge: -1, colorNote: '淡黄沉淀/橙红' },
  { id: 'I-', name: '碘离子', formula: 'I^-', charge: -1, colorNote: '黄色沉淀/强还原' },
  { id: 'F-', name: '氟离子', formula: 'F^-', charge: -1, colorNote: 'CaF₂难溶/AgF易溶' },
  { id: 'SCN-', name: '硫氰根', formula: 'SCN^-', charge: -1, colorNote: 'Fe³⁺血红络合' },
  { id: 'SO42-', name: '硫酸根', formula: 'SO_4^{2-}', charge: -2, colorNote: '硫酸钡白沉淀' },
  { id: 'SO32-', name: '亚硫酸根', formula: 'SO_3^{2-}', charge: -2, colorNote: '强还原/SO₂气体' },
  { id: 'HSO3-', name: '亚硫酸氢根', formula: 'HSO_3^-', charge: -1, colorNote: '弱酸酸式根/强还原' },
  { id: 'S2O32-', name: '硫代硫酸根', formula: 'S_2O_3^{2-}', charge: -2, colorNote: '酸性歧化S+SO₂' },
  { id: 'S2-', name: '硫离子', formula: 'S^{2-}', charge: -2, colorNote: '强还原/难溶硫化物' },
  { id: 'HS-', name: '硫氢根', formula: 'HS^-', charge: -1, colorNote: '弱酸酸式根/H₂S' },
  { id: 'CO32-', name: '碳酸根', formula: 'CO_3^{2-}', charge: -2, colorNote: '弱酸根/双水解' },
  { id: 'HCO3-', name: '碳酸氢根', formula: 'HCO_3^-', charge: -1, colorNote: '弱酸酸式根/泡沫' },
  { id: 'SiO32-', name: '硅酸根', formula: 'SiO_3^{2-}', charge: -2, colorNote: '硅酸胶体沉淀' },
  { id: 'NO3-', name: '硝酸根', formula: 'NO_3^-', charge: -1, colorNote: '酸性强氧化' },
  { id: 'NO2-', name: '亚硝酸根', formula: 'NO_2^-', charge: -1, colorNote: '信息题/酸性强氧化' },
  { id: 'PO43-', name: '磷酸根', formula: 'PO_4^{3-}', charge: -3, colorNote: '多元弱酸根/磷酸盐多难溶' },
  { id: '[Al(OH)4]-', name: '四羟基合铝酸根', formula: '[Al(OH)_4]^-', charge: -1, colorNote: '强碱性/双水解' },
  { id: 'ClO-', name: '次氯酸根', formula: 'ClO^-', charge: -1, colorNote: '强氧化/漂白性' },
  { id: 'MnO4-', name: '高锰酸根', formula: 'MnO_4^-', charge: -1, colorNote: '深紫红/强氧化' },
  { id: 'Cr2O72-', name: '重铬酸根', formula: 'Cr_2O_7^{2-}', charge: -2, colorNote: '橙红色/强氧化' },
  { id: 'CrO42-', name: '铬酸根', formula: 'CrO_4^{2-}', charge: -2, colorNote: '黄色/Ag₂CrO₄砖红' },
  { id: 'CH3COO-', name: '醋酸根', formula: 'CH_3COO^-', charge: -1, colorNote: '弱电解质醋酸' },
  { id: 'C2O42-', name: '草酸根', formula: 'C_2O_4^{2-}', charge: -2, colorNote: '强还原/难溶钙盐' },
]

// 互斥分类配色与说明
export const CONFLICT_CATEGORY_CONFIG: Record<
  MatrixConflictCategory,
  { label: string; badgeBg: string; badgeText: string; borderColor: string; description: string }
> = {
  none: {
    label: '稳定共存',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeText: 'text-emerald-700',
    borderColor: 'border-emerald-200',
    description: '无沉淀、无气体、无弱电解质生成，亦无氧化还原与双水解反应，可大量共存。',
  },
  precipitate: {
    label: '生成沉淀',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    badgeText: 'text-blue-700',
    borderColor: 'border-blue-200',
    description: '离子结合生成难溶物或微溶物沉淀，降低溶液离子浓度。',
  },
  redox: {
    label: '氧化还原',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    badgeText: 'text-purple-700',
    borderColor: 'border-purple-200',
    description: '强氧化性离子与强还原性离子发生电子转移反应，不能大量共存。',
  },
  'double-hydrolysis': {
    label: '剧烈双水解',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    badgeText: 'text-rose-700',
    borderColor: 'border-rose-200',
    description: '弱碱阳离子与弱酸阴离子相互促进水解彻底进行，生成沉淀和气体。',
  },
  'gas-weak-acid': {
    label: '气体/弱电解质',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    badgeText: 'text-amber-700',
    borderColor: 'border-amber-200',
    description: '结合生成挥发性气体（如 CO₂、SO₂、H₂S、NH₃）或弱酸、弱碱分子。',
  },
  'acid-medium-trap': {
    label: '酸性介质陷阱',
    badgeBg: 'bg-orange-50 text-orange-700 border-orange-200',
    badgeText: 'text-orange-700',
    borderColor: 'border-orange-200',
    description: '在中性/碱性条件下可共存，但在酸性介质（H⁺ 存在）下诱发剧烈氧化还原。',
  },
  complex: {
    label: '络合反应',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    badgeText: 'text-sky-700',
    borderColor: 'border-sky-200',
    description: '金属离子与配体（SCN⁻、NH₃、Cl⁻ 等）结合生成配离子，常伴随显著颜色变化（如 Fe³⁺+SCN⁻ 变血红）。',
  },
}

// 基础默认共存格子生成器
function makeCoexistCell(cationId: string, anionId: string): IonPairCell {
  return {
    cationId,
    anionId,
    status: 'coexist',
    category: 'none',
    badgeLabel: '共存',
    phenomenon: '无明显反应现象，溶液澄清透明，可大量共存。',
    reason: `${cationId} 与 ${anionId} 不发生复分解、氧化还原或剧烈双水解反应。`,
  }
}

/** 获取特定阳离子与阴离子交叉点的共存/互斥完整数据 */
export function getIonPairCell(cationId: string, anionId: string): IonPairCell {
  const key = `${cationId}:${anionId}`
  if (CONFLICT_MAP[key]) {
    return CONFLICT_MAP[key]
  }
  return makeCoexistCell(cationId, anionId)
}

/** 高考四大离子共存审题黄金法则口诀卡 */
export interface CoexistenceRuleCard {
  id: string
  title: string
  tag: string
  rule: string
  tip: string
  examples: string[]
}

export const COEXISTENCE_RULE_CARDS: CoexistenceRuleCard[] = [
  {
    id: 'rule-acid-base',
    title: '① 介质酸碱性与隐含条件 (一票否决)',
    tag: '酸碱介质',
    rule: '审题先看介质：pH=1/甲基橙红（酸性）或 pH=13/酚酞红（碱性）或由水电离的 c(H⁺)=1×10⁻¹³ mol/L（酸或碱）。',
    tip: 'HCO₃⁻/HSO₃⁻/HS⁻ 遇酸放出气体、遇碱中和转化为正盐阴离子与水，酸碱介质均不能大量共存！',
    examples: ['H⁺ 与 OH⁻/CO₃²⁻/HCO₃⁻/HSO₃⁻/HS⁻/[Al(OH)₄]⁻/SiO₃²⁻/S²⁻/ClO⁻/S₂O₃²⁻ 排斥', 'OH⁻ 与 H⁺/NH₄⁺/Mg²⁺/Fe³⁺/Cr³⁺/Cu²⁺/Al³⁺/Zn²⁺/HCO₃⁻/HSO₃⁻/HS⁻ 排斥'],
  },
  {
    id: 'rule-redox-trap',
    title: '② 隐蔽氧化还原与酸性催化',
    tag: '氧化还原',
    rule: '强氧化性离子遇到强还原性离子必发生氧化还原互斥。尤其注意“酸性条件诱发氧化性”。',
    tip: 'NO₃⁻ 在中性/碱性下可与 Fe²⁺/I⁻ 共存，但在酸性（含 H⁺）下具有相当于硝酸的强氧化性，Cr₂O₇²⁻(H⁺) 亦同理，必互斥！',
    examples: ['Fe³⁺ 与 I⁻ / S²⁻ / HS⁻ / SO₃²⁻ / HSO₃⁻ / S₂O₃²⁻ 自发氧化还原', 'NO₃⁻(H⁺)、Cr₂O₇²⁻(H⁺) 或 ClO⁻ 氧化 Fe²⁺ / SO₃²⁻ / I⁻ / S²⁻', 'MnO₄⁻ 强氧化 Fe²⁺ / SO₃²⁻ / I⁻ / C₂O₄²⁻ / NO₂⁻'],
  },
  {
    id: 'rule-double-hydrolysis',
    title: '③ 彻底双水解“气+沉”组合',
    tag: '彻底双水解',
    rule: '弱酸阴离子（如 CO₃²⁻、HCO₃⁻、[Al(OH)₄]⁻、SiO₃²⁻ 等）遇弱碱阳离子（Al³⁺、Fe³⁺、Cr³⁺）互相促进水解彻底进行；注意 Fe³⁺ 与 S²⁻/HS⁻/SO₃²⁻/HSO₃⁻ 以氧化还原为主。',
    tip: '泡沫灭火器原理：Al³⁺ + 3HCO₃⁻ = Al(OH)₃↓ + 3CO₂↑，高考出题频率最高！',
    examples: ['Al³⁺/Cr³⁺ 与 HCO₃⁻ / CO₃²⁻ / S²⁻ / HS⁻ / [Al(OH)₄]⁻ / SiO₃²⁻', 'Fe³⁺ 与 HCO₃⁻ / CO₃²⁻ / [Al(OH)₄]⁻ / SiO₃²⁻'],
  },
  {
    id: 'rule-color-condition',
    title: '④ 溶液颜色限制（无色透明陷阱）',
    tag: '颜色排除',
    rule: '题目要求“无色溶液”时，哪怕离子之间完全不发生反应，有色离子也必须一票否决排除！',
    tip: '“透明”不等于“无色”，硫酸铜溶液是透明的但显蓝色！',
    examples: ['Fe³⁺ (棕黄)', 'Fe²⁺ (浅绿)', 'Cu²⁺ (蓝色)', 'Cr³⁺ (绿色)', 'MnO₄⁻ (深紫红)', 'Cr₂O₇²⁻ (橙红)', 'CrO₄²⁻ (黄色)'],
  },
]
