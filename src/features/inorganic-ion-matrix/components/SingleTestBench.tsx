import React, { useId } from 'react'
import {
  TestTubeApparatus,
  TestTubeRackApparatus,
  DropperApparatus,
  AlcoholLampApparatus,
  IronSupportApparatus,
  GlassTubingConnectionApparatus,
  GlassRodApparatus,
  FlameTestApparatus,
  computeTiltedTubeBottom,
  computeTiltedTubeWallPoint,
  solveAlcoholLampPlacement,
  solveIronStandForVessel,
} from '@/components/Chemistry'
import type { IonItem, ReagentOption } from '../types'
import {
  SCENE_COLORS,
  PHENOMENON_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import { computeStepChemistry } from './IonMatrixChemistry'
import { COLORLESS_SOLUTION_RGBA, formatIonUnicode } from '../utils/ionDisplay'

interface SingleTestBenchProps {
  selectedIon: IonItem
  selectedReagent?: ReagentOption
  dropCount: number
  animTime: number
  stepProgress: number
  font: (size: number) => number
  onDropReagent?: () => void
  onResetReaction?: () => void
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const lines: string[] = []
  let rest = text.trim()
  while (rest.length > 0 && lines.length < maxLines) {
    if (rest.length <= maxCharsPerLine || lines.length === maxLines - 1) {
      lines.push(
        rest.length > maxCharsPerLine + 2
          ? rest.slice(0, maxCharsPerLine) + '…'
          : rest
      )
      break
    }
    lines.push(rest.slice(0, maxCharsPerLine))
    rest = rest.slice(maxCharsPerLine)
  }
  return lines
}

function parseAnnotation(raw: string): { title: string; detail: string } {
  if (raw.includes('】：')) {
    const parts = raw.split('】：')
    return {
      title: parts[0].replace(/^【/, ''),
      detail: parts.slice(1).join('】：'),
    }
  }
  if (raw.includes('：')) {
    const parts = raw.split('：')
    return {
      title: parts[0],
      detail: parts.slice(1).join('：'),
    }
  }
  return { title: '相变原理解析', detail: raw }
}

/** 按中英文混合视觉宽度截断文本（中文/全角计 1 单位，ASCII/半角计 0.55 单位） */
function truncateVisualText(text: string, maxUnits: number): string {
  let units = 0
  let cutIndex = 0
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0
    const w = cp >= 0x2e80 ? 1 : 0.55
    if (units + w > maxUnits) {
      return text.slice(0, cutIndex) + '…'
    }
    units += w
    cutIndex += ch.length
  }
  return text
}

/** 颜色十六进制转平滑插值（仅用于常见 hex 沉淀过渡色） */
function lerpHexColor(fromHex: string, toHex: string, t: number): string {
  const parse = (hex: string) => {
    const clean = hex.replace('#', '')
    if (clean.length !== 6) return null
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ]
  }
  const a = parse(fromHex)
  const b = parse(toHex)
  if (!a || !b) return toHex
  const clamped = Math.max(0, Math.min(1, t))
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped)
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped)
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped)
  return `rgb(${r}, ${g}, ${bl})`
}

export const SingleTestBench: React.FC<SingleTestBenchProps> = ({
  selectedIon,
  selectedReagent,
  dropCount,
  animTime,
  stepProgress,
  font,
  onDropReagent,
  onResetReaction,
}) => {
  const uid = useId().replace(/:/g, '')
  const extractionClipId = `extraction-tube-inner-clip-${uid}`
  const currentReagent = selectedReagent || selectedIon.reagentOptions[0]
  const reagentName = currentReagent ? currentReagent.name : selectedIon.testReagent.split(' ')[0]

  const state = computeStepChemistry(
    selectedIon.id,
    currentReagent?.id || '',
    dropCount,
    selectedIon.colorRgb
  )

  const prevState =
    dropCount > 0
      ? computeStepChemistry(
          selectedIon.id,
          currentReagent?.id || '',
          dropCount - 1,
          selectedIon.colorRgb
        )
      : null

  const deliveryMode = state.deliveryMode ?? (state.isFlameTest ? 'flame' : 'dropper')
  const showLamp = Boolean(state.needsHeating && dropCount > 0)
  const showNh4Litmus =
    selectedIon.id === 'NH4+' &&
    (currentReagent?.id === 'nh4-naoh-heat' || currentReagent?.id === 'nh4-cold-naoh')
  const showNo3Copper =
    selectedIon.id === 'NO3-' &&
    (currentReagent?.id === 'no3-cu-h2so4' ||
      (currentReagent?.id === 'no3-cu-only' && dropCount > 0))
  const showBrownMouthGas = Boolean(state.brownMouthGas && dropCount > 0)

  const benchY = 505
  const tubeOffsetY = showLamp ? 210 : 265
  const tubeX = 388, tubeW = 64, tubeH = 240
  const tiltDeg = showLamp ? -20 : 0
  const tiltedBottom = computeTiltedTubeBottom(tubeX, tubeOffsetY, tubeW, tubeH, tiltDeg)
  const lampW = 70, lampH = 64
  const lampPlace = solveAlcoholLampPlacement(tiltedBottom.y + 4, benchY, lampH)
  const clampWall = computeTiltedTubeWallPoint(tubeX, tubeOffsetY, tubeW, 64, tiltDeg, 'left')
  const stand = solveIronStandForVessel({
    vesselWallX: clampWall.x, clampY: clampWall.y, standY: tubeOffsetY - 12,
    baseY: benchY, clampSide: 'right', standWidth: 100, clearance: 66,
  })
  const dropperY = showLamp ? 185 : 240
  const dropperGap = tubeOffsetY - dropperY
  const dropperBodyHeight = showLamp ? 40 : 65
  const bannerOffsetY = showLamp ? 556 : 530
  const resetOffsetY = showLamp ? 600 : 576

  // 滴管内部液柱使用试剂真实颜色（未指定则无色透明，绝不用反应产物色）
  const dropperLiquidColor = currentReagent?.reagentColor || COLORLESS_SOLUTION_RGBA
  const dropperDropColor = currentReagent?.reagentColor || SCENE_COLORS.materials.glassBorder

  // 平滑动画插值：延续上一阶段液面与沉淀高度（包括沉淀溶解平滑消退）
  const rawFromFill = prevState ? prevState.fillLevel : state.fillLevel
  const rawToFill = state.fillLevel
  const fromFillLevel = showLamp ? Math.min(0.33, rawFromFill) : rawFromFill
  const toFillLevel = showLamp ? Math.min(0.33, rawToFill) : rawToFill
  const animatedFillLevel =
    dropCount === 0
      ? toFillLevel
      : fromFillLevel + (toFillLevel - fromFillLevel) * stepProgress

  const fromPptLevel = prevState?.hasPrecipitate ? prevState.precipitateLevel : 0
  const toPptLevel = state.hasPrecipitate ? state.precipitateLevel : 0
  const animatedPptLevel =
    dropCount === 0 ? 0 : fromPptLevel + (toPptLevel - fromPptLevel) * stepProgress

  const basePptColor = state.hasPrecipitate
    ? state.precipitateColor
    : prevState?.precipitateColor || state.precipitateColor
  const activePptColor =
    state.transitionFromPrecipitateColor && dropCount > 0
      ? lerpHexColor(state.transitionFromPrecipitateColor, basePptColor, stepProgress)
      : basePptColor

  // 萃取分层同步参数（与 TestTubeApparatus 内腔几何一致：w=64, h=240, wallT=3.2, bottomR=32）
  const hasExtractionLayer = Boolean(state.extractionLayer && dropCount > 0)
  const extMaxLiquidH = 240 - 3.2 - 8
  const extLiquidH = extMaxLiquidH * Math.min(1, Math.max(0.15, animatedFillLevel))
  const extTopY = 240 - extLiquidH
  const extSplitY = Math.max(extTopY + 24, 240 - extLiquidH * 0.44)

  // 连续气泡上升位移 (0..1)
  const bubblePhase = (animTime * 0.75) % 1
  // 火焰自然摇曳缩放
  const flameFlicker = 1 + Math.sin(animTime * 9) * 0.045
  const flameColor = state.flameColor || SCENE_COLORS.heatingAndSupport.flame

  const { title: annotationTitle, detail: annotationDetail } = parseAnnotation(state.annotation)
  const wrappedDetailLines = wrapTextLines(annotationDetail, 21, 3)

  const shortSampleLabel = `待测样：${formatIonUnicode(selectedIon.id)}（${
    selectedIon.colorInSolution.split(' ')[0]
  }）`
  const shortReagentLabel = truncateVisualText(reagentName, 12)
  const displayStageTitle =
    dropCount === 0 ? '待启动实验' : truncateVisualText(state.stepTitle, 19.5)

  const actionButtonText =
    deliveryMode === 'flame'
      ? dropCount === 0
        ? '点击蘸取试样灼烧'
        : dropCount === 1
        ? '再次灼烧确认焰色'
        : '✓ 观察完成 (点击重做)'
      : deliveryMode === 'gas-tube'
      ? dropCount === 0
        ? '点击通入少量 CO₂'
        : dropCount === 1
        ? '继续通入过量 CO₂'
        : '✓ 反应完成 (点击重做)'
      : dropCount === 0
      ? `点击滴加：${reagentName.slice(0, 9)}`
      : dropCount === 1
      ? state.nextActionLabel || '点击继续滴加 (过量)'
      : '✓ 反应完成 (点击重做)'

  const operationGuideText =
    deliveryMode === 'flame'
      ? '【规范操作】铂丝用稀盐酸洗净并在火焰上灼烧至无色，再蘸取试样在外焰灼烧'
      : deliveryMode === 'gas-tube'
      ? '【规范操作】导气管伸入待测液液面下缓慢通入 CO₂ 气体，观察沉淀生成与溶解'
      : '【规范操作】胶头滴管垂直悬空于管口上方 1~2 cm 滴加，严禁触碰管壁'

  const resetButtonText =
    deliveryMode === 'flame' ? '↺ 洗净铂丝重新试验' : '↺ 清空试管重新实验'

  return (
    <g className="ion-single-virtual-bench select-none">
      <defs>
        <linearGradient id="dropperBtnGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={CHEMISTRY_COLORS.concentration} />
          <stop offset="100%" stopColor={CANVAS_COLORS.objectStroke} />
        </linearGradient>
        <linearGradient id="dropperBtnGradStep2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={CHEMISTRY_COLORS.reductant} />
          <stop offset="100%" stopColor={CHEMISTRY_COLORS.concentration} />
        </linearGradient>
        <linearGradient id="dropperBtnGradSuccess" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={CHEMISTRY_COLORS.amount} />
          <stop offset="100%" stopColor={CHEMISTRY_COLORS.pH} />
        </linearGradient>
        <clipPath id={extractionClipId}>
          <path d="M 3.2 0 L 60.8 0 L 60.8 208 A 28.8 28.8 0 0 1 3.2 208 Z" />
        </clipPath>
        <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.06" />
        </filter>
      </defs>

      {/* ── 1. 顶部实验状态与指示横幅（防重叠三段布局） ── */}
      <g transform="translate(420, 32)">
        <rect
          x={-370}
          y={-17}
          width={740}
          height={34}
          rx={17}
          fill={CANVAS_COLORS.white}
          stroke={CANVAS_COLORS.grid}
          strokeWidth={1.5}
          filter="url(#cardShadow)"
        />
        <circle
          cx={-350}
          cy={0}
          r={5}
          fill={
            dropCount > 0
              ? currentReagent?.isOptimal
                ? CHEMISTRY_COLORS.amount
                : CHEMISTRY_COLORS.equilibrium
              : CHEMISTRY_COLORS.concentration
          }
        />
        <text
          x={-334}
          y={5}
          fill={CANVAS_COLORS.labelText}
          fontSize={font(FONT.small)}
          fontWeight="bold"
        >
          {shortSampleLabel}
        </text>
        <text
          x={-118}
          y={5}
          fill={CANVAS_COLORS.textMuted}
          fontSize={font(FONT.annotation)}
        >
          | {deliveryMode === 'flame' ? '方法' : deliveryMode === 'gas-tube' ? '气路' : '滴管'}：
          {shortReagentLabel}
        </text>
        <g transform="translate(232, 0)">
          <rect
            x={-130}
            y={-11}
            width={260}
            height={22}
            rx={11}
            fill={
              dropCount > 0
                ? currentReagent?.isOptimal
                  ? withAlpha(CHEMISTRY_COLORS.amount, 0.12)
                  : withAlpha(CHEMISTRY_COLORS.equilibrium, 0.12)
                : CANVAS_COLORS.objectFill
            }
            stroke={
              dropCount > 0
                ? currentReagent?.isOptimal
                  ? withAlpha(CHEMISTRY_COLORS.amount, 0.45)
                  : withAlpha(CHEMISTRY_COLORS.equilibrium, 0.45)
                : withAlpha(CHEMISTRY_COLORS.concentration, 0.35)
            }
            strokeWidth={1}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={
              dropCount > 0
                ? currentReagent?.isOptimal
                  ? CHEMISTRY_COLORS.amount
                  : CHEMISTRY_COLORS.equilibrium
                : CANVAS_COLORS.objectStroke
            }
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
          >
            {displayStageTitle}
          </text>
        </g>
      </g>

      {/* ── 2. 操作交互控制区 ── */}
      <g transform="translate(420, 78)">
        <g
          onClick={onDropReagent}
          style={{ cursor: 'pointer' }}
          role="button"
          tabIndex={0}
          className="transition-transform hover:opacity-95"
        >
          <rect
            x={-125}
            y={-17}
            width={250}
            height={34}
            rx={17}
            fill={
              dropCount === 0
                ? 'url(#dropperBtnGradPrimary)'
                : dropCount === 1
                ? 'url(#dropperBtnGradStep2)'
                : 'url(#dropperBtnGradSuccess)'
            }
            filter="drop-shadow(0 3px 10px rgba(37, 99, 235, 0.28))"
          />
          <circle cx={-98} cy={0} r={4} fill={CANVAS_COLORS.white} opacity={0.9} />
          <text
            x={-84}
            y={5}
            fill={CANVAS_COLORS.white}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
          >
            {actionButtonText}
          </text>
        </g>
      </g>

      {/* ── 3. 操作规范指引标注 ── */}
      <g transform="translate(420, 112)">
        <text
          x={0}
          y={0}
          textAnchor="middle"
          fill={CANVAS_COLORS.textMuted}
          fontSize={font(FONT.annotation)}
        >
          {operationGuideText}
        </text>
      </g>

      {/* ── 4. 实验核心场景：焰色试验 vs 导气管/试管滴加 ── */}
      {deliveryMode === 'flame' ? (
        <FlameTestApparatus
          dropCount={dropCount}
          flameColor={flameColor}
          flameFlicker={flameFlicker}
          hasCobaltGlass={state.hasCobaltGlass}
          font={font}
        />
      ) : (
        <>
          {/* 滴管 或 通气导气管 */}
          {deliveryMode === 'gas-tube' ? (
            <g className="chem-gas-delivery-tube" onClick={onDropReagent} style={{ cursor: 'pointer' }}>
              <GlassTubingConnectionApparatus
                x={0}
                y={0}
                customPathD={`M 335 160 L 405 160 Q 420 160 420 175 L 420 ${tubeOffsetY + 150}`}
                tubeWidth={6}
                lineCap="butt"
                font={font}
              />
              <text
                x={325}
                y={152}
                textAnchor="end"
                fontSize={font(FONT.annotation)}
                fill={CANVAS_COLORS.textMuted}
                fontWeight="bold"
              >
                CO₂ 气体导管
              </text>
            </g>
          ) : (
            <>
              <g
                className="dropper-interactive-apparatus"
                onClick={onDropReagent}
                style={{ cursor: 'pointer' }}
              >
                <DropperApparatus
                  x={420}
                  y={dropperY}
                  bodyHeight={dropperBodyHeight}
                  bodyWidth={11}
                  liquidLevel={dropCount === 0 ? 0.78 : dropCount === 1 ? 0.45 : 0.18}
                  liquidColor={dropperLiquidColor}
                  isSqueezed={dropCount > 0}
                  bulbColor={dropCount > 0 ? CANVAS_COLORS.dangerDark : CANVAS_COLORS.alertRed}
                  dropProgress={dropCount > 0 && stepProgress < 0.9 ? stepProgress : 0}
                  dropColor={dropperDropColor}
                />
              </g>
              <g transform={`translate(438, ${dropperY})`}>
                <line x1={0} y1={0} x2={8} y2={0} stroke={CANVAS_COLORS.axis} strokeWidth={1} />
                <line
                  x1={4}
                  y1={0}
                  x2={4}
                  y2={dropperGap}
                  stroke={CANVAS_COLORS.axis}
                  strokeWidth={1}
                  strokeDasharray="2 2"
                />
                <line
                  x1={0}
                  y1={dropperGap}
                  x2={8}
                  y2={dropperGap}
                  stroke={CANVAS_COLORS.axis}
                  strokeWidth={1}
                />
                <text
                  x={12}
                  y={Math.round(dropperGap / 2) + 3}
                  fontSize={font(FONT.annotation)}
                  fill={CANVAS_COLORS.textMuted}
                >
                  悬空 1~2cm
                </text>
              </g>
            </>
          )}

          {/* ── 桌面基准线 ── */}
          <line x1={200} y1={benchY} x2={640} y2={benchY} stroke={CANVAS_COLORS.axis} strokeWidth={2} />

          {/* ── 支撑装置：加热态用铁架台夹持+酒精灯精准贴倾斜管底，常温态用试管架承托 ── */}
          {showLamp ? (
            <g>
              <IronSupportApparatus x={stand.x} y={stand.y} width={stand.width} height={stand.height} hasClamp={true} clampSide={stand.clampSide} clampAngle={tiltDeg} targetClampPoint={stand.targetClampPoint} font={font} />
              {lampPlace.blockHeight > 0 && (
                <rect x={tiltedBottom.x - 36} y={lampPlace.blockY} width={72} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth={1.5} />
              )}
              <AlcoholLampApparatus x={tiltedBottom.x - lampW * 0.5} y={lampPlace.lampY} width={lampW} height={lampH} lit font={font} />
              <text x={tiltedBottom.x + lampW * 0.5 + 12} y={lampPlace.lampY + lampH * 0.6} fontSize={font(FONT.annotation)} fill={SCENE_COLORS.heatingAndSupport.alcoholBlowtorch} fontWeight="bold">酒精灯微热</text>
            </g>
          ) : (
            <TestTubeRackApparatus x={360} y={benchY - 82} width={120} height={82} slots={1} font={font} />
          )}

          {/* ── 主实验试管 ── */}
          <g
            className="chem-test-tube-container"
            transform={`translate(${tubeX}, ${tubeOffsetY})${tiltDeg !== 0 ? ` rotate(${tiltDeg}, ${tubeW * 0.5}, 0)` : ''}`}
          >
            <rect
              x={-4}
              y={-4}
              width={72}
              height={248}
              rx={34}
              fill="rgba(0, 0, 0, 0.02)"
            />

            <TestTubeApparatus
              x={0}
              y={0}
              width={64}
              height={240}
              fillColor={state.fillColor}
              fillLevel={hasExtractionLayer ? 0 : animatedFillLevel}
              precipitateLevel={animatedPptLevel}
              precipitateColor={activePptColor}
              font={font}
            />

            {/* 液-液萃取双液层 (如 Br⁻ 氯水 + CCl₄ 下层橙红，与液面高度同步且裁剪在管壁内) */}
            {hasExtractionLayer && state.extractionLayer && (
              <g>
                <g clipPath={`url(#${extractionClipId})`}>
                  {/* 下层 CCl4 有机相 */}
                  <rect
                    x={3.2}
                    y={extSplitY}
                    width={57.6}
                    height={240 - extSplitY}
                    fill={state.extractionLayer.bottomColor}
                  />
                  {/* 上层水相 */}
                  <rect
                    x={3.2}
                    y={extTopY}
                    width={57.6}
                    height={extSplitY - extTopY}
                    fill={state.extractionLayer.topColor}
                  />
                  {/* 顶部凹液面 */}
                  <path
                    d={`M 3.2 ${extTopY} Q 32 ${extTopY + 2} 60.8 ${extTopY}`}
                    fill="none"
                    stroke={SCENE_COLORS.materials.glassBorder}
                    strokeWidth={1.2}
                  />
                  {/* 两相界面线 */}
                  <line
                    x1={3.2}
                    y1={extSplitY}
                    x2={60.8}
                    y2={extSplitY}
                    stroke={CANVAS_COLORS.white}
                    strokeWidth={1.5}
                    strokeDasharray="3 2"
                  />
                </g>
                <text
                  x={-12}
                  y={(extTopY + extSplitY) / 2 + 4}
                  textAnchor="end"
                  fontSize={font(FONT.annotation)}
                  fill={CANVAS_COLORS.textMuted}
                >
                  {state.extractionLayer.topLabel}
                </text>
                <text
                  x={-12}
                  y={(extSplitY + 232) / 2 + 4}
                  textAnchor="end"
                  fontSize={font(FONT.annotation)}
                  fill={PHENOMENON_COLORS.br2Ccl4}
                  fontWeight="bold"
                >
                  {state.extractionLayer.bottomLabel}
                </text>
              </g>
            )}

            {/* 铜片 (NO3- 含铜试剂专属反应) */}
            {showNo3Copper && (
              <rect
                x={24}
                y={210}
                width={16}
                height={20}
                rx={2}
                fill={PHENOMENON_COLORS.copperMetal}
                stroke={SCENE_COLORS.materials.wood}
                strokeWidth={1}
              />
            )}

            {/* 连续上升气泡动画 */}
            {state.hasGas && dropCount > 0 && (
              <g>
                {[0, 0.28, 0.56, 0.82].map((offset, idx) => {
                  const p = (bubblePhase + offset) % 1
                  const yPos = 195 - p * 110
                  const xPos = 22 + ((idx * 9) % 20) + Math.sin(animTime * 4 + idx) * 2
                  return (
                    <circle
                      key={idx}
                      cx={xPos}
                      cy={yPos}
                      r={3 + (idx % 2)}
                      fill={CANVAS_COLORS.white}
                      opacity={0.9 * (1 - p * 0.45)}
                    />
                  )
                })}
              </g>
            )}

            {/* 红棕色 NO₂ 管口气体 (NO₃⁻ / NO₂⁻ 均支持) */}
            {showBrownMouthGas && (
              <g transform={`translate(32, ${-14 - Math.sin(animTime * 2) * 3})`}>
                <ellipse
                  cx={0}
                  cy={0}
                  rx={26}
                  ry={14}
                  fill={withAlpha(PHENOMENON_COLORS.no2Gas, 0.62)}
                />
                <text
                  x={-36}
                  y={4}
                  textAnchor="end"
                  fontSize={font(FONT.annotation)}
                  fill={PHENOMENON_COLORS.no2Gas}
                  fontWeight="bold"
                >
                  红棕色 NO₂
                </text>
              </g>
            )}

            {/* 试管口湿润红色石蕊试纸 (NH4+ 碱液检验专属) */}
            {showNh4Litmus && (
            <g transform="translate(70, -20)">
              <GlassRodApparatus x1={45} y1={-15} x2={0} y2={10} thickness={4} font={font} />
              <rect x={-4} y={8} width={14} height={34} rx={2} fill={state.litmusChange ? CHEMISTRY_COLORS.concentration : PHENOMENON_COLORS.fuchsinRed} stroke={state.litmusChange ? CANVAS_COLORS.objectStroke : CANVAS_COLORS.dangerDark} strokeWidth={1} />
              <text x={18} y={26} fontSize={font(FONT.annotation)} fill={state.litmusChange ? CANVAS_COLORS.objectStroke : CANVAS_COLORS.dangerText} fontWeight="bold">
                {state.litmusChange ? '湿润石蕊试纸变蓝' : '湿润红色石蕊试纸'}
              </text>
            </g>
            )}
          </g>
        </>
      )}

      {/* ── 7. 试管右侧化学相变与原理解析卡片（多行自适应，杜绝 20 字截断） ── */}
      {dropCount > 0 && (
        <g transform="translate(468, 344)">
          <line
            x1={-16}
            y1={12}
            x2={16}
            y2={12}
            stroke={CHEMISTRY_COLORS.concentration}
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          <circle cx={-16} cy={12} r={3} fill={CHEMISTRY_COLORS.concentration} />
          <rect
            x={20}
            y={-28}
            width={296}
            height={wrappedDetailLines.length > 2 ? 90 : 74}
            rx={10}
            fill={CANVAS_COLORS.objectFill}
            stroke={withAlpha(CHEMISTRY_COLORS.concentration, 0.35)}
            strokeWidth={1.2}
            filter="url(#cardShadow)"
          />
          <text
            x={32}
            y={-8}
            fill={CANVAS_COLORS.objectStroke}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
          >
            {annotationTitle}
          </text>
          <text
            x={32}
            y={12}
            fill={CANVAS_COLORS.labelText}
            fontSize={font(FONT.annotation)}
          >
            {wrappedDetailLines.map((line, i) => (
              <tspan key={i} x={32} dy={i === 0 ? 0 : 18}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      )}

      {/* ── 8. 试管底部现象说明展示标牌 ── */}
      <g transform={`translate(420, ${bannerOffsetY})`}>
        <rect
          x={-290}
          y={-15}
          width={580}
          height={30}
          rx={8}
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.grid}
          strokeWidth={1}
        />
        <text
          x={0}
          y={5}
          textAnchor="middle"
          fill={CANVAS_COLORS.labelText}
          fontSize={font(FONT.annotation)}
          fontWeight="bold"
        >
          {dropCount > 0
            ? `【实验现象】：${currentReagent?.phenomenon || selectedIon.testPhenomenon}`
            : `【待测原液】：${selectedIon.name} · 溶液呈${selectedIon.colorInSolution}`}
        </text>
      </g>

      {/* ── 9. 底部快捷重置实验按钮 ── */}
      {dropCount > 0 && (
        <g
          transform={`translate(420, ${resetOffsetY})`}
          onClick={onResetReaction}
          style={{ cursor: 'pointer' }}
          role="button"
          tabIndex={0}
          className="transition-opacity hover:opacity-85"
        >
          <rect
            x={-84}
            y={-13}
            width={168}
            height={26}
            rx={13}
            fill={CANVAS_COLORS.white}
            stroke={CANVAS_COLORS.axis}
            strokeWidth={1}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={CANVAS_COLORS.labelTextLight}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
          >
            {resetButtonText}
          </text>
        </g>
      )}
    </g>
  )
}
