import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationViewport } from '@/hooks/useAnimationViewport'
import { CANVAS_PRESETS, CANVAS_COLORS } from '@/theme'
import type { ElementPeriodicParams } from '../types'
import { useElementPeriodicChemistry } from '../hooks/useElementPeriodicChemistry'
import { AtomShellScene } from './AtomShellScene'
import { OrbitalBoxDiagram } from './OrbitalBoxDiagram'
import {
  PeriodTrendSection,
  StepIonizationSection,
  RadiusComparisonSection,
} from './PeriodicTrendCharts'

interface ElementPeriodicCenterViewProps {
  params: ElementPeriodicParams
  chemistry: ReturnType<typeof useElementPeriodicChemistry>
  onSelectAtomicNumber?: (z: number) => void
  onSelectParticle?: (z: number, charge: number) => void
}

export const ElementPeriodicCenterView: React.FC<ElementPeriodicCenterViewProps> = ({
  params,
  chemistry,
  onSelectAtomicNumber,
  onSelectParticle,
}) => {
  const {
    currentElement,
    activeIon,
    displayStateType,
    displayOrbitalGroups,
    displayShellLayers,
    highlightedSubshell,
    hundAdjustActive,
    excitedPhase,
    strippedCount,
    activeStepIndex,
    excitationShell,
    excitationTargetShell,
    excitationTransitionLabel,
    activeConfigSummary,
    periodTrendData,
    stepIonizationAnalysis,
    activeRadiusGroup,
    activeInferenceCase,
  } = chemistry

  // 严格使用 CANVAS_PRESETS.splitH (420x650 + 420x650 左右 1:1 均分布局，保证左侧圆形能层充分展示)
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitH,
  })

  // 抵消 <g transform={vp.transform}> 的 scale，避免 SVG 内部文字被双重缩小
  const sceneFont = (size: number) => canvasSize.font(size / Math.max(0.65, canvasSize.scale))

  const isIonMode = displayStateType === 'ion' && activeIon !== null
  const isExcitedMode = displayStateType === 'excited'

  const activeRadiusParticle =
    params.exploreMode === 'radius-matrix'
      ? activeRadiusGroup.particles.find(
          (p) => p.z === currentElement.z && p.charge === (isIonMode && activeIon ? activeIon.charge : 0),
        ) ?? activeRadiusGroup.particles[0]
      : undefined
  const radiusReferenceMaxPm = Math.max(...activeRadiusGroup.particles.map((p) => p.radius), 200)

  return (
    <div className="w-full h-full flex flex-row overflow-hidden select-none p-2 gap-2">
      {/* ── 左侧 420px 视口区 (CANVAS_PRESETS.splitH 420x650，外层无手写背景色) ── */}
      <div className="w-1/2 h-full shrink-0 border border-slate-200/90 relative rounded-xl shadow-2xs overflow-hidden">
        <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
          <defs>
            <pattern id="atom-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke={CANVAS_COLORS.grid} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="420" height="650" fill="url(#atom-grid)" opacity="0.6" />

          <AtomShellScene
            element={currentElement}
            stateType={displayStateType}
            activeIon={activeIon}
            exploreMode={params.exploreMode}
            stepJumpIndex={stepIonizationAnalysis.hasCredibleJump ? stepIonizationAnalysis.maxJumpIndex : 0}
            strippedElectronCount={strippedCount}
            hundAdjustActive={hundAdjustActive}
            excitedPhase={excitedPhase}
            displayRadiusPm={activeRadiusParticle?.radius ?? null}
            radiusReferenceMaxPm={radiusReferenceMaxPm}
            excitationShell={excitationShell}
            excitationTargetShell={excitationTargetShell}
            excitationTransitionLabel={excitationTransitionLabel}
            shellLayers={displayShellLayers}
            font={sceneFont}
          />
        </AnimationSvgCanvas>
      </div>

      {/* ── 右侧 420px/flex-1 宽幅图谱与分析区（遵循铁律 1：外层不手写背景色） ── */}
      <div className="w-1/2 h-full overflow-y-auto p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col">
        {params.exploreMode === 'orbital-config' && (
          <div className="h-full flex flex-col gap-3">
            <div className="border-b border-slate-200 pb-2 shrink-0">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                核外电子轨道表示图 (电子排布图)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isIonMode && activeIon
                  ? `常见离子态 ${activeIon.symbol} - ${activeIon.charge > 0 ? '先失最外层高能级电子' : '填入最外层未满空轨道'}`
                  : displayStateType === 'ion'
                  ? '该元素暂无预设常见简单离子，当前展示基态（遵循构造原理与洪特规则）'
                  : isExcitedMode
                  ? excitationTransitionLabel
                    ? `激发态示例 (${excitationTransitionLabel}) - 存在吸收能量跃迁的高能电子`
                    : '激发态 - 存在高能跃迁电子'
                  : '基态 (Ground State) - 遵循构造原理、泡利原理与洪特规则'}
              </p>
            </div>

            <OrbitalBoxDiagram
              orbitalGroups={displayOrbitalGroups}
              highlightedSubshell={highlightedSubshell}
            />

            {/* 规范表达矩阵 */}
            <div className="shrink-0 p-3 rounded-lg border border-slate-200 flex flex-col gap-2 text-xs sm:text-[13px]">
              <div className="font-bold text-slate-800 border-b pb-1 flex items-center justify-between">
                <span>规范表达矩阵</span>
                <span className="text-xs font-semibold text-primary-700">
                  {activeConfigSummary.stateBadge} · 电子数 {activeConfigSummary.totalElectrons}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 shrink-0">完整电子排布式：</span>
                <span className="font-mono font-bold text-primary-700 text-right">
                  {activeConfigSummary.fullConfig}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 shrink-0">简化电子排布式：</span>
                <span className="font-mono font-bold text-rose-600 text-right">
                  {activeConfigSummary.shortConfig}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 shrink-0">价层电子排布式：</span>
                <span className="font-mono font-bold text-amber-600 text-right">
                  {activeConfigSummary.outerConfig}
                </span>
              </div>
              <div className="flex items-center justify-between border-t pt-1">
                <span className="text-slate-500">当前未成对电子数：</span>
                <span className="font-bold text-emerald-600">
                  {activeConfigSummary.unpairedElectrons} 个电子{' '}
                  {!isExcitedMode && !isIonMode && currentElement.isHundSpecial ? '[洪特特例半/全充满]' : ''}
                </span>
              </div>
              {(isExcitedMode || isIonMode) && (
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-dashed pt-1">
                  <span>基态原子对照：</span>
                  <span className="font-mono">
                    {currentElement.shortConfig}（未成对 {currentElement.unpairedElectrons} 个）
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {params.exploreMode === 'ion-energy' && (
          <PeriodTrendSection
            currentElement={currentElement}
            periodFilter={params.periodFilter}
            trendMetric={params.trendMetric}
            periodTrendData={periodTrendData}
            onSelectAtomicNumber={onSelectAtomicNumber}
          />
        )}

        {params.exploreMode === 'step-ion-energy' && (
          <StepIonizationSection
            currentElement={currentElement}
            steps={stepIonizationAnalysis.steps}
            ratios={stepIonizationAnalysis.ratios}
            maxJumpIndex={stepIonizationAnalysis.maxJumpIndex}
            hasCredibleJump={stepIonizationAnalysis.hasCredibleJump}
            jumpDescription={stepIonizationAnalysis.jumpDescription}
            activeStepIndex={activeStepIndex}
          />
        )}

        {params.exploreMode === 'radius-matrix' && (
          <RadiusComparisonSection
            group={activeRadiusGroup}
            selectedZ={currentElement.z}
            selectedCharge={params.stateType === 'ion' ? activeIon?.charge ?? 0 : 0}
            onSelectParticle={onSelectParticle}
          />
        )}

        {params.exploreMode === 'inference-nexus' && (
          <div className="h-full flex flex-col gap-3">
            <div className="border-b border-slate-200 pb-2 shrink-0">
              <h3 className="font-bold text-slate-800 text-sm">{activeInferenceCase.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                来源：{activeInferenceCase.source} · 点击下方元素卡片可联动查看左侧原子结构
              </p>
            </div>

            {activeInferenceCase.bondGuide && activeInferenceCase.bondGuide.length > 0 && (
              <div className="shrink-0 p-2.5 bg-indigo-50 border border-indigo-200 rounded-lg text-xs text-indigo-900">
                <div className="font-bold text-indigo-800 mb-1">结构式成键数速查口诀：</div>
                <div className="grid grid-cols-1 gap-0.5">
                  {activeInferenceCase.bondGuide.map((line) => (
                    <span key={line}>• {line}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex-1 flex flex-col justify-between gap-2.5">
              {activeInferenceCase.elements.map((item) => {
                const isActive = currentElement.z === item.atomicNumber
                return (
                  <button
                    key={item.elementCode}
                    type="button"
                    onClick={() => onSelectAtomicNumber?.(item.atomicNumber)}
                    className={`w-full text-left p-3 rounded-lg text-xs leading-relaxed flex flex-col gap-1 border transition-all ${
                      isActive
                        ? 'bg-primary-50 border-primary-600 shadow-2xs'
                        : 'bg-white border-neutral-200 hover:border-primary-300 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/80 pb-1 font-bold">
                      <span className="text-primary-700">
                        代号 {item.elementCode} ➔ 真实元素：{item.realSymbol} (Z={item.atomicNumber})
                      </span>
                      <span className="text-xs font-semibold text-primary-600">
                        {isActive ? '当前联动中' : '点击联动'}
                      </span>
                    </div>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-500">题干突破口：</span>
                      {item.clues.join(' · ')}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-500">推演过程：</span>
                      {item.derivation}
                    </p>
                    <p className="text-emerald-700 font-semibold">
                      <span>考点要害：</span>
                      {item.keyPoint}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
