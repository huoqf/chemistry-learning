import { useState, useMemo, useEffect, useCallback } from 'react'
import { REAGENT_SCENES } from '../data/reagentData'
import type {
  AlTitrationMode,
  CarbonateMode,
  FeTestOrderMode,
  PrecipConversionMode,
  ReagentModeFlags,
  ReagentSceneConfig,
  ReagentSceneId,
  RedoxMode,
  ViewMode,
} from '../types'
import {
  computeReagentDataPoint,
  getActiveGuidance,
  getChartMetricMeta,
  getModeStepsForControls,
  resolveActiveStep,
} from './reagentChemistryEngine'

export { computeReagentDataPoint }

export interface UseReagentChemistryOptions {
  initialSceneId?: ReagentSceneId
}

export function useReagentChemistry(options?: UseReagentChemistryOptions) {
  const [sceneId, setSceneId] = useState<ReagentSceneId>(
    options?.initialSceneId ?? 'multi-cation-comp'
  )
  const [progress, setProgress] = useState<number>(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)
  const [viewMode, setViewMode] = useState<ViewMode>('animation')

  // 实验对比条件标志
  const [isAirIsolated, setIsAirIsolated] = useState<boolean>(false)
  const [alMode, setAlModeState] = useState<AlTitrationMode>('forward-strong')
  const [carbonateMode, setCarbonateModeState] = useState<CarbonateMode>('forward')
  const [redoxMode, setRedoxModeState] = useState<RedoxMode>('fei2')
  const [precipMode, setPrecipModeState] = useState<PrecipConversionMode>('ag-cascade')
  const [feTestOrderMode, setFeTestOrderModeState] = useState<FeTestOrderMode>('correct-order')

  const isReverseTitration = alMode === 'reverse-strong'
  const isWeakBase = alMode === 'forward-weak'

  const modeFlags: ReagentModeFlags = useMemo(
    () => ({
      isAirIsolated,
      alMode,
      carbonateMode,
      redoxMode,
      precipMode,
      feTestOrderMode,
      isReverseTitration,
      isWeakBase,
    }),
    [
      isAirIsolated,
      alMode,
      carbonateMode,
      redoxMode,
      precipMode,
      feTestOrderMode,
      isReverseTitration,
      isWeakBase,
    ]
  )

  const handleAlModeChange = useCallback((mode: AlTitrationMode) => {
    setAlModeState(mode)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const handleCarbonateModeChange = useCallback((mode: CarbonateMode) => {
    setCarbonateModeState(mode)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const handleRedoxModeChange = useCallback((mode: RedoxMode) => {
    setRedoxModeState(mode)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const handlePrecipModeChange = useCallback((mode: PrecipConversionMode) => {
    setPrecipModeState(mode)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const handleFeTestOrderChange = useCallback((mode: FeTestOrderMode) => {
    setFeTestOrderModeState(mode)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const handleToggleAirIsolated = useCallback(() => {
    setIsAirIsolated((prev) => !prev)
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  const currentScene: ReagentSceneConfig = useMemo(() => {
    return REAGENT_SCENES[sceneId] ?? REAGENT_SCENES['multi-cation-comp']
  }, [sceneId])

  const handleSceneChange = useCallback((newId: ReagentSceneId) => {
    setSceneId(newId)
    setProgress(0)
    setIsAutoPlaying(false)
    setIsAirIsolated(false)
    setAlModeState('forward-strong')
    setCarbonateModeState('forward')
    setRedoxModeState('fei2')
    setPrecipModeState('ag-cascade')
    setFeTestOrderModeState('correct-order')
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const intervalMs = Math.max(20, 100 / speed)
    const timer = setInterval(() => {
      setProgress((prev) => Math.min(1, parseFloat((prev + 0.02).toFixed(4))))
    }, intervalMs)

    return () => clearInterval(timer)
  }, [isAutoPlaying, speed])

  useEffect(() => {
    if (isAutoPlaying && progress >= 1) {
      setIsAutoPlaying(false)
    }
  }, [isAutoPlaying, progress])

  const handleSingleDrop = useCallback(() => {
    setIsAutoPlaying(false)
    setProgress((prev) => Math.min(1, parseFloat((prev + 0.005).toFixed(4))))
  }, [])

  const handleBulkAdd = useCallback(() => {
    setIsAutoPlaying(false)
    setProgress((prev) => Math.min(1, parseFloat((prev + 0.1).toFixed(4))))
  }, [])

  const currentVolume = progress * 10
  const currentDataPoint = useMemo(() => {
    return computeReagentDataPoint(sceneId, currentVolume, modeFlags)
  }, [sceneId, currentVolume, modeFlags])

  const activeStepState = useMemo(() => {
    return resolveActiveStep(sceneId, progress, modeFlags, currentDataPoint.ph)
  }, [sceneId, progress, modeFlags, currentDataPoint.ph])

  const chartMetric = useMemo(() => {
    return getChartMetricMeta(sceneId, modeFlags)
  }, [sceneId, modeFlags])

  const modeStepsForControls = useMemo(() => {
    return getModeStepsForControls(sceneId, modeFlags)
  }, [sceneId, modeFlags])

  const activeGuidance = useMemo(() => {
    return getActiveGuidance(sceneId, modeFlags)
  }, [sceneId, modeFlags])

  const chartData = useMemo(() => {
    const pointsCount = 50
    const data: { x: number; y: number; ph: number; label: string }[] = []

    for (let i = 0; i <= pointsCount; i++) {
      const v = (i / pointsCount) * 10
      const pt = computeReagentDataPoint(sceneId, v, modeFlags)
      data.push({
        x: parseFloat(v.toFixed(2)),
        y: pt.metricValue,
        ph: pt.ph,
        label: `${v.toFixed(1)} mL`,
      })
    }

    return data
  }, [sceneId, modeFlags])

  const handleStepClick = useCallback(
    (index: number) => {
      const target = modeStepsForControls[index]
      if (target) {
        setProgress(target.volume / 10)
        setIsAutoPlaying(false)
      }
    },
    [modeStepsForControls]
  )

  const handleReset = useCallback(() => {
    setProgress(0)
    setIsAutoPlaying(false)
  }, [])

  return {
    sceneId,
    currentScene,
    progress,
    setProgress,
    isAutoPlaying,
    setIsAutoPlaying,
    speed,
    setSpeed,
    viewMode,
    setViewMode,

    isAirIsolated,
    setIsAirIsolated,
    isReverseTitration,
    isWeakBase,
    alMode,
    carbonateMode,
    redoxMode,
    precipMode,
    feTestOrderMode,
    modeFlags,
    handleAlModeChange,
    handleCarbonateModeChange,
    handleRedoxModeChange,
    handlePrecipModeChange,
    handleFeTestOrderChange,
    handleToggleAirIsolated,

    stepIndex: activeStepState.stepIndex,
    currentStep: activeStepState.currentStep,
    interpolatedPptLevel: currentDataPoint.pptLevel,

    currentPptMass: currentDataPoint.metricValue,
    currentPh: currentDataPoint.ph,
    currentGasIntensity: currentDataPoint.gasIntensity,

    chartMetric,
    modeStepsForControls,
    activeGuidance,
    chartData,
    handleSceneChange,
    handleStepClick,
    handleSingleDrop,
    handleBulkAdd,
    handleReset,
  }
}
