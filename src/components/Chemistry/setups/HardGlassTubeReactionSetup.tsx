import { SCENE_COLORS, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { HardGlassTubeApparatus } from '../HardGlassTubeApparatus'
import { IronSupportApparatus } from '../IronSupportApparatus'
import { AlcoholLampApparatus } from '../AlcoholLampApparatus'
import { getHardGlassTubePorts } from '../apparatusPorts'
import { solveAlcoholLampPlacement, solveIronStandForVessel } from '../assembly/placementSolvers'

export interface HardGlassTubeReactionSetupProps {
  /** 管中心 x（设计坐标，默认 360） */
  centerX?: number
  /** 硬质玻璃管中心 y（设计坐标，默认 260） */
  tubeY?: number
  /** 桌面基准线 baseY（设计坐标，默认 480） */
  baseY?: number
  /** 固体药品标签（如 "CuO" / "Fe粉"） */
  solidLabel?: string
  /** 是否加热 */
  lit?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * HardGlassTubeReactionSetup — 硬质玻璃管通气加热反应标准套组
 *
 * 适用：CO/H₂ 还原金属氧化物、Fe 与高温水蒸气反应
 */
export function HardGlassTubeReactionSetup({
  centerX = 360,
  tubeY = 260,
  baseY = 480,
  solidLabel = 'CuO',
  lit = true,
  font = identityFontScaler,
}: HardGlassTubeReactionSetupProps) {
  const tubeW = 240
  const tubeH = 38
  const tubeX = centerX - tubeW * 0.5
  const ports = getHardGlassTubePorts(tubeX, tubeY, tubeW, tubeH)

  const leftStand = solveIronStandForVessel({
    vesselWallX: ports.clampLeftPoint.x,
    clampY: ports.clampLeftPoint.y + tubeH * 0.5,
    standY: tubeY - 50,
    baseY,
    clampSide: 'right',
    standWidth: 96,
    clearance: 36,
  })
  const rightStand = solveIronStandForVessel({
    vesselWallX: ports.clampRightPoint.x,
    clampY: ports.clampRightPoint.y + tubeH * 0.5,
    standY: tubeY - 50,
    baseY,
    clampSide: 'left',
    standWidth: 96,
    clearance: 36,
  })
  const lampPlace = solveAlcoholLampPlacement(ports.bottomHeatingY, baseY, 90)

  return (
    <g id="hard-glass-tube-reaction-setup">
      <IronSupportApparatus
        x={leftStand.x}
        y={leftStand.y}
        width={leftStand.width}
        height={leftStand.height}
        hasClamp={true}
        clampSide={leftStand.clampSide}
        targetClampPoint={leftStand.targetClampPoint}
        font={font}
      />
      <IronSupportApparatus
        x={rightStand.x}
        y={rightStand.y}
        width={rightStand.width}
        height={rightStand.height}
        hasClamp={true}
        clampSide={rightStand.clampSide}
        targetClampPoint={rightStand.targetClampPoint}
        font={font}
      />
      <HardGlassTubeApparatus x={tubeX} y={tubeY} width={tubeW} height={tubeH} solidLabel={solidLabel} font={font} />
      {lampPlace.blockHeight > 0 && (
        <rect
          x={centerX - 38}
          y={lampPlace.blockY}
          width={76}
          height={lampPlace.blockHeight}
          rx={2}
          fill={SCENE_COLORS.materials.woodenBench}
          stroke={SCENE_COLORS.materials.woodenBenchBorder}
          strokeWidth={1.5}
        />
      )}
      <AlcoholLampApparatus x={centerX - 34} y={lampPlace.lampY} width={68} height={90} lit={lit} font={font} />
    </g>
  )
}
