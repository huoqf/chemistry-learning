#!/usr/bin/env node
/**
 * check-apparatus-reuse.mjs
 *
 * 防止业务目录（src/features/）重复造轮子与跨组件几何漂移：
 * 1. 禁止在 src/features/ 下新建 *Apparatus.tsx / *Equipment.tsx / *TubePath.tsx 本地器材文件
 * 2. 禁止在 src/ 下使用坐标拼接 clipPath id（必须使用 React useId()）
 * 3. 禁止在 src/features/ 下重复定义已在 @/components/Chemistry 导出的几何求解函数
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const SRC_DIR = join(ROOT, 'src')
const FEATURES_DIR = join(ROOT, 'src', 'features')

const FORBIDDEN_LOCAL_COMPONENT = /(?:Apparatus|Equipment|TubePath)\.tsx$/
const LEGACY_LOCAL_APPARATUS_ALLOWLIST = new Set([
  'src/features/inorganic-ion-matrix/components/FlameTestApparatus.tsx',
])
const COORD_CLIP_REGEX = /<clipPath[^>]*id=\{`[^`]*\$\{[^}]*x[^}]*\}[^`]*\$\{[^}]*y[^}]*\}/
const DUPLICATED_SOLVER_REGEX =
  /export\s+function\s+(?:getBeakerLiquidSurfaceY|getTestTubeLiquidSurfaceY|getVolumetricMarkY|getEvaporatingDishBottomY|getErlenmeyerStopperGeometry|getAlcoholLampFlameTipY|getAlcoholLampPlacement)\b/

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      if (entry === '__tests__' || entry === 'node_modules') continue
      files.push(...walk(full))
    } else if (entry.endsWith('.ts') || entry.endsWith('.tsx')) {
      files.push(full)
    }
  }
  return files
}

const violations = []

for (const file of walk(SRC_DIR)) {
  const relPath = relative(ROOT, file).replaceAll('\\', '/')
  const content = readFileSync(file, 'utf8')
  if (COORD_CLIP_REGEX.test(content)) {
    violations.push(`${relPath}: 检测到坐标拼接 clipPath id，请改用 React useId()`)
  }
}

for (const file of walk(FEATURES_DIR)) {
  const relPath = relative(ROOT, file).replaceAll('\\', '/')
  if (FORBIDDEN_LOCAL_COMPONENT.test(relPath) && !LEGACY_LOCAL_APPARATUS_ALLOWLIST.has(relPath)) {
    violations.push(`${relPath}: 禁止在 features/ 下创建本地器材/导管组件，请放入 src/components/Chemistry/`)
  }
  if (DUPLICATED_SOLVER_REGEX.test(readFileSync(file, 'utf8'))) {
    violations.push(`${relPath}: 禁止在 features/ 下重复定义器材几何求解函数，请直接从 @/components/Chemistry 导入`)
  }
}

if (violations.length > 0) {
  console.error('❌ Apparatus reuse check failed:')
  for (const v of violations) {
    console.error(`  - ${v}`)
  }
  process.exit(1)
}

console.log('✅ Apparatus-reuse check passed: no local apparatus duplication or coordinate clipPath IDs.')
