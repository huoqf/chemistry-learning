#!/usr/bin/env node
/**
 * check-font-size.mjs
 *
 * 三道 SVG / 样式字号静态门禁：
 *   1) 禁止裸数字 fontSize（fontSize: 14 / fontSize={14} / fontSize="14"）——铁律 7
 *   2) 禁止新增 SVG 微字号（font(N) / designFont(N) 或 fontSize 属性上的 f(N) 中 N < 11）——存量列入带到期日白名单
 *   3) 禁止新增双重缩放反模式（<AnimationSvgCanvas 与 canvasSize.font 同文件混用）——改用 useAnimationViewport 直接返回的 font (vp.designFont)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const SRC_DIR = join(ROOT, 'src')
const FILE_EXTENSIONS = new Set(['.ts', '.tsx'])
const SKIP_SEGMENTS = ['__tests__']

const RAW_STYLE_FONT_SIZE = /fontSize\s*:\s*\d+(?:\.\d+)?\b/g
const RAW_JSX_FONT_SIZE = /\bfontSize\s*=\s*(?:\{\s*\d+(?:\.\d+)?\s*\}|["']\d+(?:\.\d+)?["'])/g
const TINY_FONT_CALL = /(?:\b(?:font|designFont)\((\d+(?:\.\d+)?)\)|fontSize\s*[:=]\s*\{?\s*f\((\d+(?:\.\d+)?)\))/g

const MIN_SVG_DESIGN_FONT = 11
const LEGACY_TARGET_DATE = '2027-03-31'

/**
 * 存量 JSX fontSize 豁免清单（仅豁免 JSX 属性历史债，样式对象一律零容忍）。
 */
const JSX_ALLOWLIST = [
  {
    file: 'src/components/Chemistry/GaokaoDiagram/index.tsx',
    reason: '固定 viewBox 的高考真题原图矢量复现库，后续统一接入 font() 缩放',
    targetDate: LEGACY_TARGET_DATE,
  },
  {
    file: 'src/components/Chemistry/SafetyBottleApparatus.tsx',
    reason: '存量器材标签字号待接入 identityFontScaler',
    targetDate: LEGACY_TARGET_DATE,
  },
  {
    file: 'src/features/industrial-flow/components/IndustrialFlowCenterView.tsx',
    reason: '存量流程图字号待统一迁移至 font()',
    targetDate: LEGACY_TARGET_DATE,
  },
  {
    file: 'src/features/industrial-flow/components/IndustrialFlowSvgFlowchart.tsx',
    reason: '存量流程图字号待统一迁移至 font()',
    targetDate: LEGACY_TARGET_DATE,
  },
]

/**
 * 存量微字号豁免清单（N < 11），新增或重构页面零容忍。
 */
const LEGACY_TINY_FONT_ALLOWLIST = new Set([
  'src/components/Chemistry/BalanceApparatus.tsx',
  'src/components/Chemistry/DcPowerSupplyApparatus.tsx',
  'src/components/Chemistry/ElectrodePlateApparatus.tsx',
  'src/components/Chemistry/ElectrodeReactionBadge.tsx',
  'src/components/Chemistry/ExternalLoadApparatus.tsx',
  'src/components/Chemistry/GasBuretteApparatus.tsx',
  'src/components/Chemistry/KippApparatus.tsx',
  'src/components/Chemistry/SeparatoryFunnelSetup.tsx',
  'src/components/Chemistry/SolidHeatingGeneratorApparatus.tsx',
  'src/components/UI/MiniChart.tsx',
  'src/features/avogadro-constant/components/AvogadroCrystalScene.tsx',
  'src/features/avogadro-constant/components/AvogadroMoleculeIonScene.tsx',
  'src/features/avogadro-constant/components/AvogadroRedoxScene.tsx',
  'src/features/avogadro-constant/components/AvogadroSolutionScene.tsx',
  'src/features/avogadro-constant/components/AvogadroStateScene.tsx',
  'src/features/electrochemical-twin/components/scenes/ElectrochemicalSharedSvg.tsx',
  'src/features/experiment/extraction-distillation/components/DistillationScene.tsx',
  'src/features/inorganic/redox-electron-transfer/components/RedoxElectronTransferScene.tsx',
  'src/features/inorganic/redox-electron-transfer/components/ValenceStaircaseChart.tsx',
  'src/features/reaction-principle/electrochemical-application/components/ElectrochemicalApplicationScene.tsx',
  'src/features/reaction-principle/electrolytic-cell/components/ElectrolyticCellScene.tsx',
  'src/features/reaction-principle/primary-cell/components/PrimaryCellScene.tsx',
  'src/features/titration-error-purity/components/TitrationErrorCenterView.tsx',
])

/**
 * 存量 <AnimationSvgCanvas> + canvasSize.font 双重缩放豁免清单，新增页面必须改用 vp.designFont (font)。
 */
const LEGACY_DOUBLE_SCALE_ALLOWLIST = new Set([
  'src/features/avogadro-constant/components/AvogadroCenterView.tsx',
  'src/features/electrochemical-twin/components/ElectrochemicalTwinCenterView.tsx',
  'src/features/element-periodic-property/components/ElementPeriodicCenterView.tsx',
  'src/features/experiment/reagent-step/components/ReagentStepCenterView.tsx',
  'src/features/gas-chain/components/GasChainCenterView.tsx',
  'src/features/inorganic-ion-matrix/IonMatrixCanvas.tsx',
  'src/features/organic-functional-matrix/OrganicFunctionalMatrixCanvas.tsx',
  'src/features/organic/mechanism/OrganicMechanismCanvas.tsx',
  'src/features/reaction-principle/hess-law/components/HessLawCenterView.tsx',
  'src/features/structure-property-chain/components/StructurePropertyCenterView.tsx',
  'src/features/titration-balance/components/TitrationCenterView.tsx',
  'src/features/titration-error-purity/components/TitrationErrorCenterView.tsx',
])

const jsxAllowSet = new Set(JSX_ALLOWLIST.map((e) => e.file))

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry)
    if (SKIP_SEGMENTS.some((seg) => fullPath.includes(seg))) continue
    const stat = statSync(fullPath)
    if (stat.isDirectory()) {
      files.push(...walk(fullPath))
    } else if (stat.isFile()) {
      const ext = fullPath.slice(fullPath.lastIndexOf('.'))
      if (FILE_EXTENSIONS.has(ext)) files.push(fullPath)
    }
  }
  return files
}

const rawViolations = []
const tinyViolations = []
const doubleScaleViolations = []

for (const file of walk(SRC_DIR)) {
  const relPath = relative(ROOT, file).replaceAll('\\', '/')
  const content = readFileSync(file, 'utf8')
  const lines = content.split(/\r?\n/)
  const skipJsx = jsxAllowSet.has(relPath)
  const checkTiny =
    (relPath.startsWith('src/features/') || relPath.startsWith('src/components/')) &&
    !LEGACY_TINY_FONT_ALLOWLIST.has(relPath)

  lines.forEach((line, index) => {
    RAW_STYLE_FONT_SIZE.lastIndex = 0
    if (RAW_STYLE_FONT_SIZE.test(line)) {
      rawViolations.push({ file: relPath, line: index + 1, text: line.trim() })
    }
    if (!skipJsx) {
      RAW_JSX_FONT_SIZE.lastIndex = 0
      if (RAW_JSX_FONT_SIZE.test(line)) {
        rawViolations.push({ file: relPath, line: index + 1, text: line.trim() })
      }
    }
    if (checkTiny) {
      TINY_FONT_CALL.lastIndex = 0
      let m
      while ((m = TINY_FONT_CALL.exec(line)) !== null) {
        const sizeStr = m[1] ?? m[2]
        if (parseFloat(sizeStr) < MIN_SVG_DESIGN_FONT) {
          tinyViolations.push({ file: relPath, line: index + 1, value: sizeStr, text: line.trim() })
        }
      }
    }
  })

  if (
    relPath.startsWith('src/features/') &&
    !LEGACY_DOUBLE_SCALE_ALLOWLIST.has(relPath) &&
    content.includes('<AnimationSvgCanvas') &&
    content.includes('canvasSize.font')
  ) {
    doubleScaleViolations.push(relPath)
  }
}

const today = new Date().toISOString().slice(0, 10)
const expired = JSX_ALLOWLIST.filter((e) => e.targetDate && e.targetDate < today)
if (expired.length > 0) {
  console.warn(`⚠️  fontSize 豁免清单中有 ${expired.length} 项已过期（targetDate < ${today}）：`)
  for (const e of expired) {
    console.warn(`  - ${e.file}  (targetDate: ${e.targetDate})  ${e.reason}`)
  }
}
if (LEGACY_TARGET_DATE < today) {
  if (LEGACY_TINY_FONT_ALLOWLIST.size > 0) {
    console.warn(`⚠️  LEGACY_TINY_FONT_ALLOWLIST（${LEGACY_TINY_FONT_ALLOWLIST.size} 项）已过期（targetDate: ${LEGACY_TARGET_DATE}）`)
  }
  if (LEGACY_DOUBLE_SCALE_ALLOWLIST.size > 0) {
    console.warn(`⚠️  LEGACY_DOUBLE_SCALE_ALLOWLIST（${LEGACY_DOUBLE_SCALE_ALLOWLIST.size} 项）已过期（targetDate: ${LEGACY_TARGET_DATE}）`)
  }
}

if (rawViolations.length > 0 || tinyViolations.length > 0 || doubleScaleViolations.length > 0) {
  if (rawViolations.length > 0) {
    console.error('❌ Raw numeric fontSize values detected. Use font(...) / vp.designFont(...).')
    for (const v of rawViolations) console.error(`  ${v.file}:${v.line}  ${v.text}`)
  }
  if (tinyViolations.length > 0) {
    console.error(`❌ SVG fontSize below ${MIN_SVG_DESIGN_FONT} detected. Use >= ${MIN_SVG_DESIGN_FONT} or SVG_TEXT_ROLE.`)
    for (const v of tinyViolations) console.error(`  ${v.file}:${v.line}  (${v.value})  ${v.text}`)
  }
  if (doubleScaleViolations.length > 0) {
    console.error('❌ Double-scaled SVG font detected (<AnimationSvgCanvas> + canvasSize.font).')
    console.error('   Use `const { containerRef, vp, font } = useAnimationViewport(...)` (vp.designFont) instead.')
    for (const f of doubleScaleViolations) console.error(`  ${f}`)
  }
  process.exit(1)
}

console.log(
  `✅ fontSize architecture check passed: raw=0, new-tiny=0 (${LEGACY_TINY_FONT_ALLOWLIST.size} legacy), new-double-scale=0 (${LEGACY_DOUBLE_SCALE_ALLOWLIST.size} legacy).`,
)
