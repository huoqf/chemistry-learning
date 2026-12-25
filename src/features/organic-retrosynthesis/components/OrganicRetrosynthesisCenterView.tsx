import React from 'react'
import { AlertTriangle, BookOpen, ShieldCheck, X } from 'lucide-react'
import { useAnimationViewport } from '@/hooks'
import { AnimationSvgCanvas } from '@/components/Layout'
import {
  CANVAS_COLORS,
  CANVAS_PRESETS,
  CHEMISTRY_COLORS,
  withAlpha,
} from '@/theme'
import type {
  BenzeneDirectingRuleItem,
  ProtectionCheatItem,
  ReactionVisualSpecies,
  RetrosynthesisModelData,
  RetrosynthesisStep,
  StepPhase,
} from '../types'
import { STEP_PHASE_LABEL } from '../types'
import { OrganicStructureSvg } from './OrganicStructureSvg'
import { RetrosynthesisRouteOverview } from './RetrosynthesisRouteOverview'

/**
 * 估算 SVG 文本像素宽度（中文 1.02em，ASCII/上下标 0.62em），用于胶囊与居中计算
 */
function estimateTextWidth(text: string, fontPx: number): number {
  let units = 0
  for (const ch of text) {
    if (/[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(ch)) {
      units += 1.02
    } else if (/[₀-₉⁺⁻²³¹⁰⁴-⁹]/.test(ch)) {
      units += 0.45
    } else if (/[WwMm]/.test(ch)) {
      units += 0.85
    } else if (/[il1.,:\-()\s]/.test(ch)) {
      units += 0.36
    } else {
      units += 0.62
    }
  }
  return Math.max(24, units * fontPx)
}

interface OrganicRetrosynthesisCenterViewProps {
  currentModel: RetrosynthesisModelData
  currentStep: RetrosynthesisStep
  currentStepIndex: number
  stepProgress: number
  tick: number
  onJumpToStep: (idx: number) => void
  showCrashContrast: boolean
  onToggleCrashContrast: () => void
  showCheatSheet: boolean
  onToggleCheatSheet: () => void
  quizMaskMode: boolean
  revealedIndices: number[]
  onToggleRevealIndex: (idx: number) => void
  onRevealAllMask: () => void
  cheatSheet: ProtectionCheatItem[]
  benzeneDirectingRules: BenzeneDirectingRuleItem[]
}

const PHASE_COLOR_MAP: Record<StepPhase, string> = {
  'retro-cut': CANVAS_COLORS.alertRed,
  protect: CHEMISTRY_COLORS.amount,
  transform: CHEMISTRY_COLORS.functionalGroup,
  deprotect: CHEMISTRY_COLORS.equilibrium,
  assemble: CHEMISTRY_COLORS.functionalGroup,
}

/** 渲染反应箭头（纯几何三角形箭头 + 三段式流动粒子） */
function ReactionArrow({
  x1,
  x2,
  y,
  arrowType,
  topText,
  bottomText,
  font,
  progress,
}: {
  x1: number
  x2: number
  y: number
  arrowType: 'retro' | 'forward' | 'reversible'
  topText: string
  bottomText: string
  font: (n: number) => number
  progress: number
}) {
  const midX = (x1 + x2) / 2
  const strokeColor =
    arrowType === 'retro' ? CANVAS_COLORS.alertRed : CANVAS_COLORS.strokeDark
  const travel = Math.min(1, Math.max(0, (progress - 0.15) / 0.65))
  const pulseX = x1 + (x2 - x1) * travel
  const revPulseX = x2 - (x2 - x1) * travel

  return (
    <g>
      {arrowType === 'retro' ? (
        <g>
          <line x1={x1} y1={y - 3.5} x2={x2 - 9} y2={y - 3.5} stroke={strokeColor} strokeWidth={2} />
          <line x1={x1} y1={y + 3.5} x2={x2 - 9} y2={y + 3.5} stroke={strokeColor} strokeWidth={2} />
          <polygon
            points={`${x2},${y} ${x2 - 12},${y - 7.5} ${x2 - 12},${y + 7.5}`}
            fill={strokeColor}
          />
          <circle cx={pulseX} cy={y} r={4.5} fill={withAlpha(CANVAS_COLORS.alertRed, 0.35)} stroke={CANVAS_COLORS.alertRed} strokeWidth={1.3} />
        </g>
      ) : arrowType === 'reversible' ? (
        <g>
          <line x1={x1} y1={y - 4} x2={x2 - 5} y2={y - 4} stroke={strokeColor} strokeWidth={1.9} />
          <polygon points={`${x2},${y - 4} ${x2 - 9},${y - 9} ${x2 - 9},${y - 4}`} fill={strokeColor} />
          <line x1={x1 + 5} y1={y + 4} x2={x2} y2={y + 4} stroke={strokeColor} strokeWidth={1.9} />
          <polygon points={`${x1},${y + 4} ${x1 + 9},${y + 9} ${x1 + 9},${y + 4}`} fill={strokeColor} />
          <circle cx={pulseX} cy={y - 4} r={3.2} fill={CHEMISTRY_COLORS.functionalGroup} opacity={0.85} />
          <circle cx={revPulseX} cy={y + 4} r={3.2} fill={CHEMISTRY_COLORS.equilibrium} opacity={0.8} />
        </g>
      ) : (
        <g>
          <line x1={x1} y1={y} x2={x2 - 7} y2={y} stroke={strokeColor} strokeWidth={2.4} />
          <polygon
            points={`${x2},${y} ${x2 - 11},${y - 6.5} ${x2 - 11},${y + 6.5}`}
            fill={strokeColor}
          />
          <circle
            cx={pulseX}
            cy={y}
            r={3.8}
            fill={CHEMISTRY_COLORS.functionalGroup}
            opacity={0.9}
          />
        </g>
      )}

      {topText && (
        <text
          x={midX}
          y={y - 18}
          textAnchor="middle"
          fill={arrowType === 'retro' ? CANVAS_COLORS.dangerText : CANVAS_COLORS.labelText}
          fontSize={font(13.5)}
          fontWeight="bold"
        >
          {topText}
        </text>
      )}
      {bottomText && (
        <text
          x={midX}
          y={y + 24}
          textAnchor="middle"
          fill={CANVAS_COLORS.labelTextLight}
          fontSize={font(12.2)}
          fontWeight="medium"
        >
          {bottomText}
        </text>
      )}
    </g>
  )
}

/** 单侧物种卡片组（1 个或 2 个垂直堆叠） */
function SpeciesColumn({
  species,
  cx,
  cy,
  font,
  cleavageProgress,
  shieldOpacity,
  stageHighlight,
  pulse,
}: {
  species: ReactionVisualSpecies[]
  cx: number
  cy: number
  font: (n: number) => number
  cleavageProgress: number
  shieldOpacity: number
  stageHighlight: number
  pulse: number
}) {
  const count = species.length
  const cardW = 266
  const cardH = count === 1 ? 190 : 124
  const gap = 14
  const totalH = count * cardH + (count - 1) * gap

  return (
    <g>
      {species.map((sp, idx) => {
        const y = cy - totalH / 2 + idx * (cardH + gap) + cardH / 2
        const stroke = sp.isTarget
          ? CHEMISTRY_COLORS.functionalGroup
          : sp.isProtected
          ? CHEMISTRY_COLORS.amount
          : stageHighlight > 0.3
          ? CHEMISTRY_COLORS.functionalGroup
          : CANVAS_COLORS.axis
        const fill = sp.isTarget
          ? CANVAS_COLORS.objectFill
          : sp.isProtected
          ? withAlpha(CHEMISTRY_COLORS.amount, 0.08)
          : CANVAS_COLORS.white

        const badgeText = sp.isTarget
          ? '目标产物'
          : sp.isProtected
          ? '保护态'
          : ''
        const badgeW = badgeText ? estimateTextWidth(badgeText, 11.5) + 18 : 0

        return (
          <g key={`${sp.structureKey}-${idx}`} transform={`translate(${cx}, ${y})`}>
            {stageHighlight > 0.05 && (
              <rect
                x={-cardW / 2 - 4}
                y={-cardH / 2 - 4}
                width={cardW + 8}
                height={cardH + 8}
                rx={17}
                fill="none"
                stroke={sp.isProtected ? CHEMISTRY_COLORS.amount : CHEMISTRY_COLORS.functionalGroup}
                strokeWidth={2}
                opacity={stageHighlight * 0.45}
              />
            )}

            <rect
              x={-cardW / 2}
              y={-cardH / 2}
              width={cardW}
              height={cardH}
              rx={14}
              fill={fill}
              stroke={stroke}
              strokeWidth={sp.isTarget || sp.isProtected || stageHighlight > 0.3 ? 2 : 1.3}
            />

            {sp.coeff && (
              <g transform={`translate(${-cardW / 2 + 20}, ${-cardH / 2 + 20})`}>
                <circle r={14} fill={CANVAS_COLORS.objectFillNeutral} stroke={CANVAS_COLORS.axis} strokeWidth={1.3} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={CANVAS_COLORS.labelText}
                  fontSize={font(12.5)}
                  fontWeight="bold"
                >
                  {sp.coeff}×
                </text>
              </g>
            )}

            {badgeText && (
              <g transform={`translate(${cardW / 2 - badgeW / 2 - 12}, ${-cardH / 2})`}>
                <rect
                  x={-badgeW / 2}
                  y={-11}
                  width={badgeW}
                  height={22}
                  rx={11}
                  fill={sp.isProtected ? CHEMISTRY_COLORS.amount : CHEMISTRY_COLORS.functionalGroup}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={CANVAS_COLORS.white}
                  fontSize={font(11.5)}
                  fontWeight="bold"
                >
                  {badgeText}
                </text>
              </g>
            )}

            <g transform={`translate(0, ${count === 1 ? -14 : -14}) scale(${count === 1 ? 1.06 : 0.92})`}>
              <OrganicStructureSvg
                structureKey={sp.structureKey}
                font={font}
                cleavageProgress={cleavageProgress}
                shieldOpacity={sp.isProtected ? shieldOpacity : 0}
                pulse={pulse}
              />
            </g>

            <text
              x={0}
              y={cardH / 2 - 33}
              textAnchor="middle"
              fill={CANVAS_COLORS.labelText}
              fontSize={font(15)}
              fontWeight="bold"
            >
              {sp.label}
            </text>
            <text
              x={0}
              y={cardH / 2 - 13}
              textAnchor="middle"
              fill={CANVAS_COLORS.labelTextLight}
              fontSize={font(12.8)}
              fontWeight="medium"
            >
              {sp.formula}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export const OrganicRetrosynthesisCenterView: React.FC<OrganicRetrosynthesisCenterViewProps> = ({
  currentModel,
  currentStep,
  currentStepIndex,
  stepProgress,
  tick,
  onJumpToStep,
  showCrashContrast,
  onToggleCrashContrast,
  showCheatSheet,
  onToggleCheatSheet,
  quizMaskMode,
  revealedIndices,
  onToggleRevealIndex,
  onRevealAllMask,
  cheatSheet,
  benzeneDirectingRules,
}) => {
  const { containerRef, vp, font } = useAnimationViewport({ preset: CANVAS_PRESETS.full })

  const W = CANVAS_PRESETS.full.width
  const H = CANVAS_PRESETS.full.height

  const visual = currentStep.reactionVisual
  const phaseColor = PHASE_COLOR_MAP[currentStep.stepPhase]
  const phaseBadgeText = STEP_PHASE_LABEL[currentStep.stepPhase]
  const phaseBadgeW = estimateTextWidth(phaseBadgeText, 12.5) + 20
  const titleW = estimateTextWidth(currentStep.title, 13.8)
  const subtitleTotalW = phaseBadgeW + 10 + titleW
  const subtitleStartX = -subtitleTotalW / 2

  const pulse = 0.5 + 0.5 * Math.sin(tick * Math.PI * 2)
  const reactantHighlight = stepProgress < 0.42 ? 1 - Math.abs(stepProgress - 0.18) / 0.28 : 0
  const productHighlight = stepProgress > 0.52 ? Math.min(1, (stepProgress - 0.52) / 0.3) : 0
  const cleavageProgress = visual.showCleavage ? Math.min(1, 0.2 + stepProgress * 0.8) : 0
  const reactantShieldOpacity = visual.showShieldUnlock
    ? Math.max(0, 1 - stepProgress * 1.05)
    : 0.9
  const productShieldOpacity = visual.showShieldLock
    ? Math.min(1, Math.max(0, (stepProgress - 0.15) / 0.65))
    : 0.9

  return (
    <div className="w-full h-full relative overflow-hidden select-none">
      <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
        <defs>
          <pattern id="retroCleanGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={withAlpha(CANVAS_COLORS.axis, 0.22)}
              strokeWidth={1}
            />
          </pattern>
        </defs>

        <rect width={W} height={H} fill="url(#retroCleanGrid)" />

        {/* 1. 顶部居中标题与动态居中副标题 */}
        <g transform={`translate(${W / 2}, 26)`}>
          <text
            textAnchor="middle"
            fill={CANVAS_COLORS.labelText}
            fontSize={font(19.5)}
            fontWeight="bold"
          >
            {currentModel.title}
          </text>
          <g transform="translate(0, 28)">
            <rect
              x={subtitleStartX}
              y={-12}
              width={phaseBadgeW}
              height={24}
              rx={12}
              fill={withAlpha(phaseColor, 0.14)}
              stroke={phaseColor}
              strokeWidth={1.3}
            />
            <text
              x={subtitleStartX + phaseBadgeW / 2}
              y={0}
              textAnchor="middle"
              dominantBaseline="central"
              fill={phaseColor}
              fontSize={font(12.5)}
              fontWeight="bold"
            >
              {phaseBadgeText}
            </text>
            <text
              x={subtitleStartX + phaseBadgeW + 10}
              y={0}
              textAnchor="start"
              dominantBaseline="central"
              fill={CANVAS_COLORS.labelTextLight}
              fontSize={font(13.8)}
              fontWeight="medium"
            >
              {currentStep.title}
            </text>
          </g>
        </g>

        {/* 2. 中屏核心有机反应舞台（y = 76 .. 376，纯净无教学段落） */}
        <g>
          <rect
            x={22}
            y={76}
            width={W - 44}
            height={300}
            rx={18}
            fill={withAlpha(CANVAS_COLORS.white, 0.94)}
            stroke={CANVAS_COLORS.grid}
            strokeWidth={1.5}
          />

          <SpeciesColumn
            species={visual.reactants}
            cx={168}
            cy={226}
            font={font}
            cleavageProgress={visual.showCleavage ? cleavageProgress : 0}
            shieldOpacity={reactantShieldOpacity}
            stageHighlight={Math.max(0, reactantHighlight)}
            pulse={pulse}
          />

          <ReactionArrow
            x1={312}
            x2={528}
            y={226}
            arrowType={visual.arrowType}
            topText={visual.arrowTop}
            bottomText={visual.arrowBottom}
            font={font}
            progress={stepProgress}
          />

          <SpeciesColumn
            species={visual.products}
            cx={672}
            cy={226}
            font={font}
            cleavageProgress={0}
            shieldOpacity={productShieldOpacity}
            stageHighlight={productHighlight}
            pulse={pulse}
          />
        </g>

        {/* 3. 下半区：全路线总览 */}
        <RetrosynthesisRouteOverview
          currentModel={currentModel}
          currentStepIndex={currentStepIndex}
          isRetroStep={currentStep.stepPhase === 'retro-cut'}
          quizMaskMode={quizMaskMode}
          revealedIndices={revealedIndices}
          width={W}
          font={font}
          onJumpToStep={onJumpToStep}
          onToggleRevealIndex={onToggleRevealIndex}
          onRevealAllMask={onRevealAllMask}
        />
      </AnimationSvgCanvas>

      {/* 悬浮层 1：未保护 / 常见错路风险对比 */}
      {showCrashContrast && (
        <div className="absolute top-3 right-3 max-w-sm p-3 bg-red-50/95 backdrop-blur-xs border-2 border-red-300 rounded-xl shadow-lg z-20 text-xs text-red-950 flex flex-col gap-1.5">
          <div className="flex items-center justify-between font-bold text-red-900 border-b border-red-200 pb-1">
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              {currentModel.unprotectedCrashDemo.warningTitle}
            </span>
            <button
              type="button"
              onClick={onToggleCrashContrast}
              className="text-red-500 hover:text-red-700 p-0.5 rounded cursor-pointer"
              aria-label="关闭错路对比"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-red-800 leading-relaxed">
            <span className="font-semibold text-red-900">错路后果：</span>
            {currentModel.unprotectedCrashDemo.consequence}
          </p>
          <div className="p-2 bg-white/90 rounded-lg border border-emerald-200 text-[10.5px] text-emerald-900 flex items-start gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <span className="font-semibold text-emerald-800">正确破局：</span>
              {currentModel.unprotectedCrashDemo.solution}
            </span>
          </div>
        </div>
      )}

      {/* 悬浮层 2：官能团保护基与苯环定位顺序速查表 */}
      {showCheatSheet && (
        <div className="absolute inset-4 bg-white/95 backdrop-blur-xs border border-slate-300 rounded-2xl shadow-xl z-30 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <BookOpen className="w-4 h-4 text-blue-600" />
              官能团保护策略与苯环定位顺序速查表
            </div>
            <button
              type="button"
              onClick={onToggleCheatSheet}
              className="text-slate-500 hover:text-slate-800 p-1 rounded cursor-pointer"
              aria-label="关闭速查表"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th className="p-2 font-bold">目标官能团</th>
                    <th className="p-2 font-bold">保护试剂</th>
                    <th className="p-2 font-bold">保护形态</th>
                    <th className="p-2 font-bold">脱保护条件</th>
                    <th className="p-2 font-bold">层级</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {cheatSheet.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-2 font-semibold text-slate-800">{row.targetGroup}</td>
                      <td className="p-2 text-slate-700">{row.reagents}</td>
                      <td className="p-2 text-slate-700">{row.protectedForm}</td>
                      <td className="p-2 text-slate-700">{row.deprotection}</td>
                      <td className="p-2">
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                            row.syllabusTier === 'textbook'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {row.syllabusTier === 'textbook' ? '教材主线' : '信息题素材'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-800">苯环多取代引入顺序对照</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {benzeneDirectingRules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-blue-200 bg-blue-50/50 space-y-1"
                  >
                    <div className="font-bold text-blue-900">{rule.route}</div>
                    <div className="font-semibold text-slate-800">{rule.order}</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{rule.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
