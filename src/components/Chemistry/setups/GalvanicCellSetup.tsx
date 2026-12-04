import { colors, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { BeakerApparatus } from '../BeakerApparatus'
import { SaltBridgeApparatus } from '../SaltBridgeApparatus'
import { ElectrodePlateApparatus, type ElectrodeMaterial } from '../ElectrodePlateApparatus'
import { ExternalLoadApparatus, type LoadType } from '../ExternalLoadApparatus'
import { ElectronFlowPath } from '../ElectronFlowPath'

export interface GalvanicCellSetupProps {
  /** 中心 x（设计坐标，默认 420） */
  centerX?: number
  /** 桌面基准线 baseY（设计坐标，默认 455） */
  baseY?: number
  /** 左烧杯电解质名称 */
  leftSolutionLabel?: string
  /** 右烧杯电解质名称 */
  rightSolutionLabel?: string
  /** 左电极材质 */
  leftMaterial?: ElectrodeMaterial
  /** 右电极材质 */
  rightMaterial?: ElectrodeMaterial
  /** 外电路负载类型 */
  loadType?: LoadType
  /** 电流大小 (A) */
  current?: number
  /** 负极溶解减薄量 (px) */
  thinningAmount?: number
  /** 正极析出镀层厚度 (px) */
  depositThickness?: number
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * GalvanicCellSetup — 高考标准双液盐桥原电池装配体
 */
export function GalvanicCellSetup({
  centerX = 420,
  baseY = 455,
  leftSolutionLabel = 'ZnSO₄ 溶液',
  rightSolutionLabel = 'CuSO₄ 溶液',
  leftMaterial = 'Zn',
  rightMaterial = 'Cu',
  loadType = 'ammeter',
  current = 1.4,
  thinningAmount = 0,
  depositThickness = 0,
  font = (n) => n,
}: GalvanicCellSetupProps) {
  const beakerW = 190
  const beakerH = 220
  const leftBeakerX = centerX - 290
  const rightBeakerX = centerX + 100
  const leftElecX = leftBeakerX + 65
  const rightElecX = rightBeakerX + 125
  const wireStartY = baseY - 300
  const wireTopY = baseY - 370

  return (
    <g id="galvanic-cell-setup">
      <BeakerApparatus
        x={leftBeakerX}
        y={baseY - beakerH}
        width={beakerW}
        height={beakerH}
        fillLevel={0.68}
        fillColor={withAlpha(colors.neutral[300], 0.35)}
        label={leftSolutionLabel}
        font={font}
      />
      <BeakerApparatus
        x={rightBeakerX}
        y={baseY - beakerH}
        width={beakerW}
        height={beakerH}
        fillLevel={0.68}
        fillColor={withAlpha(colors.primary[500], 0.3)}
        label={rightSolutionLabel}
        font={font}
      />
      <SaltBridgeApparatus x={centerX - 135} y={baseY - 250} width={270} height={140} label="KCl 盐桥" font={font} />
      <ElectrodePlateApparatus
        x={leftElecX}
        y={baseY - 280}
        width={22}
        height={220}
        material={leftMaterial}
        polarity="negative"
        label={`${leftMaterial} 电极`}
        thinningAmount={thinningAmount}
        font={font}
      />
      <ElectrodePlateApparatus
        x={rightElecX}
        y={baseY - 280}
        width={22}
        height={220}
        material={rightMaterial}
        polarity="positive"
        label={`${rightMaterial} 电极`}
        depositThickness={depositThickness}
        font={font}
      />
      <ElectronFlowPath pathD={`M ${leftElecX} ${wireStartY} L ${leftElecX} ${wireTopY} L ${centerX - 16} ${wireTopY}`} current={current} electronCount={4} wireWidth={3.5} />
      <ElectronFlowPath pathD={`M ${centerX + 16} ${wireTopY} L ${rightElecX} ${wireTopY} L ${rightElecX} ${wireStartY}`} current={current} electronCount={4} wireWidth={3.5} />
      <ExternalLoadApparatus cx={centerX} cy={wireTopY} loadType={loadType} current={current} font={font} />
    </g>
  )
}
