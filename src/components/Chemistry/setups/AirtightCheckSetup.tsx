import { SCENE_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { ErlenmeyerFlaskApparatus } from '../ErlenmeyerFlaskApparatus'
import { SeparatoryFunnelApparatus } from '../SeparatoryFunnelApparatus'
import { LongNeckFunnelApparatus } from '../LongNeckFunnelApparatus'
import { BeakerApparatus } from '../BeakerApparatus'
import { GlassTubingConnectionApparatus } from '../GlassTubingConnectionApparatus'
import { getErlenmeyerFlaskPorts } from '../apparatusPorts'
import { getBeakerLiquidSurfaceY } from '../assembly/placementSolvers'

export interface AirtightCheckSetupProps {
  /** 检验方式：'heat' 微热法 | 'liquid-level' 液差法 */
  variant?: 'heat' | 'liquid-level'
  /** 桌面基准线 baseY（设计坐标，默认 470） */
  baseY?: number
  /** 微热法冷却回升水柱高度（px） */
  waterColumnPx?: number
  /** 液差法长颈漏斗液柱相对位置 0~1 */
  stemLiquidTopRatio?: number
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * AirtightCheckSetup — 高考标准气密性检验装配体（三层橡皮塞穿孔遮挡）
 */
export function AirtightCheckSetup({
  variant = 'heat',
  baseY = 470,
  waterColumnPx = 0,
  stemLiquidTopRatio = 0.5,
  font = (n) => n,
}: AirtightCheckSetupProps) {
  const flaskX = variant === 'heat' ? 140 : 250
  const flaskW = variant === 'heat' ? 150 : 180
  const flaskH = variant === 'heat' ? 185 : 200
  const flaskY = baseY - flaskH
  const fillLevel = variant === 'heat' ? 0.08 : 0.45
  const stopper = getErlenmeyerFlaskPorts(flaskX, flaskY, flaskW, flaskH, fillLevel)

  if (variant === 'heat') {
    const funnelW = 90
    const funnelH = 195
    const beakerX = 490
    const beakerW = 185
    const beakerH = 180
    const beakerY = baseY - beakerH
    const beakerLiquidY = getBeakerLiquidSurfaceY(beakerY, beakerH, 0.6, beakerW)
    const tubeEndX = 580
    const tubeEndY = beakerLiquidY + 50

    return (
      <g id="airtight-heat-setup">
        <ErlenmeyerFlaskApparatus x={flaskX} y={flaskY} width={flaskW} height={flaskH} fillLevel={fillLevel} hasStopper={false} font={font} />
        <GlassTubingConnectionApparatus x={0} y={0} customPathD={`M ${stopper.rightHoleX} ${stopper.stopperBottomY + 14} L ${stopper.rightHoleX} ${stopper.stopperTopY}`} tubeWidth={7} lineCap="butt" font={font} />
        <SeparatoryFunnelApparatus x={stopper.leftHoleX - funnelW * 0.5} y={stopper.stopperBottomY + 14 - funnelH} width={funnelW} height={funnelH} stemLength={92} isOpen={false} font={font} />
        <polygon
          points={`${stopper.neckLeft - 1},${stopper.stopperTopY} ${stopper.neckRight + 1},${stopper.stopperTopY} ${stopper.neckRight},${stopper.stopperBottomY} ${stopper.neckLeft},${stopper.stopperBottomY}`}
          fill={SCENE_COLORS.materials.rubber}
          stroke={SCENE_COLORS.materials.metalBorder}
          strokeWidth={1.5}
        />
        <BeakerApparatus x={beakerX} y={beakerY} width={beakerW} height={beakerH} fillLevel={0.6} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)} font={font} />
        <GlassTubingConnectionApparatus x={0} y={0} customPathD={`M ${stopper.rightHoleX} ${stopper.stopperTopY} L ${stopper.rightHoleX} 205 L ${tubeEndX} 205 L ${tubeEndX} ${tubeEndY}`} tubeWidth={7} lineCap="butt" font={font} />
        {waterColumnPx > 0 && (
          <line x1={tubeEndX} y1={beakerLiquidY} x2={tubeEndX} y2={beakerLiquidY - waterColumnPx} stroke={SCENE_COLORS.measurement.gasBuretteWater} strokeWidth={4.5} />
        )}
      </g>
    )
  }

  const funnelW = 76
  const funnelY = 62
  const funnelH = stopper.liquidSurfaceY + 34 - funnelY
  return (
    <g id="airtight-liquid-level-setup">
      <ErlenmeyerFlaskApparatus x={flaskX} y={flaskY} width={flaskW} height={flaskH} fillLevel={fillLevel} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)} hasStopper={false} font={font} />
      <LongNeckFunnelApparatus x={stopper.leftHoleX - funnelW * 0.5} y={funnelY} width={funnelW} height={funnelH} stemLiquidTopRatio={stemLiquidTopRatio} liquidColor={withAlpha(SCENE_COLORS.measurement.gasBuretteWater, 0.52)} font={font} />
      <GlassTubingConnectionApparatus x={0} y={0} customPathD={`M ${stopper.rightHoleX} ${stopper.stopperBottomY + 10} L ${stopper.rightHoleX} ${stopper.stopperTopY}`} tubeWidth={7} lineCap="butt" font={font} />
      <polygon
        points={`${stopper.neckLeft - 1},${stopper.stopperTopY} ${stopper.neckRight + 1},${stopper.stopperTopY} ${stopper.neckRight},${stopper.stopperBottomY} ${stopper.neckLeft},${stopper.stopperBottomY}`}
        fill={SCENE_COLORS.materials.rubber}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={1.5}
      />
      <GlassTubingConnectionApparatus x={0} y={0} customPathD={`M ${stopper.rightHoleX} ${stopper.stopperTopY} L ${stopper.rightHoleX} 190 L 520 190`} tubeWidth={7} lineCap="butt" font={font} />
    </g>
  )
}
