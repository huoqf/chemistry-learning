import { SCENE_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { IronSupportApparatus } from '../IronSupportApparatus'
import { BuretteApparatus } from '../BuretteApparatus'
import { ErlenmeyerFlaskApparatus } from '../ErlenmeyerFlaskApparatus'
import { getBurettePorts } from '../apparatusPorts'
import { solveIronStandForVessel } from '../assembly/placementSolvers'

export interface TitrationSetupProps {
  /** 滴定管中心 x（设计坐标，默认 374） */
  centerX?: number
  /** 滴定管顶部 y（设计坐标，默认 45） */
  topY?: number
  /** 桌面基准线 baseY（设计坐标，默认 480） */
  baseY?: number
  /** 滴定管类型 */
  variant?: 'acid' | 'base'
  /** 滴定管液位 0~1 */
  buretteFillLevel?: number
  /** 滴定管液体颜色 */
  buretteFillColor?: string
  /** 锥形瓶液位 0~1 */
  flaskFillLevel?: number
  /** 锥形瓶液体颜色 */
  flaskFillColor?: string
  /** 阀门是否打开 */
  isOpen?: boolean
  /** 是否显示液滴 */
  showDrop?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * TitrationSetup — 高考标准中和/氧化还原滴定装配体（铁架台外壁夹持滴定管 + 锥形瓶）
 */
export function TitrationSetup({
  centerX = 374,
  topY = 45,
  baseY = 480,
  variant = 'acid',
  buretteFillLevel = 0.68,
  buretteFillColor = withAlpha(SCENE_COLORS.reagent.acid, 0.72),
  flaskFillLevel = 0.55,
  flaskFillColor = withAlpha(SCENE_COLORS.reagent.solution, 0.3),
  isOpen = false,
  showDrop = false,
  font = (n) => n,
}: TitrationSetupProps) {
  const buretteW = 38
  const buretteH = 235
  const buretteX = centerX - buretteW * 0.5
  const burettePorts = getBurettePorts(buretteX, topY, buretteW, buretteH)
  const stand = solveIronStandForVessel({
    vesselWallX: burettePorts.clampLeftWall.x - 4,
    clampY: burettePorts.clampLeftWall.y,
    standY: topY,
    baseY,
    clampSide: 'right',
    standWidth: 145,
    clearance: 95,
  })
  const flaskW = 148
  const flaskH = 175

  return (
    <g id="titration-setup">
      <IronSupportApparatus
        x={stand.x}
        y={stand.y}
        width={stand.width}
        height={stand.height}
        hasClamp={true}
        clampVariant="butterfly"
        clampSide={stand.clampSide}
        targetClampPoint={stand.targetClampPoint}
        font={font}
      />
      <BuretteApparatus
        x={buretteX}
        y={topY}
        width={buretteW}
        height={buretteH}
        variant={variant}
        fillLevel={buretteFillLevel}
        fillColor={buretteFillColor}
        isOpen={isOpen}
        showDrop={showDrop}
        font={font}
      />
      <ErlenmeyerFlaskApparatus
        x={burettePorts.tipPort.x - flaskW * 0.5}
        y={baseY - flaskH}
        width={flaskW}
        height={flaskH}
        fillLevel={flaskFillLevel}
        fillColor={flaskFillColor}
        font={font}
      />
    </g>
  )
}
