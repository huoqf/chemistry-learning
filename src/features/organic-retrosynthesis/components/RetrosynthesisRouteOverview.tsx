import React from 'react'
import { CANVAS_COLORS, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import type { RetrosynthesisModelData } from '../types'

interface RetrosynthesisRouteOverviewProps {
  currentModel: RetrosynthesisModelData
  currentStepIndex: number
  isRetroStep: boolean
  quizMaskMode: boolean
  revealedIndices: number[]
  width: number
  font: FontScaler
  onJumpToStep: (idx: number) => void
  onToggleRevealIndex: (idx: number) => void
  onRevealAllMask: () => void
}

/** 路线总览单节点（支持遮罩自测点击揭晓） */
function RouteNodeCard({
  cx,
  cy,
  w,
  h,
  label,
  formula,
  isActive,
  isTarget,
  isProtected,
  isRetroOrigin,
  masked,
  compact,
  font,
  onClick,
}: {
  cx: number
  cy: number
  w: number
  h: number
  label: string
  formula: string
  isActive: boolean
  isTarget?: boolean
  isProtected?: boolean
  isRetroOrigin?: boolean
  masked: boolean
  compact?: boolean
  font: FontScaler
  onClick: () => void
}) {
  const borderColor = isRetroOrigin
    ? CANVAS_COLORS.alertRed
    : isActive
    ? CHEMISTRY_COLORS.functionalGroup
    : isTarget
    ? CHEMISTRY_COLORS.functionalGroup
    : isProtected
    ? CHEMISTRY_COLORS.amount
    : masked
    ? CHEMISTRY_COLORS.equilibrium
    : CANVAS_COLORS.axis

  const bgColor = masked
    ? withAlpha(CHEMISTRY_COLORS.equilibrium, 0.1)
    : isRetroOrigin
    ? withAlpha(CANVAS_COLORS.alertRed, 0.08)
    : isActive
    ? withAlpha(CHEMISTRY_COLORS.functionalGroup, 0.1)
    : isTarget
    ? CANVAS_COLORS.objectFill
    : isProtected
    ? withAlpha(CHEMISTRY_COLORS.amount, 0.08)
    : CANVAS_COLORS.white

  const formulaFontSize = formula.length > 12 ? 11 : compact ? 11.2 : 11.5

  return (
    <g transform={`translate(${cx}, ${cy})`} style={{ cursor: 'pointer' }} onClick={onClick}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={10}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={isActive || isRetroOrigin ? 2.2 : 1.3}
        strokeDasharray={masked ? '4 2.5' : undefined}
      />
      {isRetroOrigin && (
        <text
          x={0}
          y={-h / 2 - 10}
          textAnchor="middle"
          fill={CANVAS_COLORS.alertRed}
          fontSize={font(11)}
          fontWeight="bold"
        >
          逆推起点
        </text>
      )}
      {!isRetroOrigin && isProtected && !masked && (
        <text
          x={0}
          y={-h / 2 - 10}
          textAnchor="middle"
          fill={CHEMISTRY_COLORS.amount}
          fontSize={font(11)}
          fontWeight="bold"
        >
          保护态
        </text>
      )}
      <text
        x={0}
        y={masked ? 0 : -10}
        textAnchor="middle"
        dominantBaseline="central"
        fill={masked ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.labelText}
        fontSize={font(masked ? 12 : compact ? 12.5 : 13)}
        fontWeight="bold"
      >
        {masked ? '? 点击核对' : label}
      </text>
      {!masked && (
        <text
          x={0}
          y={13}
          textAnchor="middle"
          dominantBaseline="central"
          fill={CANVAS_COLORS.labelTextLight}
          fontSize={font(formulaFontSize)}
        >
          {formula}
        </text>
      )}
    </g>
  )
}

/** 路线小箭头 + 可选遮罩条件 */
function SmallChainArrow({
  x1,
  y1,
  x2,
  y2,
  above,
  below,
  masked,
  compact,
  font,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  above?: string
  below?: string
  masked?: boolean
  compact?: boolean
  font: FontScaler
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const len = 7.5
  const p1x = x2 - len * Math.cos(angle - 0.5)
  const p1y = y2 - len * Math.sin(angle - 0.5)
  const p2x = x2 - len * Math.cos(angle + 0.5)
  const p2y = y2 - len * Math.sin(angle + 0.5)
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2

  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.6} />
      <polygon points={`${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}`} fill={CANVAS_COLORS.strokeDark} />
      {!masked && above && (
        <text x={mx} y={my - 11} textAnchor="middle" fill={CANVAS_COLORS.labelText} fontSize={font(compact ? 11 : 11.5)} fontWeight="bold">
          {above}
        </text>
      )}
      {!masked && below && (
        <text x={mx} y={my + 16} textAnchor="middle" fill={CANVAS_COLORS.labelTextLight} fontSize={font(11)}>
          {below}
        </text>
      )}
      {masked && (above || below) && (
        <text x={mx} y={my - 10} textAnchor="middle" fill={CHEMISTRY_COLORS.equilibrium} fontSize={font(11)} fontWeight="bold">
          条件?
        </text>
      )}
    </g>
  )
}

/**
 * RetrosynthesisRouteOverview — 全路线总览区（双支线汇合树状图 / 宽松线性链 + 遮罩默写自测）
 */
export const RetrosynthesisRouteOverview: React.FC<RetrosynthesisRouteOverviewProps> = ({
  currentModel,
  currentStepIndex,
  isRetroStep,
  quizMaskMode,
  revealedIndices,
  width: W,
  font,
  onJumpToStep,
  onToggleRevealIndex,
  onRevealAllMask,
}) => {
  const chain = currentModel.routeChain
  const chainCount = chain.length
  const chainStartX = 42
  const chainEndX = W - 42
  const chainStepW = chainCount > 1 ? (chainEndX - chainStartX) / chainCount : 160
  const nodeW = chainCount <= 3 ? 172 : 140
  const nodeH = 66
  const chainY = 524

  const isMasked = (idx: number) =>
    quizMaskMode && idx > 0 && idx < chainCount - 1 && !revealedIndices.includes(idx)

  return (
    <g>
      <rect
        x={22}
        y={392}
        width={W - 44}
        height={242}
        rx={18}
        fill={withAlpha(CANVAS_COLORS.white, 0.92)}
        stroke={CANVAS_COLORS.grid}
        strokeWidth={1.5}
      />
      <text
        x={48}
        y={422}
        fill={CANVAS_COLORS.labelText}
        fontSize={font(14)}
        fontWeight="bold"
      >
        {quizMaskMode ? '路线遮罩默写（点击节点逐项核对）' : '全路线总览（点击节点切换步骤）'}
      </text>

      {quizMaskMode && (
        <g style={{ cursor: 'pointer' }} onClick={onRevealAllMask}>
          <rect
            x={W - 138}
            y={404}
            width={90}
            height={26}
            rx={13}
            fill={CANVAS_COLORS.objectFill}
            stroke={CHEMISTRY_COLORS.functionalGroup}
            strokeWidth={1.2}
          />
          <text
            x={W - 93}
            y={417}
            textAnchor="middle"
            dominantBaseline="central"
            fill={CHEMISTRY_COLORS.functionalGroup}
            fontSize={font(12)}
            fontWeight="bold"
          >
            全部揭晓
          </text>
        </g>
      )}

      {currentModel.convergentTree && chain.length >= 7 ? (
        <g>
          {/* 0: 乙烯 */}
          <RouteNodeCard
            cx={72}
            cy={530}
            w={72}
            h={56}
            label={chain[0].label}
            formula={chain[0].formula}
            isActive={currentStepIndex === chain[0].stepIndex}
            masked={false}
            compact
            font={font}
            onClick={() => onJumpToStep(chain[0].stepIndex)}
          />

          {/* 上支 0 -> 1: 乙醇 */}
          <SmallChainArrow
            x1={108}
            y1={514}
            x2={351}
            y2={468}
            above={chain[1].reagentAbove}
            below={chain[1].reagentBelow}
            masked={isMasked(1)}
            compact
            font={font}
          />
          <RouteNodeCard
            cx={408}
            cy={468}
            w={114}
            h={52}
            label={chain[1].label}
            formula={chain[1].formula}
            isActive={currentStepIndex === chain[1].stepIndex}
            masked={isMasked(1)}
            compact
            font={font}
            onClick={() => (quizMaskMode ? onToggleRevealIndex(1) : onJumpToStep(chain[1].stepIndex))}
          />
          <SmallChainArrow
            x1={465}
            y1={468}
            x2={691}
            y2={510}
            above={chain[6].reagentAbove}
            below={chain[6].reagentBelow}
            masked={isMasked(5)}
            compact
            font={font}
          />

          {/* 下支 0 -> 2: 1,2-二溴乙烷 */}
          <SmallChainArrow
            x1={108}
            y1={546}
            x2={142}
            y2={578}
            above={chain[2].reagentAbove}
            masked={isMasked(2)}
            compact
            font={font}
          />
          <RouteNodeCard
            cx={192}
            cy={584}
            w={100}
            h={54}
            label={chain[2].label}
            formula={chain[2].formula}
            isActive={currentStepIndex === chain[2].stepIndex}
            masked={isMasked(2)}
            compact
            font={font}
            onClick={() => (quizMaskMode ? onToggleRevealIndex(2) : onJumpToStep(chain[2].stepIndex))}
          />

          {/* 下支 2 -> 3: 乙二醇 */}
          <SmallChainArrow
            x1={242}
            y1={584}
            x2={290}
            y2={584}
            above={chain[3].reagentAbove}
            below={chain[3].reagentBelow}
            masked={isMasked(3)}
            compact
            font={font}
          />
          <RouteNodeCard
            cx={335}
            cy={584}
            w={90}
            h={54}
            label={chain[3].label}
            formula={chain[3].formula}
            isActive={currentStepIndex === chain[3].stepIndex}
            masked={isMasked(3)}
            compact
            font={font}
            onClick={() => (quizMaskMode ? onToggleRevealIndex(3) : onJumpToStep(chain[3].stepIndex))}
          />

          {/* 下支 3 -> 4: 乙二醛 */}
          <SmallChainArrow
            x1={380}
            y1={584}
            x2={426}
            y2={584}
            above={chain[4].reagentAbove}
            below={chain[4].reagentBelow}
            masked={isMasked(4)}
            compact
            font={font}
          />
          <RouteNodeCard
            cx={468}
            cy={584}
            w={84}
            h={54}
            label={chain[4].label}
            formula={chain[4].formula}
            isActive={currentStepIndex === chain[4].stepIndex}
            masked={isMasked(4)}
            compact
            font={font}
            onClick={() => (quizMaskMode ? onToggleRevealIndex(4) : onJumpToStep(chain[4].stepIndex))}
          />

          {/* 下支 4 -> 5: 乙二酸 */}
          <SmallChainArrow
            x1={510}
            y1={584}
            x2={556}
            y2={584}
            above={chain[5].reagentAbove}
            below={chain[5].reagentBelow}
            masked={isMasked(5)}
            compact
            font={font}
          />
          <RouteNodeCard
            cx={602}
            cy={584}
            w={92}
            h={54}
            label={chain[5].label}
            formula={chain[5].formula}
            isActive={currentStepIndex === chain[5].stepIndex}
            masked={isMasked(5)}
            compact
            font={font}
            onClick={() => (quizMaskMode ? onToggleRevealIndex(5) : onJumpToStep(chain[5].stepIndex))}
          />

          {/* 5 -> 6: 乙二酸二乙酯 */}
          <SmallChainArrow x1={648} y1={576} x2={691} y2={542} masked={false} compact font={font} />
          <RouteNodeCard
            cx={748}
            cy={526}
            w={114}
            h={58}
            label={chain[6].label}
            formula={chain[6].formula}
            isActive={currentStepIndex === chain[6].stepIndex}
            isTarget
            isRetroOrigin={isRetroStep}
            masked={false}
            compact
            font={font}
            onClick={() => onJumpToStep(isRetroStep ? 0 : chain[6].stepIndex)}
          />
        </g>
      ) : (
        chain.map((node, idx) => {
          const cx = chainStartX + idx * chainStepW + chainStepW / 2
          const masked = isMasked(idx)
          const isRetroOrigin = isRetroStep && Boolean(node.isTarget)

          return (
            <g key={`chain-${idx}`}>
              {idx > 0 && (() => {
                const prevCx = chainStartX + (idx - 1) * chainStepW + chainStepW / 2
                return (
                  <SmallChainArrow
                    x1={prevCx + nodeW / 2 + 6}
                    y1={chainY}
                    x2={cx - nodeW / 2 - 6}
                    y2={chainY}
                    above={node.reagentAbove}
                    below={node.reagentBelow}
                    masked={masked}
                    font={font}
                  />
                )
              })()}
              <RouteNodeCard
                cx={cx}
                cy={chainY}
                w={nodeW}
                h={nodeH}
                label={node.label}
                formula={node.formula}
                isActive={node.stepIndex === currentStepIndex}
                isTarget={node.isTarget}
                isProtected={node.isProtected}
                isRetroOrigin={isRetroOrigin}
                masked={masked}
                font={font}
                onClick={() =>
                  quizMaskMode && idx > 0 && idx < chainCount - 1
                    ? onToggleRevealIndex(idx)
                    : onJumpToStep(node.stepIndex)
                }
              />
            </g>
          )
        })
      )}
    </g>
  )
}
