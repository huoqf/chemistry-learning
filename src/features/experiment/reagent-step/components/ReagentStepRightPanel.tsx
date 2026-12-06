import { useMemo } from 'react'
import { ChemistryPanel, RelatedKnowledgeSection } from '@/components/UI'
import type {
  AlTitrationMode,
  CarbonateMode,
  ChartMetricMeta,
  FeTestOrderMode,
  PrecipConversionMode,
  ReagentSceneConfig,
  ReagentStepPoint,
  RedoxMode,
} from '../types'
import type { ChemistryQuantity } from '@/data/chemistryQuantities'
import { getGaokaoModel } from '@/data/gaokaoModels'

export interface ReagentStepRightPanelProps {
  currentScene: ReagentSceneConfig
  stepIndex: number
  currentStep: ReagentStepPoint
  progress: number
  interpolatedPptLevel: number
  currentMetricValue?: number
  chartMetric?: ChartMetricMeta
  isAirIsolated?: boolean
  alMode?: AlTitrationMode
  carbonateMode?: CarbonateMode
  redoxMode?: RedoxMode
  precipMode?: PrecipConversionMode
  feTestOrderMode?: FeTestOrderMode
  isReverseTitration?: boolean
  isWeakBase?: boolean
}

export function ReagentStepRightPanel({
  currentScene,
  stepIndex,
  currentStep,
  progress,
  interpolatedPptLevel,
  currentMetricValue,
  chartMetric,
  isAirIsolated,
  alMode = 'forward-strong',
  carbonateMode = 'forward',
  redoxMode = 'fei2',
  precipMode = 'ag-cascade',
  feTestOrderMode = 'correct-order',
  isReverseTitration,
  isWeakBase,
}: ReagentStepRightPanelProps) {
  const model = getGaokaoModel('model-reagent-step')

  const metricLabel = chartMetric?.rightPanelLabel ?? '沉淀相对量'
  const metricValue = currentMetricValue ?? Math.round(interpolatedPptLevel * 200)
  const isFeStandingStage = currentScene.id === 'fe-air-ox' && progress > 0.4
  const displayedVolume = isFeStandingStage ? 4.0 : parseFloat((progress * 10).toFixed(1))

  // 1. 化学量定义 (ChemistryPanel 消费，遵守铁律 4B 语义颜色 Token 规范)
  const quantities: ChemistryQuantity[] = useMemo(() => {
    return [
      {
        key: 'step',
        label: '当前反应阶段',
        value: stepIndex + 1,
        unit: '阶段',
        colorKey: 'reactionRate',
      },
      {
        key: 'ph',
        label: '环境估算 pH',
        value: parseFloat(currentStep.ph.toFixed(1)),
        unit: '',
        colorKey: 'pH',
      },
      {
        key: 'progress',
        label: isFeStandingStage ? '滴加体积 (已静置)' : '滴加总体积',
        value: displayedVolume,
        unit: 'mL',
        colorKey: 'volume',
      },
      {
        key: 'pptVal',
        label: metricLabel,
        value: metricValue,
        unit: '%',
        colorKey: 'amount',
      },
    ]
  }, [currentStep.ph, stepIndex, isFeStandingStage, displayedVolume, metricLabel, metricValue])

  // 2. 阶段反应方程式 (ChemistryPanel 公式区消费)
  const formulas = useMemo(() => {
    return [
      {
        name: `${currentStep.title} · 方程式`,
        latex: currentStep.equation,
        note: currentStep.description,
        level: 'core' as const,
      },
    ]
  }, [currentStep])

  // 3. 高考要点区 (ChemistryPanel 考点区消费)
  const gaokaoPoints = useMemo(() => {
    return currentScene.examPoints.map((pt) => ({
      text: pt,
      importance: 'gaokao' as const,
    }))
  }, [currentScene])

  // 4. 易错警示区 (ChemistryPanel 警示区消费)
  const warnings = useMemo(() => {
    return [
      {
        text: currentScene.keyWarning,
        level: 'danger' as const,
      },
    ]
  }, [currentScene])

  const modeBadge = useMemo(() => {
    if (currentScene.id === 'al-amphoteric') {
      if (alMode === 'reverse-strong' || isReverseTitration) return ' [反向滴加]'
      if (alMode === 'forward-weak' || isWeakBase) return ' [换用弱碱]'
      if (alMode === 'aluminate-acid') return ' [加酸 1:3]'
    }
    if (currentScene.id === 'carbonate-hcl' && carbonateMode === 'reverse') return ' [反滴对比]'
    if (currentScene.id === 'redox-comp') return redoxMode === 'febr2' ? ' [FeBr₂体系]' : ' [FeI₂体系]'
    if (currentScene.id === 'ag-trans') {
      if (precipMode === 'boiler-scale') return ' [锅炉除垢]'
      if (precipMode === 'agcl-ammonia') return ' [氨水络合]'
    }
    if (currentScene.id === 'fe-test' && feTestOrderMode === 'wrong-order') return ' [错误顺序]'
    if (isAirIsolated && currentScene.id === 'fe-air-ox') return ' [隔绝空气]'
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

  return (
    <div className="w-full flex flex-col bg-white">
      {/* 上半部分：标准 ChemistryPanel 展现区 */}
      <div className="border-b border-slate-200">
        <ChemistryPanel
          scrollable={false}
          title={`${currentScene.title}${modeBadge} · 高考规范拆解`}
          quantities={quantities}
          formulas={formulas}
          gaokaoPoints={gaokaoPoints}
          warnings={warnings}
        />
      </div>

      {/* 下半部分：关联教材知识节点区 */}
      {model && model.relatedKnowledgeIds.length > 0 && (
        <div className="p-3 shrink-0 bg-slate-50/80 border-t border-slate-100">
          <RelatedKnowledgeSection
            knowledgeIds={model.relatedKnowledgeIds}
            title={`关联教材知识节点 (${model.relatedKnowledgeIds.length})`}
          />
        </div>
      )}
    </div>
  )
}
