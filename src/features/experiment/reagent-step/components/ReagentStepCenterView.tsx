import { useMemo } from 'react'
import { useAnimationViewport } from '@/hooks'
import {
  CANVAS_COLORS,
  CANVAS_PRESETS,
  CHART_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  SCENE_COLORS,
  withAlpha,
} from '@/theme'
import { AnimationSvgCanvas } from '@/components/Layout'
import { TestTubeApparatus, TestTubeRackApparatus, DropperApparatus } from '@/components/Chemistry'
import { BaseChart, ChartLine, ChartCursor } from '@/components/Chart'
import { TitrationControls, ScoringCardSection, GaokaoVariantQuiz } from '@/components/UI'
import { getShortBeakerLabel } from '../hooks/reagentChemistryEngine'
import type {
  AlTitrationMode,
  CarbonateMode,
  ChartMetricMeta,
  FeTestOrderMode,
  PrecipConversionMode,
  ReagentSceneConfig,
  ReagentStepPoint,
  RedoxMode,
  ViewMode,
} from '../types'
import { getModelQuizData } from '@/data/gaokaoQuizData'

export interface ReagentStepCenterViewProps {
  viewMode: ViewMode
  currentScene: ReagentSceneConfig
  progress: number
  setProgress: (p: number) => void
  isAutoPlaying: boolean
  setIsAutoPlaying: (a: boolean) => void
  handleSingleDrop: () => void
  handleBulkAdd: () => void
  handleReset: () => void
  currentStep: ReagentStepPoint
  interpolatedPptLevel: number
  isAirIsolated: boolean
  alMode?: AlTitrationMode
  carbonateMode?: CarbonateMode
  redoxMode?: RedoxMode
  precipMode?: PrecipConversionMode
  feTestOrderMode?: FeTestOrderMode
  isReverseTitration?: boolean
  isWeakBase?: boolean
  currentPptMass?: number
  currentPh?: number
  currentGasIntensity?: number
  chartMetric?: ChartMetricMeta
  modeStepsForControls?: { title: string; volume: number }[]
  chartData: { x: number; y: number; ph: number; label: string }[]
}

const DEFAULT_CHART_METRIC: ChartMetricMeta = {
  chartTitle: '沉淀相对量 - 滴加体积图像（教学示意模型）',
  yLabel: '沉淀相对量 (%)',
  cursorLabel: '沉淀相对量',
  rightPanelLabel: '沉淀相对量',
  xAxisLabel: '滴加体积 V (mL)',
}

const GAS_BUBBLE_OFFSETS = [
  { dx: -12, phase: 0.1, r: 2.2 },
  { dx: 8, phase: 0.35, r: 2.8 },
  { dx: -4, phase: 0.6, r: 2.0 },
  { dx: 14, phase: 0.82, r: 2.5 },
  { dx: 2, phase: 0.48, r: 1.8 },
]

export function ReagentStepCenterView({
  viewMode,
  currentScene,
  progress,
  setProgress,
  isAutoPlaying,
  setIsAutoPlaying,
  handleSingleDrop,
  handleBulkAdd,
  handleReset,
  currentStep,
  interpolatedPptLevel,
  isAirIsolated,
  alMode = 'forward-strong',
  carbonateMode = 'forward',
  redoxMode = 'fei2',
  precipMode = 'ag-cascade',
  feTestOrderMode = 'correct-order',
  isReverseTitration,
  isWeakBase,
  currentPptMass: propCurrentPptMass,
  currentPh: propCurrentPh,
  currentGasIntensity = 0,
  chartMetric = DEFAULT_CHART_METRIC,
  modeStepsForControls,
  chartData,
}: ReagentStepCenterViewProps) {
  const { containerRef, vp, font } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitHw,
  })

  const quizData = getModelQuizData('model-reagent-step')

  const currentVolume = progress * 10
  const currentPptMass = propCurrentPptMass ?? Math.round(interpolatedPptLevel * 200)
  const currentPh = propCurrentPh ?? currentStep.ph

  const pptChartPoints = useMemo(() => {
    return chartData
      .filter((d) => d.x <= currentVolume + 0.05)
      .map((d) => ({ x: d.x, y: d.y }))
  }, [chartData, currentVolume])

  const phChartPoints = useMemo(() => {
    return chartData
      .filter((d) => d.x <= currentVolume + 0.05)
      .map((d) => ({ x: d.x, y: d.ph }))
  }, [chartData, currentVolume])

  // 试管尺寸与定位 (280x650 design)，液面几何与 TestTubeApparatus 严格对齐
  const tubeWidth = 60
  const tubeHeight = 210
  const tubeX = 110
  const tubeY = 240
  const wallT = Math.max(1.5, tubeWidth * 0.05)
  const maxLiquidH = tubeHeight - wallT - 8

  // Fe²⁺ 场景在 4 mL (progress=0.4) 之后为静置空气氧化阶段，液面不再上升且停止滴加
  const isFeStandingStage = currentScene.id === 'fe-air-ox' && progress > 0.4
  const liquidProgress = currentScene.id === 'fe-air-ox' ? Math.min(0.4, progress) : progress
  const liquidLevelRatio = Math.min(0.75, 0.25 + liquidProgress * 0.45)
  const liquidH = maxLiquidH * liquidLevelRatio
  const liquidSurfaceY = tubeY + tubeHeight - liquidH

  const isDropperDeep = isAirIsolated && currentScene.id === 'fe-air-ox'
  const dropperTipY = isDropperDeep
    ? liquidSurfaceY + 26
    : isFeStandingStage
      ? tubeY - 52
      : tubeY - 35
  const dropperBodyHeight = 75
  const isActivelyDropping = isAutoPlaying && !isFeStandingStage && progress > 0 && progress < 1
  const dropperLiquidColor =
    currentStep.dropperLiquidColor ?? withAlpha(SCENE_COLORS.reagent.solution, 0.55)
  const dropColor =
    currentStep.dropperLiquidColor ?? SCENE_COLORS.measurement.gasBuretteWater
  const shortBeakerLabel = getShortBeakerLabel(currentScene.id, {
    alMode,
    carbonateMode,
    redoxMode,
    precipMode,
    feTestOrderMode,
    isAirIsolated,
    isReverseTitration,
    isWeakBase,
  })
  const rawDropperLabel = currentStep.activeReagentLabel ?? currentScene.dropperReagent
  const shortDropperLabel = rawDropperLabel
    .replace('1.0 mol/L ', '')
    .replace(' (液面下滴加)', '')
    .replace(' (NH₃·H₂O)', '')
    .replace(' (Cl₂)', '')
    .replace('过量 ', '')
  const dropperLabelX = isDropperDeep ? tubeX + tubeWidth + 8 : tubeX + tubeWidth / 2 + 16
  const dropperLabelY = isDropperDeep ? tubeY - 18 : dropperTipY - 24

  const stepsForControls = useMemo(() => {
    if (modeStepsForControls && modeStepsForControls.length > 0) {
      return modeStepsForControls
    }
    return currentScene.steps.map((st) => ({
      title: st.title,
      volume: st.progress * 10,
    }))
  }, [modeStepsForControls, currentScene.steps])

  const modeShortTag = useMemo(() => {
    if (currentScene.id === 'al-amphoteric') {
      if (alMode === 'reverse-strong' || isReverseTitration) return ' (反滴)'
      if (alMode === 'forward-weak' || isWeakBase) return ' (弱碱)'
      if (alMode === 'aluminate-acid') return ' (加酸 1:3)'
    }
    if (currentScene.id === 'carbonate-hcl' && carbonateMode === 'reverse') return ' (反滴)'
    if (currentScene.id === 'redox-comp') return redoxMode === 'febr2' ? ' (FeBr₂)' : ' (FeI₂)'
    if (currentScene.id === 'ag-trans') {
      if (precipMode === 'boiler-scale') return ' (除垢)'
      if (precipMode === 'agcl-ammonia') return ' (氨水)'
    }
    if (currentScene.id === 'fe-test' && feTestOrderMode === 'wrong-order') return ' (错序)'
    if (currentScene.id === 'fe-air-ox' && isAirIsolated) return ' (液封)'
    return ''
  }, [
    currentScene.id,
    alMode,
    isReverseTitration,
    isWeakBase,
    carbonateMode,
    redoxMode,
    precipMode,
    feTestOrderMode,
    isAirIsolated,
  ])

  if (viewMode === 'scoring' && quizData && quizData.scoringSteps.length > 0) {
    return (
      <div className="w-full h-full p-4 overflow-y-auto">
        <ScoringCardSection steps={quizData.scoringSteps} />
      </div>
    )
  }

  if (viewMode === 'quiz' && quizData && quizData.variantQuizzes.length > 0) {
    return (
      <div className="w-full h-full p-4 overflow-y-auto">
        <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* 上半区：280px 装置 + 560px 图表自适应分屏 */}
      <div className="flex-1 min-h-0 w-full flex flex-row overflow-hidden border-b border-slate-200">
        {/* 左侧 280px 试管装置视口区 */}
        <div className="w-[280px] h-full shrink-0 border-r border-slate-200/80 relative">
          <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
            <defs>
              <pattern id="reagent-grid-mini" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke={CANVAS_COLORS.grid} strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="280" height="650" fill="url(#reagent-grid-mini)" opacity={0.65} />

            {/* 桌面基线与试管架支撑（杜绝圆底试管悬空） */}
            <line x1={20} y1={tubeY + tubeHeight} x2={260} y2={tubeY + tubeHeight} stroke={CANVAS_COLORS.axis} strokeWidth={2} />
            <TestTubeRackApparatus x={82} y={tubeY + tubeHeight - 76} width={116} height={76} slots={1} font={font} />

            {/* 试管主体 */}
            <g>
              <TestTubeApparatus
                x={tubeX}
                y={tubeY}
                width={tubeWidth}
                height={tubeHeight}
                fillLevel={liquidLevelRatio}
                fillColor={currentStep.solutionColor}
                precipitateLevel={interpolatedPptLevel}
                precipitateColor={currentStep.precipitateColor}
                label={currentScene.badgeText}
                font={font}
              />

              {/* 隔绝空气油层封顶（严格贴合液面） */}
              {isAirIsolated && currentScene.id === 'fe-air-ox' && (
                <rect
                  x={tubeX + wallT}
                  y={liquidSurfaceY - 7}
                  width={tubeWidth - wallT * 2}
                  height={7}
                  fill={withAlpha(SCENE_COLORS.heatingAndSupport.flame, 0.72)}
                  rx={1}
                />
              )}

              {/* 产气气泡动画（CO₂↑ 逸出） */}
              {currentGasIntensity > 0 && (
                <g>
                  {GAS_BUBBLE_OFFSETS.map((b, idx) => {
                    const travel = Math.max(18, liquidH - 12)
                    const cy =
                      tubeY +
                      tubeHeight -
                      10 -
                      (((progress * 6 + b.phase) % 1) * travel)
                    return (
                      <circle
                        key={idx}
                        cx={tubeX + tubeWidth / 2 + b.dx}
                        cy={cy}
                        r={b.r * (0.7 + currentGasIntensity * 0.4)}
                        fill={withAlpha(SCENE_COLORS.materials.glassHighlight, 0.45)}
                        stroke={SCENE_COLORS.materials.glassBorder}
                        strokeWidth={0.8}
                      />
                    )
                  })}
                  <text
                    x={tubeX + tubeWidth + 10}
                    y={liquidSurfaceY - 4}
                    textAnchor="start"
                    fill={SCENE_COLORS.labels.chemicalFormula}
                    fontSize={font(FONT.small)}
                    fontWeight="bold"
                  >
                    CO₂↑
                  </text>
                </g>
              )}
            </g>

            {/* 胶头滴管组件 */}
            <DropperApparatus
              x={tubeX + tubeWidth / 2}
              y={dropperTipY}
              bodyHeight={dropperBodyHeight}
              bodyWidth={10}
              liquidLevel={isFeStandingStage ? 0.15 : Math.max(0.15, 1 - progress * 0.7)}
              liquidColor={dropperLiquidColor}
              isSqueezed={isAutoPlaying && !isFeStandingStage}
              dropProgress={isActivelyDropping ? progress : 0}
              dropColor={dropColor}
              dropTargetY={liquidSurfaceY}
              isDeep={isDropperDeep}
            />

            {/* 滴管试剂/静置状态极简标注（静置段不重复显示；深插模式置于试管外右上侧） */}
            {!isFeStandingStage && (
              <text
                x={dropperLabelX}
                y={dropperLabelY}
                textAnchor="start"
                fill={SCENE_COLORS.labels.chemicalFormula}
                fontSize={font(FONT.small)}
                fontWeight="600"
              >
                {shortDropperLabel}
              </text>
            )}

            {isFeStandingStage && (
              <text
                x={tubeX + tubeWidth / 2}
                y={tubeY - 12}
                textAnchor="middle"
                fill={SCENE_COLORS.labels.coefficient}
                fontSize={font(FONT.small)}
                fontWeight="600"
              >
                {isAirIsolated ? '油封隔绝空气' : '空气 O₂ 氧化'}
              </text>
            )}

            {/* 底液极简标注 */}
            {shortBeakerLabel && (
              <text
                x={140}
                y={tubeY + tubeHeight + 16}
                textAnchor="middle"
                fill={SCENE_COLORS.labels.stateSymbol}
                fontSize={font(FONT.small)}
                fontWeight="600"
              >
                底液：{shortBeakerLabel}
              </text>
            )}

            {/* 沉淀/现象标注（置于试管下方居中） */}
            <g transform={`translate(140, ${tubeY + tubeHeight + 40})`}>
              <rect
                x="-122"
                y="-14"
                width="244"
                height="28"
                rx="6"
                fill={SCENE_COLORS.materials.glassHighlight}
                stroke={CANVAS_COLORS.axis}
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={SCENE_COLORS.labels.coefficient}
                fontSize={font(11)}
                fontWeight="bold"
              >
                {currentStep.precipitateText}
              </text>
            </g>
          </AnimationSvgCanvas>

          {/* 试剂与体积标注卡 */}
          <div className="absolute top-2 left-2 right-2 bg-white/90 border border-slate-200 px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs font-mono backdrop-blur shadow-xs">
            <span className="font-bold text-slate-800 truncate">
              {currentScene.badgeText}
              {modeShortTag}
            </span>
            <span className="text-amber-700 font-bold shrink-0 ml-1">
              {isFeStandingStage ? 'V = 4.0 mL (静置)' : `V = ${currentVolume.toFixed(1)} mL`}
            </span>
          </div>
        </div>

        {/* 右侧 560px 定量图表区 */}
        <div className="flex-1 h-full min-w-0 flex flex-col">
          <div className="flex-1 min-h-0 w-full p-2 border-b border-slate-200/60">
            <BaseChart
              title={chartMetric.chartTitle}
              xDomain={[0, 10]}
              yDomain={[0, 120]}
              xLabel={chartMetric.xAxisLabel}
              yLabel={chartMetric.yLabel}
            >
              <ChartLine points={pptChartPoints} color={CHEMISTRY_COLORS.concentration} strokeWidth={2} />
              <ChartCursor
                x={currentVolume}
                dataPoints={[{ y: currentPptMass, label: `${chartMetric.cursorLabel}: ${currentPptMass}%` }]}
              />
            </BaseChart>
          </div>

          <div className="flex-1 min-h-0 w-full p-2">
            <BaseChart
              title="溶液环境 pH 动态变化曲线（教学示意模型）"
              xDomain={[0, 10]}
              yDomain={[0, 14]}
              yBaseline={7}
              xLabel={chartMetric.xAxisLabel}
              yLabel="溶液 pH"
            >
              <ChartLine points={phChartPoints} color={CHART_COLORS.primary} strokeWidth={2} />
              <ChartCursor
                x={currentVolume}
                dataPoints={[{ y: currentPh, label: `pH: ${currentPh.toFixed(1)}` }]}
              />
            </BaseChart>
          </div>
        </div>
      </div>

      {/* 下半区：TitrationControls */}
      <div className="shrink-0 p-2 bg-slate-50 border-t border-slate-200">
        <TitrationControls
          volume={currentVolume}
          maxVolume={10}
          reagentName={currentStep.activeReagentLabel ?? currentScene.dropperReagent}
          isPlaying={isAutoPlaying}
          onPlayPause={() => {
            if (!isAutoPlaying && progress >= 1) {
              setProgress(0)
              setIsAutoPlaying(true)
            } else {
              setIsAutoPlaying(!isAutoPlaying)
            }
          }}
          onSingleDrop={handleSingleDrop}
          onBulkAdd={handleBulkAdd}
          onReset={handleReset}
          onVolumeChange={(vol) => {
            setIsAutoPlaying(false)
            setProgress(vol / 10)
          }}
          steps={stepsForControls}
          onJumpToStep={(vol) => {
            setIsAutoPlaying(false)
            setProgress(vol / 10)
          }}
        />
      </div>
    </div>
  )
}
