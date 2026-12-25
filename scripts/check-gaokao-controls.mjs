#!/usr/bin/env node
/**
 * check-gaokao-controls.mjs
 *
 * 1) 高考母题播控门禁：凡包含 *Canvas.tsx 的母题专题目录，若使用 useAnimationFrame / useSimulationFrame / useGaokaoTimeline
 *    驱动过程动画，则必须挂载 AnimationControls 或非 'none' 的 GaokaoModelShell。
 * 2) 左屏冗余序号门禁：禁止在 *LeftPanel.tsx 选项 label 中使用前导 ①②③④⑤⑥⑦⑧⑨⑩ 装饰序号。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

const ROOT = process.cwd()
const FEATURES_DIR = join(ROOT, 'src', 'features')

const LEGACY_NO_CONTROLS_ALLOWLIST = new Map([
  ['src/features/gas-chain', { reason: '存量母题待接入 GaokaoModelShell + useGaokaoTimeline', targetDate: '2027-03-31' }],
  ['src/features/industrial-flow', { reason: '存量母题待接入 GaokaoModelShell + useGaokaoTimeline', targetDate: '2027-03-31' }],
  ['src/features/inorganic-ion-matrix', { reason: '存量母题待接入 GaokaoModelShell + useGaokaoTimeline', targetDate: '2027-03-31' }],
])

const LEGACY_CIRCLED_LABEL_ALLOWLIST = new Set([])

const LEGACY_NO_SHELL_ALLOWLIST = new Map([
  ['src/features/crystal-3d-split/Crystal3DSplitCanvas.tsx', '2027-03-31'],
  ['src/features/flash-cards/FlashCardCanvas.tsx', '2027-03-31'],
  ['src/features/gas-chain/GasChainCanvas.tsx', '2027-03-31'],
  ['src/features/industrial-flow/IndustrialFlowCanvas.tsx', '2027-03-31'],
  ['src/features/inorganic-ion-matrix/IonMatrixCanvas.tsx', '2027-03-31'],
  ['src/features/organic-functional-matrix/OrganicFunctionalMatrixCanvas.tsx', '2027-03-31'],
  ['src/features/structure-property-chain/StructurePropertyChainCanvas.tsx', '2027-03-31'],
  ['src/features/titration-balance/TitrationBalanceCanvas.tsx', '2027-03-31'],
  ['src/features/titration-error-purity/TitrationErrorPurityCanvas.tsx', '2027-03-31'],
  ['src/features/vsepr-hybrid-3d/VseprHybrid3DCanvas.tsx', '2027-03-31'],
])

const FRAME_HOOK_RE = /\b(useAnimationFrame|useSimulationFrame|useGaokaoTimeline)\b/
const CONTROLS_RE = /\bAnimationControls\b/
const SHELL_RE = /<GaokaoModelShell\b/
const SHELL_NONE_RE = /playback\s*=\s*(?:["']none["']|\{\s*["']none["']\s*\})/
const CIRCLED_LABEL_RE = /label\s*:\s*['"][①②③④⑤⑥⑦⑧⑨⑩]/

function walkFiles(dir) {
  const result = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (full.includes('__tests__')) continue
    const stat = statSync(full)
    if (stat.isDirectory()) {
      result.push(...walkFiles(full))
    } else if (full.endsWith('.ts') || full.endsWith('.tsx')) {
      result.push(full)
    }
  }
  return result
}

const allFeatureFiles = walkFiles(FEATURES_DIR)
const canvasRoots = new Set(
  allFeatureFiles
    .filter((f) => f.endsWith('Canvas.tsx'))
    .map((f) => relative(ROOT, dirname(f)).replaceAll('\\', '/')),
)

const controlViolations = []
for (const rootRel of [...canvasRoots].sort()) {
  const rootAbs = join(ROOT, rootRel)
  const files = walkFiles(rootAbs)
  let usesFrame = false
  let hasControls = false

  for (const file of files) {
    const content = readFileSync(file, 'utf8')
    if (FRAME_HOOK_RE.test(content)) usesFrame = true
    if (CONTROLS_RE.test(content)) hasControls = true
    if (SHELL_RE.test(content) && !SHELL_NONE_RE.test(content)) hasControls = true
  }

  if (usesFrame && !hasControls && !LEGACY_NO_CONTROLS_ALLOWLIST.has(rootRel)) {
    controlViolations.push(rootRel)
  }
}

const circledViolations = []
for (const file of allFeatureFiles.filter((f) => f.endsWith('LeftPanel.tsx'))) {
  const relPath = relative(ROOT, file).replaceAll('\\', '/')
  if (LEGACY_CIRCLED_LABEL_ALLOWLIST.has(relPath)) continue
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  lines.forEach((line, idx) => {
    if (CIRCLED_LABEL_RE.test(line)) {
      circledViolations.push({ file: relPath, line: idx + 1, text: line.trim() })
    }
  })
}

const noShellViolations = []
for (const file of allFeatureFiles.filter((f) => f.endsWith('Canvas.tsx'))) {
  const relPath = relative(ROOT, file).replaceAll('\\', '/')
  if (LEGACY_NO_SHELL_ALLOWLIST.has(relPath)) continue
  const content = readFileSync(file, 'utf8')
  if (content.includes('<GaokaoToolHeader') && !content.includes('<GaokaoModelShell')) {
    noShellViolations.push(relPath)
  }
}

const today = new Date().toISOString().slice(0, 10)
for (const [dir, entry] of LEGACY_NO_CONTROLS_ALLOWLIST) {
  if (entry.targetDate && entry.targetDate < today) {
    console.warn(`⚠️  LEGACY_NO_CONTROLS_ALLOWLIST 已过期: ${dir} (targetDate: ${entry.targetDate})`)
  }
}
for (const [file, targetDate] of LEGACY_NO_SHELL_ALLOWLIST) {
  if (targetDate && targetDate < today) {
    console.warn(`⚠️  LEGACY_NO_SHELL_ALLOWLIST 已过期: ${file} (targetDate: ${targetDate})`)
  }
}

if (controlViolations.length > 0 || circledViolations.length > 0 || noShellViolations.length > 0) {
  if (controlViolations.length > 0) {
    console.error('❌ Gaokao model missing AnimationControls / GaokaoModelShell playback:')
    for (const v of controlViolations) {
      console.error(`  ${v} (uses frame loop without AnimationControls or active GaokaoModelShell)`)
    }
  }
  if (circledViolations.length > 0) {
    console.error('❌ LeftPanel option label contains redundant circled number (①~⑩):')
    for (const v of circledViolations) {
      console.error(`  ${v.file}:${v.line}  ${v.text}`)
    }
  }
  if (noShellViolations.length > 0) {
    console.error('❌ Gaokao *Canvas.tsx renders <GaokaoToolHeader> directly without <GaokaoModelShell>:')
    for (const v of noShellViolations) {
      console.error(`  ${v}`)
    }
  }
  process.exit(1)
}

console.log(
  `✅ Gaokao-controls check passed: checked ${canvasRoots.size} canvas modules (${LEGACY_NO_CONTROLS_ALLOWLIST.size} legacy no-controls, ${LEGACY_NO_SHELL_ALLOWLIST.size} legacy no-shell allowlisted).`,
)
