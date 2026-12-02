/** 无色透明水溶液标准外观色 */
export const COLORLESS_SOLUTION_RGBA = 'rgba(224, 242, 254, 0.45)'

/** 高考 40 种核心离子 ID 到标准 Unicode 化学式映射表 */
const ION_UNICODE_MAP: Record<string, string> = {
  // 15 种阳离子
  'H+': 'H⁺',
  'Na+': 'Na⁺',
  'K+': 'K⁺',
  'NH4+': 'NH₄⁺',
  'Mg2+': 'Mg²⁺',
  'Ca2+': 'Ca²⁺',
  'Ba2+': 'Ba²⁺',
  'Al3+': 'Al³⁺',
  'Zn2+': 'Zn²⁺',
  'Fe2+': 'Fe²⁺',
  'Fe3+': 'Fe³⁺',
  'Cu2+': 'Cu²⁺',
  'Ag+': 'Ag⁺',
  'Mn2+': 'Mn²⁺',
  'Cr3+': 'Cr³⁺',
  // 25 种阴离子
  'OH-': 'OH⁻',
  'Cl-': 'Cl⁻',
  'Br-': 'Br⁻',
  'I-': 'I⁻',
  'F-': 'F⁻',
  'SCN-': 'SCN⁻',
  'SO42-': 'SO₄²⁻',
  'SO32-': 'SO₃²⁻',
  'HSO3-': 'HSO₃⁻',
  'S2O32-': 'S₂O₃²⁻',
  'S2-': 'S²⁻',
  'HS-': 'HS⁻',
  'CO32-': 'CO₃²⁻',
  'HCO3-': 'HCO₃⁻',
  'SiO32-': 'SiO₃²⁻',
  'NO3-': 'NO₃⁻',
  'NO2-': 'NO₂⁻',
  'PO43-': 'PO₄³⁻',
  '[Al(OH)4]-': '[Al(OH)₄]⁻',
  'ClO-': 'ClO⁻',
  'MnO4-': 'MnO₄⁻',
  'Cr2O72-': 'Cr₂O₇²⁻',
  'CrO42-': 'CrO₄²⁻',
  'CH3COO-': 'CH₃COO⁻',
  'C2O42-': 'C₂O₄²⁻',
}

const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']

function toSup(s: string): string {
  return s
    .replace(/\d/g, (d) => SUP_DIGITS[Number(d)])
    .replace(/\+/g, '⁺')
    .replace(/-/g, '⁻')
}

function toSub(s: string): string {
  return s.replace(/\d/g, (d) => SUB_DIGITS[Number(d)])
}

/** 将离子 ID 格式化为规范 Unicode 上下标化学式 */
export function formatIonUnicode(id: string): string {
  if (ION_UNICODE_MAP[id]) return ION_UNICODE_MAP[id]
  const chargeMatch = id.match(/^(.*?)(\d*[+-])$/)
  if (!chargeMatch) return toSub(id)
  const [, body, charge] = chargeMatch
  const formattedBody = body.replace(/([A-Za-z)\]])(\d+)/g, (_, prefix, num) => prefix + toSub(num))
  return formattedBody + toSup(charge)
}

/** 常见有色离子及其水溶液颜色（用于“无色溶液”排斥提示） */
export const COLORED_ION_LABELS: Record<string, string> = {
  'Fe3+': '棕黄色',
  'Fe2+': '浅绿色',
  'Cu2+': '蓝色',
  'Cr3+': '绿色',
  'MnO4-': '深紫红色',
  'Cr2O72-': '橙红色',
  'CrO42-': '黄色',
}

/** 判断离子在常见水溶液中是否具有显著特征颜色 */
export function isColoredIon(id: string): boolean {
  return id in COLORED_ION_LABELS
}
