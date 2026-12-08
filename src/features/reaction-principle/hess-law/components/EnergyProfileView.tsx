import React from 'react'
import { BaseChart, useChartContext } from '@/components/Chart'
import {
  CANVAS_COLORS,
  CHART_COLORS,
  CHEMISTRY_COLORS,
  DASH,
  FONT,
  STROKE,
  colors,
} from '@/theme'
import { formatDeltaH, type UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'

interface EnergyProfileViewProps {
  chemistry: UseHessLawChemistryReturn
  hasCatalyst: number
  progress: number
}

type CubicSeg = {
  p0: [number, number]
  p1: [number, number]
  p2: [number, number]
  p3: [number, number]
}

function evalCubicSeg(seg: CubicSeg, t: number): [number, number] {
  const u = 1 - t
  const u2 = u * u
  const t2 = t * t
  return [
    u2 * u * seg.p0[0] + 3 * u2 * t * seg.p1[0] + 3 * u * t2 * seg.p2[0] + t2 * t * seg.p3[0],
    u2 * u * seg.p0[1] + 3 * u2 * t * seg.p1[1] + 3 * u * t2 * seg.p2[1] + t2 * t * seg.p3[1],
  ]
}

function sampleSegs(segs: CubicSeg[], t: number): [number, number] {
  const clamped = Math.max(0, Math.min(0.9999, t))
  const scaled = clamped * segs.length
  const idx = Math.floor(scaled)
  return evalCubicSeg(segs[idx], scaled - idx)
}

/**
 * 依据决速步活化能分配催化路径两段过渡时间（活化能越高越慢，真实反映决速步瓶颈）
 */
function mapCatalyzedProgress(progress: number, rdsStepIndex: 1 | 2): number {
  const catRaw = Math.min(1, progress * 1.45) // 催化路径整体更快抵达产物
  if (catRaw <= 0.15 || catRaw >= 0.85) return catRaw
  const inner = (catRaw - 0.15) / 0.7 // [0, 1] 映射到两步翻越区间 [0.2, 0.8]
  const step1Weight = rdsStepIndex === 1 ? 0.65 : 0.35
  const mappedInner =
    inner <= step1Weight
      ? (inner / step1Weight) * 0.5
      : 0.5 + ((inner - step1Weight) / (1 - step1Weight)) * 0.5
  return 0.15 + mappedInner * 0.7
}

function EnergyProfileChartContent({
  chemistry,
  hasCatalyst,
  progress,
}: EnergyProfileViewProps) {
  const ctx = useChartContext()
  if (!ctx) return null
  const { toSvgX, toSvgY, font } = ctx

  const { energyProfile } = chemistry
  const {
    reactantEnergy,
    productEnergy,
    uncatalyzedPeak,
    catalyzedPeak1,
    catalyzedPeak2,
    intermediateEnergy,
    deltaH,
    eaForwardUncat,
    eaReverseUncat,
    eaForwardCatStep1,
    eaForwardCatStep2,
    step1DeltaH,
    step2DeltaH,
    rdsStepIndex,
  } = energyProfile

  const yReact = toSvgY(reactantEnergy)
  const yProd = toSvgY(productEnergy)
  const yUncatPeak = toSvgY(uncatalyzedPeak)
  const yCatPeak1 = toSvgY(catalyzedPeak1)
  const yInter = toSvgY(intermediateEnergy)
  const yCatPeak2 = toSvgY(catalyzedPeak2)

  // X 轴关键物理坐标 [0, 1]
  const x0 = toSvgX(0.03)
  const x1 = toSvgX(0.16)
  const xTs1 = toSvgX(0.32)
  const xInter = toSvgX(0.46)
  const xUncatTs = toSvgX(0.48)
  const xTs2 = toSvgX(0.62)
  const xProdStart = toSvgX(0.78)
  const xEnd = toSvgX(0.96)

  const uncatPath = `M ${x0},${yReact} L ${x1},${yReact} C ${(x1 + xUncatTs) / 2},${yReact} ${(x1 + xUncatTs) / 2},${yUncatPeak} ${xUncatTs},${yUncatPeak} C ${(xUncatTs + xProdStart) / 2},${yUncatPeak} ${(xUncatTs + xProdStart) / 2},${yProd} ${xProdStart},${yProd} L ${xEnd},${yProd}`

  const catPath = `M ${x0},${yReact} L ${x1},${yReact} C ${(x1 + xTs1) / 2},${yReact} ${(x1 + xTs1) / 2},${yCatPeak1} ${xTs1},${yCatPeak1} C ${(xTs1 + xInter) / 2},${yCatPeak1} ${(xTs1 + xInter) / 2},${yInter} ${xInter},${yInter} C ${(xInter + xTs2) / 2},${yInter} ${(xInter + xTs2) / 2},${yCatPeak2} ${xTs2},${yCatPeak2} C ${(xTs2 + xProdStart) / 2},${yCatPeak2} ${(xTs2 + xProdStart) / 2},${yProd} ${xProdStart},${yProd} L ${xEnd},${yProd}`

  const uncatSegs: CubicSeg[] = [
    { p0: [x0, yReact], p1: [x0, yReact], p2: [x1, yReact], p3: [x1, yReact] },
    {
      p0: [x1, yReact],
      p1: [(x1 + xUncatTs) / 2, yReact],
      p2: [(x1 + xUncatTs) / 2, yUncatPeak],
      p3: [xUncatTs, yUncatPeak],
    },
    {
      p0: [xUncatTs, yUncatPeak],
      p1: [(xUncatTs + xProdStart) / 2, yUncatPeak],
      p2: [(xUncatTs + xProdStart) / 2, yProd],
      p3: [xProdStart, yProd],
    },
    { p0: [xProdStart, yProd], p1: [xProdStart, yProd], p2: [xEnd, yProd], p3: [xEnd, yProd] },
  ]

  const catSegs: CubicSeg[] = [
    { p0: [x0, yReact], p1: [x0, yReact], p2: [x1, yReact], p3: [x1, yReact] },
    {
      p0: [x1, yReact],
      p1: [(x1 + xTs1) / 2, yReact],
      p2: [(x1 + xTs1) / 2, yCatPeak1],
      p3: [xTs1, yCatPeak1],
    },
    {
      p0: [xTs1, yCatPeak1],
      p1: [(xTs1 + xInter) / 2, yCatPeak1],
      p2: [(xTs1 + xInter) / 2, yInter],
      p3: [xInter, yInter],
    },
    {
      p0: [xInter, yInter],
      p1: [(xInter + xTs2) / 2, yInter],
      p2: [(xInter + xTs2) / 2, yCatPeak2],
      p3: [xTs2, yCatPeak2],
    },
    {
      p0: [xTs2, yCatPeak2],
      p1: [(xTs2 + xProdStart) / 2, yCatPeak2],
      p2: [(xTs2 + xProdStart) / 2, yProd],
      p3: [xProdStart, yProd],
    },
    { p0: [xProdStart, yProd], p1: [xProdStart, yProd], p2: [xEnd, yProd], p3: [xEnd, yProd] },
  ]

  const [ux, uy] = sampleSegs(uncatSegs, progress)
  const catProg = mapCatalyzedProgress(progress, rdsStepIndex)
  const [cx, cy] = sampleSegs(catSegs, catProg)

  // 随粒子推进依次点亮对应能垒与分步焓变
  const litStep1 = hasCatalyst === 1 ? catProg >= 0.25 : progress >= 0.35
  const litInter = catProg >= 0.48
  const litStep2 = catProg >= 0.68
  const litFinalSum = hasCatalyst === 1 ? catProg >= 0.85 : progress >= 0.85

  const xEaForward = toSvgX(0.24)
  const xEaReverse = toSvgX(0.75)
  const xDeltaH = toSvgX(0.90)
  const yBottomLabel = toSvgY(Math.min(reactantEnergy, productEnergy) - 22)

  return (
    <g>
      {/* 反应物 / 生成物 / 峰顶水平基准虚线 */}
      <line
        x1={x0}
        y1={yReact}
        x2={xEnd}
        y2={yReact}
        stroke={CANVAS_COLORS.axis}
        strokeWidth={STROKE.reference}
        strokeDasharray={DASH.reference.join(' ')}
      />
      <line
        x1={x0}
        y1={yProd}
        x2={xEnd}
        y2={yProd}
        stroke={CANVAS_COLORS.axis}
        strokeWidth={STROKE.reference}
        strokeDasharray={DASH.reference.join(' ')}
      />
      <line
        x1={xEaForward}
        y1={yUncatPeak}
        x2={xEaReverse}
        y2={yUncatPeak}
        stroke={CANVAS_COLORS.axis}
        strokeWidth={1}
        strokeDasharray="3 3"
      />

      {/* 无催化剂曲线 */}
      <path d={uncatPath} fill="none" stroke={CHART_COLORS.primary} strokeWidth={STROKE.objectLine} />

      {/* 有催化剂双峰曲线 */}
      {hasCatalyst === 1 && (
        <path
          d={catPath}
          fill="none"
          stroke={CHEMISTRY_COLORS.equilibrium}
          strokeWidth={STROKE.objectLine}
          strokeDasharray={DASH.tangent.join(' ')}
        />
      )}

      {/* Eₐ(正) 标注（置于左侧不与峰顶碰撞） */}
      <line
        x1={xEaForward}
        y1={yReact}
        x2={xEaForward}
        y2={yUncatPeak}
        stroke={CHEMISTRY_COLORS.enthalpy}
        strokeWidth={2}
        opacity={hasCatalyst === 1 || progress >= 0.25 ? 1 : 0.3}
      />
      <text
        x={xEaForward - 6}
        y={(yReact + yUncatPeak) / 2}
        fontSize={font(12.5)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.enthalpy}
        textAnchor="end"
        opacity={hasCatalyst === 1 || progress >= 0.25 ? 1 : 0.3}
      >
        Eₐ(正) = {eaForwardUncat}
      </text>

      {/* Eₐ(逆) 标注（置于标线左侧，防止与 ΔH 碰撞） */}
      <line
        x1={xEaReverse}
        y1={yProd}
        x2={xEaReverse}
        y2={yUncatPeak}
        stroke={CHEMISTRY_COLORS.activationEnergy}
        strokeWidth={2}
        opacity={hasCatalyst === 1 || progress >= 0.55 ? 1 : 0.3}
      />
      <text
        x={xEaReverse - 6}
        y={(yProd + yUncatPeak) / 2}
        fontSize={font(12.5)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.activationEnergy}
        textAnchor="end"
        opacity={hasCatalyst === 1 || progress >= 0.55 ? 1 : 0.3}
      >
        Eₐ(逆) = {eaReverseUncat}
      </text>

      {/* ΔH 垂直线与标注（文字置于标线左侧，绝不越右边界） */}
      <line
        x1={xDeltaH}
        y1={yReact}
        x2={xDeltaH}
        y2={yProd}
        stroke={CHEMISTRY_COLORS.rateForward}
        strokeWidth={3}
        opacity={hasCatalyst === 1 || progress >= 0.8 ? 1 : 0.3}
      />
      <text
        x={xDeltaH - 6}
        y={(yReact + yProd) / 2}
        fontSize={font(12.5)}
        fontWeight="bold"
        fill={colors.success[700]}
        textAnchor="end"
        opacity={hasCatalyst === 1 || progress >= 0.8 ? 1 : 0.3}
      >
        ΔH = {formatDeltaH(deltaH, 0)}
      </text>

      {/* 催化路径分步能垒与决速步标注 */}
      {hasCatalyst === 1 && (
        <g>
          <g opacity={litStep1 ? 1 : 0.28}>
            <circle cx={xTs1} cy={yCatPeak1} r={4} fill={CHEMISTRY_COLORS.equilibrium} />
            <text
              x={xTs1}
              y={yCatPeak1 - 10}
              fontSize={font(FONT.small)}
              fontWeight="bold"
              fill={colors.accent[800]}
              textAnchor="middle"
            >
              TS1{rdsStepIndex === 1 ? ' (决速步)' : ''}
            </text>
            <line
              x1={xTs1}
              y1={yReact}
              x2={xTs1}
              y2={yCatPeak1}
              stroke={CHEMISTRY_COLORS.equilibrium}
              strokeWidth={1.5}
              strokeDasharray="3 3"
            />
            <text
              x={xTs1 + 6}
              y={(yReact + yCatPeak1) / 2 + 4}
              fontSize={font(FONT.small)}
              fontWeight="bold"
              fill={colors.accent[700]}
              textAnchor="start"
            >
              Eₐ₁={eaForwardCatStep1}
            </text>
          </g>

          <g opacity={litInter ? 1 : 0.28}>
            <circle cx={xInter} cy={yInter} r={4} fill={CHEMISTRY_COLORS.equilibrium} />
            <line
              x1={xInter - 26}
              y1={yInter}
              x2={xTs2 + 24}
              y2={yInter}
              stroke={colors.accent[300]}
              strokeWidth={1.5}
              strokeDasharray="3 2"
            />
            <text
              x={xInter}
              y={yInter + 16}
              fontSize={font(FONT.small)}
              fontWeight="bold"
              fill={colors.accent[800]}
              textAnchor="middle"
            >
              中间体 (ΔH₁={formatDeltaH(step1DeltaH, 0)})
            </text>
          </g>

          <g opacity={litStep2 ? 1 : 0.28}>
            <circle cx={xTs2} cy={yCatPeak2} r={4} fill={CHEMISTRY_COLORS.enthalpy} />
            <text
              x={xTs2}
              y={yCatPeak2 - 10}
              fontSize={font(FONT.small)}
              fontWeight="bold"
              fill={rdsStepIndex === 2 ? CHEMISTRY_COLORS.enthalpy : colors.accent[800]}
              textAnchor="middle"
            >
              TS2{rdsStepIndex === 2 ? ' (决速步)' : ''}
            </text>
            <line
              x1={xTs2}
              y1={yInter}
              x2={xTs2}
              y2={yCatPeak2}
              stroke={rdsStepIndex === 2 ? CHEMISTRY_COLORS.enthalpy : CHEMISTRY_COLORS.equilibrium}
              strokeWidth={1.5}
              strokeDasharray="3 3"
            />
            <text
              x={xTs2 - 6}
              y={(yInter + yCatPeak2) / 2 + 4}
              fontSize={font(FONT.small)}
              fontWeight="bold"
              fill={rdsStepIndex === 2 ? CHEMISTRY_COLORS.enthalpy : colors.accent[700]}
              textAnchor="end"
            >
              Eₐ₂={eaForwardCatStep2}
            </text>
          </g>

          <text
            x={xInter}
            y={yBottomLabel}
            fontSize={font(12.5)}
            fontWeight="bold"
            fill={colors.success[700]}
            textAnchor="middle"
            opacity={litFinalSum ? 1 : 0.25}
          >
            ΔH₁ + ΔH₂ = {formatDeltaH(step1DeltaH, 0)} + ({formatDeltaH(step2DeltaH, 0)}) = {formatDeltaH(deltaH, 0)}
          </text>
        </g>
      )}

      {/* 反应物 / 生成物平台文字 */}
      <text
        x={x0}
        y={yReact - 10}
        fontSize={font(FONT.small)}
        fontWeight="bold"
        fill={colors.primary[700]}
      >
        反应物 ({reactantEnergy})
      </text>
      <text
        x={xEnd}
        y={yProd + 18}
        fontSize={font(FONT.small)}
        fontWeight="bold"
        fill={colors.success[700]}
        textAnchor="end"
      >
        生成物 ({productEnergy})
      </text>

      {/* 动态粒子（无浮动长文本，避免遮挡曲线标注） */}
      <circle
        cx={ux}
        cy={uy}
        r={7}
        fill={CHART_COLORS.primary}
        stroke={CANVAS_COLORS.white}
        strokeWidth={2}
      />
      {hasCatalyst === 1 && (
        <circle
          cx={cx}
          cy={cy}
          r={7}
          fill={CHEMISTRY_COLORS.equilibrium}
          stroke={CANVAS_COLORS.white}
          strokeWidth={2}
        />
      )}
    </g>
  )
}

export const EnergyProfileView: React.FC<EnergyProfileViewProps> = ({
  chemistry,
  hasCatalyst,
  progress,
}) => {
  const { energyProfile } = chemistry
  const maxE = Math.max(energyProfile.uncatalyzedPeak, energyProfile.catHighestPeak) + 30
  const minE = Math.min(energyProfile.reactantEnergy, energyProfile.productEnergy) - 35

  return (
    <div className="w-full h-full flex flex-col">
      {/* 顶部图例条（替代易遮挡的粒子浮动标签） */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 shrink-0 text-xs">
        <span className="font-semibold text-slate-700">
          {energyProfile.title}（{energyProfile.equation}）
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-slate-700">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: CHART_COLORS.primary }}
            />
            无催化路径
          </span>
          {hasCatalyst === 1 && (
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: CHEMISTRY_COLORS.equilibrium }}
              />
              催化双峰路径（决速步：第 {energyProfile.rdsStepIndex} 步）
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-[380px]">
        <BaseChart
          xDomain={[0, 1]}
          yDomain={[minE, maxE]}
          xLabel="反应坐标"
          yLabel="能量 E / (kJ·mol⁻¹)"
          title={`ΔH = ${formatDeltaH(energyProfile.deltaH, 0)} kJ/mol`}
          showGrid={true}
        >
          <EnergyProfileChartContent
            chemistry={chemistry}
            hasCatalyst={hasCatalyst}
            progress={progress}
          />
        </BaseChart>
      </div>
    </div>
  )
}
