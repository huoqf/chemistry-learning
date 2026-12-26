import { SCENE_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { LiquidHeatingGeneratorApparatus } from '../LiquidHeatingGeneratorApparatus'
import { CondenserApparatus } from '../CondenserApparatus'
import { AdapterApparatus } from '../AdapterApparatus'
import { ErlenmeyerFlaskApparatus } from '../ErlenmeyerFlaskApparatus'
import { IronSupportApparatus } from '../IronSupportApparatus'
import { getLiquidHeatingGeneratorPorts, getCondenserPorts, getAdapterPorts } from '../apparatusPorts'
import { solveIronStandForVessel } from '../assembly/placementSolvers'

export interface DistillationSetupProps {
  /** 蒸馏烧瓶中心 x（设计坐标，默认 185） */
  generatorX?: number
  /** 桌面基准线 baseY（设计坐标，默认 480） */
  baseY?: number
  /** 是否加热 */
  heating?: boolean
  /** 温度计示数（°C） */
  tempValue?: number
  /** 接收瓶内液体比例 0~1 */
  distillateLevel?: number
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * DistillationSetup — 高考标准蒸馏装配体（具支烧瓶 + 温度计 + 倾斜直形冷凝管 + 牛角管 + 锥形瓶）
 */
export function DistillationSetup({
  generatorX = 185,
  baseY = 480,
  heating = true,
  tempValue = 100,
  distillateLevel = 0.35,
  font = (n) => n,
}: DistillationSetupProps) {
  const genPorts = getLiquidHeatingGeneratorPorts(generatorX, baseY)
  const condX = genPorts.sideArmPort.x - 2
  const condY = genPorts.sideArmPort.y - 30
  const condW = 210
  const condH = 60
  const condTilt = 16
  const condPorts = getCondenserPorts(condX, condY, condW, condH, condTilt)
  const condMidX = (condPorts.vaporInletPort.x + condPorts.vaporOutletPort.x) * 0.5
  const condMidY = (condPorts.vaporInletPort.y + condPorts.vaporOutletPort.y) * 0.5
  const condStand = solveIronStandForVessel({
    vesselWallX: condMidX,
    clampY: condMidY + 14,
    standY: condMidY - 70,
    baseY,
    clampSide: 'right',
    standWidth: 110,
    clearance: 55,
  })
  const adapterX = condPorts.vaporOutletPort.x - 10
  const adapterY = condPorts.vaporOutletPort.y - 6
  const adapterPorts = getAdapterPorts(adapterX, adapterY, 46, 52, 0)
  const flaskW = 86
  const flaskH = 95

  return (
    <g id="distillation-setup">
      <LiquidHeatingGeneratorApparatus
        x={generatorX}
        y={baseY}
        heating={heating}
        isEthylene={true}
        thermometerPosition="vapor"
        tempValue={tempValue}
        font={font}
      />
      <IronSupportApparatus
        x={condStand.x}
        y={condStand.y}
        width={condStand.width}
        height={condStand.height}
        hasClamp={true}
        clampSide={condStand.clampSide}
        targetClampPoint={condStand.targetClampPoint}
        clampAngle={condTilt}
        font={font}
      />
      <CondenserApparatus
        x={condX}
        y={condY}
        width={condW}
        height={condH}
        condenserType="straight"
        tiltAngle={condTilt}
        hasWater={true}
        font={font}
      />
      <AdapterApparatus
        x={adapterX}
        y={adapterY}
        width={46}
        height={52}
        showDrop={heating}
        font={font}
      />
      <ErlenmeyerFlaskApparatus
        x={adapterPorts.outletPort.x - flaskW * 0.5}
        y={baseY - flaskH}
        width={flaskW}
        height={flaskH}
        fillLevel={distillateLevel}
        fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)}
        font={font}
      />
    </g>
  )
}
