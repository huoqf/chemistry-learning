/**
 * src/data/__tests__/helpers/chemistryClaimGuard.ts
 *
 * 化学“错误表述”守卫（审查项 G2 / G9）。
 *
 * 背景：
 *   - G2：`gaokaoQuizDataCoverage.test.ts` 对变式题只断言“存在一项 isCorrect”，
 *     “标的是不是真的对”完全无人校验（C3 的 Al³⁺/Mg²⁺ 顺序错误即由此躲过）。
 *   - G9：`GAOKAO_CHEMISTRY_RULES.md` 禁止超纲/失真现象表述，但审计只覆盖 `ION_DATA`
 *     一张表，共存矩阵等文本不在范围内（C2 的“淡蓝色”因此漏网）。
 *
 * 本模块提供一张**可审计的“错误表述 → 化学事实”映射表**，每条含：
 *   - `all`      —— 全部命中才视为“出现了该错误表述”；
 *   - `unless`   —— 命中任一即说明是在“否定/澄清”该说法，不判定为违规；
 *   - `reason`   —— 正确的化学事实（写清为什么错）；
 *   - `targetDate` —— 复核到期日。
 *
 * 注意：守卫只对**被标为正确**的内容（答案键、标答、解析、现象描述）生效。
 * 错误选项本身天然包含错误表述，不参与判定。
 */

export interface ClaimGuardEntry {
  /** 全部命中才判定为“出现了该错误表述” */
  all: RegExp[]
  /** 命中任一即视为“否定/澄清该说法”，不判定违规 */
  unless?: RegExp
  /** 正确的化学事实 */
  reason: string
  /** 复核到期日（ISO 8601 日期） */
  targetDate: string
}

export const CLAIM_GUARD_ENTRIES: ClaimGuardEntry[] = [
  {
    all: [/亚硝酸|NO₂|NO2|NO_2/, /(?:溶液|均|呈|显|为)\s*(?:淡蓝色|浅蓝色|蓝色溶液)/],
    unless: /无色|不显|并非|不是淡蓝|绝不/,
    reason: '亚硝酸及其盐（NaNO₂/HNO₂）的溶液无色（浓时微黄），绝无“淡蓝色”。酸化后逸出无色 NO，管口遇空气变红棕色 NO₂。',
    targetDate: '2027-01-31',
  },
  {
    all: [/过氧化物/, /HCl|氯丙烷/, /反马氏|1-氯丙烷|1‑氯丙烷/],
    unless: /只适用|仅适用|无此效应|不适用|不反应|不发生/,
    reason: '过氧化物效应（自由基反马氏加成）只适用于 HBr。HCl 在过氧化物存在下不发生该效应，CH₃-CH=CH₂ 与 HCl 加成产物仍为 2-氯丙烷（马氏产物）。',
    targetDate: '2027-01-31',
  },
  {
    all: [/乙炔/, /向上排空气/],
    unless: /不能|不宜|不可|不采用|禁止|应(用|选|采)?排水|难溶于水/,
    reason: '乙炔 M=26，密度与空气（29）接近，排空气法难以收纯；且乙炔难溶于水，标准做法为排水集气法。',
    targetDate: '2027-01-31',
  },
  {
    all: [/炔银/, /黄色|黄色沉淀/],
    unless: /白色|灰白|CuC|亚铜|铜/,
    reason: '炔银 AgC≡CR 为白色/灰白色沉淀；黄色沉淀是炔化亚铜 CuC≡CR。二者试剂（银氨溶液 / 亚铜氨溶液）不同，颜色不可混用。',
    targetDate: '2027-01-31',
  },
  {
    all: [
      /钝化/,
      /浓\s*硝酸|浓\s*硫酸|浓\s*HNO|浓\s*H₂SO₄|HNO₃|H₂SO₄|Fe、Al|Fe\/Al|铁铝/,
      /不反应|不发生化学|只是物理|物理变化/,
    ],
    unless: /不是|并非|而非|而(是|为)|绝不能|不属于/,
    reason: '钝化是化学变化：常温下 Fe/Al 表面被浓 HNO₃ / 浓 H₂SO₄ 迅速氧化生成致密氧化膜，反应随即停止。说成“不反应/物理变化”属概念性错误。',
    targetDate: '2027-01-31',
  },
  {
    all: [/Al³⁺|Al3\+/, /Mg²⁺|Mg2\+/, /同时(开始)?沉淀/],
    unless: /不是|并非|而非|绝不会/,
    reason: 'Ksp[Al(OH)₃]≈1×10⁻³³ 远小于 Ksp[Mg(OH)₂]≈5.6×10⁻¹²，Al³⁺(0.1 mol/L) 在 pH≈3.3 即开始沉淀，Mg²⁺(0.1 mol/L) 在 pH≈8.9（0.01 mol/L 时 pH≈9.4）开始沉淀，故 Al³⁺ 必定先沉淀，不存在“同时沉淀”。',
    targetDate: '2027-01-31',
  },
  {
    all: [/吉布斯[-—–]亥姆霍兹/],
    unless: /并非|不是|误称|禁止/,
    reason: 'ΔG = ΔH - TΔS 为化学反应方向复合判据（吉布斯自由能判据），并非吉布斯-亥姆霍兹方程。',
    targetDate: '2027-06-30',
  },
  {
    all: [/(?<![A-Za-z])(?:dsp[²2]|d[²2]sp[³3]|dsp\^2|d\^2sp\^3)(?![A-Za-z0-9])/i],
    unless: /不要求|不采用|超纲|禁止/,
    reason: '高中化学课标仅要求 sp/sp²/sp³ 杂化，不采用大学内外轨配位杂化术语 dsp²/d²sp³。',
    targetDate: '2027-06-30',
  },
  {
    all: [/(?:\\+text\{p\}|p)K(?:_?a|_\{a\})\s*[=≈]\s*-\d/i],
    unless: /不引入|禁止|不使用/,
    reason: '高中阶段对 HClO₄、HClO₃ 等强酸不引入负 pKa 数值，应按非羟基氧数对比酸性强弱。',
    targetDate: '2027-06-30',
  },
  {
    all: [/压强/, /改变|增大|减小|提高|降低/, /平衡常数|K_?[pc]\b/],
    unless: /不(?:改变|影响|变)|只与温度|仅与温度|仅受温度|只受温度|恒定|不变|无关/,
    reason: '平衡常数 Kc/Kp 仅是温度的函数，改变压强不会改变 Kp/Kc。',
    targetDate: '2027-06-30',
  },
  {
    all: [/\+\s*\d*\s*\[O\]|H[₂2]O\s*↑|Π[³⁴⁵⁶][₄₅₆₇₈]|(?:Π|\\+Pi)\^\s*\{?[3456]\}?\s*_\s*\{?[45678]\}?|\\+Delta_r\s*G|\\+Delta\s*G\^\s*\{?\\+ominus\}?/],
    unless: /禁止|严禁|不能/,
    reason: '禁止使用 +[O] 非规范氧化简写、液态 H₂O↑、大 π 键上下标倒置（Π³₄ / \\Pi^3_4）或大学标准态符号 \\Delta_r G / \\Delta G^\\ominus。',
    targetDate: '2027-06-30',
  },
]

/** 按分句切分文本，避免前一句错误声明被后一句澄清文本的 `unless` 整体放行（“免死金牌”漏洞） */
function splitClaimClauses(text: string): string[] {
  return text
    .split(/[。！？；;\n]/)
    .map(c => c.trim())
    .filter(Boolean)
}

/** 返回 `text` 命中的全部违规条目（分句级应用 all 与 unless） */
export function findClaimViolations(text: string): ClaimGuardEntry[] {
  if (!text) return []
  const clauses = splitClaimClauses(text)
  const matched = new Set<ClaimGuardEntry>()
  for (const clause of clauses) {
    for (const entry of CLAIM_GUARD_ENTRIES) {
      if (!entry.all.every(re => re.test(clause))) continue
      if (entry.unless && entry.unless.test(clause)) continue
      matched.add(entry)
    }
  }
  return Array.from(matched)
}

/** 从任意嵌套结构中按字段名白名单收集全部字符串 */
export function collectStrings(
  node: unknown,
  path: string,
  fieldNames: ReadonlySet<string> | null = null,
  out: Array<{ source: string; text: string }> = [],
  seen = new Set<unknown>()
): Array<{ source: string; text: string }> {
  if (node === null || typeof node === 'undefined') return out
  if (typeof node === 'string') {
    out.push({ source: path, text: node })
    return out
  }
  if (typeof node !== 'object') return out
  if (seen.has(node)) return out
  seen.add(node)

  if (Array.isArray(node)) {
    node.forEach((v, i) => collectStrings(v, `${path}[${i}]`, fieldNames, out, seen))
    return out
  }

  for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
    if (typeof value === 'string') {
      if (fieldNames && !fieldNames.has(key)) continue
      out.push({ source: `${path}.${key}`, text: value })
    } else if (Array.isArray(value)) {
      const hasRawStrings = value.some(item => typeof item === 'string')
      if (hasRawStrings && fieldNames && !fieldNames.has(key)) continue
      collectStrings(value, `${path}.${key}`, fieldNames, out, seen)
    } else if (value !== null && typeof value === 'object') {
      collectStrings(value, `${path}.${key}`, fieldNames, out, seen)
    }
  }
  return out
}
