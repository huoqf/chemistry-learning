import { SCENE_COLORS, withAlpha, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { TripodMeshApparatus } from '../TripodMeshApparatus'
import { AsbestosMeshApparatus } from '../AsbestosMeshApparatus'
import { AlcoholLampApparatus } from '../AlcoholLampApparatus'
import { WaterBathApparatus } from '../WaterBathApparatus'
import { TestTubeApparatus } from '../TestTubeApparatus'
import { ThermometerApparatus } from '../ThermometerApparatus'
import { IronSupportApparatus } from '../IronSupportApparatus'
import { getWaterBathPorts } from '../apparatusPorts'
import { solveAlcoholLampPlacement, solveIronStandForVessel } from '../assembly/placementSolvers'

export interface WaterBathHeatingSetupProps {
  /** 中心 x（设计坐标，默认 360） */
  centerX?: number
  /** 桌面基准线 baseY（设计坐标，默认 480） */
  baseY?: number
  /** 水浴设定温度（°C，默认 60） */
  tempValue?: number
  /** 浴液类型 */
  bathType?: 'water' | 'oil'
  /** 是否加热 */
  heating?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * WaterBathHeatingSetup — 透明大烧杯水浴控温加热标准套组
 *
 * 适用：硝基苯制备（55~60℃ 水浴）、银镜反应、乙酸乙酯水解
 */
export function WaterBathHeatingSetup({
  centerX = 360,
  baseY = 480,
  tempValue = 60,
  bathType = 'water',
  heating = true,
  font = identityFontScaler,
}: WaterBathHeatingSetupProps) {
  const tripodW = 148
  const tripodH = 128
  const tripodY = baseY - tripodH
  const meshW = 120
  const meshH = 8
  const meshY = tripodY - meshH
  const bathW = 128
  const bathH = 110
  const bathX = centerX - bathW * 0.5
  const bathY = meshY - bathH
  const bathPorts = getWaterBathPorts(bathX, bathY, bathW, bathH, 0.72)
  const lampPlace = solveAlcoholLampPlacement(meshY + meshH, baseY, 80)

  const tubeW = 30
  const tubeH = 140
  const tubeX = centerX - 24
  const tubeY = bathY - 58
  const stand = solveIronStandForVessel({
    vesselWallX: tubeX,
    clampY: tubeY + 34,
    standY: tubeY - 12,
    baseY,
    clampSide: 'right',
    standWidth: 100,
    clearance: 62,
  })

  return (
    <g id="water-bath-heating-setup">
      <IronSupportApparatus
        x={stand.x}
        y={stand.y}
        width={stand.width}
        height={stand.height}
        hasClamp={true}
        clampSide={stand.clampSide}
        targetClampPoint={stand.targetClampPoint}
        font={font}
      />
      <TripodMeshApparatus x={centerX - tripodW * 0.5} y={tripodY} width={tripodW} height={tripodH} hasMesh={false} font={font} />
      <AsbestosMeshApparatus x={centerX - meshW * 0.5} y={meshY} width={meshW} height={meshH} font={font} />
      {lampPlace.blockHeight > 0 && (
        <rect
          x={centerX - 36}
          y={lampPlace.blockY}
          width={72}
          height={lampPlace.blockHeight}
          rx={2}
          fill={SCENE_COLORS.materials.woodenBench}
          stroke={SCENE_COLORS.materials.woodenBenchBorder}
          strokeWidth={1.5}
        />
      )}
      <AlcoholLampApparatus x={centerX - 34} y={lampPlace.lampY} width={68} height={80} lit={heating} font={font} />

      <WaterBathApparatus
        x={bathX}
        y={bathY}
        width={bathW}
        height={bathH}
        fillLevel={0.72}
        bathType={bathType}
        variant="beaker-bath"
        tempLabel={`${Math.round(tempValue)}℃`}
        font={font}
      />

      <TestTubeApparatus
        x={tubeX}
        y={tubeY}
        width={tubeW}
        height={tubeH}
        fillLevel={0.35}
        fillColor={withAlpha(SCENE_COLORS.reagent.acid, 0.55)}
        font={font}
      />

      <ThermometerApparatus
        x={centerX + 26}
        y={tubeY + 10}
        height={Math.max(100, bathPorts.liquidSurfaceY + 42 - (tubeY + 10))}
        tempValue={tempValue}
        maxTemp={bathType === 'oil' ? 200 : 100}
        font={font}
      />
    </g>
  )
}
