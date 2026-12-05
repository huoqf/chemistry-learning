import { useMemo } from 'react'
import { RelationChart } from './RelationChart'
import type { RelationMarker } from './RelationChart'
import { useChartContext } from './ChartContext'
import {
  PH_CHART_COLORS,
  CHEMISTRY_COLORS,
  CHART_COLORS,
  INDICATOR_COLORS,
  FONT,
  withAlpha,
} from '@/theme'

export interface TitrationCurveChartProps {
  /** 滴定曲线数据点 [{x: V_mL, y: pH}] */
  points: { x: number; y: number }[]
  /** X 轴标签，默认 "滴加试剂体积 V / mL" */
  xLabel?: string
  /** Y 轴标签，默认 "溶液 pH" */
  yLabel?: string
  /** 图表标题，默认 "pH 中和滴定曲线" */
  title?: string
  /** 指示剂变色带类型：'phenolphthalein' 酚酞(8.2-10.0) | 'methylOrange' 甲基橙(3.1-4.4) | 'none' */
  indicator?: 'phenolphthalein' | 'methylOrange' | 'none'
  /** 恰好完全反应化学计量点 V (mL) */
  equivalencePointV?: number
  /** 计量点标注文案，默认 "化学计量点" */
  equivalenceLabel?: string
  /** 半中和点 V (mL) */
  halfEquivalenceV?: number
  /** 半中和点标注文案，默认 "半中和点(pH≈pKa)" */
  halfEquivalenceLabel?: string
  /** 常温 pH=7 中性点 V (mL) */
  neutralPointV?: number
  /** 滴定突跃 pH 区间 [startPH, endPH] */
  jumpRange?: [number, number]
  /** 当前指针/滴加进度 V (mL) */
  currentV?: number
  /** 是否固定尺寸 */
  fixedSize?: { width: number; height: number }
}

function TitrationBandsOverlay({
  indicator,
  jumpRange,
}: {
  indicator: 'phenolphthalein' | 'methylOrange' | 'none'
  jumpRange?: [number, number]
}) {
  const ctx = useChartContext()
  if (!ctx) return null

  const { toSvgY, plotOrigin, plotSize, font } = ctx

  const jumpLow = jumpRange ? Math.min(jumpRange[0], jumpRange[1]) : null
  const jumpHigh = jumpRange ? Math.max(jumpRange[0], jumpRange[1]) : null
  const jumpTopY = jumpHigh != null ? toSvgY(jumpHigh) : 0
  const jumpBottomY = jumpLow != null ? toSvgY(jumpLow) : 0

  const hasIndicator = indicator !== 'none'
  const indLow = indicator === 'phenolphthalein' ? 8.2 : 3.1
  const indHigh = indicator === 'phenolphthalein' ? 10.0 : 4.4
  const indTopY = toSvgY(indHigh)
  const indBottomY = toSvgY(indLow)
  const indColor =
    indicator === 'phenolphthalein'
      ? INDICATOR_COLORS.phenolphthalein.palePink
      : INDICATOR_COLORS.methylOrange.neutral
  const indLabel =
    indicator === 'phenolphthalein' ? '酚酞变色带 (8.2–10.0)' : '甲基橙变色带 (3.1–4.4)'

  return (
    <g>
      {jumpLow != null && jumpHigh != null && jumpBottomY > jumpTopY && (
        <g>
          <rect
            x={plotOrigin.x}
            y={jumpTopY}
            width={plotSize.width}
            height={Math.max(2, jumpBottomY - jumpTopY)}
            fill={withAlpha(CHART_COLORS.equilibrium, 0.14)}
          />
          <text
            x={plotOrigin.x + 6}
            y={jumpTopY + font(FONT.small) + 1}
            fontSize={font(FONT.small)}
            fill={CHART_COLORS.equilibrium}
            fontWeight="bold"
          >
            {`突跃带 ${jumpLow.toFixed(1)}–${jumpHigh.toFixed(1)}`}
          </text>
        </g>
      )}

      {hasIndicator && indBottomY > indTopY && (
        <g>
          <rect
            x={plotOrigin.x}
            y={indTopY}
            width={plotSize.width}
            height={Math.max(2, indBottomY - indTopY)}
            fill={withAlpha(indColor, 0.24)}
          />
          <line
            x1={plotOrigin.x}
            y1={indTopY}
            x2={plotOrigin.x + plotSize.width}
            y2={indTopY}
            stroke={indColor}
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <line
            x1={plotOrigin.x}
            y1={indBottomY}
            x2={plotOrigin.x + plotSize.width}
            y2={indBottomY}
            stroke={indColor}
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <text
            x={plotOrigin.x + plotSize.width - 6}
            y={indTopY - 3}
            fontSize={font(FONT.small)}
            fill={indColor}
            textAnchor="end"
            fontWeight="bold"
          >
            {indLabel}
          </text>
        </g>
      )}
    </g>
  )
}

/**
 * TitrationCurveChart — pH 中和滴定曲线图组件（高考专有）
 *
 * 高考考点契合：
 * - 强酸/强碱/弱酸滴定 S 型突跃曲线
 * - 化学计量点、半中和点与常温 pH=7 中性点对比
 * - 酚酞 (8.2~10.0) / 甲基橙 (3.1~4.4) 指示剂变色色阶范围带与突跃带对比
 *
 * Token 规范：100% 遵从 `@/theme` 的 `PH_CHART_COLORS`、`CHART_COLORS`、`INDICATOR_COLORS` 与 `CHEMISTRY_COLORS`
 */
export function TitrationCurveChart({
  points,
  xLabel = 'V(滴加试剂) / mL',
  yLabel = '溶液 pH',
  title = 'pH 中和滴定曲线图',
  indicator = 'phenolphthalein',
  equivalencePointV,
  equivalenceLabel = '化学计量点',
  halfEquivalenceV,
  halfEquivalenceLabel = '半中和点(pH≈pKa)',
  neutralPointV,
  jumpRange,
  currentV,
  fixedSize,
}: TitrationCurveChartProps) {
  // 标记点构造
  const markers = useMemo(() => {
    const list: RelationMarker[] = []
    if (equivalencePointV != null) {
      list.push({
        x: equivalencePointV,
        axis: 'vertical',
        label: equivalenceLabel,
        color: PH_CHART_COLORS.neutral,
      })
    }
    if (halfEquivalenceV != null) {
      list.push({
        x: halfEquivalenceV,
        axis: 'vertical',
        label: halfEquivalenceLabel,
        color: CHEMISTRY_COLORS.pH,
      })
    }
    if (
      neutralPointV != null &&
      (equivalencePointV == null || Math.abs(neutralPointV - equivalencePointV) > 0.05)
    ) {
      list.push({
        x: neutralPointV,
        y: 7,
        axis: 'point',
        label: 'pH=7',
        color: CHART_COLORS.primary,
      })
    }
    return list
  }, [equivalencePointV, equivalenceLabel, halfEquivalenceV, halfEquivalenceLabel, neutralPointV])

  return (
    <RelationChart
      points={points}
      xLabel={xLabel}
      yLabel={yLabel}
      title={title}
      xDomain={[0, Math.max(40, ...points.map((p) => p.x))]}
      yDomain={[0, 14]}
      cursorX={currentV}
      cursorLabel={(x, y) => `V=${x.toFixed(2)}mL, pH=${y.toFixed(2)}`}
      color={PH_CHART_COLORS.phCurve}
      markers={markers}
      underlay={<TitrationBandsOverlay indicator={indicator} jumpRange={jumpRange} />}
      fixedSize={fixedSize}
    />
  )
}
