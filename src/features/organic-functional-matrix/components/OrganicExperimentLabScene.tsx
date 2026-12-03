import React from 'react'
import {
  AlcoholLampApparatus,
  DropperApparatus,
  TestTubeApparatus,
  WaterBathApparatus,
} from '@/components/Chemistry'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  PHENOMENON_COLORS,
  SCENE_COLORS,
  withAlpha,
} from '@/theme'
import {
  getExperimentStageInfo,
  type QualitativeSimResult,
} from '../hooks/useOrganicExperimentSim'

interface OrganicExperimentLabSceneProps {
  simResult: QualitativeSimResult
  progress: number // 0 ~ 1
  font: (size: number) => number
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return null
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ]
}

function lerpHexColor(from: string, to: string, t: number): string {
  const c1 = parseHexRgb(from)
  const c2 = parseHexRgb(to)
  if (!c1 || !c2) return t > 0.5 ? to : from
  const clamped = Math.max(0, Math.min(1, t))
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * clamped)
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * clamped)
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * clamped)
  return `rgb(${r}, ${g}, ${b})`
}

export const OrganicExperimentLabScene: React.FC<OrganicExperimentLabSceneProps> = ({
  simResult,
  progress,
  font,
}) => {
  const isHeating = simResult.heatingMode !== 'none'
  const stageInfo = getExperimentStageInfo(simResult, progress)

  // 三阶段时间映射：加料 [0, 0.30) -> 升温/接触 [0.30, 0.60) -> 稳定成态 [0.60, 1.0]
  const isAdding = progress < 0.30
  const addPhase = isAdding ? progress / 0.30 : 1
  const reactT = isHeating
    ? progress <= 0.38
      ? 0
      : Math.min(1, (progress - 0.38) / 0.52)
    : progress <= 0.30
      ? 0
      : Math.min(1, (progress - 0.30) / 0.55)

  const currentLiquidColor =
    simResult.initialLiquidColor === simResult.finalLiquidColor
      ? simResult.initialLiquidColor
      : lerpHexColor(simResult.initialLiquidColor, simResult.finalLiquidColor, reactT)

  const hasPrecipitate =
    simResult.precipitateType === 'white-tribromophenol' ||
    simResult.precipitateType === 'brick-red-cu2o'

  const precipitateLevel = hasPrecipitate ? reactT * 0.22 : 0
  const precipitateColor =
    simResult.precipitateType === 'brick-red-cu2o'
      ? PHENOMENON_COLORS.cu2oPrecipitate
      : SCENE_COLORS.reagent.precipitate

  // 试管几何坐标与 TestTubeApparatus 内部液面完全对齐
  const tubeX = 148
  const tubeY = 176
  const tubeW = 56
  const tubeH = 148
  const fillLevel = 0.52
  const wallT = Math.max(1.5, tubeW * 0.05)
  const bottomR = tubeW * 0.5
  const tubeBodyH = tubeH - bottomR
  const maxLiquidH = tubeH - wallT - 8
  const liquidH = maxLiquidH * fillLevel
  const liquidY = tubeY + tubeH - liquidH
  const innerTubePath = `
    M ${tubeX + wallT} ${tubeY}
    L ${tubeX + tubeW - wallT} ${tubeY}
    L ${tubeX + tubeW - wallT} ${tubeY + tubeBodyH}
    A ${bottomR - wallT} ${bottomR - wallT} 0 0 1 ${tubeX + wallT} ${tubeY + tubeBodyH}
    Z
  `

  // 金属钠块投入位置与反应微动
  const sodiumStartY = 142
  const sodiumEndY = tubeY + tubeH - 20
  const sodiumBob =
    simResult.hasBubbles && progress >= 0.24
      ? Math.sin(progress * Math.PI * 12) * 2.2
      : 0
  const sodiumY = sodiumStartY + (sodiumEndY - sodiumStartY) * Math.min(1, addPhase) + sodiumBob
  const sodiumScale = simResult.hasReaction ? Math.max(0.65, 1 - reactT * 0.32) : 1

  // 液滴从滴管尖嘴(168)直落至试管精确液面(liquidY)
  const dropletStartY = 168
  const dropletY = dropletStartY + (liquidY - dropletStartY) * addPhase

  // 液面涟漪（液滴入液或钠块入液）
  const rippleProgress =
    simResult.additionMode === 'solid-sodium'
      ? progress >= 0.19 && progress <= 0.34
        ? (progress - 0.19) / 0.15
        : -1
      : progress >= 0.26 && progress <= 0.44
        ? (progress - 0.26) / 0.18
        : -1

  // 气泡严格从液底向上至液面下方消失（适配 6.0s 总时长）
  const bubbleCount = Math.min(8, Math.max(4, Math.round((simResult.gasMol || 0.5) * 6)))
  const bubbles =
    simResult.hasBubbles && progress > 0.24
      ? Array.from({ length: bubbleCount }).map((_, idx) => {
          const cycle = (progress * 4.5 + idx * 0.17) % 1
          const bx =
            simResult.additionMode === 'solid-sodium'
              ? tubeX + tubeW / 2 - 12 + ((idx * 9) % 24)
              : tubeX + 14 + ((idx * 13) % 28)
          const by = tubeY + tubeH - 18 - cycle * (liquidH - 16)
          const br = 2.2 + (idx % 3) * 0.9
          return { bx, by, br, opacity: 1 - cycle * 0.65 }
        })
      : []

  // 新制 Cu(OH)2 煮沸细微沸腾气泡
  const boilingBubbles =
    simResult.heatingMode === 'alcohol-lamp' && progress >= 0.42
      ? Array.from({ length: 5 }).map((_, idx) => {
          const cycle = (progress * 5.2 + idx * 0.21) % 1
          const bx = tubeX + 15 + ((idx * 11) % 26)
          const by = tubeY + tubeH - 16 - cycle * (liquidH - 18)
          return { bx, by, r: 1.5 + (idx % 2) * 0.6, opacity: 0.75 * (1 - cycle * 0.7) }
        })
      : []

  // 浓溴水扩散羽流（0.26~0.48 向下扩散显橙色，0.48~0.86 反应消耗褪至无色）
  const br2PlumeVisible =
    simResult.reagent === 'br2-water' &&
    simResult.hasReaction &&
    progress >= 0.26 &&
    progress <= 0.86
  const br2SpreadT = br2PlumeVisible ? Math.min(1, (progress - 0.26) / 0.22) : 0
  const br2FadeOpacity = !br2PlumeVisible
    ? 0
    : progress < 0.48
      ? 0.78 * br2SpreadT
      : Math.max(0, 0.78 * (1 - (progress - 0.48) / 0.38))

  // 苯酚与溴水反应产生的白色絮状三溴苯酚颗粒
  const whiteFlocParticles =
    simResult.precipitateType === 'white-tribromophenol' && reactT > 0.15
      ? [
          { cx: tubeX + 16, cy: tubeY + tubeH - 36, r: 2.3 },
          { cx: tubeX + 34, cy: tubeY + tubeH - 44, r: 2.1 },
          { cx: tubeX + 24, cy: tubeY + tubeH - 28, r: 2.6 },
          { cx: tubeX + 41, cy: tubeY + tubeH - 31, r: 2.0 },
          { cx: tubeX + 19, cy: tubeY + tubeH - 22, r: 2.4 },
        ]
      : []

  // 银镜高度（从液底向液面自下而上生长镀层）
  const mirrorHeight = simResult.hasSilverMirror
    ? liquidH * Math.min(1, reactT * 1.15)
    : 0

  // Cu(OH)₂ 悬浊液初态降低液相不透明度，确保底部蓝色絮沉清晰可见，随反应平滑过渡
  const liquidFillOpacity =
    simResult.reagent === 'cuoh2'
      ? simResult.precipitateType === 'none'
        ? 0.38
        : 0.38 + reactT * 0.34
      : 0.72

  // 通用右侧现象辅助标注（避开水浴锅与气泡已有标注）
  const showSideNote = reactT > 0.42 && !simResult.isExtractionOnly && !simResult.hasBubbles
  let sideNoteText = ''
  let sideNoteColor: string = CANVAS_COLORS.labelTextLight
  if (simResult.reagent === 'silver-mirror') {
    sideNoteText = simResult.hasSilverMirror ? '光亮银镜 (Ag↓)' : '无银镜析出'
    sideNoteColor = simResult.hasSilverMirror ? CANVAS_COLORS.objectStroke : CANVAS_COLORS.textMuted
  } else if (simResult.reagent === 'br2-water') {
    if (simResult.precipitateType === 'white-tribromophenol') {
      sideNoteText = '白色沉淀 + 褪色'
      sideNoteColor = CANVAS_COLORS.objectStroke
    } else if (simResult.hasReaction) {
      sideNoteText = '橙色扩散 → 褪色'
      sideNoteColor = PHENOMENON_COLORS.br2Water
    } else {
      sideNoteText = '保持橙黄 (不褪色)'
      sideNoteColor = PHENOMENON_COLORS.br2Water
    }
  } else if (simResult.reagent === 'cuoh2') {
    if (simResult.precipitateType === 'brick-red-cu2o') {
      sideNoteText = '砖红沉淀 (Cu₂O↓)'
      sideNoteColor = PHENOMENON_COLORS.cu2oPrecipitate
    } else if (simResult.precipitateType === 'blue-cuoh2-dissolve') {
      sideNoteText = '絮沉溶解 → 澄清蓝液'
      sideNoteColor = PHENOMENON_COLORS.cu2Plus
    } else {
      sideNoteText = '蓝色絮沉无变化'
      sideNoteColor = CANVAS_COLORS.textMuted
    }
  } else if (simResult.reagent === 'fecl3') {
    sideNoteText = simResult.hasReaction ? '显紫罗兰色' : '淡黄色 (未显紫)'
    sideNoteColor = simResult.hasReaction
      ? PHENOMENON_COLORS.phenolFe3Violet
      : CANVAS_COLORS.textMuted
  } else if ((simResult.reagent === 'na' || simResult.reagent === 'nahco3') && !simResult.hasBubbles && reactT > 0.42) {
    sideNoteText = simResult.reagent === 'na' ? '沉底无气泡' : '无明显气泡'
    sideNoteColor = CANVAS_COLORS.textMuted
  }
  const shouldRenderNoGasNote =
    (simResult.reagent === 'na' || simResult.reagent === 'nahco3') &&
    !simResult.hasBubbles &&
    reactT > 0.42

  return (
    <g transform="translate(24, 104)">
      <defs>
        <clipPath id="organic-tube-inner-clip">
          <path d={innerTubePath} />
        </clipPath>
        <linearGradient id="organic-silver-mirror-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={CANVAS_COLORS.strokeDark} stopOpacity={0.92} />
          <stop offset="18%" stopColor={ATOM_COLORS.Ag} stopOpacity={0.96} />
          <stop offset="38%" stopColor={CANVAS_COLORS.white} stopOpacity={0.98} />
          <stop offset="64%" stopColor={CANVAS_COLORS.trackHistory} stopOpacity={0.92} />
          <stop offset="86%" stopColor={ATOM_COLORS.Ag} stopOpacity={0.96} />
          <stop offset="100%" stopColor={CANVAS_COLORS.strokeDark} stopOpacity={0.92} />
        </linearGradient>
      </defs>

      {/* 实验台面板背景 */}
      <rect
        x={0}
        y={0}
        width={352}
        height={432}
        rx={14}
        fill={withAlpha(SCENE_COLORS.materials.glass, 0.72)}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={1.2}
      />

      {/* 标题与条件徽章 */}
      <text
        x={18}
        y={24}
        fontSize={font(FONT.label)}
        fontWeight="bold"
        fill={CANVAS_COLORS.labelText}
      >
        定性鉴别实验动画
      </text>

      <g transform="translate(232, 8)">
        <rect
          x={0}
          y={0}
          width={104}
          height={22}
          rx={6}
          fill={isHeating ? CANVAS_COLORS.dangerBg : CANVAS_COLORS.objectFill}
          stroke={isHeating ? CANVAS_COLORS.dangerBorder : CANVAS_COLORS.axis}
        />
        <text
          x={52}
          y={15}
          textAnchor="middle"
          fontSize={font(FONT.annotation)}
          fontWeight="bold"
          fill={isHeating ? CANVAS_COLORS.dangerText : CANVAS_COLORS.objectStroke}
        >
          {simResult.conditionTag}
        </text>
      </g>

      {/* 顶部三阶段进度胶囊条 */}
      <g transform="translate(16, 38)">
        <rect
          x={0}
          y={0}
          width={320}
          height={22}
          rx={11}
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.grid}
          strokeWidth={1}
        />
        {[1, 2, 3].map((step) => {
          const active = step <= stageInfo.stageIndex
          return (
            <circle
              key={step}
              cx={12 + (step - 1) * 10}
              cy={11}
              r={3}
              fill={active ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.axis}
            />
          )
        })}
        <text
          x={44}
          y={15}
          fontSize={font(FONT.annotation)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
        >
          步骤 {stageInfo.stageIndex}/{stageInfo.totalStages}：{stageInfo.label}
        </text>
      </g>

      {/* 加料方式分支：投入固态金属钠块 vs 胶头滴管滴加液体 */}
      {simResult.additionMode === 'solid-sodium' ? (
        <g transform={`translate(${tubeX + tubeW / 2}, ${sodiumY}) scale(${sodiumScale})`}>
          <rect
            x={-6}
            y={-5}
            width={12}
            height={10}
            rx={2}
            fill={ATOM_COLORS.Ag}
            stroke={CANVAS_COLORS.strokeDark}
            strokeWidth={1}
          />
          {isAdding && (
            <text
              x={tubeW / 2 + 12}
              y={3}
              fontSize={font(FONT.annotation)}
              fontWeight="bold"
              fill={CANVAS_COLORS.labelText}
            >
              投入 Na 块
            </text>
          )}
        </g>
      ) : (
        <g>
          <DropperApparatus
            x={176}
            y={166}
            bodyHeight={52}
            bodyWidth={10}
            liquidLevel={isAdding ? 0.75 - addPhase * 0.3 : 0.4}
            liquidColor={withAlpha(simResult.dropColor, 0.75)}
            isSqueezed={isAdding && addPhase > 0.15}
            dropProgress={0}
            dropColor={simResult.dropColor}
          />
          {isAdding && (
            <path
              d={`
                M 176 ${dropletY - 5}
                Q 179.5 ${dropletY + 1} 176 ${dropletY + 5}
                Q 172.5 ${dropletY + 1} 176 ${dropletY - 5}
                Z
              `}
              fill={simResult.dropColor}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={0.5}
              opacity={0.92}
            />
          )}
        </g>
      )}

      {/* 加热装置层（置于试管后方）：60℃ 水浴锅 vs 酒精灯直接加热 */}
      {simResult.heatingMode === 'water-bath' && (
        <g>
          <WaterBathApparatus
            x={106}
            y={264}
            width={140}
            height={102}
            fillLevel={0.72}
            bathType="water"
            tempLabel="60℃ 水浴"
            font={font}
          />
          {progress >= 0.30 && (
            <g>
              {[120, 134, 218, 232].map((sx, idx) => {
                const cycle = (progress * 3.8 + idx * 0.25) % 1
                const baseY = 262 - cycle * 26
                const steamOpacity = Math.sin(cycle * Math.PI) * 0.65
                return (
                  <path
                    key={sx}
                    d={`M ${sx} ${baseY} Q ${sx - 4} ${baseY - 6} ${sx} ${baseY - 12} Q ${sx + 4} ${baseY - 18} ${sx} ${baseY - 24}`}
                    fill="none"
                    stroke={CANVAS_COLORS.trackHistory}
                    strokeWidth={1.3}
                    strokeLinecap="round"
                    opacity={steamOpacity}
                  />
                )
              })}
            </g>
          )}
        </g>
      )}

      {simResult.heatingMode === 'alcohol-lamp' && (
        <AlcoholLampApparatus
          x={148}
          y={326}
          width={56}
          height={50}
          lit={progress >= 0.30}
          font={font}
        />
      )}

      {/* 主反应试管 */}
      <TestTubeApparatus
        x={tubeX}
        y={tubeY}
        width={tubeW}
        height={tubeH}
        fillLevel={fillLevel}
        fillColor={withAlpha(currentLiquidColor, liquidFillOpacity)}
        precipitateLevel={precipitateLevel}
        precipitateColor={precipitateColor}
        font={font}
      />

      {/* 液面落点涟漪 */}
      {rippleProgress >= 0 && (
        <ellipse
          cx={tubeX + tubeW / 2}
          cy={liquidY + 1}
          rx={4 + rippleProgress * 15}
          ry={1.2 + rippleProgress * 1.8}
          fill="none"
          stroke={CANVAS_COLORS.white}
          strokeWidth={1.2}
          opacity={0.85 * (1 - rippleProgress)}
        />
      )}

      {/* 浓溴水扩散褪色羽流（试管内壁裁剪） */}
      {br2PlumeVisible && (
        <g clipPath="url(#organic-tube-inner-clip)" opacity={br2FadeOpacity}>
          <rect
            x={tubeX + wallT}
            y={liquidY}
            width={tubeW - wallT * 2}
            height={liquidH * (0.28 + br2SpreadT * 0.72)}
            fill={PHENOMENON_COLORS.br2Water}
          />
        </g>
      )}

      {/* 三溴苯酚白色悬浮絮状颗粒 */}
      {whiteFlocParticles.length > 0 && (
        <g clipPath="url(#organic-tube-inner-clip)" opacity={Math.min(1, reactT * 1.2)}>
          {whiteFlocParticles.map((p, idx) => (
            <circle
              key={idx}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={CANVAS_COLORS.white}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={0.7}
            />
          ))}
        </g>
      )}

      {/* 苯环萃取溴水双液层示意（顶部严格对齐 liquidY） */}
      {simResult.isExtractionOnly && progress > 0.32 && (
        <g opacity={reactT}>
          <rect
            x={tubeX + wallT}
            y={liquidY}
            width={tubeW - wallT * 2}
            height={22}
            rx={2}
            fill={withAlpha(PHENOMENON_COLORS.br2Ccl4, 0.85)}
          />
          <line
            x1={tubeX + wallT}
            y1={liquidY + 22}
            x2={tubeX + tubeW - wallT}
            y2={liquidY + 22}
            stroke={CANVAS_COLORS.strokeDark}
            strokeWidth={1}
            strokeDasharray="3 2"
          />
          <text
            x={tubeX + tubeW + 10}
            y={liquidY + 14}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
            fill={PHENOMENON_COLORS.br2Ccl4}
          >
            上层橙红 (萃取)
          </text>
          <text
            x={tubeX + tubeW + 10}
            y={liquidY + 36}
            fontSize={font(FONT.annotation)}
            fill={CANVAS_COLORS.labelTextLight}
          >
            下层无色水层
          </text>
        </g>
      )}

      {/* 银镜内壁全壁金属镜面镀层（自液底向上生长，严格裁剪于试管内壁） */}
      {simResult.hasSilverMirror && mirrorHeight > 0 && (
        <g clipPath="url(#organic-tube-inner-clip)" opacity={Math.min(0.94, 0.35 + reactT * 0.6)}>
          <rect
            x={tubeX + wallT}
            y={tubeY + tubeH - mirrorHeight}
            width={tubeW - wallT * 2}
            height={mirrorHeight}
            fill="url(#organic-silver-mirror-grad)"
          />
          {/* 金属镜面斜向高光带 */}
          <polygon
            points={`
              ${tubeX + 12},${tubeY + tubeH - mirrorHeight + 6}
              ${tubeX + 20},${tubeY + tubeH - mirrorHeight + 6}
              ${tubeX + 12},${tubeY + tubeH - 8}
              ${tubeX + 6},${tubeY + tubeH - 8}
            `}
            fill={CANVAS_COLORS.white}
            opacity={0.72}
          />
          <polygon
            points={`
              ${tubeX + 35},${tubeY + tubeH - mirrorHeight + 10}
              ${tubeX + 39},${tubeY + tubeH - mirrorHeight + 10}
              ${tubeX + 31},${tubeY + tubeH - 10}
              ${tubeX + 27},${tubeY + tubeH - 10}
            `}
            fill={CANVAS_COLORS.white}
            opacity={0.5}
          />
        </g>
      )}

      {/* 新制 Cu(OH)₂ 蓝色絮状沉淀（分层椭圆增强悬浊液立体感） */}
      {simResult.reagent === 'cuoh2' && (
        <g
          opacity={
            simResult.precipitateType === 'none'
              ? 0.92
              : Math.max(0, 0.92 * (1 - reactT * 1.15))
          }
        >
          <ellipse
            cx={tubeX + tubeW / 2 - 5}
            cy={tubeY + tubeH - 18}
            rx={13}
            ry={6}
            fill={PHENOMENON_COLORS.cuOh2Precipitate}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={0.8}
          />
          <ellipse
            cx={tubeX + tubeW / 2 + 6}
            cy={tubeY + tubeH - 16}
            rx={12}
            ry={5.5}
            fill={PHENOMENON_COLORS.cuOh2Precipitate}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={0.8}
          />
          <ellipse
            cx={tubeX + tubeW / 2}
            cy={tubeY + tubeH - 21}
            rx={10}
            ry={4.5}
            fill={withAlpha(PHENOMENON_COLORS.cuOh2Precipitate, 0.88)}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={0.7}
          />
        </g>
      )}

      {/* 煮沸细微气泡 */}
      {boilingBubbles.map((b, idx) => (
        <circle
          key={`boil-${idx}`}
          cx={b.bx}
          cy={b.by}
          r={b.r}
          fill={CANVAS_COLORS.white}
          stroke={CANVAS_COLORS.axis}
          strokeWidth={0.7}
          opacity={b.opacity}
        />
      ))}

      {/* 动态气泡逸出（H₂ / CO₂） */}
      {bubbles.map((b, i) => (
        <g key={i} opacity={b.opacity}>
          <circle
            cx={b.bx}
            cy={b.by}
            r={b.br}
            fill={CANVAS_COLORS.white}
            stroke={CHEMISTRY_COLORS.concentration}
            strokeWidth={1}
          />
        </g>
      ))}
      {simResult.hasBubbles && progress > 0.30 && (
        <text
          x={tubeX + tubeW + 10}
          y={liquidY + 26}
          fontSize={font(FONT.small)}
          fontWeight="bold"
          fill={CHEMISTRY_COLORS.concentration}
        >
          {simResult.gasFormula}↑ 逸出
        </text>
      )}

      {/* 右侧现象引导标注（起点指向液相/银镜区，终点避开水浴锅） */}
      {(showSideNote || shouldRenderNoGasNote) && sideNoteText && (
        <g>
          <line
            x1={tubeX + tubeW}
            y1={Math.round(liquidY + 12)}
            x2={tubeX + tubeW + 14}
            y2={200}
            stroke={sideNoteColor}
            strokeWidth={1}
            strokeDasharray="2 2"
          />
          <text
            x={tubeX + tubeW + 16}
            y={204}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
            fill={sideNoteColor}
          >
            {sideNoteText}
          </text>
        </g>
      )}

      {/* 底部现象结论提示条 */}
      <g transform="translate(18, 384)">
        <rect
          x={0}
          y={0}
          width={316}
          height={34}
          rx={8}
          fill={
            simResult.hasReaction
              ? CANVAS_COLORS.objectFill
              : simResult.isExtractionOnly
                ? CANVAS_COLORS.objectFillWarm
                : CANVAS_COLORS.objectFillNeutral
          }
          stroke={
            simResult.hasReaction
              ? CHEMISTRY_COLORS.concentration
              : CANVAS_COLORS.axis
          }
          strokeWidth={1}
        />
        <text
          x={158}
          y={21}
          textAnchor="middle"
          fontSize={font(FONT.small)}
          fontWeight="bold"
          fill={
            simResult.hasReaction
              ? CANVAS_COLORS.objectStroke
              : CANVAS_COLORS.labelText
          }
        >
          {simResult.shortResultTag}
        </text>
      </g>
    </g>
  )
}
