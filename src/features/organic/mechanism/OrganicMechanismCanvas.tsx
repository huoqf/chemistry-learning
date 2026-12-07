import { useCallback, useMemo, useState } from 'react'
import { Eye } from 'lucide-react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { GaokaoModelShell } from '@/components/Layout/GaokaoModelShell'
import {
  Badge,
  ControlPanel,
  LeftPanel,
  LeftPanelSection,
  SegmentedControl,
  type AnimationStage,
} from '@/components/UI'
import { useAnimationViewport, useGaokaoTimeline } from '@/hooks'
import { CANVAS_PRESETS } from '@/theme'
import type { ControlMeta } from '@/data/types'
import { getModelQuizData } from '@/data/quiz'
import {
  MECHANISM_DETAILS,
  MECHANISM_TEACHING_GUIDES,
  getMechanismQuantities,
  getMechanismFormulas,
  getMechanismWarnings,
  getMechanismGaokaoPoints,
  getMechanismMnemonic,
  getMechanismFormulaBadge,
  getMechanismSyllabusTier,
} from './constants'
import { CONDITION_CLEAVAGE_MATRIX } from './conditionMatrixData'
import { scenes } from './scenes'
import { ConditionCleavageMatrixView } from './components/ConditionCleavageMatrixView'
import { OrganicMechanismRightPanel } from './components/OrganicMechanismRightPanel'

const ORGANIC_MECHANISM_CONTROLS: ControlMeta[] = [
  {
    type: 'modeGrid',
    key: 'mechanism',
    label: '高考 12 大反应机制选择',
    group: '高考核心机制',
    cols: 2,
    modes: [
      { value: 0, label: '烯烃与二烯加成', description: '' },
      { value: 1, label: '卤代烃消去取代', description: '' },
      { value: 2, label: '醇的催化氧化', description: '' },
      { value: 3, label: '酯化与酚酯水解', description: '' },
      { value: 4, label: '苯酚溴代与缩聚', description: '' },
      { value: 5, label: '肽键缩合与水解', description: '' },
      { value: 6, label: '醇的温度脱水', description: '' },
      { value: 7, label: '芳香烃条件控向', description: '' },
      { value: 8, label: '烯烃氧化与增碳', description: '' },
      { value: 9, label: '含氮转化与高聚物', description: '' },
      { value: 10, label: '醛基氧化与加氢', description: '' },
      { value: 11, label: '烷烃取代与炔烃', description: '' },
    ],
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '烯烃加成路径切换',
    group: '反应条件与竞争',
    options: [
      { label: '丙烯马氏加成', value: 0 },
      { label: '1,3-丁二烯 1,4-加成', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 0,
  },
  {
    type: 'segmented',
    key: 'solventMode',
    label: '溶剂条件与反应竞争',
    group: '反应条件与竞争',
    options: [
      { label: '醇溶液 (消去成烯)', value: 0 },
      { label: '水溶液 (取代成醇)', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 1,
  },
  {
    type: 'toggle',
    key: 'useTertiary',
    label: '叔丁醇 (无 α-H 反例)',
    group: '示踪与反例',
    trueValue: 1,
    falseValue: 0,
    showIf: 'mechanism',
    showIfValue: 2,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '酯化与酚酯水解切换',
    group: '反应条件与竞争',
    options: [
      { label: '酯化 ¹⁸O 示踪', value: 0 },
      { label: '酚酯碱解耗 2 NaOH', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 3,
  },
  {
    type: 'toggle',
    key: 'show18O',
    label: '¹⁸O 同位素示踪高亮',
    group: '示踪与反例',
    trueValue: 1,
    falseValue: 0,
    showIf: 'mechanism',
    showIfValue: 3,
    hideIf: 'conditionMode',
    hideIfValue: 1,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '苯酚邻对位反应切换',
    group: '反应条件与竞争',
    options: [
      { label: '浓溴水三取代', value: 0 },
      { label: '酚醛缩聚', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 4,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '肽键方向切换',
    group: '反应条件与竞争',
    options: [
      { label: '脱水缩合成肽', value: 0 },
      { label: '酸/碱水解断键', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 5,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '脱水温度控向条件',
    group: '反应条件与竞争',
    options: [
      { label: '170℃ 消去成烯', value: 0 },
      { label: '140℃ 分子间成醚', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 6,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '芳香烃反应控向条件',
    group: '反应条件与竞争',
    options: [
      { label: 'FeBr₃ 环溴代', value: 0 },
      { label: '光照侧链', value: 1 },
      { label: 'KMnO₄ 氧化', value: 2 },
      { label: '苯的硝化', value: 3 },
    ],
    showIf: 'mechanism',
    showIfValue: 7,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '断键与增碳模式',
    group: '反应条件与竞争',
    options: [
      { label: 'KMnO₄ 断双键', value: 0 },
      { label: 'HCN 增碳加成', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 8,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '专题路径切换',
    group: '反应条件与竞争',
    options: [
      { label: '-CN/-NO₂ 转化', value: 0 },
      { label: '高聚物反推单体', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 9,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '醛基反应路径切换',
    group: '反应条件与竞争',
    options: [
      { label: '银镜/Cu(OH)₂ 氧化', value: 0 },
      { label: '催化加氢还原', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 10,
  },
  {
    type: 'segmented',
    key: 'conditionMode',
    label: '烷烃/炔烃路径切换',
    group: '反应条件与竞争',
    options: [
      { label: '甲烷光照取代', value: 0 },
      { label: '乙炔分步加成', value: 1 },
    ],
    showIf: 'mechanism',
    showIfValue: 11,
  },
]

const MECHANISM_STAGES: AnimationStage[] = [
  { label: '反应物始态', time: 0, hint: '观察反应物分子骨架与待断化学键' },
  { label: '断键过渡态', time: 2.5, hint: '旧键断裂、电子重排与新键形成过渡' },
  { label: '生成物稳态', time: 5, hint: '新键形成完成，核对产物结构与配平' },
]

export function OrganicMechanismCanvas() {
  const [viewMode, setViewMode] = useState(0)
  const [subViewMode, setSubViewMode] = useState<'scene' | 'matrix'>('scene')
  const [params, setParamsState] = useState<Record<string, number>>({
    mechanism: 0,
    show18O: 1,
    useTertiary: 0,
    solventMode: 0,
    conditionMode: 0,
  })

  const timeline = useGaokaoTimeline({
    maxTime: 6,
    initialTime: 2.5,
    autoPlay: false,
    active: viewMode === 0 && subViewMode === 'scene',
  })

  const stage = timeline.animTime < 2 ? 0 : timeline.animTime < 4.5 ? 1 : 2

  const { containerRef, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })

  // 统一内容包围盒自适应填充变换（消除四周大面积空白）
  const CONTENT_W = 740
  const CONTENT_H = 495
  const CONTENT_CX = 420
  const CONTENT_CY = 270
  const contentScale = useMemo(() => {
    const visW = Number.isFinite(vp.designVisibleW) && vp.designVisibleW > 0 ? vp.designVisibleW : 840
    const visH = Number.isFinite(vp.designVisibleH) && vp.designVisibleH > 0 ? vp.designVisibleH : 650
    const fit = Math.min((visW - 48) / CONTENT_W, (visH - 36) / CONTENT_H, 1.38)
    return Math.max(1.0, fit)
  }, [vp.designVisibleW, vp.designVisibleH])
  const contentTransform = `translate(420 325) scale(${contentScale.toFixed(4)}) translate(${-CONTENT_CX} ${-CONTENT_CY})`

  // 外层 <g transform={vp.transform}> 与 contentTransform 已完成整体缩放，
  // 此处仅做最小可读性下限补偿，避免 canvasSize.font 导致的 scale² 双重缩小
  const effectiveScale = (vp.scale > 0 ? vp.scale : 1) * contentScale
  const sceneFont = useCallback(
    (baseDesignPx: number) => {
      const minDesignPx = 12.5 / Math.max(effectiveScale, 0.45)
      return Math.min(Math.max(baseDesignPx, minDesignPx), baseDesignPx * 1.24)
    },
    [effectiveScale],
  )

  const updateParam = (key: string, value: number) => {
    if (key === 'mechanism') {
      if (timeline.isPlaying) timeline.handlePlayPause()
      timeline.handleTimeChange(2.5)
      setParamsState((prev) => ({
        ...prev,
        mechanism: value,
        conditionMode: 0,
        useTertiary: 0,
        solventMode: 0,
      }))
      return
    }
    setParamsState((prev) => ({ ...prev, [key]: value }))
  }

  const setParams = (newParams: Record<string, number>) => {
    setParamsState(newParams)
  }

  const currentMeta = MECHANISM_DETAILS[params.mechanism] || MECHANISM_DETAILS[0]
  const currentGuide = MECHANISM_TEACHING_GUIDES[params.mechanism] || MECHANISM_TEACHING_GUIDES[0]
  const quizData = getModelQuizData('model-organic-mechanism')

  const quantities = getMechanismQuantities(
    params.mechanism,
    stage,
    params.show18O,
    params.useTertiary,
    params.solventMode ?? 0,
    params.conditionMode ?? 0
  )
  const formulas = getMechanismFormulas(
    params.mechanism,
    stage,
    params.show18O,
    params.useTertiary,
    params.solventMode ?? 0,
    params.conditionMode ?? 0
  )
  const warnings = getMechanismWarnings(
    params.mechanism,
    stage,
    params.show18O,
    params.useTertiary,
    params.solventMode ?? 0,
    params.conditionMode ?? 0
  )
  const gaokaoPoints = getMechanismGaokaoPoints(params.mechanism)
  const mnemonic = getMechanismMnemonic(params.mechanism)
  const syllabusTier = getMechanismSyllabusTier(params.mechanism, params.conditionMode ?? 0)

  const currentFormulaBadge =
    getMechanismFormulaBadge(
      params.mechanism,
      params.show18O,
      params.useTertiary,
      params.solventMode ?? 0,
      params.conditionMode ?? 0
    ) || currentMeta.cleavageFormula

  const renderMechanismSvgScene = () => {
    const SceneComponent = scenes[params.mechanism]
    if (!SceneComponent) return null

    return (
      <SceneComponent
        reactionStage={stage}
        font={sceneFont}
        show18OTracing={params.show18O === 1}
        useTertiaryAlcohol={params.useTertiary === 1}
        solventMode={params.solventMode ?? 0}
        conditionMode={params.conditionMode ?? 0}
      />
    )
  }

  const leftContent = (
    <LeftPanel>
      <ControlPanel
        controls={ORGANIC_MECHANISM_CONTROLS}
        params={params}
        updateParam={updateParam}
        setParams={setParams}
        resetAnimation={timeline.handleReset}
        restartAnimation={timeline.restartFromZero}
      />
      <LeftPanelSection title="高考实验条件与设问指引">
        <div className="flex flex-col gap-2 text-xs">
          <div>
            <span className="font-bold text-slate-700">【实验条件】：</span>
            <span className="text-slate-600">{currentGuide.condition}</span>
          </div>
          <div>
            <span className="font-bold text-amber-700">【核心设问】：</span>
            <span className="text-amber-900 font-medium">{currentGuide.coreQuestion}</span>
          </div>
          <div>
            <span className="font-bold text-indigo-700">【观察指引】：</span>
            <span className="text-indigo-800">{currentGuide.observationGuide}</span>
          </div>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )

  const subViewOptions = useMemo(
    () => [
      { label: '断键动画演练', value: 'scene' },
      { label: `条件控向总表 (${CONDITION_CLEAVAGE_MATRIX.length}组)`, value: 'matrix' },
    ],
    []
  )

  const centerContent = (
    <div className="w-full h-full flex flex-col px-3 pt-2 pb-1 min-h-0 overflow-hidden">
      {/* 精简两翼顶栏：不塞长公式、不堆重复按钮，杜绝中小屏裁切 */}
      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-neutral-200/80 shrink-0 gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-4 h-4 text-primary-600 shrink-0" />
          <span className="text-sm font-bold text-neutral-800 truncate">{currentMeta.name}</span>
          <Badge variant={syllabusTier === '信息题素材' ? 'gaokao' : 'core'} className="shrink-0">
            {syllabusTier}
          </Badge>
        </div>

        <div className="shrink-0 w-[290px]">
          <SegmentedControl
            options={subViewOptions}
            value={subViewMode}
            onChange={(val) => setSubViewMode(val as 'scene' | 'matrix')}
          />
        </div>
      </div>

      {subViewMode === 'matrix' ? (
        <ConditionCleavageMatrixView
          onJumpToMechanism={(mechIdx, condMode) => {
            if (timeline.isPlaying) timeline.handlePlayPause()
            timeline.handleTimeChange(2.5)
            setSubViewMode('scene')
            setParamsState((prev) => ({
              ...prev,
              mechanism: mechIdx,
              conditionMode: condMode ?? 0,
              useTertiary: 0,
              solventMode: mechIdx === 1 ? condMode ?? 0 : 0,
            }))
          }}
        />
      ) : (
        <div className="w-full flex-1 min-h-0 flex flex-col gap-1.5">
          {/* 独立居中化学方程式栏：中小屏也能完整阅读，无截断 */}
          <div className="shrink-0 flex items-center justify-center px-3 py-1 rounded-lg bg-primary-50/70 border border-primary-100">
            <span className="text-xs text-primary-800 font-mono font-bold text-center break-words">
              {currentFormulaBadge}
            </span>
          </div>

          <div className="relative w-full flex-1 min-h-0 overflow-hidden rounded-xl border border-neutral-200/60 shadow-2xs">
            <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
              <style>
                {`
                  .organic-cleavage-dash {
                    animation: organicCleavageFlow 0.9s linear infinite;
                  }
                  @keyframes organicCleavageFlow {
                    to { stroke-dashoffset: -18; }
                  }
                `}
              </style>
              <g transform={contentTransform}>{renderMechanismSvgScene()}</g>
            </AnimationSvgCanvas>
          </div>
        </div>
      )}
    </div>
  )

  const rightContent = (
    <OrganicMechanismRightPanel
      mechanism={params.mechanism}
      quantities={quantities}
      formulas={formulas}
      warnings={warnings}
      gaokaoPoints={gaokaoPoints}
      mnemonic={mnemonic}
    />
  )

  return (
    <GaokaoModelShell
      modelId="model-organic-mechanism"
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      quizData={quizData}
      left={leftContent}
      center={centerContent}
      right={rightContent}
      playback={
        subViewMode === 'scene'
          ? {
              controlsMode: 'timed',
              isPlaying: timeline.isPlaying,
              speed: timeline.speed,
              time: timeline.animTime,
              maxTime: timeline.maxTime,
              stages: MECHANISM_STAGES,
              showStepButtons: true,
              onPlayPause: timeline.handlePlayPause,
              onReset: timeline.handleReset,
              onSpeedChange: timeline.setSpeed,
              onTimeChange: timeline.handleTimeChange,
            }
          : 'none'
      }
    />
  )
}
