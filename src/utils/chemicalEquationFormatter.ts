/**
 * 高中化学教材标准化学方程式智能分行与排版工具
 *
 * 排版规范遵循人教版、苏教版高中化学教材及新高考试卷排版惯例：
 * 1. 【原子性保护】：绝不在化学分子式内部（如 Fe₂(SO₄)₃、[Ag(NH₃)₂]⁺、CH₂=CH₂）或分式/括号内部断行；
 * 2. 【第一折行点】：反应连接符（\xrightarrow、\xrightleftharpoons、\xlongequal、=、\rightleftharpoons、\approx 等）；
 * 3. 【第二折行点】：反应物或生成物项间顶层加号（+），续行首字符为“+”或关系符并适度缩进；
 * 4. 【自适应 flex-wrap】：tokenizeFormulaForFlexWrap 将公式拆分为原子块，配合浏览器 flex-wrap 实现零滚动条自适应换行。
 */

export interface FlexFormulaRow {
  tokens: string[]
  indent: boolean
}

const CONDITIONAL_ARROW_CMDS = ['\\xrightarrow', '\\xrightleftharpoons', '\\xlongequal', '\\xRightarrow'] as const

const PROTECTED_ENV_RE = /\\begin\{(?:cases|matrix|pmatrix|bmatrix|vmatrix|array)\}/

const SIMPLE_CONNECTORS = [
  '\\rightleftharpoons',
  '\\longleftrightarrow',
  '\\longrightarrow',
  '\\longleftarrow',
  '\\rightarrow',
  '\\leftarrow',
  '\\implies',
  '\\Rightarrow',
  '\\approx',
  '\\neq',
  '\\leq',
  '\\geq',
  '\\mid',
  '\\gg',
  '\\ll',
  '\\le',
  '\\ge',
  '\\gt',
  '\\lt',
  '\\to',
] as const

const SPACING_SEPARATORS = [',\\qquad', ',\\quad', '\\qquad', '\\quad'] as const

/**
 * 读取从 startIdx 开始的一对平衡括号（支持任意层嵌套 {} / []）
 * 返回闭合括号之后的索引，失败返回 -1
 */
export function readBalancedGroup(
  str: string,
  startIdx: number,
  openChar: string,
  closeChar: string,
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

function matchConditionalArrow(
  str: string,
  idx: number,
): { end: number; tex: string; condTex: string } | null {
  for (const cmd of CONDITIONAL_ARROW_CMDS) {
    if (!str.startsWith(cmd, idx)) continue
    let cursor = idx + cmd.length
    let condTex = ''
    if (str[cursor] === '[') {
      const optEnd = readBalancedGroup(str, cursor, '[', ']')
      if (optEnd !== -1) {
        condTex += str.slice(cursor + 1, optEnd - 1)
        cursor = optEnd
      }
    }
    if (str[cursor] === '{') {
      const argEnd = readBalancedGroup(str, cursor, '{', '}')
      if (argEnd !== -1) {
        condTex += (condTex ? ' ' : '') + str.slice(cursor + 1, argEnd - 1)
        return { end: argEnd, tex: str.slice(idx, argEnd), condTex }
      }
    }
  }
  return null
}

function isWordBoundaryOk(str: string, endIdx: number): boolean {
  const next = str[endIdx]
  return !next || !/[A-Za-z]/.test(next)
}

/**
 * 判断索引 idx 处的 '=' 是否为有机双键（如 CH_2=CH_2、C=O、R-CH=CH_2），而非反应等号/数学等号
 */
function isOrganicDoubleBond(str: string, idx: number): boolean {
  if (str[idx] !== '=') return false
  const prev = idx > 0 ? str[idx - 1] : ''
  const next = idx + 1 < str.length ? str[idx + 1] : ''
  if (!prev || !next || prev === ' ' || next === ' ') return false
  // 有机双键两侧紧贴碳/氧/氮/硫、数字下标、括号或正体命令 \mathrm{}/\text{}
  const leftOk = /[A-Za-z0-9_})\]]/.test(prev)
  const rightOk =
    /[A-Za-z0-9_{[(]/.test(next) ||
    str.startsWith('\\mathrm{', idx + 1) ||
    str.startsWith('\\text{', idx + 1)
  return leftOk && rightOk
}

/**
 * 查找主反应连接符的起止区间（完整支持嵌套花括号）
 */
function findMainConnector(
  str: string,
): { start: number; end: number; tex: string } | null {
  let braceDepth = 0
  let parenDepth = 0
  let bracketDepth = 0

  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    if (ch === '{') braceDepth++
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
    else if (ch === '(') parenDepth++
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1)
    else if (ch === '[') bracketDepth++
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1)

    if (braceDepth !== 0 || parenDepth !== 0 || bracketDepth !== 0) continue

    const condArrow = matchConditionalArrow(str, i)
    if (condArrow) {
      return { start: i, end: condArrow.end, tex: condArrow.tex }
    }

    for (const cmd of SIMPLE_CONNECTORS) {
      if (str.startsWith(cmd, i) && isWordBoundaryOk(str, i + cmd.length)) {
        return { start: i, end: i + cmd.length, tex: cmd }
      }
    }

    if (ch === '=' && !isOrganicDoubleBond(str, i)) {
      return { start: i, end: i + 1, tex: '=' }
    }
  }

  return null
}

/**
 * 拆分顶级加号（忽略在花括号 {}、圆括号 ()、方括号 [] 内的加号，以及离子电荷上标 ^+）
 */
export function splitTopLevelPlus(expr: string): string[] {
  const parts: string[] = []
  let current = ''
  let braceDepth = 0
  let parenDepth = 0
  let bracketDepth = 0

  for (let i = 0; i < expr.length; i++) {
    const char = expr[i]
    if (char === '{') braceDepth++
    else if (char === '}') braceDepth = Math.max(0, braceDepth - 1)
    else if (char === '(') parenDepth++
    else if (char === ')') parenDepth = Math.max(0, parenDepth - 1)
    else if (char === '[') bracketDepth++
    else if (char === ']') bracketDepth = Math.max(0, bracketDepth - 1)

    if (char === '+' && braceDepth === 0 && parenDepth === 0 && bracketDepth === 0) {
      const prevChar = i > 0 ? expr[i - 1] : ''
      if (prevChar !== '^') {
        parts.push(current.trim())
        current = ''
        continue
      }
    }
    current += char
  }
  if (current.trim()) {
    parts.push(current.trim())
  }
  return parts.length > 0 ? parts : [expr]
}

/**
 * 估算 LaTeX 片段的视觉显示宽度（字符加权估算，正确处理 \frac 取 max(分子, 分母) 与嵌套花括号）
 */
export function estimateVisualWidth(latex: string): number {
  if (!latex) return 0
  let width = 0
  let i = 0

  while (i < latex.length) {
    if (latex.startsWith('\\frac', i) && isWordBoundaryOk(latex, i + 5)) {
      let cursor = i + 5
      while (latex[cursor] === ' ') cursor++
      const numEnd = readBalancedGroup(latex, cursor, '{', '}')
      if (numEnd !== -1) {
        const numW = estimateVisualWidth(latex.slice(cursor + 1, numEnd - 1))
        let denCursor = numEnd
        while (latex[denCursor] === ' ') denCursor++
        const denEnd = readBalancedGroup(latex, denCursor, '{', '}')
        if (denEnd !== -1) {
          const denW = estimateVisualWidth(latex.slice(denCursor + 1, denEnd - 1))
          width += Math.max(numW, denW) + 1
          i = denEnd
          continue
        }
      }
    }

    const condArrow = matchConditionalArrow(latex, i)
    if (condArrow) {
      width += Math.max(3, estimateVisualWidth(condArrow.condTex) + 2)
      i = condArrow.end
      continue
    }

    if (latex.startsWith('\\text{', i) || latex.startsWith('\\mathrm{', i)) {
      const braceIdx = latex.indexOf('{', i)
      const endIdx = readBalancedGroup(latex, braceIdx, '{', '}')
      if (endIdx !== -1) {
        const inner = latex.slice(braceIdx + 1, endIdx - 1)
        const cjkCount = (inner.match(/[\u4e00-\u9fa5]/g) || []).length
        width += inner.length + cjkCount
        i = endIdx
        continue
      }
    }

    if (latex[i] === '\\') {
      const m = latex.slice(i).match(/^\\[a-zA-Z]+/)
      if (m) {
        const cmd = m[0]
        if (cmd === '\\uparrow' || cmd === '\\downarrow' || cmd === '\\Delta' || cmd === '\\cdot') {
          width += 1
        } else if (cmd === '\\rightleftharpoons' || cmd === '\\longrightarrow' || cmd === '\\rightarrow') {
          width += 2
        } else if (cmd === '\\quad' || cmd === '\\qquad') {
          width += 2
        } else {
          width += 1
        }
        i += cmd.length
        continue
      }
    }

    const ch = latex[i]
    if (ch === '{' || ch === '}' || ch === '^' || ch === '_') {
      i++
      continue
    }
    width += /[\u4e00-\u9fa5]/.test(ch) ? 2 : 1
    i++
  }

  return width
}

/**
 * 按顶层关系符（= / \approx）拆分连等式
 */
function splitTopLevelRelations(expr: string): string[] {
  const segments: string[] = []
  let start = 0
  let braceDepth = 0
  let parenDepth = 0
  let bracketDepth = 0

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i]
    if (ch === '{') braceDepth++
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
    else if (ch === '(') parenDepth++
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1)
    else if (ch === '[') bracketDepth++
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1)

    if (braceDepth !== 0 || parenDepth !== 0 || bracketDepth !== 0) continue

    if (expr.startsWith('\\approx', i) && isWordBoundaryOk(expr, i + 7)) {
      if (i > start) segments.push(expr.slice(start, i).trim())
      start = i
      i += 6
      continue
    }
    if (ch === '=' && !isOrganicDoubleBond(expr, i)) {
      if (i > start) segments.push(expr.slice(start, i).trim())
      start = i
    }
  }
  if (start < expr.length) {
    segments.push(expr.slice(start).trim())
  }
  return segments.filter(Boolean)
}

/**
 * 将化学方程式根据高中化学教材规范格式化为适合窄屏/卡片显示的 LaTeX 代码
 * @param rawEquation 单行或多行原始化学方程式
 * @param maxLineWidth 单行最大字符权重阈值（默认 24）
 */
export function formatChemicalEquation(rawEquation: string, maxLineWidth = 24): string {
  if (!rawEquation) return ''
  const trimmed = rawEquation.trim()

  if (trimmed.startsWith('\\begin{aligned}') && trimmed.endsWith('\\end{aligned}')) {
    return trimmed
  }

  if (estimateVisualWidth(trimmed) <= maxLineWidth) {
    return trimmed
  }

  const mainConn = findMainConnector(trimmed)
  if (!mainConn) {
    const terms = splitTopLevelPlus(trimmed)
    if (terms.length <= 1) return trimmed

    const lines: string[] = []
    let currentLine = terms[0]
    for (let i = 1; i < terms.length; i++) {
      const term = terms[i]
      if (estimateVisualWidth(currentLine + ' + ' + term) > maxLineWidth) {
        lines.push(currentLine)
        currentLine = '+ ' + term
      } else {
        currentLine += ' + ' + term
      }
    }
    lines.push(currentLine)

    return `\\begin{aligned}\n& ${lines.join(' \\\\\n& \\quad ')}\n\\end{aligned}`
  }

  // 若是无反应箭头的连等式（含多个 = 或 \approx），按关系符拆行
  const relSegments = splitTopLevelRelations(trimmed)
  const isPureEquationChain =
    mainConn.tex === '=' &&
    relSegments.length >= 3
  if (isPureEquationChain) {
    return `\\begin{aligned}\n& ${relSegments.join(' \\\\\n& ')}\n\\end{aligned}`
  }

  const reactants = trimmed.slice(0, mainConn.start).trim()
  const connector = mainConn.tex
  const products = trimmed.slice(mainConn.end).trim()

  const reactantWidth = estimateVisualWidth(reactants)
  const connectorWidth = estimateVisualWidth(connector)
  const productWidth = estimateVisualWidth(products)

  if (reactantWidth + connectorWidth + productWidth <= maxLineWidth) {
    return trimmed
  }

  const lines: string[] = []

  if (reactantWidth > maxLineWidth) {
    const reactantTerms = splitTopLevelPlus(reactants)
    if (reactantTerms.length > 1) {
      let rLine = reactantTerms[0]
      for (let i = 1; i < reactantTerms.length; i++) {
        if (estimateVisualWidth(rLine + ' + ' + reactantTerms[i]) > maxLineWidth) {
          lines.push(rLine)
          rLine = '+ ' + reactantTerms[i]
        } else {
          rLine += ' + ' + reactantTerms[i]
        }
      }
      lines.push(rLine)
    } else {
      lines.push(reactants)
    }
  } else {
    lines.push(reactants)
  }

  const productTerms = splitTopLevelPlus(products)
  if (productTerms.length <= 1 || connectorWidth + productWidth <= maxLineWidth) {
    lines.push(`${connector} ${products}`)
  } else {
    let pLine = `${connector} ${productTerms[0]}`
    for (let i = 1; i < productTerms.length; i++) {
      const nextTerm = productTerms[i]
      if (estimateVisualWidth(pLine + ' + ' + nextTerm) <= maxLineWidth) {
        pLine += ' + ' + nextTerm
      } else {
        lines.push(pLine)
        pLine = `+ ${nextTerm}`
      }
    }
    lines.push(pLine)
  }

  if (lines.length <= 1) return trimmed

  const formattedLines = lines.map((line, idx) => {
    if (idx === 0) return `& ${line}`
    if (line.startsWith(connector)) return `& \\quad ${line}`
    if (line.startsWith('+')) return `& \\qquad ${line}`
    return `& \\quad ${line}`
  })

  return `\\begin{aligned}\n${formattedLines.join(' \\\\\n')}\n\\end{aligned}`
}

/**
 * 剥离 \begin{aligned} ... \end{aligned} 并按顶层 \\ 拆行
 */
function splitAlignedRows(latex: string): Array<{ text: string; indent: boolean }> {
  let body = latex.trim()
  const alignedMatch = body.match(/^\\begin\{aligned\}([\s\S]*)\\end\{aligned\}$/)
  if (alignedMatch) {
    body = alignedMatch[1].trim()
  }

  // 按顶层 \\（可选附带 [3pt] 等行距参数）拆分
  const rawRows: string[] = []
  let start = 0
  let braceDepth = 0
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '{') braceDepth++
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
    else if (braceDepth === 0 && ch === '\\' && body[i + 1] === '\\') {
      rawRows.push(body.slice(start, i))
      let cursor = i + 2
      if (body[cursor] === '[') {
        const optEnd = readBalancedGroup(body, cursor, '[', ']')
        if (optEnd !== -1) cursor = optEnd
      }
      start = cursor
      i = cursor - 1
    }
  }
  if (start < body.length) rawRows.push(body.slice(start))

  return rawRows
    .map((r, idx) => {
      const cleaned = r.replace(/&/g, '').trim().replace(/^\\q?quad\b/, '').trim()
      const startsWithOp =
        idx > 0 &&
        (/^(=|\\approx|\\implies|\\Rightarrow|\\xrightarrow|\\xrightleftharpoons|\\xlongequal|\\xRightarrow|\\rightleftharpoons|\\longrightarrow|\\rightarrow|\+)/.test(
          cleaned,
        ) ||
          r.includes('\\quad'))
      return { text: cleaned, indent: startsWithOp }
    })
    .filter((r) => r.text.length > 0)
}

/**
 * 将单行 LaTeX 按化学/数学逻辑锚点拆分为不可分割的原子 token 数组
 */
function tokenizeSingleRow(line: string): string[] {
  const tokens: string[] = []
  let curStart = 0
  let braceDepth = 0
  let parenDepth = 0
  let bracketDepth = 0
  let leftRightDepth = 0

  const pushSlice = (endIdx: number) => {
    const seg = line.slice(curStart, endIdx).trim()
    if (seg) tokens.push(seg)
  }

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '{') {
      braceDepth++
      continue
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1)
      continue
    }

    if (braceDepth !== 0) continue

    if (line.startsWith('\\left', i) && isWordBoundaryOk(line, i + 5)) {
      leftRightDepth++
      i += 4
      continue
    }
    if (line.startsWith('\\right', i) && isWordBoundaryOk(line, i + 6)) {
      leftRightDepth = Math.max(0, leftRightDepth - 1)
      i += 5
      continue
    }

    if (ch === '(') {
      parenDepth++
      continue
    }
    if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1)
      continue
    }
    if (ch === '[') {
      bracketDepth++
      continue
    }
    if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1)
      continue
    }

    if (parenDepth !== 0 || bracketDepth !== 0 || leftRightDepth !== 0) continue

    // 1. 间距分隔符 (\quad / \qquad / ,\quad)
    let matchedSep = false
    for (const sep of SPACING_SEPARATORS) {
      if (line.startsWith(sep, i) && isWordBoundaryOk(line, i + sep.length)) {
        pushSlice(i)
        if (sep.startsWith(',')) {
          // 把逗号留在前一个 token 尾部更自然
          if (tokens.length > 0) tokens[tokens.length - 1] += ','
        }
        curStart = i + sep.length
        i = curStart - 1
        matchedSep = true
        break
      }
    }
    if (matchedSep) continue

    // 2. 带条件反应箭头：\xrightarrow{...} / \xrightleftharpoons{...} / \xlongequal{...}
    const condArrow = matchConditionalArrow(line, i)
    if (condArrow) {
      pushSlice(i)
      const condVisualW = estimateVisualWidth(condArrow.condTex)
      if (condVisualW > 8) {
        // 长条件箭头独立成块，防止「长箭头 + 长产物」超出窄栏
        tokens.push(condArrow.tex)
        curStart = condArrow.end
      } else {
        // 短箭头作为下一个原子块的开头，紧贴首个生成物
        curStart = i
      }
      i = condArrow.end - 1
      continue
    }

    // 3. 简单箭头与关系运算符（运算符归属后一项开头，绝不悬在行尾）
    let matchedSimple = false
    for (const cmd of SIMPLE_CONNECTORS) {
      if (line.startsWith(cmd, i) && isWordBoundaryOk(line, i + cmd.length)) {
        pushSlice(i)
        curStart = i
        i = i + cmd.length - 1
        matchedSimple = true
        break
      }
    }
    if (matchedSimple) continue

    // 4. 顶层等号 '='（排除有机双键 CH_2=CH_2）
    if (ch === '=' && !isOrganicDoubleBond(line, i)) {
      pushSlice(i)
      curStart = i
      continue
    }

    // 4b. 顶层不等号 '>' / '<'（含 >= / <=）
    if (ch === '>' || ch === '<') {
      pushSlice(i)
      curStart = i
      if (line[i + 1] === '=') i++
      continue
    }

    // 4c. 前后带空白的比号 ' : '（如物料守恒浓度比，不误切 1:1）
    if (ch === ':' && i > 0 && line[i - 1] === ' ' && line[i + 1] === ' ') {
      pushSlice(i)
      curStart = i
      continue
    }

    // 5. 顶层加号 '+'（排除离子电荷上标 ^+）
    if (ch === '+') {
      const prev = i > 0 ? line[i - 1] : ''
      if (prev !== '^') {
        pushSlice(i)
        curStart = i
      }
    }
  }

  pushSlice(line.length)
  return tokens
}

/**
 * 将任意化学方程式 / 数学推导式拆分为适合浏览器 flex-wrap 自适应排版的原子块行列表
 */
export function tokenizeFormulaForFlexWrap(rawLatex: string): FlexFormulaRow[] {
  if (!rawLatex) return []
  const trimmed = rawLatex.trim()
  if (!trimmed) return []

  // 若包含不可拆分的矩阵/分段环境，整体作为单 token 渲染
  if (PROTECTED_ENV_RE.test(trimmed)) {
    return [{ tokens: [trimmed], indent: false }]
  }

  const hasExplicitRows =
    trimmed.includes('\\begin{aligned}') || /(?:^|[^\\])\\\\/.test(trimmed)

  if (hasExplicitRows) {
    return splitAlignedRows(trimmed).map((row) => ({
      tokens: tokenizeSingleRow(row.text),
      indent: row.indent,
    }))
  }

  return [{ tokens: tokenizeSingleRow(trimmed), indent: false }]
}
