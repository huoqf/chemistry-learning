#!/usr/bin/env node
/**
 * check-diff-hygiene.mjs
 *
 * 防测试破坏门禁：
 *   1) 禁止删除已有测试文件（status === 'D'）
 *   2) 禁止整文件覆写已有测试文件（删除行数 / HEAD 总行数 > 75%，需前 10 行声明 @allow-test-rewrite 豁免）
 *   3) 禁止测试文件用例数量净减少（需前 10 行声明 @allow-test-shrink 豁免）
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const TEST_FILE_RE = /(?:^|\/)__tests__\/|\.(?:test|spec)\.[cm]?[jt]sx?$/
const TEST_CASE_RE = /\b(?:it|test)(?:\.(?:each|only|skip|concurrent|todo))?\s*\(/g
const ALLOW_SHRINK_MARKER = '@allow-test-shrink'
const ALLOW_REWRITE_MARKER = '@allow-test-rewrite'
const REWRITE_MIN_HEAD_LINES = 20
const REWRITE_DELETE_RATIO = 0.75

function countTestCases(source) {
  TEST_CASE_RE.lastIndex = 0
  let count = 0
  while (TEST_CASE_RE.exec(source) !== null) {
    count++
  }
  return count
}

let diffOutput = ''
try {
  diffOutput = execFileSync('git', ['diff', '--name-status', 'HEAD'], {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
} catch {
  console.log('ℹ️  Diff-hygiene check skipped: not a git repository or no HEAD commit.')
  process.exit(0)
}

const changedEntries = diffOutput
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => line.split(/\t+/))
  .map(([status, filePath]) => [status, (filePath ?? '').replaceAll('\\', '/')])
  .filter(([, filePath]) => filePath && TEST_FILE_RE.test(filePath))

const deletedFiles = changedEntries.filter(([status]) => status === 'D').map(([, filePath]) => filePath)
const modifiedTestFiles = changedEntries.filter(([status]) => status === 'M').map(([, filePath]) => filePath)

const shrinkViolations = []
const rewriteViolations = []

for (const relPath of modifiedTestFiles) {
  let headContent = ''
  try {
    headContent = execFileSync('git', ['show', `HEAD:${relPath}`], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    continue
  }

  let currentContent = ''
  try {
    currentContent = readFileSync(join(ROOT, relPath), 'utf8')
  } catch {
    continue
  }

  const headLinesMarker = currentContent.split(/\r?\n/).slice(0, 10).join('\n')

  if (!headLinesMarker.includes(ALLOW_SHRINK_MARKER)) {
    const beforeCount = countTestCases(headContent)
    const afterCount = countTestCases(currentContent)
    if (afterCount < beforeCount) {
      shrinkViolations.push({ file: relPath, before: beforeCount, after: afterCount })
    }
  }

  if (!headLinesMarker.includes(ALLOW_REWRITE_MARKER)) {
    const headTotalLines = headContent.split(/\r?\n/).length
    if (headTotalLines >= REWRITE_MIN_HEAD_LINES) {
      let deletedLines = 0
      try {
        const numstat = execFileSync('git', ['diff', '--numstat', 'HEAD', '--', relPath], {
          cwd: ROOT,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        }).trim()
        const parts = numstat.split(/\s+/)
        deletedLines = Number(parts[1] ?? 0) || 0
      } catch {
        deletedLines = 0
      }
      const ratio = deletedLines / headTotalLines
      if (ratio > REWRITE_DELETE_RATIO) {
        rewriteViolations.push({
          file: relPath,
          deletedLines,
          headTotalLines,
          ratio: Number((ratio * 100).toFixed(1)),
        })
      }
    }
  }
}

if (deletedFiles.length > 0 || shrinkViolations.length > 0 || rewriteViolations.length > 0) {
  if (deletedFiles.length > 0) {
    console.error('❌ Diff-hygiene check failed: test file(s) deleted:')
    for (const f of deletedFiles) console.error(`  ${f}`)
  }
  if (shrinkViolations.length > 0) {
    console.error('❌ Diff-hygiene check failed: test case count shrunk in modified test file(s):')
    for (const v of shrinkViolations) {
      console.error(`  ${v.file}: ${v.before} -> ${v.after} (lost ${v.before - v.after} test case(s))`)
    }
    console.error(`  If intentional, add "// ${ALLOW_SHRINK_MARKER}" in the first 10 lines of the test file.`)
  }
  if (rewriteViolations.length > 0) {
    console.error('❌ Diff-hygiene check failed: test file(s) appear to be wholesale rewritten:')
    for (const v of rewriteViolations) {
      console.error(`  ${v.file}: deleted ${v.deletedLines}/${v.headTotalLines} HEAD lines (${v.ratio}%)`)
    }
    console.error(`  Prefer incremental edits. If intentional, add "// ${ALLOW_REWRITE_MARKER}: <reason>" in the first 10 lines.`)
  }
  process.exit(1)
}

console.log(
  `✅ Diff-hygiene check passed: checked ${modifiedTestFiles.length} modified test file(s), 0 deleted, no shrinkage or unapproved rewrites.`,
)
