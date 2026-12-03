export interface StepItem {
  cleanFormula: string
  phenomenonBadge?: string
}

/**
 * 提取末尾括号中的现象/状态汉字（如：(产生无色气泡)、(砖红色沉淀)、(紫色褪去)）为独立徽章
 */
export function parseEquationSteps(raw: string): StepItem[] {
  if (!raw) return []

  const rawSteps = raw
    .split(/[;；]/)
    .map((s) => s.trim())
    .filter(Boolean)

  return rawSteps.map((stepStr) => {
    const match = stepStr.match(/\s*[（(]([\u4e00-\u9fa5a-zA-Z0-9_、，+\-\s]+)[)）]\s*$/)
    if (match) {
      const phenomenonBadge = match[1].trim()
      const cleanFormula = stepStr.slice(0, match.index).trim()
      return { cleanFormula, phenomenonBadge }
    }
    return { cleanFormula: stepStr }
  })
}

/**
 * 估算方程式在屏幕上的实际视觉字符宽度
 */
export function estimateVisualLength(latex: string): number {
  return latex
    .replace(/\\xrightarrow(?:\[.*?\])?\{(.*?)\}/g, '---$1---')
    .replace(/\\xrightleftharpoons(?:\[.*?\])?\{(.*?)\}/g, '---$1---')
    .replace(/\\(rightleftharpoons|longrightarrow|rightarrow)/g, '-->')
    .replace(/\\(downarrow|uparrow|Delta)/g, '__')
    .replace(/\\text\{([^}]*)\}/g, '$1$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}^_]/g, '')
    .trim().length
}

/**
 * 读取从 startIdx 开始的一对平衡括号（支持任意层嵌套，如 \xrightarrow{\text{浓}H_2SO_4, \Delta}）
 */
function readBalancedGroup(
  str: string,
  startIdx: number,
  openChar: string,
  closeChar: string
): number {
  if (str[startIdx] !== openChar) return -1
  let depth = 0
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === openChar) depth++
    else if (str[i] === closeChar) {
      depth--
      if (depth === 0) return i + 1
    }
  }
  return -1
}

/**
 * 查找主反应连接符的起止区间（支持带嵌套花括号的 \xrightarrow / \xrightleftharpoons）
 */
export function findReactionConnector(
  formula: string
): { start: number; end: number; tex: string } | null {
  const arrowCmds = ['\\xrightleftharpoons', '\\xrightarrow']
  for (const cmd of arrowCmds) {
    const idx = formula.indexOf(cmd)
    if (idx !== -1) {
      let cursor = idx + cmd.length
      if (formula[cursor] === '[') {
        const optEnd = readBalancedGroup(formula, cursor, '[', ']')
        if (optEnd !== -1) cursor = optEnd
      }
      if (formula[cursor] === '{') {
        const argEnd = readBalancedGroup(formula, cursor, '{', '}')
        if (argEnd !== -1) {
          return {
            start: idx,
            end: argEnd,
            tex: formula.slice(idx, argEnd),
          }
        }
      }
    }
  }

  const simplePatterns = [
    /\\(?:rightleftharpoons|longrightarrow|rightarrow)/,
    /\s=\s/,
  ]
  for (const pattern of simplePatterns) {
    const match = formula.match(pattern)
    if (match && match.index !== undefined) {
      return {
        start: match.index,
        end: match.index + match[0].length,
        tex: match[0].trim(),
      }
    }
  }

  return null
}

/**
 * 针对有机化学长方程式进行符合高中教材与高考书写习惯的折行处理
 */
export function formatLatexForWrap(formula: string): string {
  if (formula.includes('\\begin{aligned}') || formula.includes('\\\\')) {
    return formula
  }

  const visualLength = estimateVisualLength(formula)
  if (visualLength <= 22) {
    return formula
  }

  const connector = findReactionConnector(formula)
  if (connector) {
    const lhs = formula.substring(0, connector.start).trim()
    const rhs = formula.substring(connector.end).trim()

    const plusParts = rhs.split(/\s+\+\s+/)
    if (plusParts.length > 1 && estimateVisualLength(`${connector.tex} ${rhs}`) > 22) {
      const firstProduct = plusParts[0].trim()
      const restProducts = plusParts
        .slice(1)
        .map((p) => `+ ${p.trim()}`)
        .join(' \\\\\n& \\qquad ')
      return `\\begin{aligned}\n& ${lhs} \\\\\n& \\quad ${connector.tex} ${firstProduct} \\\\\n& \\qquad ${restProducts}\n\\end{aligned}`
    }

    return `\\begin{aligned}\n& ${lhs} \\\\\n& \\quad ${connector.tex} ${rhs}\n\\end{aligned}`
  }

  return formula
}

/**
 * 将 LaTeX 化学方程式中的元素符号转为符合高中教材习惯的正体（\mathrm{...}），
 * 并将有机单键（-）转为紧凑连字符，保留计量系数 n / 邻位前缀 o 等斜体变量。
 */
export function formatChemLatexToUpright(latex: string): string {
  let out = ''
  let i = 0

  while (i < latex.length) {
    // 1. 保护 \begin{...} / \end{...} / \text{...} / \mathrm{...}
    if (
      latex.startsWith('\\begin{', i) ||
      latex.startsWith('\\end{', i) ||
      latex.startsWith('\\text{', i) ||
      latex.startsWith('\\mathrm{', i)
    ) {
      const braceIdx = latex.indexOf('{', i)
      const endIdx = readBalancedGroup(latex, braceIdx, '{', '}')
      if (endIdx !== -1) {
        out += latex.slice(i, endIdx)
        i = endIdx
        continue
      }
    }

    // 2. 处理 \xrightarrow / \xrightleftharpoons 及其条件花括号内部化学式
    if (latex.startsWith('\\xrightleftharpoons', i) || latex.startsWith('\\xrightarrow', i)) {
      const cmdLen = latex.startsWith('\\xrightleftharpoons', i)
        ? '\\xrightleftharpoons'.length
        : '\\xrightarrow'.length
      out += latex.slice(i, i + cmdLen)
      i += cmdLen
      if (latex[i] === '[') {
        const optEnd = readBalancedGroup(latex, i, '[', ']')
        if (optEnd !== -1) {
          out += latex.slice(i, optEnd)
          i = optEnd
        }
      }
      if (latex[i] === '{') {
        const argEnd = readBalancedGroup(latex, i, '{', '}')
        if (argEnd !== -1) {
          const inner = latex.slice(i + 1, argEnd - 1)
          out += `{${formatChemLatexToUpright(inner)}}`
          i = argEnd
          continue
        }
      }
      continue
    }

    // 3. 保留普通 LaTeX 指令（\Delta, \uparrow, \rightarrow 等）
    if (latex[i] === '\\') {
      const cmdMatch = latex.slice(i).match(/^\\[a-zA-Z]+/)
      if (cmdMatch) {
        out += cmdMatch[0]
        i += cmdMatch[0].length
        continue
      }
      out += latex[i]
      i++
      continue
    }

    // 4. 有机单键 '-' -> '\text{-}'（排除电荷 ^- 与 2n-1 / n-1 算术减号）
    if (latex[i] === '-') {
      const prev = i > 0 ? latex[i - 1] : ''
      const next = i + 1 < latex.length ? latex[i + 1] : ''
      const isCharge = prev === '^' || prev === '{'
      const isArithmetic = prev === 'n' && /\d/.test(next)
      if (!isCharge && !isArithmetic) {
        out += '\\text{-}'
        i++
        continue
      }
      out += '-'
      i++
      continue
    }

    // 5. 化学元素/基团字母串 -> \mathrm{...}（含大写字母；小写 n/o 等保留斜体）
    if (/[A-Za-z]/.test(latex[i])) {
      let j = i
      while (j < latex.length && /[A-Za-z]/.test(latex[j])) j++
      const word = latex.slice(i, j)
      if (/[A-Z]/.test(word)) {
        out += `\\mathrm{${word}}`
      } else {
        out += word
      }
      i = j
      continue
    }

    out += latex[i]
    i++
  }

  return out
}

/**
 * 组合入口：先执行长方程式折行，再执行化学正体与单键紧凑化排版
 */
export function prepareEquationLatex(formula: string): string {
  return formatChemLatexToUpright(formatLatexForWrap(formula))
}
