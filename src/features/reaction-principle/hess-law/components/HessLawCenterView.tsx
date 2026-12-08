import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationViewport, useSceneScale } from '@/hooks'
import { CANVAS_PRESETS } from '@/theme'
import type { HessLawParams } from '../types'
import type { UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'
import { HessOverlayScene } from './HessOverlayScene'
import { BondEnergyScene } from './BondEnergyScene'
import { ThermoCompareScene } from './ThermoCompareScene'
import { EnergyProfileView } from './EnergyProfileView'

interface HessLawCenterViewProps {
  params: HessLawParams
  chemistry: UseHessLawChemistryReturn
  animTime: number
  maxTime: number
}

const HessSvgStage: React.FC<{
  params: HessLawParams
  chemistry: UseHessLawChemistryReturn
  progress: number
}> = ({ params, chemistry, progress }) => {
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })
  const sceneScale = useSceneScale({
    vp,
    preset: CANVAS_PRESETS.full,
    anchor: 'center',
    scaleDesign: 1,
  })
  const font = canvasSize.font

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      {params.mode === 'hess-overlay' && (
        <HessOverlayScene
          chemistry={chemistry}
          progress={progress}
          font={font}
          sceneScale={sceneScale}
        />
      )}
      {params.mode === 'bond-energy' && (
        <BondEnergyScene
          chemistry={chemistry}
          bondSolveMode={params.bondSolveMode}
          progress={progress}
          font={font}
          sceneScale={sceneScale}
        />
      )}
      {params.mode === 'thermo-compare' && (
        <ThermoCompareScene
          chemistry={chemistry}
          progress={progress}
          font={font}
          sceneScale={sceneScale}
        />
      )}
    </AnimationSvgCanvas>
  )
}

export const HessLawCenterView: React.FC<HessLawCenterViewProps> = ({
  params,
  chemistry,
  animTime,
  maxTime,
}) => {
  const progress = maxTime > 0 ? Math.max(0, Math.min(1, animTime / maxTime)) : 0

  return (
    <div className="w-full h-full flex flex-col p-3 overflow-hidden">
      {params.mode === 'energy-profile' ? (
        <EnergyProfileView
          chemistry={chemistry}
          hasCatalyst={params.hasCatalyst}
          progress={progress}
        />
      ) : (
        <HessSvgStage params={params} chemistry={chemistry} progress={progress} />
      )}
    </div>
  )
}
