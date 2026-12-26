import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  TestTubeApparatus,
  TestTubeRackApparatus,
  AlcoholLampApparatus,
  DropperApparatus,
  LiquidHeatingGeneratorApparatus,
  IronSupportApparatus,
  GlassTubingConnectionApparatus,
  getLiquidHeatingGeneratorPorts,
} from '@/components/Chemistry'
import {
  computeTiltedTubeMouth,
  computeTiltedTubeBottom,
  computeTiltedTubeWallPoint,
  getTestTubeLiquidSurfaceY,
  getAlcoholLampPlacement,
} from '../../utils/apparatusGeometry'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function OrganicLabScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. 卤代烃水解检验卤素原子（试管架 + 滴管滴加试剂）
  if (card.sceneType === 'haloalkane-test') {
    const baseY = 445
    const tubeY = baseY - 305
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          方案 1：直接加 AgNO₃
        </text>
        {stage >= 1 && (
          <DropperApparatus
            x={220}
            y={72}
            bodyWidth={13}
            bodyHeight={50}
            liquidColor={colors.primary[400]}
            dropProgress={stage === 1 ? (time * 0.8) % 1 : undefined}
            dropColor={colors.primary[400]}
            dropTargetY={tubeY + 40}
          />
        )}
        <TestTubeRackApparatus x={145} y={baseY - 105} width={150} height={105} slots={1} font={font} />
        <TestTubeApparatus
          x={172}
          y={tubeY}
          width={96}
          height={305}
          fillLevel={0.6}
          fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)}
          precipitateLevel={stage >= 1 ? 0.32 * (stage === 1 ? tStage : 1) : 0}
          precipitateColor={colors.neutral[800]}
          font={font}
        />
        <text x="220" y="495" textAnchor="middle" fill={colors.danger[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '含过量 OH⁻ 的水解液' : isRevealed ? '生成棕黑色 Ag₂O↓ 干扰！' : '生成深色沉淀'}
        </text>

        <text x="620" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          方案 2：先稀 HNO₃ 后 AgNO₃
        </text>
        {stage >= 1 && (
          <DropperApparatus
            x={620}
            y={72}
            bodyWidth={13}
            bodyHeight={50}
            liquidColor={stage === 1 ? colors.warning[400] : colors.primary[400]}
            dropProgress={(time * 0.8) % 1}
            dropColor={stage === 1 ? colors.warning[400] : colors.primary[400]}
            dropTargetY={tubeY + 40}
          />
        )}
        <TestTubeRackApparatus x={545} y={baseY - 105} width={150} height={105} slots={1} font={font} />
        <TestTubeApparatus
          x={572}
          y={tubeY}
          width={96}
          height={305}
          fillLevel={0.6}
          fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)}
          precipitateLevel={stage === 2 ? 0.32 * tStage : 0}
          precipitateColor={colors.warning[200]}
          font={font}
        />
        <text x="620" y="495" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '含过量 OH⁻ 的水解液'}
          {stage === 1 && '加入过量稀 HNO₃ 中和'}
          {stage === 2 && (isRevealed ? '生成淡黄色 AgBr↓' : '生成淡黄色沉淀')}
        </text>
      </g>
    )
  }

  // 2. 糖类酸催化水解检验葡萄糖先调碱（补齐铁架台夹持 + 酒精灯加热装置）
  if (card.sceneType === 'sugar-hydrolysis-test') {
    const baseY = 485
    const tubeY = 125
    const tubeH = 235
    const lampPlace = getAlcoholLampPlacement(tubeY + tubeH, baseY, 105)
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          直接加新制 Cu(OH)₂ 加热
        </text>
        {stage === 0 && (
          <DropperApparatus
            x={220}
            y={72}
            bodyWidth={12}
            bodyHeight={44}
            liquidColor={colors.primary[500]}
            dropProgress={(time * 0.8) % 1}
            dropColor={colors.primary[500]}
            dropTargetY={tubeY + 30}
          />
        )}
        <IronSupportApparatus
          x={80}
          y={110}
          width={92}
          height={baseY - 110}
          baseAlign="right"
          hasClamp={true}
          clampSide="right"
          targetClampPoint={{ x: 171, y: 185 }}
          font={font}
        />
        <TestTubeApparatus
          x={175}
          y={tubeY}
          width={90}
          height={tubeH}
          fillLevel={0.33}
          fillColor={withAlpha(SCENE_COLORS.reagent.base, stage >= 1 ? 0.65 : 0.35)}
          font={font}
        />
        {lampPlace.blockHeight > 0 && (
          <rect x={180} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={175} y={lampPlace.lampY} width={90} height={105} lit={stage >= 1} font={font} />
        <text x="220" y="535" textAnchor="middle" fill={colors.danger[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '酸性水解液 (含稀 H₂SO₄)' : isRevealed ? '酸溶解 Cu(OH)₂ · 检验失败' : '呈蓝色溶液，无砖红沉淀'}
        </text>

        <text x="620" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          先加足量 NaOH 调碱再加热
        </text>
        {stage <= 1 && (
          <DropperApparatus
            x={620}
            y={72}
            bodyWidth={12}
            bodyHeight={44}
            liquidColor={stage === 1 ? colors.primary[400] : colors.neutral[400]}
            dropProgress={(time * 0.8) % 1}
            dropColor={stage === 1 ? colors.primary[400] : colors.neutral[400]}
            dropTargetY={tubeY + 30}
          />
        )}
        <IronSupportApparatus
          x={480}
          y={110}
          width={92}
          height={baseY - 110}
          baseAlign="right"
          hasClamp={true}
          clampSide="right"
          targetClampPoint={{ x: 571, y: 185 }}
          font={font}
        />
        <TestTubeApparatus
          x={575}
          y={tubeY}
          width={90}
          height={tubeH}
          fillLevel={0.33}
          fillColor={withAlpha(SCENE_COLORS.reagent.base, stage === 2 ? 0.25 : 0.5)}
          precipitateLevel={stage === 2 ? 0.32 * tStage : 0}
          precipitateColor={SCENE_COLORS.reagentCharacteristic.cuMetal}
          font={font}
        />
        {lampPlace.blockHeight > 0 && (
          <rect x={580} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={575} y={lampPlace.lampY} width={90} height={105} lit={stage === 2} font={font} />
        <text x="620" y="535" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '酸性水解液 (含稀 H₂SO₄)'}
          {stage === 1 && '加 NaOH 中和至碱性'}
          {stage === 2 && (isRevealed ? '生成砖红色 Cu₂O↓！' : '加热产生砖红色沉淀')}
        </text>
      </g>
    )
  }

  // 3. 乙醇消去 170℃ vs 140℃ 温度计位置（复用标准 LiquidHeatingGeneratorApparatus + 支管导气管）
  if (card.sceneType === 'ethanol-temp-control') {
    const temp = stage === 0 ? 25 : stage === 1 ? 140 : Math.round(140 + 30 * tStage)
    const baseY = 485
    const genPorts = getLiquidHeatingGeneratorPorts(235, baseY)
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <g transform={`translate(235, ${baseY}) scale(1.22) translate(-235, -${baseY})`}>
          <LiquidHeatingGeneratorApparatus
            x={235}
            y={baseY}
            heating={stage >= 1}
            isEthylene={true}
            tempValue={temp}
            font={font}
          />
          <GlassTubingConnectionApparatus
            x={0}
            y={0}
            customPathD={`M ${genPorts.sideArmPort.x} ${genPorts.sideArmPort.y} L ${genPorts.sideArmPort.x + 65} ${genPorts.sideArmPort.y}`}
            tubeWidth={7}
            lineCap="butt"
            label={stage === 2 ? 'C₂H₄↑' : undefined}
            font={font}
          />
        </g>

        <rect x="495" y="135" width="305" height="235" rx="14" fill={colors.neutral[50]} stroke={colors.neutral[300]} strokeWidth="2" />
        <text x="647" y="190" textAnchor="middle" fill={colors.primary[700]} fontSize={font(20)} fontWeight="bold">
          当前温度：{temp} ℃
        </text>
        <text x="647" y="250" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '乙醇 + 浓 H₂SO₄ (1:3)'}
          {stage === 1 && (isRevealed ? '140 ℃：生成乙醚' : '140 ℃ 阶段反应')}
          {stage === 2 && (isRevealed ? '170 ℃：消去生成乙烯↑' : '170 ℃：剧烈产生气体↑')}
        </text>
        <text x="647" y="305" textAnchor="middle" fill={colors.neutral[600]} fontSize={font(14)}>
          {isRevealed ? '水银球浸入液面下 · 迅速升温至 170 ℃' : '注意控温与温度计水银球位置'}
        </text>
      </g>
    )
  }

  // 4. 醇催化氧化微观断键动画
  if (card.sceneType === 'alcohol-catalytic-ox') {
    const detachDx = stage >= 1 ? 28 * tStage : 0
    return (
      <g>
        <rect x="45" y="65" width="360" height="390" rx="16" fill={withAlpha(colors.success[500], 0.08)} stroke={colors.success[500]} strokeWidth="2.5" />
        <text x="225" y="108" textAnchor="middle" fill={colors.success[700]} fontSize={font(18)} fontWeight="bold">
          伯醇 R—CH₂—OH
        </text>

        <text x="125" y="246" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(19)} fontWeight="bold">R</text>
        <line x1="142" y1="240" x2="178" y2="240" stroke={colors.neutral[700]} strokeWidth="2.5" />
        <text x="195" y="246" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(19)} fontWeight="bold">C</text>
        {stage === 2 ? (
          <>
            <line x1="212" y1="236" x2="252" y2="236" stroke={colors.success[700]} strokeWidth="2.5" />
            <line x1="212" y1="244" x2="252" y2="244" stroke={colors.success[700]} strokeWidth="2.5" />
          </>
        ) : (
          <line x1="212" y1="240" x2="252" y2="240" stroke={colors.neutral[700]} strokeWidth="2.5" />
        )}
        <text x="268" y="246" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(19)} fontWeight="bold">O</text>

        <line x1="195" y1="258" x2="195" y2="294" stroke={colors.neutral[600]} strokeWidth="2.5" />
        <text x="195" y="316" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">H</text>

        <line
          x1="195"
          y1="178"
          x2="195"
          y2="220"
          stroke={stage >= 1 ? colors.danger[500] : colors.neutral[600]}
          strokeWidth="2.5"
          strokeDasharray={stage >= 1 ? '4 3' : undefined}
        />
        <text x="195" y={168 - detachDx} textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
          H (α-H)
        </text>

        <text x={306 + detachDx} y="246" textAnchor="middle" fill={colors.danger[600]} fontSize={font(16)} fontWeight="bold">
          — H
        </text>

        <text x="225" y="395" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 2 ? (isRevealed ? '脱去 2 个 H → R—CH=O (醛)' : '脱氢形成 C=O 双键') : 'α-C 连有 2 个氢原子'}
        </text>

        <rect x="435" y="65" width="360" height="390" rx="16" fill={withAlpha(colors.danger[500], 0.08)} stroke={colors.danger[400]} strokeWidth="2.5" />
        <text x="615" y="108" textAnchor="middle" fill={colors.danger[700]} fontSize={font(18)} fontWeight="bold">
          叔醇 R₃C—OH
        </text>
        <text x="615" y="245" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(19)} fontWeight="bold">R₃C — O — H</text>
        <text x="615" y="185" textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
          α-C 连有 3 个 R 基，无 α-H
        </text>
        <text x="615" y="395" textAnchor="middle" fill={colors.danger[700]} fontSize={font(16)} fontWeight="bold">
          {isRevealed ? '无法脱氢成键 → 不能催化氧化' : '观察 α-C 是否有可脱氢原子'}
        </text>
      </g>
    )
  }

  // 5. 苯与甲苯对酸性 KMnO4 对比（试管架支撑 + 凹液面弧线 + 振荡动态）
  if (card.sceneType === 'benzene-toluene-kmno4') {
    const baseY = 445
    const tubeY = baseY - 315
    const tolueneBottomAlpha = stage === 0 ? 0.82 : stage === 1 ? 0.82 * (1 - tStage) : 0.08
    const shakeDx = stage === 1 && tStage < 0.6 ? Math.sin(time * 18) * 3 : 0
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="65" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          苯 + 酸性 KMnO₄
        </text>
        <TestTubeRackApparatus x={145} y={baseY - 105} width={150} height={105} slots={1} font={font} />
        <TestTubeApparatus x={170} y={tubeY} width={100} height={315} fillLevel={0.42} fillColor={withAlpha(colors.accent[600], 0.82)} font={font} />
        <rect x="175" y="250" width="90" height="64" fill={withAlpha(SCENE_COLORS.reagent.solution, 0.28)} />
        <path d="M 175 250 Q 220 254 265 250" fill="none" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="1.5" />
        <text x="295" y="285" textAnchor="start" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">上层：苯</text>
        <text x="295" y="365" textAnchor="start" fill={colors.accent[700]} fontSize={font(14)} fontWeight="bold">下层：KMnO₄</text>
        <text x="220" y="495" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          分层，下层紫红不褪色
        </text>

        <text x="620" y="65" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          甲苯 + 酸性 KMnO₄
        </text>
        <TestTubeRackApparatus x={545} y={baseY - 105} width={150} height={105} slots={1} font={font} />
        <g transform={`translate(${shakeDx}, 0)`}>
          <TestTubeApparatus x={570} y={tubeY} width={100} height={315} fillLevel={0.42} fillColor={withAlpha(colors.accent[600], tolueneBottomAlpha)} font={font} />
          <rect x="575" y="250" width="90" height="64" fill={withAlpha(SCENE_COLORS.reagent.solution, 0.28)} />
          <path d="M 575 250 Q 620 254 665 250" fill="none" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="1.5" />
        </g>
        <text x="695" y="285" textAnchor="start" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">上层：甲苯</text>
        <text x="695" y="365" textAnchor="start" fill={colors.accent[700]} fontSize={font(14)} fontWeight="bold">下层：水相</text>
        <text x="620" y="495" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '下层初始呈紫红色' : isRevealed ? '紫红色褪去（苯环活化侧链）' : '振荡后下层紫红色褪去'}
        </text>
      </g>
    )
  }

  // 6. 乙酸乙酯制备与饱和 Na2CO3（右立铁架台向左夹右外壁 + 外焰贴倾斜管底 + 顺轴线导气管 + 试管架）
  const baseY = 485
  const tubeX = 205
  const tubeY = 145
  const tubeW = 76
  const tubeH = 225
  const tiltDeg = 38
  const rad = (tiltDeg * Math.PI) / 180
  const mouth = computeTiltedTubeMouth(tubeX, tubeY, tubeW, tiltDeg, -8)
  const axisExitX = mouth.x + 28 * Math.sin(rad)
  const axisExitY = mouth.y - 28 * Math.cos(rad)
  const bottom = computeTiltedTubeBottom(tubeX, tubeY, tubeW, tubeH, tiltDeg)
  const rightWallClamp = computeTiltedTubeWallPoint(tubeX, tubeY, tubeW, tubeH * 0.3, tiltDeg, 'right')
  const lampPlace = getAlcoholLampPlacement(bottom.y, baseY, 105)

  const rxTubeX = 545
  const rxTubeW = 100
  const rxTubeY = baseY - 295
  const rxFill = stage === 2 ? 0.62 : 0.52
  const rxLiquidY = getTestTubeLiquidSurfaceY(rxTubeY, 295, rxFill, rxTubeW)

  return (
    <g>
      <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

      <text x="210" y="44" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
        反应试管（乙醇+乙酸+浓硫酸，≤ 1/3）
      </text>
      <IronSupportApparatus
        x={255}
        y={115}
        width={105}
        height={baseY - 115}
        baseAlign="right"
        hasClamp={true}
        clampSide="left"
        targetClampPoint={{ x: rightWallClamp.x + 4, y: rightWallClamp.y }}
        clampAngle={tiltDeg}
        font={font}
      />
      <TestTubeApparatus
        x={tubeX}
        y={tubeY}
        width={tubeW}
        height={tubeH}
        tiltAngle={tiltDeg}
        hasStopper={true}
        fillLevel={0.3}
        fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)}
        font={font}
      />
      {lampPlace.blockHeight > 0 && (
        <rect x={bottom.x - 40} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
      )}
      <AlcoholLampApparatus x={bottom.x - 45} y={lampPlace.lampY} width={90} height={105} lit={true} font={font} />

      <GlassTubingConnectionApparatus
        x={0}
        y={0}
        customPathD={`M ${mouth.x} ${mouth.y} L ${axisExitX} ${axisExitY} L ${axisExitX + 35} 82 L 595 82 L 595 ${rxLiquidY - 22}`}
        tubeWidth={7}
        lineCap="butt"
        font={font}
      />
      <text x="465" y="66" textAnchor="middle" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
        长导管导气兼冷凝回流
      </text>

      <text x="595" y="135" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
        饱和 Na₂CO₃ 溶液
      </text>
      <TestTubeRackApparatus x={520} y={baseY - 110} width={150} height={110} slots={1} font={font} />
      <TestTubeApparatus
        x={rxTubeX}
        y={rxTubeY}
        width={rxTubeW}
        height={295}
        fillLevel={rxFill}
        fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.32)}
        font={font}
      />
      {stage === 2 && (
        <>
          <rect x={rxTubeX + 5} y={rxLiquidY - 20} width={rxTubeW - 10} height="20" fill={withAlpha(colors.warning[300], 0.68)} />
          <text x="670" y={rxLiquidY - 6} textAnchor="start" fill={colors.warning[800]} fontSize={font(14)} fontWeight="bold">乙酸乙酯油层</text>
        </>
      )}
      <text x="670" y={rxLiquidY - 28} textAnchor="start" fill={colors.danger[600]} fontSize={font(14)} fontWeight="bold">管口在液面上方</text>

      <text x="420" y="540" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
        {!isRevealed ? '观察导管口与饱和 Na₂CO₃ 液面位置及分层' : '饱和 Na₂CO₃ 中和乙酸、溶乙醇、降酯溶；管口防倒吸'}
      </text>
    </g>
  )
}
