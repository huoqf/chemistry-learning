import React, { useId } from 'react'
import {
  AlcoholLampApparatus,
  AsbestosMeshApparatus,
  DropperApparatus,
  IronSupportApparatus,
  TestTubeApparatus,
  ThermometerApparatus,
  TripodMeshApparatus,
  WaterBathApparatus,
  computeTiltedTubeBottom,
  computeTiltedTubeWallPoint,
  getWaterBathPorts,
  solveAlcoholLampPlacement,
  solveIronStandForVessel,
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
  const uid = useId().replace(/:/g, '')
  const tubeClipId = `organic-tube-inner-clip-${uid}`
  const silverGradId = `organic-silver-mirror-grad-${uid}`
  const isHeating = simResult.heatingMode !== 'none'
  const isDirectHeat = simResult.heatingMode === 'alcohol-lamp'
  const isWaterBath = simResult.heatingMode === 'water-bath'
  const stageInfo = getExperimentStageInfo(simResult, progress)

  // 三阶段时间映射：未开始 (<=0.001) -> 加料 (0.001, 0.30) -> 升温/接触 [0.30, 0.60) -> 稳定成态 [0.60, 1.0]
  const hasStarted = progress > 0.001
  const isAdding = hasStarted && progress < 0.30
  const addPhase = !hasStarted ? 0 : isAdding ? progress / 0.30 : 1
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

  // 适配 splitH (420×650) 画布的放大试管几何坐标（与 TestTubeApparatus 内部液面精确对齐）
  const benchY = 540
  const tubeX = 154
  const tubeY = isDirectHeat ? 210 : isWaterBath ? 236 : 236
  const tubeW = 76
  const tubeH = isWaterBath ? 202 : 210
  // 直接加热液体严守高中化学规范：不超过试管容积 1/3
  const fillLevel = isDirectHeat ? 0.33 : 0.54
  const tiltDeg = isDirectHeat ? -22 : 0
  const mouthPivotX = tubeX + tubeW * 0.5
  const mouthPivotY = tubeY
  const wallT = Math.max(1.5, tubeW * 0.05) // 3.8
  const bottomR = tubeW * 0.5 // 38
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

  // 加热台面与铁架台精确求解
  const bathW = 166
  const bathH = 114
  const bathX = mouthPivotX - bathW * 0.5
  const tripodH = 74
  const tripodY = benchY - tripodH
  const meshH = 8
  const meshY = tripodY - meshH
  const bathY = meshY - bathH
  const bathPorts = getWaterBathPorts(bathX, bathY, bathW, bathH, 0.72)
  const waterBathLamp = solveAlcoholLampPlacement(meshY + meshH, benchY, 58)
  const tiltedBottom = computeTiltedTubeBottom(tubeX, tubeY, tubeW, tubeH, tiltDeg)
  const directLampW = 70
  const directLampH = 74
  const directLamp = solveAlcoholLampPlacement(tiltedBottom.y + 4, benchY, directLampH)
  const clampWall = computeTiltedTubeWallPoint(tubeX, tubeY, tubeW, isDirectHeat ? 54 : 58, tiltDeg, 'left')
  const tubeStand = solveIronStandForVessel({
    vesselWallX: clampWall.x, clampY: clampWall.y, standY: tubeY - 10,
    baseY: benchY, clampSide: 'right', standWidth: 88, clearance: 56,
  })

  // 金属钠块投入位置与反应微动
  const sodiumStartY = 178
  const sodiumEndY = tubeY + tubeH - 28
  const sodiumBob =
    simResult.hasBubbles && progress >= 0.24
      ? Math.sin(progress * Math.PI * 12) * 2.8
      : 0
  const sodiumY = sodiumStartY + (sodiumEndY - sodiumStartY) * Math.min(1, addPhase) + sodiumBob
  const sodiumScale = simResult.hasReaction ? Math.max(0.65, 1 - reactT * 0.32) : 1

  // 液滴从滴管尖嘴(224)直落至试管精确液面(liquidY)
  const dropletStartY = 224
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

  // 气泡严格从液底向上至液面下方消失（适配 6.0s 总时长与放大试管）
  const bubbleCount = Math.min(8, Math.max(4, Math.round((simResult.gasMol || 0.5) * 6)))
  const bubbles =
    simResult.hasBubbles && progress > 0.24
      ? Array.from({ length: bubbleCount }).map((_, idx) => {
          const cycle = (progress * 4.5 + idx * 0.17) % 1
          const bx =
            simResult.additionMode === 'solid-sodium'
              ? tubeX + tubeW / 2 - 16 + ((idx * 11) % 32)
              : tubeX + 18 + ((idx * 15) % 40)
          const by = tubeY + tubeH - 24 - cycle * (liquidH - 22)
          const br = 2.8 + (idx % 3) * 1.1
          return { bx, by, br, opacity: 1 - cycle * 0.65 }
        })
      : []

  // 新制 Cu(OH)₂ 煮沸细微沸腾气泡
  const boilingBubbles =
    simResult.heatingMode === 'alcohol-lamp' && progress >= 0.42
      ? Array.from({ length: 5 }).map((_, idx) => {
          const cycle = (progress * 5.2 + idx * 0.21) % 1
          const bx = tubeX + 18 + ((idx * 14) % 40)
          const by = tubeY + tubeH - 22 - cycle * (liquidH - 24)
          return { bx, by, r: 2.0 + (idx % 2) * 0.8, opacity: 0.75 * (1 - cycle * 0.7) }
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
          { cx: tubeX + 20, cy: tubeY + tubeH - 48, r: 3.1 },
          { cx: tubeX + 46, cy: tubeY + tubeH - 58, r: 2.8 },
          { cx: tubeX + 32, cy: tubeY + tubeH - 38, r: 3.4 },
          { cx: tubeX + 55, cy: tubeY + tubeH - 42, r: 2.7 },
          { cx: tubeX + 26, cy: tubeY + tubeH - 28, r: 3.2 },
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

  // 右侧现象引导标注（避开水浴锅与气泡已有标注）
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
  } else if (
    (simResult.reagent === 'na' || simResult.reagent === 'nahco3') &&
    !simResult.hasBubbles &&
    reactT > 0.42
  ) {
    sideNoteText = simResult.reagent === 'na' ? '沉底无气泡' : '无明显气泡'
    sideNoteColor = CANVAS_COLORS.textMuted
  }
  const shouldRenderNoGasNote =
    (simResult.reagent === 'na' || simResult.reagent === 'nahco3') &&
    !simResult.hasBubbles &&
    reactT > 0.42

  const isWaterBathNote = simResult.heatingMode === 'water-bath'
  const noteTargetX = isDirectHeat ? 142 : isWaterBathNote ? 246 : 244
  const noteTargetY = isDirectHeat ? 360 : isWaterBathNote ? 290 : Math.round(liquidY + 28)
  const noteLineEndY = isDirectHeat ? 356 : isWaterBathNote ? 286 : Math.round(liquidY + 24)
  const noteLineStartX = isDirectHeat ? 196 : tubeX + tubeW
  const noteLineStartY = isDirectHeat ? 356 : isWaterBathNote ? Math.round(liquidY + 14) : Math.round(liquidY + 24)

  return (
    <g transform="translate(12, 12)">
      <defs>
        <clipPath id={tubeClipId}>
          <path d={innerTubePath} />
        </clipPath>
        <linearGradient id={silverGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={CANVAS_COLORS.strokeDark} stopOpacity={0.92} />
          <stop offset="18%" stopColor={ATOM_COLORS.Ag} stopOpacity={0.96} />
          <stop offset="38%" stopColor={CANVAS_COLORS.white} stopOpacity={0.98} />
          <stop offset="64%" stopColor={CANVAS_COLORS.trackHistory} stopOpacity={0.92} />
          <stop offset="86%" stopColor={ATOM_COLORS.Ag} stopOpacity={0.96} />
          <stop offset="100%" stopColor={CANVAS_COLORS.strokeDark} stopOpacity={0.92} />
        </linearGradient>
      </defs>

      {/* 实验台面板背景（420×650 splitH 专属尺寸） */}
      <rect
        x={0}
        y={0}
        width={396}
        height={626}
        rx={14}
        fill={withAlpha(SCENE_COLORS.materials.glass, 0.72)}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={1.2}
      />

      {/* 标题与条件徽章 */}
      <text
        x={18}
        y={30}
        fontSize={font(FONT.labelBold)}
        fontWeight="bold"
        fill={CANVAS_COLORS.labelText}
      >
        定性鉴别实验动画
      </text>

      <g transform="translate(264, 12)">
        <rect
          x={0}
          y={0}
          width={114}
          height={26}
          rx={7}
          fill={isHeating ? CANVAS_COLORS.dangerBg : CANVAS_COLORS.objectFill}
          stroke={isHeating ? CANVAS_COLORS.dangerBorder : CANVAS_COLORS.axis}
        />
        <text
          x={57}
          y={17}
          textAnchor="middle"
          fontSize={font(FONT.annotation)}
          fontWeight="bold"
          fill={isHeating ? CANVAS_COLORS.dangerText : CANVAS_COLORS.objectStroke}
        >
          {simResult.conditionTag}
        </text>
      </g>

      {/* 顶部三阶段进度胶囊条 */}
      <g transform="translate(16, 48)">
        <rect
          x={0}
          y={0}
          width={364}
          height={28}
          rx={14}
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.grid}
          strokeWidth={1}
        />
        {[1, 2, 3].map((step) => {
          const active = stageInfo.stageIndex >= 1 && step <= stageInfo.stageIndex
          return (
            <circle
              key={step}
              cx={15 + (step - 1) * 12}
              cy={14}
              r={3.5}
              fill={active ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.axis}
            />
          )
        })}
        <text
          x={52}
          y={18.5}
          fontSize={font(FONT.axis)}
          fontWeight="bold"
          fill={stageInfo.stageIndex === 0 ? CANVAS_COLORS.labelTextLight : CANVAS_COLORS.labelText}
        >
          {stageInfo.stageIndex === 0
            ? stageInfo.label
            : `步骤 ${stageInfo.stageIndex}/${stageInfo.totalStages}：${stageInfo.label}`}
        </text>
      </g>

      {/* 加料方式分支：投入固态金属钠块 vs 胶头滴管滴加液体 */}
      {simResult.additionMode === 'solid-sodium' ? (
        <g transform={`translate(${tubeX + tubeW / 2}, ${sodiumY}) scale(${sodiumScale})`}>
          <rect
            x={-8}
            y={-7}
            width={16}
            height={14}
            rx={2.5}
            fill={ATOM_COLORS.Ag}
            stroke={CANVAS_COLORS.strokeDark}
            strokeWidth={1.1}
          />
          {(!hasStarted || isAdding) && (
            <text
              x={tubeW / 2 + 14}
              y={4}
              fontSize={font(FONT.axis)}
              fontWeight="bold"
              fill={CANVAS_COLORS.labelText}
            >
              {!hasStarted ? '待投入 Na 块' : '投入 Na 块'}
            </text>
          )}
        </g>
      ) : (
        <g>
          <DropperApparatus
            x={192}
            y={222}
            bodyHeight={72}
            bodyWidth={13}
            liquidLevel={!hasStarted ? 0.75 : isAdding ? 0.75 - addPhase * 0.3 : 0.4}
            liquidColor={withAlpha(simResult.dropColor, 0.75)}
            isSqueezed={isAdding && addPhase > 0.15}
            dropProgress={0}
            dropColor={simResult.dropColor}
          />
          {isAdding && (
            <path
              d={`
                M 192 ${dropletY - 6}
                Q 196.5 ${dropletY + 2} 192 ${dropletY + 7}
                Q 187.5 ${dropletY + 2} 192 ${dropletY - 6}
                Z
              `}
              fill={simResult.dropColor}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={0.6}
              opacity={0.92}
            />
          )}
        </g>
      )}

      {/* 桌面基准线（加热模式） */}
      {isHeating && (
        <line x1={18} y1={benchY} x2={378} y2={benchY} stroke={CANVAS_COLORS.axis} strokeWidth={2} />
      )}

      {/* 加热装置层（置于试管后方）：透明烧杯水浴锅+热源+温度计 vs 铁架台+倾斜管+酒精灯 */}
      {isWaterBath && (
        <g>
          <IronSupportApparatus x={tubeStand.x} y={tubeStand.y} width={tubeStand.width} height={tubeStand.height} hasClamp={true} clampSide={tubeStand.clampSide} targetClampPoint={tubeStand.targetClampPoint} font={font} />
          <TripodMeshApparatus x={mouthPivotX - 88} y={tripodY} width={176} height={tripodH} hasMesh={false} font={font} />
          <AsbestosMeshApparatus x={mouthPivotX - 74} y={meshY} width={148} height={meshH} font={font} />
          {waterBathLamp.blockHeight > 0 && (
            <rect x={mouthPivotX - 32} y={waterBathLamp.blockY} width={64} height={waterBathLamp.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth={1.2} />
          )}
          <AlcoholLampApparatus x={mouthPivotX - 30} y={waterBathLamp.lampY} width={60} height={58} lit={progress > 0.31} font={font} />
          <WaterBathApparatus x={bathX} y={bathY} width={bathW} height={bathH} fillLevel={0.72} bathType="water" variant="beaker-bath" tempLabel="60℃" font={font} />
          <ThermometerApparatus x={mouthPivotX + 56} y={264} height={Math.max(100, bathPorts.liquidSurfaceY + 42 - 264)} tempValue={60} maxTemp={100} font={font} />
          {progress > 0.31 && (
            <g>
              {[124, 142, 240, 258].map((sx, idx) => {
                const cycle = (progress * 3.8 + idx * 0.25) % 1
                const steamY = bathY - 4 - cycle * 34
                return <path key={sx} d={`M ${sx} ${steamY} Q ${sx - 5} ${steamY - 8} ${sx} ${steamY - 16} Q ${sx + 5} ${steamY - 24} ${sx} ${steamY - 32}`} fill="none" stroke={CANVAS_COLORS.trackHistory} strokeWidth={1.6} strokeLinecap="round" opacity={Math.sin(cycle * Math.PI) * 0.65} />
              })}
            </g>
          )}
        </g>
      )}

      {isDirectHeat && (
        <g>
          <IronSupportApparatus x={tubeStand.x} y={tubeStand.y} width={tubeStand.width} height={tubeStand.height} hasClamp={true} clampSide={tubeStand.clampSide} clampAngle={tiltDeg} targetClampPoint={tubeStand.targetClampPoint} font={font} />
          {directLamp.blockHeight > 0 && (
            <rect x={tiltedBottom.x - 38} y={directLamp.blockY} width={76} height={directLamp.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth={1.5} />
          )}
          <AlcoholLampApparatus x={tiltedBottom.x - directLampW * 0.5} y={directLamp.lampY} width={directLampW} height={directLampH} lit={progress > 0.31} font={font} />
        </g>
      )}

      {/* 主反应试管（直接加热态绕管口倾斜，确保液面、沉淀、气泡同步倾斜且零穿模） */}
      <g transform={tiltDeg !== 0 ? `rotate(${tiltDeg}, ${mouthPivotX}, ${mouthPivotY})` : undefined}>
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
          rx={6 + rippleProgress * 20}
          ry={1.5 + rippleProgress * 2.4}
          fill="none"
          stroke={CANVAS_COLORS.white}
          strokeWidth={1.5}
          opacity={0.85 * (1 - rippleProgress)}
        />
      )}

      {/* 浓溴水扩散褪色羽流（试管内壁裁剪） */}
      {br2PlumeVisible && (
        <g clipPath={`url(#${tubeClipId})`} opacity={br2FadeOpacity}>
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
        <g clipPath={`url(#${tubeClipId})`} opacity={Math.min(1, reactT * 1.2)}>
          {whiteFlocParticles.map((p, idx) => (
            <circle
              key={idx}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={CANVAS_COLORS.white}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={0.8}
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
            height={30}
            rx={2}
            fill={withAlpha(PHENOMENON_COLORS.br2Ccl4, 0.85)}
          />
          <line
            x1={tubeX + wallT}
            y1={liquidY + 30}
            x2={tubeX + tubeW - wallT}
            y2={liquidY + 30}
            stroke={CANVAS_COLORS.strokeDark}
            strokeWidth={1.2}
            strokeDasharray="4 2"
          />
          <text
            x={tubeX + tubeW + 12}
            y={liquidY + 18}
            fontSize={font(FONT.axis)}
            fontWeight="bold"
            fill={PHENOMENON_COLORS.br2Ccl4}
          >
            上层橙红 (萃取)
          </text>
          <text
            x={tubeX + tubeW + 12}
            y={liquidY + 46}
            fontSize={font(FONT.axis)}
            fill={CANVAS_COLORS.labelTextLight}
          >
            下层无色水层
          </text>
        </g>
      )}

      {/* 银镜内壁全壁金属镜面镀层（自液底向上生长，严格裁剪于试管内壁） */}
      {simResult.hasSilverMirror && mirrorHeight > 0 && (
        <g clipPath={`url(#${tubeClipId})`} opacity={Math.min(0.94, 0.35 + reactT * 0.6)}>
          <rect
            x={tubeX + wallT}
            y={tubeY + tubeH - mirrorHeight}
            width={tubeW - wallT * 2}
            height={mirrorHeight}
            fill={`url(#${silverGradId})`}
          />
          {/* 金属镜面斜向高光带 */}
          <polygon
            points={`
              ${tubeX + 16},${tubeY + tubeH - mirrorHeight + 8}
              ${tubeX + 27},${tubeY + tubeH - mirrorHeight + 8}
              ${tubeX + 16},${tubeY + tubeH - 10}
              ${tubeX + 8},${tubeY + tubeH - 10}
            `}
            fill={CANVAS_COLORS.white}
            opacity={0.72}
          />
          <polygon
            points={`
              ${tubeX + 47},${tubeY + tubeH - mirrorHeight + 14}
              ${tubeX + 53},${tubeY + tubeH - mirrorHeight + 14}
              ${tubeX + 42},${tubeY + tubeH - 14}
              ${tubeX + 36},${tubeY + tubeH - 14}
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
            cx={tubeX + tubeW / 2 - 7}
            cy={tubeY + tubeH - 24}
            rx={17}
            ry={8}
            fill={PHENOMENON_COLORS.cuOh2Precipitate}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={1}
          />
          <ellipse
            cx={tubeX + tubeW / 2 + 8}
            cy={tubeY + tubeH - 22}
            rx={16}
            ry={7}
            fill={PHENOMENON_COLORS.cuOh2Precipitate}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={1}
          />
          <ellipse
            cx={tubeX + tubeW / 2}
            cy={tubeY + tubeH - 29}
            rx={13}
            ry={6}
            fill={withAlpha(PHENOMENON_COLORS.cuOh2Precipitate, 0.88)}
            stroke={PHENOMENON_COLORS.cu2Plus}
            strokeWidth={0.9}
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
          strokeWidth={0.8}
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
            strokeWidth={1.1}
          />
        </g>
      ))}
      </g>
      {simResult.hasBubbles && progress > 0.30 && (
        <text
          x={tubeX + tubeW + 12}
          y={liquidY + 34}
          fontSize={font(FONT.label)}
          fontWeight="bold"
          fill={CHEMISTRY_COLORS.concentration}
        >
          {simResult.gasFormula}↑ 逸出
        </text>
      )}

      {/* 右/左侧现象引导标注（直热倾斜态置于左侧空白区，避免压在倾斜试管与沉淀上） */}
      {(showSideNote || shouldRenderNoGasNote) && sideNoteText && (
        <g>
          <line
            x1={noteLineStartX}
            y1={noteLineStartY}
            x2={isDirectHeat ? noteTargetX + 4 : noteTargetX - 2}
            y2={noteLineEndY}
            stroke={sideNoteColor}
            strokeWidth={1.2}
            strokeDasharray="3 2"
          />
          <text
            x={noteTargetX}
            y={noteTargetY}
            textAnchor={isDirectHeat ? 'end' : 'start'}
            fontSize={font(FONT.axis)}
            fontWeight="bold"
            fill={sideNoteColor}
          >
            {sideNoteText}
          </text>
        </g>
      )}

      {/* 底部现象结论提示条 */}
      <g transform="translate(16, 564)">
        <rect
          x={0}
          y={0}
          width={364}
          height={42}
          rx={10}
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
          strokeWidth={1.2}
        />
        <text
          x={182}
          y={26}
          textAnchor="middle"
          fontSize={font(FONT.label)}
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
