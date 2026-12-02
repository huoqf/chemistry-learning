export interface EquationStepItem {
  cleanFormula: string
  noteBadge?: string
  isPlainDescription: boolean
}

const REACTION_CONNECTOR_RE = /(?:=|\\rightleftharpoons|\\longrightarrow|\\rightarrow|\\xlongequal|\\xrightarrow)/

/**
 * 清理并解析方程式字符串
 * 1. 拆分分号 `;` 分步反应
 * 2. 提取末尾括号中的现象/颜色汉字为独立 Badge
 * 3. 识别纯文字说明（如焰色光谱特征）以普通文本呈现，避免丢入 KaTeX 数学模式
 */
export function parseEquationSteps(raw: string): EquationStepItem[] {
  if (!raw) return []

  const rawSteps = raw
    .split(/[;；]/)
    .map((s) => s.trim())
    .filter(Boolean)

  return rawSteps.map((stepStr) => {
    const match = stepStr.match(
      /\s*[（(]([\u4e00-\u9fa5a-zA-Z0-9₀-₉⁰-⁹⁺⁻_·、，,\s]+)[)）]\s*$/
    )
    let cleanFormula = stepStr
    let noteBadge: string | undefined
    if (match) {
      noteBadge = match[1].trim()
      cleanFormula = stepStr.slice(0, match.index).trim()
    }

    const hasConnector = REACTION_CONNECTOR_RE.test(cleanFormula)
    const hasChinese = /[\u4e00-\u9fa5]/.test(cleanFormula)
    const isPlainDescription = !hasConnector && hasChinese

    return { cleanFormula, noteBadge, isPlainDescription }
  })
}

/**
 * 将化学式中的元素字母转为正体 \mathrm{...}，并保留 LaTeX 控制指令
 */
export function toChemistryUprightLatex(formula: string): string {
  const tokenPattern =
    /(\\(?:text|mathrm|xlongequal|xrightarrow)\{[^}]*\}|\\[a-zA-Z]+|[A-Za-z]+|[\u4e00-\u9fa5]+)/g
  return formula.replace(tokenPattern, (token) => {
    if (token.startsWith('\\')) return token
    if (/^[\u4e00-\u9fa5]+$/.test(token)) return `\\text{${token}}`
    return `\\mathrm{${token}}`
  })
}

function estimateVisualLength(latex: string): number {
  return latex
    .replace(/\\(rightleftharpoons|longrightarrow|longleftrightarrow)/g, '⇌')
    .replace(/\\(rightarrow|leftarrow)/g, '→')
    .replace(/\\(xlongequal|xrightarrow)\{[^}]*\}/g, '==')
    .replace(/\\(downarrow|uparrow)/g, '↓')
    .replace(/\\cdot/g, '·')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}^_]/g, '')
    .trim().length
}

/**
 * 针对高中化学长离子方程式进行符合高考书写习惯的折行处理
 */
export function formatLatexForWrap(rawFormula: string): string {
  const formula = toChemistryUprightLatex(rawFormula)

  if (formula.includes('\\begin{aligned}') || formula.includes('\\\\')) {
    return formula
  }

  const visualLength = estimateVisualLength(formula)
  if (visualLength <= 38) {
    return formula
  }

  const reactionSymbols = [
    { regex: /\\rightleftharpoons/ },
    { regex: /\\xlongequal\{[^}]*\}/ },
    { regex: /\\xrightarrow\{[^}]*\}/ },
    { regex: /\\longrightarrow/ },
    { regex: /\\rightarrow/ },
    { regex: /=/ },
  ]

  for (const item of reactionSymbols) {
    const match = item.regex.exec(formula)
    if (match) {
      const lhs = formula.substring(0, match.index).trim()
      const rhs = formula.substring(match.index + match[0].length).trim()
      const lhsVis = estimateVisualLength(lhs)
      const rhsVis = estimateVisualLength(rhs)

      if (lhsVis > 18 || rhsVis > 20) {
        return `\\begin{aligned} & ${lhs} \\\\ & ${match[0]} ${rhs} \\end{aligned}`
      }
      break
    }
  }

  return formula
}
