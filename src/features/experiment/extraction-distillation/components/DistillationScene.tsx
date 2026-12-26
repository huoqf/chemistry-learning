import {
  DistillationFlaskApparatus,
  CondenserApparatus,
  AdapterApparatus,
  ErlenmeyerFlaskApparatus,
  ThermometerApparatus,
  AlcoholLampApparatus,
  IronSupportApparatus,
  AsbestosMeshApparatus,
  getDistillationFlaskPorts,
  getCondenserPorts,
  getAdapterPorts,
  solveAlcoholLampPlacement,
  solveIronStandForVessel,
} from '@/components/Chemistry'
import { CHEMISTRY_COLORS, SCENE_COLORS, CANVAS_COLORS, FONT, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import type { SceneScale } from '@/scene'
import type { DistillationState } from '../hooks/useExtractionDistillationChemistry'

interface DistillationSceneProps {
  distillation: DistillationState
  font: FontScaler
  sceneScale: SceneScale
}

/**
 * DistillationScene — 高考蒸馏实验规范场景组件
 *
 * 严格遵循 L1/L2 同源几何与桌面基准线 `baseY = 480` 约束：
 * - 烧瓶底面精准落于陶土网顶面，酒精灯经 solveAlcoholLampPlacement 配垫块落桌
 * - 温度计水银球（offset=0 时）精准对准具支蒸馏烧瓶支管口中央
 * - 冷凝管入口紧接支管口，并由第二台铁架台带倾角夹持
 * - 接收锥形瓶平稳落于桌面，牛角管出口对准瓶口中央
 */
export function DistillationScene({ distillation, font }: DistillationSceneProps) {
  const {
    currentTemp,
    boilProgress,
    vaporDensity,
    distillateLevel,
    thermometerOffsetY,
    isWaterReversed,
    hasZeolite,
    isBumpWarning,
    bumpIntensity,
    progressText,
  } = distillation

  // 统一桌面基准线
  const baseY = 480

  // 1. 具支蒸馏烧瓶基准设计坐标与同源端口（下移使牛角管尖端精确伸入接收锥形瓶口）
  const flaskX = 52
  const flaskY = 236
  const flaskW = 86
  const flaskH = 136
  const flaskPorts = getDistillationFlaskPorts(flaskX, flaskY, flaskW, flaskH)

  // 2. 陶土网紧贴烧瓶圆底最底端（zero gap）
  const meshW = 88
  const meshH = 8
  const meshX = flaskPorts.bottomPort.x - meshW * 0.5
  const meshY = flaskPorts.bottomPort.y

  // 3. 铁架台 1（立柱在烧瓶球体左外侧，托举陶土网并夹持瓶颈）
  const stand1Y = 140
  const stand1H = baseY - stand1Y
  const stand1 = solveIronStandForVessel({
    vesselWallX: flaskPorts.topNeckPort.x - flaskW * 0.14,
    clampY: flaskPorts.clampPoint.y,
    standY: stand1Y,
    baseY,
    clampSide: 'right',
    standWidth: 112,
    clearance: 42,
  })
  const ringPosRatio = Math.max(0.1, Math.min(0.9, (meshY + 2 - stand1Y - 10) / (stand1H - 30)))

  // 4. 酒精灯（自动计算木垫块高度，外焰精准接触陶土网底部，底座稳落 baseY）
  const lampW = 68
  const lampH = 74
  const lampPlace = solveAlcoholLampPlacement(meshY + meshH, baseY, lampH)
  const lampX = flaskPorts.bottomPort.x - lampW * 0.5

  // 5. 直形冷凝管（蒸气入口精确对齐蒸馏烧瓶支管口，倾角 22° 使接液口伸入锥形瓶口）
  const condenserW = 185
  const condenserH = 62
  const condTilt = 22
  const condenserX = flaskPorts.sideArmPort.x - 2
  const condenserY = flaskPorts.sideArmPort.y - condenserH * 0.5
  const condPorts = getCondenserPorts(condenserX, condenserY, condenserW, condenserH, condTilt)

  // 6. 铁架台 2（立柱位于冷凝管下外壁之外，彻底不穿过半透明冷凝管且避开 1/3 最低线）
  const condMidX = (condPorts.vaporInletPort.x + condPorts.vaporOutletPort.x) * 0.5
  const condMidY = (condPorts.vaporInletPort.y + condPorts.vaporOutletPort.y) * 0.5
  const stand2 = solveIronStandForVessel({
    vesselWallX: condMidX,
    clampY: condMidY + 12,
    standY: Math.round(condMidY + 5),
    baseY,
    clampSide: 'right',
    standWidth: 105,
    clearance: 26,
  })

  // 7. 牛角管（接液管）对接冷凝管出口
  const adapterW = 48
  const adapterH = 56
  const adapterX = condPorts.vaporOutletPort.x - 10
  const adapterY = condPorts.vaporOutletPort.y - 6
  const adapterPorts = getAdapterPorts(adapterX, adapterY, adapterW, adapterH, 0)

  // 8. 接收锥形瓶平稳落于桌面 baseY（加高至 112，使牛角管尖端明显伸入瓶口）
  const receiverW = 78
  const receiverH = 112
  const receiverX = adapterPorts.outletPort.x - receiverW * 0.5
  const receiverY = baseY - receiverH

  // 9. 温度计水银球（默认高度时水银球中心精准对齐支管口 Y）
  const thermometerH = 128
  const thermometerBulbR = 7
  const thermometerY = flaskPorts.sideArmPort.y - (thermometerH - thermometerBulbR)

  // 暴沸时烧瓶摇晃震幅
  const bumpShake = isBumpWarning ? Math.sin(Date.now() * 0.04) * (2 + bumpIntensity * 4) : 0

  return (
    <g>
      {/* 1. 铁架台 1 (铁夹夹持瓶颈，铁圈托举陶土网) */}
      <IronSupportApparatus
        x={stand1.x}
        y={stand1.y}
        width={stand1.width}
        height={stand1.height}
        hasClamp={true}
        clampSide={stand1.clampSide}
        targetClampPoint={stand1.targetClampPoint}
        hasRing={true}
        ringPos={ringPosRatio}
        ringRadius={38}
        font={font}
      />

      {/* 1b. 独立陶土网组件（均匀受热） */}
      <AsbestosMeshApparatus
        x={meshX}
        y={meshY}
        width={meshW}
        height={meshH}
        label="陶土网"
        font={font}
      />

      {/* 2. 铁架台 2 (带倾角夹持冷凝管) */}
      <IronSupportApparatus
        x={stand2.x}
        y={stand2.y}
        width={stand2.width}
        height={stand2.height}
        hasClamp={true}
        clampSide={stand2.clampSide}
        targetClampPoint={stand2.targetClampPoint}
        clampAngle={condTilt}
        font={font}
      />

      {/* 3. 木垫块 + 酒精灯加热源（稳落桌面，外焰接触陶土网底部） */}
      {lampPlace.blockHeight > 0 && (
        <rect
          x={lampX - 4}
          y={lampPlace.blockY}
          width={lampW + 8}
          height={lampPlace.blockHeight}
          rx={2}
          fill={SCENE_COLORS.materials.woodenBench}
          stroke={SCENE_COLORS.materials.woodenBenchBorder}
          strokeWidth={1.5}
        />
      )}
      <AlcoholLampApparatus x={lampX} y={lampPlace.lampY} width={lampW} height={lampH} lit={true} font={font} />

      {/* 4. 具支蒸馏烧瓶 (若暴沸则震抖) */}
      <g transform={bumpShake ? `translate(${bumpShake}, ${-Math.abs(bumpShake)})` : undefined}>
        <DistillationFlaskApparatus
          x={flaskX}
          y={flaskY}
          width={flaskW}
          height={flaskH}
          fillLevel={0.45}
          fillColor={withAlpha(SCENE_COLORS.reagent.acid, 0.7)}
          hasStopper={true}
          font={font}
        />

        {/* 4a. 烧瓶 1/3 与 2/3 安全装液量刻度标线 */}
        <g opacity={0.8}>
          <line
            x1={flaskX + 12}
            y1={flaskY + flaskH * 0.62}
            x2={flaskX + flaskW - 12}
            y2={flaskY + flaskH * 0.62}
            stroke={CHEMISTRY_COLORS.reactionRate}
            strokeWidth={1}
            strokeDasharray="2 2"
          />
          <text x={flaskX + flaskW + 4} y={flaskY + flaskH * 0.63} fontSize={font(FONT.annotation)} fill={CHEMISTRY_COLORS.reactionRate}>
            2/3最高线
          </text>

          <line
            x1={flaskX + 16}
            y1={flaskY + flaskH * 0.8}
            x2={flaskX + flaskW - 16}
            y2={flaskY + flaskH * 0.8}
            stroke={CHEMISTRY_COLORS.concentration}
            strokeWidth={1}
            strokeDasharray="2 2"
          />
          <text x={flaskX + flaskW + 4} y={flaskY + flaskH * 0.81} fontSize={font(FONT.annotation)} fill={CHEMISTRY_COLORS.concentration}>
            1/3最低线
          </text>
        </g>

        {/* 4b. 碎瓷片/沸石粒子 */}
        {hasZeolite ? (
          <g transform={`translate(${flaskX + flaskW * 0.42}, ${flaskPorts.bottomPort.y - 12})`}>
            <polygon points="0,0 6,-3 9,2 3,6" fill={SCENE_COLORS.materials.ceramic} stroke={SCENE_COLORS.materials.metalBorder} strokeWidth={1} />
            <polygon points="11,-2 16,-5 18,2 12,4" fill={SCENE_COLORS.materials.ceramic} stroke={SCENE_COLORS.materials.metalBorder} strokeWidth={1} />
            {boilProgress > 0 && (
              <g>
                <circle cx={4} cy={-8} r={1.5} fill="none" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1} />
                <circle cx={14} cy={-12} r={2} fill="none" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1} />
                <circle cx={8} cy={-20} r={2.5} fill="none" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1} />
              </g>
            )}
          </g>
        ) : (
          isBumpWarning && (
            <g transform={`translate(${flaskX + 10}, ${flaskY + flaskH * 0.55})`}>
              <circle cx={15} cy={-5} r={8} fill="none" stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} strokeDasharray="3 1" />
              <circle cx={35} cy={-12} r={12} fill="none" stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2.5} />
              <path d="M 5 10 Q 25 -25 45 10" fill="none" stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2.5} />
              <rect x={-20} y={-38} width={155} height={22} rx={4} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.9)} />
              <text x={-12} y={-23} fontSize={font(FONT.annotation)} fill={SCENE_COLORS.materials.glassHighlight} fontWeight="bold">
                暴沸！须冷却后补加沸石
              </text>
            </g>
          )
        )}

        {/* 4c. 沸腾蒸气云雾 */}
        {boilProgress > 0 && (
          <g opacity={vaporDensity}>
            <path
              d={`M ${flaskX + 30} ${flaskY + 70} Q ${flaskX + 40} ${flaskY + 35} ${flaskX + 50} ${flaskY + 25}`}
              stroke={withAlpha(SCENE_COLORS.materials.glassBorder, 0.7)}
              strokeWidth={3.5}
              strokeDasharray="5 3"
              fill="none"
            />
          </g>
        )}
      </g>

      {/* 5. 实验温度计 (水银球中心精准对齐支管口中央) */}
      <g transform={`translate(0, ${thermometerOffsetY})`}>
        <ThermometerApparatus
          x={flaskPorts.topNeckPort.x}
          y={thermometerY}
          height={thermometerH}
          tempValue={currentTemp}
          font={font}
        />
        {thermometerOffsetY === 0 ? (
          <g>
            <rect
              x={flaskPorts.sideArmPort.x - 42}
              y={flaskPorts.sideArmPort.y - 8}
              width={26}
              height={16}
              fill="none"
              stroke={CHEMISTRY_COLORS.concentration}
              strokeWidth={1.8}
              strokeDasharray="3 2"
              rx={3}
            />
            <line
              x1={flaskPorts.sideArmPort.x - 29}
              y1={flaskPorts.sideArmPort.y - 8}
              x2={flaskPorts.topNeckPort.x + 28}
              y2={thermometerY + 26}
              stroke={CHEMISTRY_COLORS.concentration}
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            <text
              x={flaskPorts.topNeckPort.x + 32}
              y={thermometerY + 28}
              fontSize={font(FONT.annotation)}
              fill={CHEMISTRY_COLORS.concentration}
              fontWeight="bold"
            >
              水银球对准支管口
            </text>
          </g>
        ) : (
          <g transform={`translate(${flaskX + flaskW * 0.5 + 10}, ${flaskY + 60})`}>
            <text x={0} y={0} fontSize={font(FONT.annotation)} fill={CHEMISTRY_COLORS.reactionRate} fontWeight="bold">
              插入液面偏低 (错)
            </text>
          </g>
        )}
      </g>

      {/* 6. 直形冷凝管组件 (入口精准对接支管口) */}
      <g>
        <CondenserApparatus
          x={condenserX}
          y={condenserY}
          width={condenserW}
          height={condenserH}
          tiltAngle={condTilt}
          condenserType="straight"
          hasWater={true}
          showWaterLabels={false}
          font={font}
        />

        {isWaterReversed && (
          <rect
            x={condenserX + 30}
            y={condenserY + 8}
            width={110}
            height={20}
            fill={CANVAS_COLORS.grid}
            opacity={0.65}
            transform={`rotate(${condTilt}, ${condenserX}, ${condenserY + condenserH * 0.5})`}
          />
        )}
      </g>

      {/* 6b. 冷凝水进出方向指示（置于冷凝管右上方空白处，避开陶土网与 1/3 最低线） */}
      <g transform={`translate(${condMidX + 46}, ${condMidY - 46})`}>
        <text x={0} y={0} textAnchor="middle" fontSize={font(FONT.annotation)} fill={isWaterReversed ? CHEMISTRY_COLORS.reactionRate : CHEMISTRY_COLORS.concentration} fontWeight="bold">
          {isWaterReversed ? '逆向进水 (未满空腔错)' : '冷却水下进上出'}
        </text>
      </g>

      {/* 7. 接引管组件 (牛角管对接冷凝管下口) */}
      <AdapterApparatus x={adapterX} y={adapterY} width={adapterW} height={adapterH} showDrop={boilProgress > 0} font={font} />

      {/* 8. 接收锥形瓶（平稳落桌 baseY，敞口通大气） */}
      <ErlenmeyerFlaskApparatus
        x={receiverX}
        y={receiverY}
        width={receiverW}
        height={receiverH}
        fillLevel={distillateLevel}
        fillColor={withAlpha(CHEMISTRY_COLORS.concentration, 0.4)}
        font={font}
      />

      {/* 动态蒸馏流程与阶段提示条幅 */}
      <g transform="translate(15, 12)">
        <rect
          x={0}
          y={0}
          width={390}
          height={28}
          rx={5}
          fill={withAlpha(CHEMISTRY_COLORS.temperature, 0.12)}
          stroke={CHEMISTRY_COLORS.temperature}
          strokeWidth={1}
        />
        <text x={12} y={19} fontSize={font(FONT.annotation)} fill={CHEMISTRY_COLORS.temperature} fontWeight="bold">
          {progressText}
        </text>
      </g>
    </g>
  )
}
