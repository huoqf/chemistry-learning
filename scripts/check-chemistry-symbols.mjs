#!/usr/bin/env node
/**
 * check-chemistry-symbols.mjs
 *
 * 化学符号书写规范门禁（全库源码扫描，`src/**\/*.{ts,tsx}`，跳过 __tests__）。
 *
 * 规则：
 *   1. 禁止自造符号 `≜`（加热/条件反应统一写 `=Δ=`，LaTeX 用 `\xlongequal{\Delta}`）。
 *   2. 禁止非整数系数配平（如 `Fe + 1.5 Cl₂`），必须整体配平为最小整数比。
 *   3. 禁止非规范有机氧化简写 `+[O]`/`+n[O]`、液态水误标 `H₂O↑`、大 π 键上下标倒置（Unicode `Π³₄` 或 LaTeX `\Pi^3_4`）。
 *
 * 用法：node scripts/check-chemistry-symbols.mjs
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const TARGET_DIRS = [join(ROOT, 'src')]
const FILE_EXTENSIONS = new Set(['.ts', '.tsx'])
/** 测试文件内部可能刻意包含反例字面量，不参与扫描 */
const SKIP_SEGMENTS = ['__tests__']

/** 自造符号：任一出现即违规 */
const FORBIDDEN_LITERALS = ['≜']

/** 匹配含真实化学反应连接符的行（排除 JSX/TS 赋值 `className=` 与 `===`） */
const EQUATION_CONNECTOR = /(?:\s[=⇌→]\s|=[Δ高点催电热]|\\rightarrow|\\rightleftharpoons|\\xlongequal|[⇌→])/
/** 非整数系数配平：数字 + 元素/化学式（要求数字与符号之间无 "mol" 等单位，避免误伤"1.5 mol O₂"） */
const NON_INTEGER_COEFF = /(?<![\d.])(?:\d+\.5|[1-9]?\d*\.\d+)\s*(Cl₂|Cl2|O₂|O2|H₂|H2|N₂|N2|Fe|Cu|NaOH|HCl|KOH|H₂O|H2O|CO₂|CO2|SO₂|SO2|NH₃|NH3)(?![\d])/

/** 规范 §五 新增化学符号红线（同时覆盖 Unicode 与 LaTeX 单/双反斜杠写法） */
const SYMBOL_ANTI_PATTERNS = [
  {
    pattern: /\+\s*\d*\s*\[O\]/,
    reason: '禁止非规范有机氧化简写 +[O] / +n[O]（应写规范氧化条件或全配平方程式）',
  },
  {
    pattern: /H[₂2]O\s*↑/,
    reason: '禁止液态水误标气体箭头 H₂O↑',
  },
  {
    pattern: /Π[³⁴⁵⁶][₄₅₆₇₈]|(?:Π|\\+Pi)\^\s*\{?[3456]\}?\s*_\s*\{?[45678]\}?/,
    reason: '禁止大 π 键上下标倒置（正确为 Πₘⁿ 或 \\Pi_m^n，下标为中心数 m、上标为电子数 n，如 Π₃⁴ / Π₄⁶）',
  },
]

function stripCommentsByLine(lines) {
  let inBlockComment = false
  return lines.map((raw) => {
    let line = raw
    if (inBlockComment) {
      const endIdx = line.indexOf('*/')
      if (endIdx === -1) return ''
      line = line.slice(endIdx + 2)
      inBlockComment = false
    }
    line = line.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
    const openIdx = line.indexOf('/*')
    if (openIdx !== -1 && line.slice(0, openIdx).trim() === '') {
      inBlockComment = true
      return ''
    }
    const trimmed = line.trim()
    if (trimmed.startsWith('//')) return ''
    return line
  })
}

function scanLines(relPath, rawText) {
  const lines = rawText.split(/\r?\n/)
  const codeLines = stripCommentsByLine(lines)
  const violations = []

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i]
    const codeLine = codeLines[i]
    for (const literal of FORBIDDEN_LITERALS) {
      if (rawLine.includes(literal)) {
        violations.push({ file: relPath, line: i + 1, reason: `自造符号 "${literal}"（应为 =Δ=）`, text: rawLine.trim() })
      }
    }
    if (EQUATION_CONNECTOR.test(rawLine) && NON_INTEGER_COEFF.test(rawLine)) {
      violations.push({ file: relPath, line: i + 1, reason: '非整数系数配平（应整体配平为最小整数比）', text: rawLine.trim() })
    }
    if (codeLine) {
      for (const rule of SYMBOL_ANTI_PATTERNS) {
        if (rule.pattern.test(codeLine)) {
          violations.push({ file: relPath, line: i + 1, reason: rule.reason, text: rawLine.trim() })
        }
      }
    }
  }
  return violations
}

function runSelfTests() {
  const shouldFlag = [
    "const eq = 'CH₃CH₂OH + [O] → CH₃CHO'",
    "const eq = 'C₂H₄ + 4[O] → 2CO₂'",
    "const eq = 'C₂H₅OH → C₂H₄↑ + H₂O↑'",
    "const pi = 'Π³₄'",
    "const pi = '\\\\Pi^3_4'",
    "const pi = '\\\\Pi^{3}_{4}'",
  ]
  for (const sample of shouldFlag) {
    assert.ok(scanLines('self-test.ts', sample).length > 0, `自检失败：应拦截样本 ${sample}`)
  }

  const shouldPass = [
    "const pi = 'Π₃⁴ 与 Π₄⁶'",
    "const pi = '\\\\Pi_3^4 与 \\\\Pi_{4}^{6}'",
    "const eq = 'C₂H₅OH → CH₂=CH₂↑ + H₂O'",
    "const eq = '1.5 mol O₂'",
  ]
  for (const sample of shouldPass) {
    assert.equal(scanLines('self-test.ts', sample).length, 0, `自检失败：不应误伤合规样本 ${sample}`)
  }
}

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (SKIP_SEGMENTS.some((seg) => full.includes(seg))) continue
    const stat = statSync(full)
    if (stat.isDirectory()) files.push(...walk(full))
    else if (FILE_EXTENSIONS.has(entry.slice(entry.lastIndexOf('.')))) files.push(full)
  }
  return files
}

runSelfTests()

const violations = []
let scanned = 0
for (const dir of TARGET_DIRS) {
  if (!statSync(dir).isDirectory()) continue
  for (const file of walk(dir)) {
    scanned += 1
    const relPath = relative(ROOT, file).replaceAll('\\', '/')
    violations.push(...scanLines(relPath, readFileSync(file, 'utf8')))
  }
}

if (violations.length > 0) {
  console.error('❌ 化学符号书写不规范。')
  console.error('   ① 禁止自造符号 ≜：加热/条件反应统一写 =Δ=；')
  console.error('   ② 禁止非整数系数配平（如 Fe + 1.5 Cl₂）：须整体配平为最小整数比；')
  console.error('   ③ 禁止 +[O] 简写、液态 H₂O↑ 及大 π 键上下标倒置（正确为 Πₘⁿ / \\Pi_m^n）。')
  console.error('')
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line}  ${v.reason}`)
    console.error(`      ${v.text}`)
  }
  console.error('')
  process.exit(1)
}

console.log(`✅ Chemistry-symbol check passed: ${scanned} 个源文件无自造符号/非整数配平及违规符号。`)
