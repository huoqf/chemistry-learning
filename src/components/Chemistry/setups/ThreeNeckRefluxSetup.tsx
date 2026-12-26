import { SCENE_COLORS, withAlpha, identityFontScaler } from '@/theme'
import type { FontScaler } from '@/theme'
import { ThreeNeckFlaskApparatus } from '../ThreeNeckFlaskApparatus'
import { ConstantPressureFunnelApparatus } from '../ConstantPressureFunnelApparatus'
import { RefluxCondenserApparatus } from '../RefluxCondenserApparatus'
import { ThermometerApparatus } from '../ThermometerApparatus'
import { AsbestosMeshApparatus } from '../AsbestosMeshApparatus'
import { TripodMeshApparatus } from '../TripodMeshApparatus'
import { AlcoholLampApparatus } from '../AlcoholLampApparatus'
import { getThreeNeckFlaskPorts } from '../apparatusPorts'
import { solveAlcoholLampPlacement } from '../assembly/placementSolvers'

export interface ThreeNeckRefluxSetupProps {
  /** 装置中心 x（设计坐标，默认 360） */
  centerX?: number
  /** 桌面基准线 baseY（设计坐标，默认 480） */
  baseY?: number
  /** 反应液位 0~1 */
  fillLevel?: number
  /** 温度计示数（°C） */
  tempValue?: number
  /** 是否加热 */
  heating?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * ThreeNeckRefluxSetup — 三颈烧瓶有机合成标准套组
 *
 * 组成：三脚架 + 陶土网 + 自动定位酒精灯 + 三颈烧瓶 + 左口恒压滴液漏斗 + 中口球形回流冷凝管 + 右口温度计
 */
export function ThreeNeckRefluxSetup({
  centerX = 360,
  baseY = 480,
  fillLevel = 0.45,
  tempValue = 80,
  heating = true,
  font = identityFontScaler,
}: ThreeNeckRefluxSetupProps) {
  const tripodW = 152
  const tripodH = 128
  const tripodY = baseY - tripodH
  const meshW = 124
  const meshH = 8
  const meshY = tripodY - meshH
  const flaskW = 156
  const flaskH = 144
  const flaskX = centerX - flaskW * 0.5
  const flaskLocalPorts = getThreeNeckFlaskPorts(0, 0, flaskW, flaskH, fillLevel)
  const flaskY = meshY - flaskLocalPorts.bottomPort.y
  const ports = getThreeNeckFlaskPorts(flaskX, flaskY, flaskW, flaskH, fillLevel)
  const lampPlace = solveAlcoholLampPlacement(meshY + meshH, baseY, 82)
  const funnelW = 90
  const funnelStemCenterRelX = Math.round(funnelW * 0.6)

  // 右口温度计：水银球深入液面下且不触底（且顶端低于冷凝管下进水口以防文字遮挡）
  const thermoY = ports.rightNeckPort.y - 20
  const thermoH = Math.max(90, Math.min(ports.bottomPort.y - 16 - thermoY, 136))

  return (
    <g id="three-neck-reflux-setup">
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
      <AlcoholLampApparatus x={centerX - 34} y={lampPlace.lampY} width={68} height={82} lit={heating} font={font} />

      <ThreeNeckFlaskApparatus
        x={flaskX}
        y={flaskY}
        width={flaskW}
        height={flaskH}
        fillLevel={fillLevel}
        fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.42)}
        stoppers={{ left: true, center: true, right: true }}
        font={font}
      />

      {/* 左口：恒压滴液漏斗（支管朝左避让中口冷凝管） */}
      <ConstantPressureFunnelApparatus
        x={ports.leftNeckPort.x - funnelStemCenterRelX}
        y={ports.leftNeckPort.y - 165}
        width={funnelW}
        height={176}
        fillLevel={0.6}
        sideTubeSide="left"
        font={font}
      />

      {/* 中口：球形回流冷凝管 */}
      <RefluxCondenserApparatus
        x={ports.centerNeckPort.x - 24}
        y={ports.centerNeckPort.y - 176}
        width={48}
        height={176}
        hasWater={true}
        font={font}
      />

      {/* 右口：温度计（水银球浸入反应液且不触底） */}
      <ThermometerApparatus
        x={ports.rightNeckPort.x}
        y={thermoY}
        height={thermoH}
        tempValue={tempValue}
        maxTemp={150}
        font={font}
      />
    </g>
  )
}
