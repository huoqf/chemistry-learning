#!/usr/bin/env node
/**
 * check-syllabus-tier.mjs
 *
 * 检查 src/ 下的「三层归属标注」用词、大学超纲词条黑名单与信息题专属试剂漏标（规范 §一.2 / §五）
 * （docs/agent-rules/core/GAOKAO_CHEMISTRY_RULES.md）。
 *
 * 规则：
 *   1. 只允许三种层级标签的准确写法：【教材主线】/【信息题素材】/【超纲】；
 *      历史同义写法（含「拓展 / 给予 / 工业流程」的【...】标签）一律违规；
 *   2. 严禁大学超纲术语与符号黑名单（dsp²/d²sp³、吉布斯-亥姆霍兹、强酸负 pKa、\Delta_r G / \Delta G^\ominus）；
 *   3. 信息题专属试剂漏标守卫：出现 NaBiO₃/铋酸钠、丁二酮肟、格氏试剂/RMgX 时，
 *      所属文件必须显式标明【信息题素材】或声明 syllabusTiers。
 *
 * 用法：node scripts/check-syllabus-tier.mjs
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const TARGET_DIRS = [join(ROOT, 'src')]
const FILE_EXTENSIONS = new Set(['.ts', '.tsx'])
/** 跳过测试目录与规则校验器自身，避免反向断言/黑名单词表字面量误报 */
const SKIP_SEGMENTS = ['__tests__']
const SKIP_FILES = new Set(['src/chemistry/gaokaoFinaleValidator.ts'])

/** 规范允许的层级标签准确写法 */
const ALLOWED_TAGS = new Set([
  '教材主线',
  '信息题素材',
  '超纲',
])

/** 仅允许在 ExtensionBlock.tsx 中使用的固定隔离标题，防止其他文件滥用「拓展」标签 */
const EXTENSION_BLOCK_FILE = 'src/features/gaokaoFinale/shared/ExtensionBlock.tsx'
const EXTENSION_BLOCK_ONLY_TAG = '拓展/验证思路（不可直接写入大题步骤）'

/** 命中即判违规的层级用词（历史同义写法 / 笼统写法 / 自造写法） */
const FORBIDDEN_TIER_WORDS = [/拓展/, /给予/, /工业流程/]

/** 匹配任意 【...】 标签 */
const TAG_REGEX = /【([^】]{1,60})】/g

/**
 * 大学超纲术语与符号黑名单（规范 §五）
 * 注意：同时覆盖 TS 源码字符串中的单反斜杠与双反斜杠写法（如 \\Delta G^{\\ominus}）。
 */
const OVER_SYLLABUS_BLACKLIST = [
  {
    pattern: /(?<![A-Za-z])(?:dsp[²2]|d[²2]sp[³3]|dsp\^2|d\^2sp\^3)(?![A-Za-z0-9])/i,
    reason: '禁止使用大学内外轨配位杂化术语 dsp²/d²sp³（高中课标仅要求 sp/sp²/sp³）',
  },
  {
    pattern: /吉布斯[-—–]亥姆霍兹/,
    reason: '禁止将 ΔG = ΔH - TΔS 误称为“吉布斯-亥姆霍兹”（应写“化学反应方向复合判据”）',
  },
  {
    pattern: /(?:\\+text\{p\}|p)K(?:_?a|_\{a\})\s*[=≈]\s*-\d/i,
    reason: '禁止对强酸标注负 pKa 数值（高中阶段请用非羟基氧数对比酸性强弱）',
  },
  {
    pattern: /\\+Delta_r\s*G|\\+Delta\s*G\^\s*\{?\\+ominus\}?/,
    reason: '禁止使用大学物理化学标准态符号 \\Delta_r G 或 \\Delta G^\\ominus（统一用 \\Delta G = \\Delta H - T\\Delta S）',
  },
]

/** 无歧义信息题专属试剂：出现时所在文件必须包含 【信息题素材】 或 syllabusTiers */
const INFO_REAGENT_YELLOWLIST = [
  { pattern: /NaBiO[₃3]|铋酸钠/, label: 'NaBiO₃ (铋酸钠)' },
  { pattern: /丁二酮肟/, label: '丁二酮肟' },
  { pattern: /格氏试剂|RMgX/, label: '格氏试剂 (RMgX)' },
]

/** 按行剥离 // 单行注释与 /* ... *\/ 多行块注释（避免误跳模板字符串或漏跳块注释内部行） */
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
  const tierViolations = []
  const blacklistViolations = []
  const untaggedViolations = []

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i]
    const codeLine = codeLines[i]
    TAG_REGEX.lastIndex = 0
    let m
    while ((m = TAG_REGEX.exec(rawLine)) !== null) {
      const tag = m[1]
      if (ALLOWED_TAGS.has(tag)) continue
      if (relPath === EXTENSION_BLOCK_FILE && tag === EXTENSION_BLOCK_ONLY_TAG) continue
      if (!FORBIDDEN_TIER_WORDS.some((re) => re.test(tag))) continue
      tierViolations.push({ file: relPath, line: i + 1, tag, text: rawLine.trim() })
    }
    if (codeLine) {
      for (const rule of OVER_SYLLABUS_BLACKLIST) {
        if (rule.pattern.test(codeLine)) {
          blacklistViolations.push({ file: relPath, line: i + 1, reason: rule.reason, text: rawLine.trim() })
        }
      }
    }
  }

  const codeJoined = codeLines.join('\n')
  const hasTierDecl = rawText.includes('【信息题素材】') || rawText.includes('syllabusTiers')
  if (!hasTierDecl) {
    for (const item of INFO_REAGENT_YELLOWLIST) {
      if (item.pattern.test(codeJoined)) {
        untaggedViolations.push({ file: relPath, label: item.label })
      }
    }
  }

  return { tierViolations, blacklistViolations, untaggedViolations }
}

/** 内置自检：确保正则能拦截 TS 源码中的真实违规字面量且不误伤合规写法 */
function runSelfTests() {
  const shouldFlag = [
    "const x = '【信息题拓展】'",
    "const x = 'dsp² 杂化'",
    "const x = '吉布斯-亥姆霍兹判据'",
    "const x = 'pKa = -8.0'",
    "const x = '\\\\text{p}K_a = -8'",
    "const x = 'pK_{a} ≈ -2'",
    "const x = '\\\\Delta G^{\\\\ominus}'",
    "const x = '\\\\Delta G^\\\\ominus'",
    "const x = '\\\\Delta_r G'",
  ]
  for (const sample of shouldFlag) {
    const res = scanLines('self-test.ts', sample)
    assert.ok(
      res.tierViolations.length + res.blacklistViolations.length > 0,
      `自检失败：应拦截样本 ${sample}`
    )
  }

  const untaggedRes = scanLines('self-test.ts', "const r = '加入 NaBiO₃ 氧化 Mn²⁺'")
  assert.equal(untaggedRes.untaggedViolations.length, 1, '自检失败：应拦截未标【信息题素材】的 NaBiO₃')

  const shouldPass = [
    "const x = '【信息题素材】NaBiO₃ 氧化 Mn²⁺'",
    "const x = 'sp² 杂化与 pKa = 4.75'",
    "const x = '\\\\Delta G = \\\\Delta H - T\\\\Delta S'",
    '/* \\Delta G^{\\ominus} 块注释内不误报\n pKa = -8\n*/',
  ]
  for (const sample of shouldPass) {
    const res = scanLines('self-test.ts', sample)
    assert.equal(
      res.tierViolations.length + res.blacklistViolations.length + res.untaggedViolations.length,
      0,
      `自检失败：不应误伤合规样本 ${sample}`
    )
  }

  // 验证 ExtensionBlock 固定隔离标签仅在指定文件放行，其他文件照常拦截
  assert.equal(
    scanLines(EXTENSION_BLOCK_FILE, `<div>【${EXTENSION_BLOCK_ONLY_TAG}】</div>`).tierViolations.length,
    0,
    '自检失败：ExtensionBlock.tsx 中的固定隔离标签应放行'
  )
  assert.equal(
    scanLines('src/other-file.ts', `const x = '【${EXTENSION_BLOCK_ONLY_TAG}】'`).tierViolations.length,
    1,
    '自检失败：非 ExtensionBlock.tsx 文件使用拓展隔离标签应被拦截'
  )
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

const tierViolations = []
const blacklistViolations = []
const untaggedViolations = []
for (const dir of TARGET_DIRS) {
  if (!statSync(dir).isDirectory()) continue
  for (const file of walk(dir)) {
    const relPath = relative(ROOT, file).replaceAll('\\', '/')
    if (SKIP_FILES.has(relPath)) continue
    const res = scanLines(relPath, readFileSync(file, 'utf8'))
    tierViolations.push(...res.tierViolations)
    blacklistViolations.push(...res.blacklistViolations)
    untaggedViolations.push(...res.untaggedViolations)
  }
}

if (tierViolations.length > 0 || blacklistViolations.length > 0 || untaggedViolations.length > 0) {
  if (tierViolations.length > 0) {
    console.error('❌ 三层归属标注用词不合规（规范 §一.2）。')
    console.error('   只允许【教材主线】/【信息题素材】/【超纲】三种准确写法；')
    console.error('   历史写法「拓展 / 给予 / 工业流程」统一改写为【信息题素材】。')
    console.error('')
    for (const v of tierViolations) {
      console.error(`  ${v.file}:${v.line}  【${v.tag}】`)
      console.error(`      ${v.text}`)
    }
    console.error('')
  }
  if (blacklistViolations.length > 0) {
    console.error('❌ 发现高中化学超纲/误用词条黑名单命中（规范 §五）。')
    console.error('')
    for (const v of blacklistViolations) {
      console.error(`  ${v.file}:${v.line}  ${v.reason}`)
      console.error(`      ${v.text}`)
    }
    console.error('')
  }
  if (untaggedViolations.length > 0) {
    console.error('❌ 发现信息题专属试剂漏标【信息题素材】（规范 §一.2 / §五）。')
    console.error('')
    for (const v of untaggedViolations) {
      console.error(`  ${v.file}  出现 ${v.label} 但未标注【信息题素材】`)
    }
    console.error('')
  }
  process.exit(1)
}

console.log('✅ Syllabus-tier check passed: 层级标注用词合规，无超纲黑名单及信息题漏标。')
