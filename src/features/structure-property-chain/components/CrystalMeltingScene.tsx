import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { RelationChart } from '@/components/Chart'
import type { ViewportInfo } from '@/utils/useViewport'
import { CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import type { CrystalMeltingGroup, HydrideFamilySeries } from '../types'
import { PhaseStateBadge } from './SvgChemHelpers'
import { CrystalMicroModelBox } from './CrystalMicroModelBox'
import { wrapShortSvgText } from './svgChemUtils'

interface CrystalMeltingSceneProps {
  group: CrystalMeltingGroup
  hydrideSeries: HydrideFamilySeries[]
  scanTempC: number
  hydridePeriodCursor: number
  tick: number
  containerRef: React.RefObject<HTMLDivElement | null>
  vp: ViewportInfo
  font: (base: number) => number
}

export const CrystalMeltingScene: React.FC<CrystalMeltingSceneProps> = ({
  group,
  hydrideSeries,
  scanTempC,
  hydridePeriodCursor,
  tick,
  containerRef,
  vp,
  font,
}) => {
  // 四族氢化物周期递变：使用官方 RelationChart（DOM 分区，无背景色类）
  if (group.isHydrideChart) {
    const colorMap: Record<HydrideFamilySeries['colorKey'], string> = {
      acid: CHEMISTRY_COLORS.acid,
      reactionRate: CHEMISTRY_COLORS.reactionRate,
      rateForward: CHEMISTRY_COLORS.rateForward,
      mass: CHEMISTRY_COLORS.mass,
    }
    const [mainSeries, ...restSeries] = hydrideSeries
    const mainPoints = mainSeries.points.map((p) => ({ x: p.period, y: p.bpC }))
    const extraSeries = restSeries.map((s) => ({
      points: s.points.map((p) => ({ x: p.period, y: p.bpC })),
      label: s.label,
      color: colorMap[s.colorKey],
      strokeWidth: 2.5,
      strokeDasharray: s.family === 'IVA' ? [5, 4] : undefined,
    }))

    return (
      <div className="w-full h-full flex flex-col gap-2 p-2 overflow-hidden">
        <div className="flex-1 min-h-0 w-full">
          <RelationChart
            points={mainPoints}
            mainLabel={mainSeries.label}
            color={colorMap[mainSeries.colorKey]}
            strokeWidth={2.8}
            additionalSeries={extraSeries}
            xDomain={[1.8, 5.2]}
            yDomain={[-180, 125]}
            xLabel="周期序数 (第 2 ~ 5 周期)"
            yLabel="常压沸点 (℃)"
            title={group.title}
            showZeroLine
            showGrid
            cursorX={hydridePeriodCursor}
            cursorLabel={(x) => `第 ${Math.round(x)} 周期`}
            markers={[
              {
                axis: 'horizontal',
                y: -33.3,
                label: 'NH₃ -33.3℃ (低于 SbH₃ -17℃)',
                color: CHEMISTRY_COLORS.rateForward,
              },
              { axis: 'point', x: 2, y: 100, label: 'H₂O 100℃', color: CHEMISTRY_COLORS.acid },
              { axis: 'point', x: 2, y: 19.5, label: 'HF 19.5℃', color: CHEMISTRY_COLORS.reactionRate },
              { axis: 'point', x: 5, y: -17, label: 'SbH₃ -17℃', color: CHEMISTRY_COLORS.rateForward },
              { axis: 'point', x: 2, y: -161.5, label: 'CH₄ -161.5℃', color: CHEMISTRY_COLORS.mass },
            ]}
          />
        </div>
        {/* 完整 4 列呈现 VIA / VIIA / VA / IVA（含无氢键对照组）并高亮当前整数周期 */}
        <div className="shrink-0 grid grid-cols-4 gap-2 px-1 text-[11px]">
          {hydrideSeries.map((s) => (
            <div key={s.family} className="border border-slate-200 rounded-lg px-2 py-1.5">
              <div className="font-bold text-slate-800 truncate">{s.label}</div>
              <div className="text-slate-600 leading-snug mt-0.5">
                {s.points.map((p) => {
                  const isActive = p.period === hydridePeriodCursor
                  return (
                    <span
                      key={p.formula}
                      className={isActive ? 'font-bold text-indigo-700 mr-1' : 'mr-1'}
                    >
                      {p.formula}({p.bpC}℃)
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const isNonLinearScale = group.id === 'cross-crystal-special'
  const vals = group.items.map((x) => x.meltingPointC)
  const minV = Math.min(...vals, 0)
  const maxV = Math.max(...vals, 1)
  const span = Math.max(maxV - minV, 1)
  const normRatio = (val: number) => {
    const linear = Math.min(1, Math.max(0, (val - minV) / span))
    return isNonLinearScale ? Math.sqrt(linear) : linear
  }

  const rowGap = group.items.length >= 5 ? 70 : group.items.length === 4 ? 84 : 104
  const rowHeight = group.items.length >= 5 ? 62 : group.items.length === 4 ? 74 : 88
  const startY = 98
  const highest = group.items[0]
  const lowest = group.items[group.items.length - 1]
  const ruleLines = wrapShortSvgText(group.coreRule, 72).slice(0, 1)

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      <text
        x={420}
        y={34}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(SVG_TEXT_ROLE.title)}
        fontWeight="bold"
      >
        {group.title}
      </text>
      <text
        x={420}
        y={58}
        textAnchor="middle"
        fill={colors.neutral[500]}
        fontSize={font(SVG_TEXT_ROLE.caption)}
      >
        {ruleLines[0]}
      </text>

      {/* 动态扫描温度指示条 */}
      <g transform="translate(40, 70)">
        <rect x={0} y={0} width={760} height={16} rx={8} fill={withAlpha(colors.neutral[300], 0.4)} />
        <rect
          x={0}
          y={0}
          width={Math.max(24, Math.min(760, normRatio(scanTempC) * 760))}
          height={16}
          rx={8}
          fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.55)}
        />
        {isNonLinearScale && (
          <text
            x={10}
            y={12}
            fill={colors.neutral[700]}
            fontSize={font(SVG_TEXT_ROLE.caption)}
            fontWeight="bold"
          >
            条形非等比示意
          </text>
        )}
        <text
          x={752}
          y={12}
          textAnchor="end"
          fill={colors.neutral[800]}
          fontSize={font(SVG_TEXT_ROLE.caption)}
          fontWeight="bold"
        >
          模拟温度 T = {scanTempC} ℃
        </text>
      </g>

      {/* 阶梯条形图：左列(x=16..190)、中列条形(x=200..476)、相态徽章(x=490..558)、右对齐数值(x=744) */}
      {group.items.map((item, idx) => {
        const barW = Math.max(28, 28 + normRatio(item.meltingPointC) * 248)
        const y = startY + idx * rowGap
        const melted = scanTempC >= item.meltingPointC
        const barColor =
          idx === 0
            ? CHEMISTRY_COLORS.rateForward
            : idx === group.items.length - 1
            ? CHEMISTRY_COLORS.rateReverse
            : CHEMISTRY_COLORS.reactionRate

        return (
          <g key={item.formula} transform={`translate(40, ${y})`}>
            <rect
              x={0}
              y={0}
              width={760}
              height={rowHeight}
              rx={10}
              fill={melted ? withAlpha(CHEMISTRY_COLORS.rateReverse, 0.05) : colors.neutral.white}
              stroke={melted ? CHEMISTRY_COLORS.rateReverse : colors.neutral[200]}
              strokeWidth={melted ? 1.8 : 1.3}
            />
            <text
              x={16}
              y={rowHeight >= 74 ? 26 : 23}
              fill={colors.neutral[900]}
              fontSize={font(SVG_TEXT_ROLE.label)}
              fontWeight="bold"
            >
              {idx + 1}. {item.name}
            </text>
            <text
              x={16}
              y={rowHeight >= 74 ? 48 : 44}
              fill={colors.neutral[500]}
              fontSize={font(SVG_TEXT_ROLE.caption)}
            >
              {item.crystalType}
            </text>

            {/* 条形与相态 */}
            <rect
              x={200}
              y={rowHeight >= 74 ? 14 : 11}
              width={barW}
              height={20}
              rx={6}
              fill={withAlpha(barColor, melted ? 0.35 : 0.2)}
              stroke={barColor}
              strokeWidth={1.5}
            />
            <PhaseStateBadge
              x={490}
              y={rowHeight >= 74 ? 24 : 21}
              melted={melted}
              phaseLabel={item.phaseLabel}
              font={font}
            />
            <text
              x={200}
              y={rowHeight >= 74 ? 54 : 50}
              fill={CHEMISTRY_COLORS.reactionRate}
              fontSize={font(SVG_TEXT_ROLE.caption)}
              fontWeight="bold"
            >
              {item.dominantForce}
            </text>

            {/* 右对齐精确数值（与 PhaseStateBadge 留 178px 净空永不碰撞） */}
            <text
              x={744}
              y={rowHeight >= 74 ? 44 : 38}
              textAnchor="end"
              fill={barColor}
              fontSize={font(SVG_TEXT_ROLE.label)}
              fontWeight="bold"
            >
              {item.displayValue}
            </text>
          </g>
        )
      })}

      {/* 底部双微观结构专属对比动画（按晶体类型精准区分） */}
      <CrystalMicroModelBox
        x={40}
        y={482}
        groupId={group.id}
        side="high"
        item={highest}
        scanTempC={scanTempC}
        tick={tick}
        accent={CHEMISTRY_COLORS.rateForward}
        font={font}
      />
      <CrystalMicroModelBox
        x={432}
        y={482}
        groupId={group.id}
        side="low"
        item={lowest}
        scanTempC={scanTempC}
        tick={tick}
        accent={CHEMISTRY_COLORS.rateReverse}
        font={font}
      />
    </AnimationSvgCanvas>
  )
}
