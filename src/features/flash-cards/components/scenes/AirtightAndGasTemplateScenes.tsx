import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  ErlenmeyerFlaskApparatus,
  ConstantPressureFunnelApparatus,
  AntiSiphonFunnelApparatus,
  IronSupportApparatus,
  GasWashingBottleApparatus,
  DryingTubeApparatus,
  AlcoholLampApparatus,
  GlassTubingConnectionApparatus,
  AirtightCheckSetup,
  getGasWashingBottlePorts,
  getDryingTubePorts,
  getAntiSiphonFunnelPorts,
  getConstantPressureFunnelPorts,
} from '@/components/Chemistry'
import {
  getErlenmeyerStopperGeometry,
  getBeakerLiquidSurfaceY,
  getSphericalDryingTubeHolderHeight,
  getAlcoholLampPlacement,
} from '../../utils/apparatusGeometry'
import { FlowArrow } from './FlowArrow'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function AirtightAndGasTemplateScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. 微热法气密性检验（直接复用 L3 AirtightCheckSetup）
  if (card.sceneType === 'airtight-heat') {
    const baseY = 470
    const flaskX = 140
    const flaskW = 150
    const flaskH = 185
    const flaskY = baseY - flaskH
    const beakerY = baseY - 180
    const beakerLiquidY = getBeakerLiquidSurfaceY(beakerY, 180, 0.6, 185)
    const tubeEndX = 580
    const tubeEndY = beakerLiquidY + 50
    const bubbleRange = Math.max(12, tubeEndY - beakerLiquidY - 8)
    const bubbleY = tubeEndY - ((time * 38) % bubbleRange)
    const waterColumn = stage === 2 ? 54 * tStage : 0

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <AirtightCheckSetup variant="heat" baseY={baseY} waterColumnPx={waterColumn} font={font} />
        <text x={152} y={224} textAnchor="end" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
          关闭旋塞
        </text>

        {stage === 1 && (
          <>
            <FlowArrow x1={flaskX - 6} y1={flaskY + 165} x2={flaskX + 16} y2={flaskY + 130} color={colors.warning[600]} strokeWidth={3} font={font} />
            <FlowArrow x1={flaskX + flaskW + 6} y1={flaskY + 165} x2={flaskX + flaskW - 16} y2={flaskY + 130} color={colors.warning[600]} strokeWidth={3} font={font} />
            <text x={flaskX + flaskW * 0.5} y={baseY + 26} textAnchor="middle" fill={colors.warning[700]} fontSize={font(15)} fontWeight="bold">
              手捂 / 微热烧瓶
            </text>
            <circle cx={tubeEndX} cy={bubbleY} r="5.5" fill={colors.neutral.white} stroke={colors.primary[500]} strokeWidth="1.5" />
          </>
        )}

        {stage === 2 && (
          <>
            <line x1={tubeEndX + 14} y1={beakerLiquidY - waterColumn} x2={tubeEndX + 26} y2={beakerLiquidY - waterColumn} stroke={colors.primary[600]} strokeWidth="1.5" />
            <line x1={tubeEndX + 14} y1={beakerLiquidY} x2={tubeEndX + 26} y2={beakerLiquidY} stroke={colors.primary[600]} strokeWidth="1.5" />
            <line x1={tubeEndX + 20} y1={beakerLiquidY - waterColumn} x2={tubeEndX + 20} y2={beakerLiquidY} stroke={colors.primary[600]} strokeWidth="2" />
            <text x={tubeEndX + 32} y={beakerLiquidY - waterColumn * 0.5 + 5} fill={colors.primary[700]} fontSize={font(14)} fontWeight="bold">
              稳定水柱
            </text>
          </>
        )}

        <text x="420" y="540" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察旋塞状态、微热气泡及冷却水柱' : '关旋塞浸管 → 微热冒气泡 → 冷却形成稳定水柱'}
        </text>
      </g>
    )
  }

  // 2. 液差法气密性检验（直接复用 L3 AirtightCheckSetup）
  if (card.sceneType === 'airtight-liquid-level') {
    const baseY = 470
    const flaskX = 250
    const flaskW = 180
    const flaskH = 200
    const flaskY = baseY - flaskH
    const stopper = getErlenmeyerStopperGeometry(flaskX, flaskY, flaskW, flaskH, 0.45)

    const funnelY = 62
    const stemBottomY = stopper.liquidSurfaceY + 34
    const funnelH = stemBottomY - funnelY
    const liquidColTopY = stage >= 1 ? stopper.liquidSurfaceY - 82 : stopper.liquidSurfaceY
    const cupH = Math.round(funnelH * 0.2)
    const stemTopRatio = Math.max(0, Math.min(1, (liquidColTopY - (funnelY + cupH)) / (funnelH - cupH)))

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <AirtightCheckSetup variant="liquid-level" baseY={baseY} stemLiquidTopRatio={stage >= 1 ? stemTopRatio : 1} font={font} />

        {stage >= 1 && (
          <>
            <line x1="185" y1={liquidColTopY} x2={stopper.leftHoleX - 8} y2={liquidColTopY} stroke={colors.primary[600]} strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="185" y1={stopper.liquidSurfaceY} x2={flaskX + 30} y2={stopper.liquidSurfaceY} stroke={colors.primary[600]} strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="195" y1={liquidColTopY} x2="195" y2={stopper.liquidSurfaceY} stroke={colors.primary[600]} strokeWidth="2.5" />
            <text x="178" y={(liquidColTopY + stopper.liquidSurfaceY) / 2 + 5} textAnchor="end" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
              Δh 恒定
            </text>
          </>
        )}

        <line x1="520" y1="190" x2="585" y2="190" stroke={SCENE_COLORS.materials.rubber} strokeWidth="9" strokeLinecap="round" />
        <line x1="543" y1="168" x2="555" y2="182" stroke={colors.neutral[600]} strokeWidth="3" strokeLinecap="round" />
        <line x1="555" y1="168" x2="543" y2="182" stroke={colors.neutral[600]} strokeWidth="3" strokeLinecap="round" />
        <rect x="541" y="179" width="16" height="22" rx="3" fill={colors.danger[500]} />
        <text x="550" y="156" textAnchor="middle" fill={colors.danger[700]} fontSize={font(15)} fontWeight="bold">
          止水夹夹紧
        </text>

        <text x="420" y="535" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察止水夹、注水液位差 Δh 与静置变化' : '夹紧止水夹注水，静置后液面高度差 Δh 保持不变'}
        </text>
      </g>
    )
  }

  // 3. 恒压滴液漏斗（一体化单颈插单孔橡皮塞 + 侧支管直接焊在旋塞下方）
  if (card.sceneType === 'constant-pressure-funnel') {
    const baseY = 480
    const flaskX = 310
    const flaskW = 160
    const flaskH = 185
    const flaskY = baseY - flaskH
    const stopper = getErlenmeyerStopperGeometry(flaskX, flaskY, flaskW, flaskH, 0.35)
    const neckCenterX = flaskX + flaskW * 0.5

    const cpW = 115
    const cpH = 210
    const cpX = neckCenterX - Math.round(cpW * 0.4)
    const cpY = stopper.stopperBottomY + 14 - cpH
    const cpPorts = getConstantPressureFunnelPorts(cpX, cpY, cpW, cpH)

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <ErlenmeyerFlaskApparatus
          x={flaskX}
          y={flaskY}
          width={flaskW}
          height={flaskH}
          fillLevel={0.35}
          fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.3)}
          hasStopper={false}
          font={font}
        />

        <ConstantPressureFunnelApparatus
          x={cpX}
          y={cpY}
          width={cpW}
          height={cpH}
          fillLevel={0.55}
          fillColor={withAlpha(colors.primary[400], 0.38)}
          isOpen={stage >= 1}
          font={font}
        />

        {/* 完整单孔橡皮塞遮盖单颈穿孔 */}
        <polygon
          points={`${stopper.neckLeft - 1},${stopper.stopperTopY} ${stopper.neckRight + 1},${stopper.stopperTopY} ${stopper.neckRight},${stopper.stopperBottomY} ${stopper.neckLeft},${stopper.stopperBottomY}`}
          fill={SCENE_COLORS.materials.rubber}
          stroke={SCENE_COLORS.materials.metalBorder}
          strokeWidth="1.5"
        />

        {stage >= 1 && (
          <FlowArrow
            x1={cpPorts.sideTubeMidPort.x + 22}
            y1={cpPorts.sideTubeMidPort.y + 45}
            x2={cpPorts.sideTubeMidPort.x + 22}
            y2={cpPorts.sideTubeMidPort.y - 45}
            color={colors.primary[600]}
            strokeWidth={2.5}
            label="气相连通 p₁ = p₂"
            font={font}
          />
        )}

        <text x="420" y="540" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '思考一体化恒压支管对气压与滴液的影响' : '上下气压相通使液体顺利滴下 · 密闭防挥发'}
        </text>
      </g>
    )
  }

  // 4. 倒置漏斗防倒吸（大烧杯底端精确落于 baseY + 上游进气管接通）
  if (card.sceneType === 'anti-siphon-funnel') {
    const baseY = 480
    const funnelX = 345
    const funnelY = 200
    const funnelW = 150
    const funnelH = 190
    const beakerH = 145
    const levelRise = stage === 0 ? 0.65 * tStage : stage === 1 ? 0.65 : 0.65 * (1 - tStage)
    const rimY = funnelY + funnelH
    const funnelPorts = getAntiSiphonFunnelPorts(funnelX, funnelY, funnelW, funnelH)

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <GlassTubingConnectionApparatus
          x={0}
          y={0}
          customPathD={`M 145 140 L ${funnelPorts.topConnectPort.x} 140 L ${funnelPorts.topConnectPort.x} ${funnelPorts.topConnectPort.y + 2}`}
          tubeWidth={9}
          lineCap="butt"
          font={font}
        />
        <text x="145" y="122" textAnchor="start" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
          NH₃ / HCl 尾气通入
        </text>

        <AntiSiphonFunnelApparatus
          x={funnelX}
          y={funnelY}
          width={funnelW}
          height={funnelH}
          beakerHeight={beakerH}
          funnelRiseRatio={levelRise}
          liquidLevel={0.35}
          liquidColor={withAlpha(colors.primary[400], 0.35)}
          isAbsorbing={stage === 0}
          depthMode="tangent"
          font={font}
        />

        <line x1={funnelX + funnelW + 15} y1={rimY} x2="555" y2={rimY} stroke={colors.primary[600]} strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="562" y={rimY + 5} textAnchor="start" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
          下沿刚接触液面
        </text>

        <text x="420" y="535" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察吸收液在漏斗宽腔中的上升与回落' : '宽腔容积大，脱离液面后在重力作用下回落防倒吸'}
        </text>
      </g>
    )
  }

  // 5. 实验前后通 N2/Ar 与尾端防潮（铁架台不遮穿管体 + 瓷舟样品与加热 + 双壁导气管）
  const baseY = 445
  const tubeY = 215
  const tubeH = 40
  const tubeCenterY = tubeY + tubeH * 0.5
  const lampPlace = getAlcoholLampPlacement(tubeY + tubeH, baseY, 100)

  const washX = 465
  const washY = baseY - 140
  const washPorts = getGasWashingBottlePorts(washX, washY, 90, 140)

  const dryX = 625
  const dryY = 205
  const dryH = 65
  const dryPorts = getDryingTubePorts(dryX, dryY, 115, dryH, 'spherical')
  const dryHolderH = getSphericalDryingTubeHolderHeight(dryY, dryH, baseY)

  const p = (time * 0.22) % 1
  let px = 125
  let py = tubeCenterY
  if (p < 0.35) {
    const t = p / 0.35
    px = 125 + t * (washPorts.inletPort.x - 125)
    py = tubeCenterY
  } else if (p < 0.55) {
    const t = (p - 0.35) / 0.2
    px = washPorts.inletPort.x
    py = tubeCenterY + t * (washY + 120 - tubeCenterY)
  } else if (p < 0.75) {
    const t = (p - 0.55) / 0.2
    px = washPorts.outletPort.x
    py = washY + 95 - t * (washY + 95 - dryPorts.inletPort.y)
  } else {
    const t = (p - 0.75) / 0.25
    px = washPorts.outletPort.x + t * (dryPorts.outletPort.x - washPorts.outletPort.x)
    py = dryPorts.inletPort.y
  }

  return (
    <g>
      <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

      {/* 铁架台立杆置于反应管左端（x=212，立柱在 x≈237，避开左橡皮塞与右侧酒精灯） */}
      <IronSupportApparatus
        x={212}
        y={145}
        width={95}
        height={baseY - 145}
        baseAlign="right"
        hasClamp={true}
        clampSide="right"
        targetClampPoint={{ x: 256, y: tubeCenterY }}
        font={font}
      />

      <rect x="200" y={tubeY} width="190" height={tubeH} rx="4" fill={withAlpha(SCENE_COLORS.materials.glass, 0.35)} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="2.5" />
      {/* 管内瓷舟与固体反应物 */}
      <path d={`M 270 ${tubeY + 26} L 335 ${tubeY + 26} L 328 ${tubeY + 35} L 277 ${tubeY + 35} Z`} fill={SCENE_COLORS.porcelain.porcelainWhite} stroke={SCENE_COLORS.materials.metalBorder} strokeWidth="1.5" />
      <ellipse cx="302" cy={tubeY + 25} rx="22" ry="4" fill={colors.neutral[700]} />

      <rect x="190" y={tubeY + 3} width="12" height="34" rx="2" fill={SCENE_COLORS.materials.rubber} />
      <rect x="388" y={tubeY + 3} width="12" height="34" rx="2" fill={SCENE_COLORS.materials.rubber} />
      <text x="295" y={tubeY - 12} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">硬质玻璃反应管</text>

      {lampPlace.blockHeight > 0 && (
        <rect x={265} y={lampPlace.blockY} width={75} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
      )}
      <AlcoholLampApparatus x={258} y={lampPlace.lampY} width={90} height={100} lit={stage === 1} font={font} />

      {/* 左侧 N2 气源钢瓶阀门与双壁进气管 */}
      <rect x="65" y={tubeCenterY - 22} width="55" height="44" rx="8" fill={withAlpha(colors.primary[500], 0.14)} stroke={colors.primary[500]} strokeWidth="2" />
      <text x="92" y={tubeCenterY + 5} textAnchor="middle" fill={colors.primary[700]} fontSize={font(14)} fontWeight="bold">N₂/Ar</text>
      <GlassTubingConnectionApparatus
        x={0}
        y={0}
        customPathD={`M 120 ${tubeCenterY} L 196 ${tubeCenterY}`}
        tubeWidth={7}
        lineCap="butt"
        font={font}
      />
      <text x="125" y={tubeCenterY - 34} textAnchor="middle" fill={colors.primary[700]} fontSize={font(14)} fontWeight="bold">
        {stage === 0 ? '前：通 N₂ 排空' : stage === 2 ? '后：通 N₂ 赶气' : '保护气'}
      </text>

      <GlassTubingConnectionApparatus
        x={0}
        y={0}
        customPathD={`M 394 ${tubeCenterY} L ${washPorts.inletPort.x} ${tubeCenterY} L ${washPorts.inletPort.x} ${washPorts.inletPort.y}`}
        tubeWidth={7}
        lineCap="butt"
        font={font}
      />

      <GasWashingBottleApparatus
        x={washX}
        y={washY}
        width={90}
        height={140}
        reagentType="base"
        bubbling={stage >= 1}
      />
      <text x={washX + 45} y={baseY + 24} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">吸收瓶</text>

      <GlassTubingConnectionApparatus
        x={0}
        y={0}
        customPathD={`M ${washPorts.outletPort.x} ${washPorts.outletPort.y} L ${washPorts.outletPort.x} ${dryPorts.inletPort.y} L ${dryPorts.inletPort.x} ${dryPorts.inletPort.y}`}
        tubeWidth={7}
        lineCap="butt"
        font={font}
      />

      <DryingTubeApparatus
        x={dryX}
        y={dryY}
        width={115}
        height={dryH}
        variant="spherical"
        desiccantName="碱石灰"
        holderHeight={dryHolderH}
        font={font}
      />
      <text x={dryX + 58} y={dryY - 14} textAnchor="middle" fill={colors.success[700]} fontSize={font(14)} fontWeight="bold">
        尾端干燥管
      </text>

      <circle cx={px} cy={py} r="5.5" fill={colors.primary[600]} />

      <text x="420" y="520" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
        {!isRevealed ? '思考前后通 N₂ 与尾端干燥管作用' : '前排空防干扰 · 后赶气保吸收 · 尾管吸气防潮'}
      </text>
    </g>
  )
}
