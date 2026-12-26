import { SCENE_COLORS } from '@/theme'
import type { FontScaler } from '@/theme'
import { EvaporatingDishApparatus } from '../EvaporatingDishApparatus'
import { CrucibleApparatus } from '../CrucibleApparatus'
import { ClayTriangleApparatus } from '../ClayTriangleApparatus'
import { TripodMeshApparatus } from '../TripodMeshApparatus'
import { AlcoholLampApparatus } from '../AlcoholLampApparatus'
import { GlassRodApparatus } from '../GlassRodApparatus'
import { getEvaporatingDishBottomY, solveAlcoholLampPlacement } from '../assembly/placementSolvers'

export interface EvaporationRoastSetupProps {
  /** 中心 x（设计坐标） */
  centerX?: number
  /** 桌面基准线 baseY（设计坐标，默认 465） */
  baseY?: number
  /** 模式：'evaporate' 蒸发皿蒸发 | 'roast' 瓷坩埚+泥三角高温灼烧 */
  mode?: 'evaporate' | 'roast'
  /** 蒸发皿内液位 0~1 */
  fillLevel?: number
  /** 是否析出晶体 */
  hasCrystals?: boolean
  /** 玻璃棒横向搅拌偏移 */
  stirOffsetX?: number
  /** 坩埚是否高温红热 */
  isGlowing?: boolean
  /** 酒精灯是否点燃 */
  lit?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * EvaporationRoastSetup — 蒸发结晶 / 高温灼烧标准装配体（含外焰自动垫块对齐）
 */
export function EvaporationRoastSetup({
  centerX = 420,
  baseY = 465,
  mode = 'evaporate',
  fillLevel = 0.35,
  hasCrystals = false,
  stirOffsetX = 0,
  isGlowing = false,
  lit = true,
  font = (n) => n,
}: EvaporationRoastSetupProps) {
  const tripodW = 165
  const tripodY = baseY - 160
  const dishW = 175
  const dishH = 86
  const dishY = tripodY - dishH * 0.75 + 6
  const dishBottomY = getEvaporatingDishBottomY(dishY, dishH)
  const targetBottomY = mode === 'roast' ? tripodY + 4 : dishBottomY
  const lampPlace = solveAlcoholLampPlacement(targetBottomY, baseY, 105)

  return (
    <g id="evaporation-roast-setup">
      {mode === 'roast' ? (
        <>
          <ClayTriangleApparatus x={centerX - 40} y={tripodY - 10} width={80} height={32} view="elevation" font={font} />
          <CrucibleApparatus x={centerX - 30} y={tripodY - 48} width={60} height={50} isGlowing={isGlowing} font={font} />
        </>
      ) : (
        <>
          <EvaporatingDishApparatus
            x={centerX - dishW * 0.5}
            y={dishY}
            width={dishW}
            height={dishH}
            fillLevel={fillLevel}
            hasCrystals={hasCrystals}
            font={font}
          />
          <GlassRodApparatus
            x1={centerX + 24 + stirOffsetX}
            y1={dishY - 45}
            x2={centerX - 4 + stirOffsetX * 0.5}
            y2={dishBottomY - 16}
            thickness={4.5}
          />
        </>
      )}
      <TripodMeshApparatus
        x={centerX - tripodW * 0.5}
        y={tripodY}
        width={tripodW}
        height={baseY - tripodY}
        hasMesh={false}
        font={font}
      />
      {lampPlace.blockHeight > 0 && (
        <rect
          x={centerX - 40}
          y={lampPlace.blockY}
          width={80}
          height={lampPlace.blockHeight}
          rx={2}
          fill={SCENE_COLORS.materials.woodenBench}
          stroke={SCENE_COLORS.materials.woodenBenchBorder}
          strokeWidth={1.5}
        />
      )}
      <AlcoholLampApparatus
        x={centerX - 45}
        y={lampPlace.lampY}
        width={90}
        height={105}
        lit={lit}
        font={font}
      />
    </g>
  )
}
