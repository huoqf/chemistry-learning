#!/usr/bin/env node
/**
 * check-apparatus-registry.mjs
 *
 * 校验公共器材组件库（src/components/Chemistry/）的导出与文档同步性：
 * 1. 所有 *Apparatus.tsx / *Setup.tsx（含 setups/*Setup.tsx）必须在 src/components/Chemistry/index.ts 导出
 * 2. 所有上述组件必须在 docs/agent-rules/ui/COMPONENT_REGISTRY.md 中登记
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, basename } from 'node:path'

const ROOT = process.cwd()
const CHEM_DIR = join(ROOT, 'src', 'components', 'Chemistry')
const SETUPS_DIR = join(CHEM_DIR, 'setups')
const BARREL_FILE = join(CHEM_DIR, 'index.ts')
const REGISTRY_DOC = join(ROOT, 'docs', 'agent-rules', 'ui', 'COMPONENT_REGISTRY.md')

const barrelText = readFileSync(BARREL_FILE, 'utf8')
const registryText = readFileSync(REGISTRY_DOC, 'utf8')

const componentNames = []

for (const entry of readdirSync(CHEM_DIR)) {
  if (entry.endsWith('Apparatus.tsx') || entry.endsWith('Setup.tsx')) {
    componentNames.push(basename(entry, '.tsx'))
  }
}
if (statSync(SETUPS_DIR).isDirectory()) {
  for (const entry of readdirSync(SETUPS_DIR)) {
    if (entry.endsWith('Setup.tsx')) {
      componentNames.push(basename(entry, '.tsx'))
    }
  }
}

const missingExports = []
const missingDocs = []

for (const name of componentNames.sort()) {
  if (!barrelText.includes(name)) missingExports.push(name)
  if (!registryText.includes(name)) missingDocs.push(name)
}

if (missingExports.length > 0 || missingDocs.length > 0) {
  console.error('❌ Apparatus registry check failed:')
  for (const name of missingExports) {
    console.error(`  - ${name} 未在 src/components/Chemistry/index.ts 导出`)
  }
  for (const name of missingDocs) {
    console.error(`  - ${name} 未在 docs/agent-rules/ui/COMPONENT_REGISTRY.md 登记`)
  }
  process.exit(1)
}

console.log(`✅ Apparatus-registry check passed: all ${componentNames.length} apparatus & setup components exported and documented.`)
