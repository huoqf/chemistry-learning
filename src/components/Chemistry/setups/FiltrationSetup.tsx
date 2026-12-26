import { SCENE_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { IronSupportApparatus } from '../IronSupportApparatus'
import { FilterFunnelApparatus } from '../FilterFunnelApparatus'
import { BeakerApparatus } from '../BeakerApparatus'
import { GlassRodApparatus } from '../GlassRodApparatus'
import { getIronSupportPorts, getFilterFunnelPorts } from '../apparatusPorts'
import { solveBeakerForFunnelTip } from '../assembly/placementSolvers'

export interface FiltrationSetupProps {
  /** 铁架台左上角 x（设计坐标） */
  x?: number
  /** 铁架台顶部 y（设计坐标） */
  y?: number
  /** 桌面基准线 baseY（设计坐标，默认 485） */
  baseY?: number
  /** 漏斗内液面高度 0~1 */
  liquidLevel?: number
  /** 接收烧杯内液面高度 0~1 */
  filtrateLevel?: number
  /** 液体颜色 */
  liquidColor?: string
  /** 是否显示沉淀 */
  hasPrecipitate?: boolean
  /** 沉淀标签 */
  precipitateLabel?: string
  /** 是否显示倾倒烧杯（完整“三靠”规范） */
  showPouringBeaker?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * FiltrationSetup — 高考标准过滤装配体（铁架台 + 过滤漏斗 + 玻璃棒 + 靠壁烧杯）
 */
export function FiltrationSetup({
  x = 180,
  y = 135,
  baseY = 485,
  liquidLevel = 0.6,
  filtrateLevel = 0.35,
  liquidColor = withAlpha(SCENE_COLORS.reagent.solution, 0.38),
  hasPrecipitate = true,
  precipitateLabel = '沉淀',
  showPouringBeaker = true,
  font = (n) => n,
}: FiltrationSetupProps) {
  const standW = 160
  const standPorts = getIronSupportPorts(x, y, standW, baseY - y, 0.35, 0.34, 42)
  const funnelW = 148
  const funnelH = 195
  const funnelX = standPorts.ringCenterPos.x - funnelW * 0.5
  const funnelY = standPorts.ringCenterPos.y - Math.round(funnelH * 0.55 * 0.72)
  const funnelPorts = getFilterFunnelPorts(funnelX, funnelY, funnelW, funnelH, 'left')
  const beakerW = 150
  const beakerH = 165
  const beakerPos = solveBeakerForFunnelTip(funnelPorts.tipContactPort, beakerW, beakerH, baseY, 'left')

  return (
    <g id="filtration-setup">
      <IronSupportApparatus
        x={x}
        y={y}
        width={standW}
        height={baseY - y}
        hasClamp={false}
        hasRing={true}
        ringPos={0.34}
        ringRadius={42}
        font={font}
      />
      <FilterFunnelApparatus
        x={funnelX}
        y={funnelY}
        width={funnelW}
        height={funnelH}
        hasFilterPaper={true}
        liquidLevel={liquidLevel}
        liquidColor={liquidColor}
        hasPrecipitate={hasPrecipitate}
        precipitateLabel={precipitateLabel}
        tipSide="left"
        font={font}
      />
      {showPouringBeaker && (
        <g transform={`translate(${funnelPorts.topRimCenter.x - 162}, ${funnelY - 54})`}>
          <BeakerApparatus
            x={0}
            y={0}
            width={72}
            height={82}
            fillLevel={0.45}
            fillColor={liquidColor}
            tiltAngle={35}
            font={font}
          />
        </g>
      )}
      <GlassRodApparatus
        x1={funnelPorts.topRimCenter.x - 92}
        y1={funnelY - 46}
        x2={funnelPorts.topRimCenter.x - 22}
        y2={funnelY + 44}
        thickness={5}
      />
      <BeakerApparatus
        x={beakerPos.beakerX}
        y={beakerPos.beakerY}
        width={beakerW}
        height={beakerH}
        fillLevel={filtrateLevel}
        fillColor={liquidColor}
        font={font}
      />
    </g>
  )
}
