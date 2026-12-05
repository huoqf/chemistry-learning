/**
 * src/features/titration-balance/TitrationBalanceCanvas.tsx
 * 母题一：滴定突跃与离子浓度排序解题工具 - 组装入口
 */

import { useState, useCallback, useEffect, useRef } from 'react'
import { ThreePanel } from '@/components/Layout'
import { GaokaoToolHeader } from '@/components/UI'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { getModelQuizData } from '@/data/quiz'
import type { TitrationParams } from './types'
import { useTitrationChemistry } from './hooks/useTitrationChemistry'
import { useAqueousEquilibria, DIPROTIC_ACIDS, PRECIP_HYDROXIDES } from './hooks/useAqueousEquilibria'
import { TitrationLeftPanel } from './components/TitrationLeftPanel'
import { TitrationCenterView } from './components/TitrationCenterView'
import { TitrationRightPanel } from './components/TitrationRightPanel'
import { AqueousEquilibriaCenterView } from './components/AqueousEquilibriaCenterView'
import { AqueousEquilibriaRightPanel } from './components/AqueousEquilibriaRightPanel'

export function TitrationBalanceCanvas() {

  const [params, setParams] = useState<TitrationParams>({
    viewMode: 0,
    systemType: 'strongBaseWeakAcid',
    vRatio: 0.5, // 默认半中和点
    pKa: 4.75, // 醋酸默认 pKa
    c0: 0.1,
    indicator: 'phenolphthalein',
    exploreMode: 'titration',
    diproticAcidId: 'h2c2o4',
    aqueousPh: 4.27,
    precipIonId: 'fe3',
    precipLogConc: 2.0,
  })

  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [isDropping, setIsDropping] = useState(false)
  const dropTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
    }
  }, [])

  const updateParam = useCallback((key: keyof TitrationParams, value: any) => {
    if (key === 'systemType') {
      setIsDropping(false)
      if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
      setIsAutoPlaying(true)
      setParams((prev) => ({
        ...prev,
        viewMode: 0,
        systemType: value,
        vRatio: 0,
        indicator:
          value === 'strongAcidWeakBase'
            ? 'methylOrange'
            : 'phenolphthalein',
      }))
      return
    }
    setIsAutoPlaying(false)
    setParams((prev) => {
      const nextViewMode = key === 'viewMode' ? value : 0
      if (key === 'exploreMode') {
        if (value === 'ksp-precip') {
          const cfg = PRECIP_HYDROXIDES[prev.precipIonId ?? 'fe3']
          const completePh = cfg
            ? Math.round((14 - (cfg.pKsp - 5) / cfg.chargeN) * 10) / 10
            : 2.8
          return {
            ...prev,
            viewMode: nextViewMode,
            exploreMode: value,
            aqueousPh: completePh,
            precipLogConc: 2.0,
          }
        }
        if (value === 'distribution') {
          const acid = DIPROTIC_ACIDS[prev.diproticAcidId ?? 'h2c2o4']
          return {
            ...prev,
            viewMode: nextViewMode,
            exploreMode: value,
            aqueousPh: acid ? acid.pKa2 : 4.27,
          }
        }
      }
      if (key === 'diproticAcidId') {
        const acid = DIPROTIC_ACIDS[value as keyof typeof DIPROTIC_ACIDS]
        return {
          ...prev,
          viewMode: nextViewMode,
          diproticAcidId: value,
          aqueousPh: acid ? acid.pKa2 : prev.aqueousPh,
        }
      }
      if (key === 'precipIonId') {
        const cfg = PRECIP_HYDROXIDES[value as keyof typeof PRECIP_HYDROXIDES]
        const completePh = cfg
          ? Math.round((14 - (cfg.pKsp - 5) / cfg.chargeN) * 10) / 10
          : prev.aqueousPh
        return {
          ...prev,
          viewMode: nextViewMode,
          precipIonId: value,
          aqueousPh: completePh,
          precipLogConc: 2.0,
        }
      }
      return {
        ...prev,
        viewMode: nextViewMode,
        [key]: value,
      }
    })
  }, [])

  const handleReset = useCallback(() => {
    setIsAutoPlaying(false)
    setIsDropping(false)
    if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
    setParams((prev) => {
      const mode = prev.exploreMode ?? 'titration'
      return {
        viewMode: 0,
        systemType: 'strongBaseWeakAcid',
        vRatio: 0,
        pKa: 4.75,
        c0: 0.1,
        indicator: 'phenolphthalein',
        exploreMode: mode,
        diproticAcidId: 'h2c2o4',
        aqueousPh: mode === 'ksp-precip' ? 2.8 : 4.27,
        precipIonId: 'fe3',
        precipLogConc: 2.0,
      }
    })
  }, [])

  const handleRestartTitration = useCallback(() => {
    setIsAutoPlaying(false)
    setIsDropping(false)
    if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
    setParams((prev) => ({
      ...prev,
      vRatio: 0,
    }))
  }, [])

  const handlePlayPause = useCallback(() => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false)
      return
    }
    if (params.vRatio >= 1.999) {
      setParams((prev) => ({ ...prev, vRatio: 0 }))
    }
    setIsAutoPlaying(true)
  }, [isAutoPlaying, params.vRatio])

  const handleSingleDrop = useCallback(() => {
    setIsAutoPlaying(false)
    setIsDropping(true)
    if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
    dropTimerRef.current = setTimeout(() => setIsDropping(false), 450)
    setParams((prev) => ({
      ...prev,
      vRatio: Math.min(2.0, prev.vRatio + 0.0025), // 精确单滴 0.05 mL (Veq = 20 mL → 0.0025 Veq)
    }))
  }, [])

  const handleBulkAdd = useCallback(() => {
    setIsAutoPlaying(false)
    setIsDropping(true)
    if (dropTimerRef.current) clearTimeout(dropTimerRef.current)
    dropTimerRef.current = setTimeout(() => setIsDropping(false), 450)
    setParams((prev) => ({
      ...prev,
      vRatio: Math.min(2.0, prev.vRatio + 0.05), // 精确 1.00 mL (0.05 Veq)
    }))
  }, [])

  // 自适应变速自动滴定：平缓区快滴 (0.20 mL/100ms)，临近突跃 (0.96~1.04 Veq) 自动降速为逐滴慢滴 (0.05 mL/100ms)
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setParams((prev) => {
        if (prev.vRatio >= 2.0) return prev
        const stepRatio = prev.vRatio >= 0.96 && prev.vRatio <= 1.04 ? 0.0025 : 0.01
        return {
          ...prev,
          vRatio: Math.min(2.0, prev.vRatio + stepRatio),
        }
      })
    }, 100)

    return () => clearInterval(timer)
  }, [isAutoPlaying])

  useEffect(() => {
    if (isAutoPlaying && params.vRatio >= 2.0) {
      setIsAutoPlaying(false)
    }
  }, [isAutoPlaying, params.vRatio])

  const chemistry = useTitrationChemistry(params)
  const equilibria = useAqueousEquilibria(params)
  const model = getGaokaoModel('model-titration-balance')
  const quizData = getModelQuizData('model-titration-balance')

  const isTitrationMode = (params.exploreMode ?? 'titration') === 'titration'

  const leftContent = (
    <TitrationLeftPanel
      params={params}
      updateParam={updateParam}
      onReset={handleReset}
    />
  )

  const centerContent =
    params.viewMode === 0 && !isTitrationMode ? (
      <AqueousEquilibriaCenterView params={params} equilibria={equilibria} />
    ) : (
      <TitrationCenterView
        params={params}
        chemistry={chemistry}
        quizData={quizData}
        updateParam={updateParam}
        isAutoPlaying={isAutoPlaying}
        isDropping={isDropping}
        onPlayPause={handlePlayPause}
        onSingleDrop={handleSingleDrop}
        onBulkAdd={handleBulkAdd}
        onReset={handleRestartTitration}
      />
    )

  const rightContent =
    params.viewMode !== 0 || isTitrationMode ? (
      <TitrationRightPanel
        chemistry={chemistry}
        model={model}
      />
    ) : (
      <AqueousEquilibriaRightPanel params={params} equilibria={equilibria} />
    )

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden">
      {/* 统一 Header */}
      <GaokaoToolHeader
        modelId="model-titration-balance"
        viewMode={params.viewMode}
        onViewModeChange={(m) => updateParam('viewMode', m)}
      />

      {/* 主体 ThreePanel 三栏区域 */}
      <div className="flex-1 overflow-hidden">
        <ThreePanel left={leftContent} center={centerContent} right={rightContent} />
      </div>
    </div>
  )
}
