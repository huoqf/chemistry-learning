import React from 'react'
import { VectorArrow } from '@/components/Chemistry'
import { CANVAS_COLORS, CHART_COLORS, CHEMISTRY_COLORS, colors, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { FontScaler } from '@/theme'
import { formatDeltaH, type UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'

interface HessOverlaySceneProps {
  chemistry: UseHessLawChemistryReturn
  progress: number
  font: FontScaler
  sceneScale: SceneScale
}

const SUB_INDEX = ['₁', '₂', '₃']

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

function splitLabelLines(label: string): [string, string?] {
  if (label.length <= 14) return [label]
  const plusIdx = label.indexOf(' + ')
  if (plusIdx > 0 && plusIdx < label.length - 3) {
    return [label.slice(0, plusIdx + 2).trim(), label.slice(plusIdx + 3).trim()]
  }
  return [label]
}

export const HessOverlayScene: React.FC<HessOverlaySceneProps> = ({
  chemistry,
  progress,
  font,
  sceneScale,
}) => {
  const { currentHessGroup, hessCalculated } = chemistry
  const steps = hessCalculated.stepsInfo
  const isThreeEq = steps.length >= 3

  const cardGap = isThreeEq ? 10 : 16
  const cardHeight = isThreeEq ? 104 : 144
  const listStartY = 82

  // 三段教学演播节奏（6s）：
  // 0.00~0.34: 原方程式展示 → 乘倍/反向展开
  // 0.34~0.66: 中间物种逐一划去消元
  // 0.66~1.00: 净反应合拢并揭示结果
  const stage1P = clamp01(progress / 0.34)
  const elimP = clamp01((progress - 0.34) / 0.32)
  const mergeP = clamp01((progress - 0.66) / 0.28)
  const showTransformed = progress >= 0.14
  const showElimination = progress >= 0.36
  const showMergeResult = progress >= 0.72

  const { cycleSteps } = currentHessGroup

  // 计算三态相对焓值，按高程降序排入 Top(0) / Middle(1) / Bottom(2)
  const hStart = 0
  const hMid = cycleSteps.pathSteps[0]?.deltaH ?? 0
  const hEnd = cycleSteps.directDeltaH
  const cycleStates = [
    { key: 'start' as const, tag: '始态', label: cycleSteps.startLabel, enthalpy: hStart },
    { key: 'mid' as const, tag: '中间态', label: cycleSteps.intermediateLabel, enthalpy: hMid },
    { key: 'end' as const, tag: '终态', label: cycleSteps.endLabel, enthalpy: hEnd },
  ].sort((a, b) => b.enthalpy - a.enthalpy)

  const slotIndexByKey: Record<'start' | 'mid' | 'end', number> = {
    start: cycleStates.findIndex((s) => s.key === 'start'),
    mid: cycleStates.findIndex((s) => s.key === 'mid'),
    end: cycleStates.findIndex((s) => s.key === 'end'),
  }

  const slotBounds = [
    { top: 48, bottom: 98, x: 12, width: 202 },
    { top: 222, bottom: 278, x: 76, width: 138 },
    { top: 400, bottom: 450, x: 12, width: 202 },
  ]

  // 三条能量循环箭头按顺序从 0 生长闭合
  const directGrow = clamp01((progress - 0.12) / 0.3)
  const step1Grow = clamp01((progress - 0.42) / 0.28)
  const step2Grow = clamp01((progress - 0.7) / 0.28)

  const transitions = [
    {
      id: 'direct',
      title: '直接',
      from: 'start' as const,
      to: 'end' as const,
      deltaH: cycleSteps.directDeltaH,
      color: CHART_COLORS.primary,
      textColor: CHART_COLORS.primary,
      grow: directGrow,
    },
    {
      id: 'step1',
      title: '分步1',
      from: 'start' as const,
      to: 'mid' as const,
      deltaH: cycleSteps.pathSteps[0]?.deltaH ?? 0,
      color: CHEMISTRY_COLORS.equilibrium,
      textColor: colors.accent[800],
      grow: step1Grow,
    },
    {
      id: 'step2',
      title: '分步2',
      from: 'mid' as const,
      to: 'end' as const,
      deltaH: cycleSteps.pathSteps[1]?.deltaH ?? 0,
      color: CHEMISTRY_COLORS.rateForward,
      textColor: colors.success[800],
      grow: step2Grow,
    },
  ]

  return (
    <g transform="translate(20, 20)">
      {/* 外框主底板 */}
      <rect
        x={0}
        y={0}
        width={800}
        height={610}
        rx={16}
        fill={CANVAS_COLORS.white}
        stroke={colors.neutral[200]}
        strokeWidth={2}
      />

      {/* 标题与目标反应 */}
      <text x={20} y={36} fontSize={font(17)} fontWeight="bold" fill={CANVAS_COLORS.labelText}>
        盖斯定律方程式线性叠加与能量循环
      </text>
      <text x={20} y={62} fontSize={font(13)} fontWeight="bold" fill={colors.primary[700]}>
        目标反应：{currentHessGroup.targetFormula}　ΔH总 = {formatDeltaH(currentHessGroup.targetDeltaH)} kJ/mol
      </text>

      {/* 左区：分步热化学方程式叠加区 */}
      <g>
        {steps.map((step, idx) => {
          const y = listStartY + idx * (cardHeight + cardGap)
          const sub = SUB_INDEX[idx] ?? String(idx + 1)
          const kLabel = step.k > 0 ? `+${step.k}` : `${step.k}`
          const isZero = step.k === 0
          const badgeBg =
            step.k > 0
              ? colors.primary[600]
              : step.k < 0
                ? CHEMISTRY_COLORS.enthalpy
                : colors.neutral[400]
          const stepHText = `${formatDeltaH(step.stepH)} kJ/mol`
          const stepHColor =
            step.stepH < 0
              ? CHEMISTRY_COLORS.rateForward
              : step.stepH > 0
                ? CHEMISTRY_COLORS.enthalpy
                : CANVAS_COLORS.textMuted

          const hasEliminatedInStep =
            showElimination &&
            !isZero &&
            hessCalculated.eliminatedIntermediates.some((sp) =>
              step.expandedEquationText.includes(sp),
            )

          const elimLineEnd = 14 + 476 * elimP

          return (
            <g key={step.equation.id} transform={`translate(20, ${y})`} opacity={isZero ? 0.55 : 1}>
              <rect
                x={0}
                y={0}
                width={520}
                height={cardHeight}
                rx={12}
                fill={isZero ? colors.neutral[100] : CANVAS_COLORS.objectFillNeutral}
                stroke={isZero ? colors.neutral[300] : colors.neutral[200]}
                strokeWidth={1.5}
              />

              {/* 第 1 行：系数徽章 + 原 ΔH + 右侧叠加贡献胶囊 */}
              <rect x={12} y={10} width={74} height={26} rx={6} fill={badgeBg} />
              <text
                x={49}
                y={28}
                fontSize={font(12.5)}
                fontWeight="bold"
                fill={CANVAS_COLORS.white}
                textAnchor="middle"
              >
                k{sub} = {kLabel}
              </text>

              <text x={96} y={28} fontSize={font(12.5)} fill={CANVAS_COLORS.textMuted}>
                ΔH{sub} = {formatDeltaH(step.equation.deltaH)} kJ/mol
                {step.k < 0 ? '（反向 ⇄）' : ''}
              </text>

              <rect
                x={340}
                y={10}
                width={168}
                height={26}
                rx={6}
                fill={CANVAS_COLORS.white}
                stroke={colors.neutral[200]}
                opacity={showTransformed ? Math.max(0.25, stage1P) : 0.25}
              />
              <text
                x={424}
                y={28}
                fontSize={font(12.5)}
                fontWeight="bold"
                fill={stepHColor}
                textAnchor="middle"
                opacity={showTransformed ? Math.max(0.25, stage1P) : 0.25}
              >
                {showTransformed ? `k${sub}·ΔH${sub} = ${stepHText}` : `k${sub}·ΔH${sub} = ?`}
              </text>

              {/* 第 2 行：原方程式 */}
              <text
                x={14}
                y={isThreeEq ? 56 : 68}
                fontSize={font(13)}
                fontWeight="bold"
                fill={CANVAS_COLORS.labelText}
              >
                原式：{step.equation.label}
              </text>

              {/* 第 3 行：展开化简后的变换式（随 Stage 1 展开） */}
              <text
                x={14}
                y={isThreeEq ? 84 : 106}
                fontSize={font(13)}
                fontWeight="bold"
                fill={
                  isZero
                    ? CANVAS_COLORS.textMuted
                    : step.k < 0
                      ? CHEMISTRY_COLORS.enthalpy
                      : colors.primary[800]
                }
                opacity={showTransformed ? Math.max(0.2, stage1P) : 0.2}
              >
                {showTransformed
                  ? `变换：${step.expandedEquationText}`
                  : '变换：等待系数展开...'}
              </text>

              {/* 中间体消去动态高亮斜线（Stage 2 生长） */}
              {hasEliminatedInStep && (
                <line
                  x1={14}
                  y1={isThreeEq ? 92 : 116}
                  x2={elimLineEnd}
                  y2={isThreeEq ? 92 : 116}
                  stroke={CHEMISTRY_COLORS.equilibrium}
                  strokeWidth={2.5}
                  strokeDasharray="6 3"
                />
              )}
            </g>
          )
        })}
      </g>

      {/* 底部净反应与累加总结果卡片（Stage 3 合拢揭示） */}
      <g transform="translate(20, 424)">
        <rect
          x={0}
          y={0}
          width={520}
          height={166}
          rx={14}
          fill={
            !showMergeResult
              ? CANVAS_COLORS.objectFillNeutral
              : hessCalculated.isMatchTarget
                ? withAlpha(CHEMISTRY_COLORS.rateForward, 0.08)
                : withAlpha(CHEMISTRY_COLORS.enthalpy, 0.06)
          }
          stroke={
            !showMergeResult
              ? colors.neutral[300]
              : hessCalculated.isMatchTarget
                ? CHEMISTRY_COLORS.rateForward
                : CHEMISTRY_COLORS.enthalpy
          }
          strokeWidth={2}
        />

        <text
          x={16}
          y={30}
          fontSize={font(13.5)}
          fontWeight="bold"
          fill={
            !showMergeResult
              ? CANVAS_COLORS.labelText
              : hessCalculated.isMatchTarget
                ? colors.success[800]
                : colors.danger[800]
          }
        >
          实时叠加净反应与代数和 ∑(kᵢ·ΔHᵢ)
        </text>

        <rect
          x={364}
          y={12}
          width={142}
          height={30}
          rx={8}
          fill={
            !showMergeResult
              ? colors.neutral[100]
              : hessCalculated.isMatchTarget
                ? colors.success[100]
                : colors.danger[100]
          }
        />
        <text
          x={435}
          y={32}
          fontSize={font(12.5)}
          fontWeight="bold"
          textAnchor="middle"
          fill={
            !showMergeResult
              ? CANVAS_COLORS.textMuted
              : hessCalculated.isMatchTarget
                ? colors.success[800]
                : colors.danger[800]
          }
        >
          {!showMergeResult
            ? '正在逐步合并'
            : hessCalculated.isMatchTarget
              ? '已对齐目标反应'
              : '未对齐目标反应'}
        </text>

        <text
          x={16}
          y={68}
          fontSize={font(13.5)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
          opacity={showMergeResult ? Math.max(0.3, mergeP) : 0.45}
        >
          {showMergeResult
            ? `净反应：${hessCalculated.netEquationText}`
            : '净反应：正在配对消去中间物种...'}
        </text>

        <text
          x={16}
          y={108}
          fontSize={font(19)}
          fontWeight="bold"
          fill={
            !showMergeResult
              ? CANVAS_COLORS.textMuted
              : hessCalculated.isMatchTarget
                ? colors.success[700]
                : colors.danger[700]
          }
        >
          {showMergeResult
            ? `ΔH叠加 = ${formatDeltaH(hessCalculated.totalDeltaH)} kJ/mol`
            : 'ΔH叠加 = 待合算...'}
        </text>

        <text x={16} y={142} fontSize={font(12.5)} fill={CANVAS_COLORS.labelTextLight}>
          {showElimination && hessCalculated.eliminatedIntermediates.length > 0
            ? `已消去中间物种：${hessCalculated.eliminatedIntermediates.join('、')}`
            : '调节系数使中间物种在左右两侧完全抵消'}
        </text>
      </g>

      {/* 右区：盖斯能量循环阶梯图（箭头随时间轴逐段生长闭合） */}
      <g transform="translate(554, 82)">
        <rect
          x={0}
          y={0}
          width={226}
          height={508}
          rx={12}
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={colors.neutral[200]}
          strokeWidth={1.5}
        />
        <text
          x={113}
          y={28}
          fontSize={font(14)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelText}
          textAnchor="middle"
        >
          盖斯能量循环阶梯
        </text>

        {/* 三个高程状态平台 */}
        {cycleStates.map((st, slotIdx) => {
          const box = slotBounds[slotIdx]
          const isMid = st.key === 'mid'
          const accentColor =
            st.key === 'start'
              ? colors.primary[500]
              : st.key === 'mid'
                ? CHEMISTRY_COLORS.equilibrium
                : CHEMISTRY_COLORS.rateForward
          const tagColor =
            st.key === 'start'
              ? colors.primary[800]
              : st.key === 'mid'
                ? colors.accent[800]
                : colors.success[800]
          const lines = isMid ? splitLabelLines(st.label) : [st.label]
          const centerX = box.x + box.width / 2

          return (
            <g key={st.key} opacity={isMid && step1Grow < 0.2 ? 0.35 : 1}>
              <rect
                x={box.x}
                y={box.top}
                width={box.width}
                height={box.bottom - box.top}
                rx={8}
                fill={withAlpha(accentColor, 0.12)}
                stroke={accentColor}
                strokeWidth={1.5}
              />
              <text
                x={centerX}
                y={box.top + 17}
                fontSize={font(12.5)}
                fontWeight="bold"
                fill={tagColor}
                textAnchor="middle"
              >
                {st.tag}
              </text>
              <text
                x={centerX}
                y={box.top + 35}
                fontSize={font(12.5)}
                fill={CANVAS_COLORS.labelText}
                textAnchor="middle"
              >
                {lines[0]}
              </text>
              {lines[1] && (
                <text
                  x={centerX}
                  y={box.top + 50}
                  fontSize={font(12.5)}
                  fill={CANVAS_COLORS.labelText}
                  textAnchor="middle"
                >
                  {lines[1]}
                </text>
              )}
            </g>
          )
        })}

        {/* 三条能量转换矢量箭头：随时间轴从长度 0 生长 */}
        {transitions.map((tr) => {
          const fromSlot = slotIndexByKey[tr.from]
          const toSlot = slotIndexByKey[tr.to]
          if (fromSlot < 0 || toSlot < 0 || tr.grow <= 0.02) return null

          const isLongSpan = Math.abs(fromSlot - toSlot) === 2
          const arrowX = isLongSpan ? 22 : 128
          const labelX = isLongSpan ? 32 : 138

          const yOrigin =
            fromSlot < toSlot ? slotBounds[fromSlot].bottom + 6 : slotBounds[fromSlot].top - 6
          const yTarget =
            fromSlot < toSlot ? slotBounds[toSlot].top - 6 : slotBounds[toSlot].bottom + 6
          const fullLen = Math.max(24, Math.abs(yTarget - yOrigin))
          const pixelLen = Math.max(12, fullLen * tr.grow)
          const dirY = yTarget < yOrigin ? 1 : -1
          const midY = (yOrigin + yTarget) / 2

          return (
            <g key={tr.id}>
              <VectorArrow
                originDesign={{ x: arrowX, y: yOrigin }}
                vector={{ x: 0, y: dirY }}
                type="heatFlow"
                sceneScale={sceneScale}
                pixelLength={pixelLen}
                color={tr.color}
                font={font}
              />
              {tr.grow >= 0.45 && (
                <>
                  <text
                    x={labelX}
                    y={midY - 6}
                    fontSize={font(12.5)}
                    fontWeight="bold"
                    fill={tr.textColor}
                    textAnchor="start"
                  >
                    {tr.title}
                  </text>
                  <text
                    x={labelX}
                    y={midY + 12}
                    fontSize={font(12.5)}
                    fontWeight="bold"
                    fill={tr.textColor}
                    textAnchor="start"
                  >
                    {formatDeltaH(tr.deltaH)}
                  </text>
                </>
              )}
            </g>
          )
        })}

        <text
          x={113}
          y={484}
          fontSize={font(12.5)}
          fontWeight="bold"
          fill={CANVAS_COLORS.labelTextLight}
          textAnchor="middle"
        >
          始末相同 · 途径无关
        </text>
      </g>
    </g>
  )
}
