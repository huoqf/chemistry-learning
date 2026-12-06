/**
 * src/features/electrochemical-twin/components/ElectrochemicalTwinCenterView.tsx
 * 中屏探究视图：基于 CANVAS_PRESETS.full (840x650) 标准设计分辨率
 * - 统一受外部 GaokaoModelShell + useGaokaoTimeline 驱动（暂停即精准定格）
 */

import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationViewport, useSceneScale } from '@/hooks'
import { CANVAS_PRESETS } from '@/theme'
import type { ElectrochemicalParams, QuantResult } from '../types'
import { ClassicTwinScene } from './scenes/ClassicTwinScene'
import { BatteryChargeScene } from './scenes/BatteryChargeScene'
import { MembraneCellScene } from './scenes/MembraneCellScene'
import { QuantitativeSeriesScene } from './scenes/QuantitativeSeriesScene'
import { FuelCellScene } from './scenes/FuelCellScene'
import { CorrosionProtectionScene } from './scenes/CorrosionProtectionScene'

interface Props {
  params: ElectrochemicalParams
  quantResult: QuantResult
  tick: number
  isPlaying: boolean
}

const REF_MAGNITUDES = { electron: 50, ion: 50 }

export const ElectrochemicalTwinCenterView: React.FC<Props> = ({
  params,
  quantResult,
  tick,
  isPlaying,
}) => {
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })

  const sceneScale = useSceneScale({
    vp,
    preset: CANVAS_PRESETS.full,
    anchor: 'center',
    scaleDesign: 1,
    refMagnitudes: REF_MAGNITUDES,
  })

  const f = (size: number) => canvasSize.font(size)

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      {params.mode === 0 && (
        <ClassicTwinScene
          params={params}
          quantResult={quantResult}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
      {params.mode === 1 && (
        <BatteryChargeScene
          params={params}
          quantResult={quantResult}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
      {params.mode === 2 && (
        <MembraneCellScene
          params={params}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
      {params.mode === 3 && (
        <QuantitativeSeriesScene
          params={params}
          quantResult={quantResult}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
      {params.mode === 4 && (
        <FuelCellScene
          params={params}
          quantResult={quantResult}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
      {params.mode === 5 && (
        <CorrosionProtectionScene
          params={params}
          quantResult={quantResult}
          tick={tick}
          isPlaying={isPlaying}
          sceneScale={sceneScale}
          f={f}
        />
      )}
    </AnimationSvgCanvas>
  )
}
