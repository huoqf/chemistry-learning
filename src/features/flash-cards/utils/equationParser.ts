/**
 * 解析单条化学方程式字符串，分离本体 LaTeX 与尾部中文备注。
 *
 * 仅识别位于所有花括号 `{}` 之外的末尾圆括号 `(...)` 作为备注，
 * 防止 `\text{不反应 (叔醇无 } \alpha\text{-H)}` 被误切分。
 */
export function parseChemicalEquationEntry(entry: string): { latex: string; note?: string } {
  const trimmed = entry.trim()
  if (!trimmed.endsWith(')')) {
    return { latex: trimmed }
  }

  let braceDepth = 0
  let parenDepth = 0
  let splitIndex = -1

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i]
    if (ch === '{') {
      braceDepth++
    } else if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1)
    } else if (braceDepth === 0) {
      if (ch === '(') {
        if (parenDepth === 0) {
          splitIndex = i
        }
        parenDepth++
      } else if (ch === ')') {
        parenDepth = Math.max(0, parenDepth - 1)
      }
    }
  }

  if (splitIndex > 0 && parenDepth === 0) {
    const rawBefore = trimmed.slice(0, splitIndex)
    const before = rawBefore.trim()
    const note = trimmed.slice(splitIndex + 1, -1).trim()
    // 只有括号前有空白分隔（非紧贴化学式的状态/名称标注）且 note 非空时才拆出备注
    if (
      before.length > 0 &&
      note.length > 0 &&
      /\s$/.test(rawBefore) &&
      !/^(s|l|g|aq|浓|稀|胶体)$/i.test(note)
    ) {
      return { latex: before, note }
    }
  }

  return { latex: trimmed }
}

/**
 * 将含简单 $...$ LaTeX 的标题或文本安全转换为 SVG 纯文本（下标统一转 Unicode）。
 */
export function stripLatexForSvg(text: string): string {
  return text
    .replace(/\$N_\{?\\text\{A\}\}?\$|\$N_\\mathrm\{A\}\$|\$N_A\$/g, 'Nₐ')
    .replace(/\$V_\{?\\mathrm\{m\}\}?\$|\$V_m\$/g, 'Vₘ')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\$/g, '')
    .trim()
}
