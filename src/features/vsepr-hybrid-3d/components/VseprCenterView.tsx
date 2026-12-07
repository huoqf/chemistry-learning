import React from 'react'
import type { GaokaoPlaybackConfig } from '@/components/Layout/GaokaoModelShell'
import { AnimationControls } from '@/components/UI'
import { WebGLFallback, isWebGLAvailable } from '@/components/Chemistry3D'
import type { VseprMoleculeData, DisplayMode } from '../types'
import { VseprScene } from './3d/VseprScene'
import { VseprCenterLegend } from './VseprCenterLegend'

interface VseprCenterViewProps {
  molecule: VseprMoleculeData
  displayMode: DisplayMode
  showAngleAnnotation: boolean
  showSpaceFilling: boolean
  compressionProgress?: number
  repulsionPlayback?: GaokaoPlaybackConfig
}

/**
 * VSEPR 3D 几何工具中屏容器 (含 3D Canvas、右下角浮动图例与底部标准 AnimationControls)
 */
export const VseprCenterView: React.FC<VseprCenterViewProps> = ({
  molecule,
  displayMode,
  showAngleAnnotation,
  showSpaceFilling,
  compressionProgress = 1,
  repulsionPlayback,
}) => {
  if (!isWebGLAvailable()) {
    return (
      <WebGLFallback description="当前浏览器或环境暂不支持 WebGL 硬件加速，无法直接渲染 3D 杂化轨道与分子构型。请尝试开启浏览器 WebGL 支持或更换现代浏览器。" />
    )
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <VseprScene
          molecule={molecule}
          displayMode={displayMode}
          showAngleAnnotation={showAngleAnnotation}
          showSpaceFilling={showSpaceFilling}
          compressionProgress={compressionProgress}
        />

        <VseprCenterLegend
          displayMode={displayMode}
          showAngleAnnotation={showAngleAnnotation}
          hasLonePairs={molecule.lonePairNodes.length > 0}
          isAngleCompressed={molecule.actualAngle < molecule.theoreticalAngle}
          hasUnhybridizedP={(molecule.unhybridizedPOrbitals?.length ?? 0) > 0}
          hasPiBonds={molecule.piBonds > 0}
          hybridization={molecule.hybridization}
        />
      </div>

      {repulsionPlayback && (
        <div className="shrink-0 px-3 pb-2 pt-1 border-t border-slate-200">
          <AnimationControls
            controlsMode={repulsionPlayback.controlsMode}
            isPlaying={repulsionPlayback.isPlaying}
            speed={repulsionPlayback.speed}
            time={repulsionPlayback.time}
            maxTime={repulsionPlayback.maxTime}
            stages={repulsionPlayback.stages}
            equilibriumReached={repulsionPlayback.equilibriumReached}
            showStepButtons={repulsionPlayback.showStepButtons}
            onPlayPause={repulsionPlayback.onPlayPause}
            onReset={repulsionPlayback.onReset}
            onSpeedChange={repulsionPlayback.onSpeedChange}
            onTimeChange={repulsionPlayback.onTimeChange}
          />
        </div>
      )}
    </div>
  )
}
