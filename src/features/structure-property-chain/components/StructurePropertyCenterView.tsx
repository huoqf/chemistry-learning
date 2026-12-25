import React from 'react'
import { useAnimationViewport } from '@/hooks'
import { CANVAS_PRESETS } from '@/theme'
import type { StructurePropertyParams } from '../types'
import { useStructurePropertyChemistry } from '../hooks/useStructurePropertyChemistry'
import { CrystalMeltingScene } from './CrystalMeltingScene'
import { HydrogenBondScene } from './HydrogenBondScene'
import { CoordinationScene } from './CoordinationScene'
import { PiAcidityScene } from './PiAcidityScene'

interface StructurePropertyCenterViewProps {
  params: StructurePropertyParams
  chemistry: ReturnType<typeof useStructurePropertyChemistry>
  tick: number
}

export const StructurePropertyCenterView: React.FC<StructurePropertyCenterViewProps> = ({
  params,
  chemistry,
  tick,
}) => {
  // 直接解构 vp.designFont (font)，彻底消除 canvasSize.font 的双重缩水
  const { containerRef, vp, font } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })

  return (
    <div className="w-full h-full flex flex-col overflow-hidden p-2">
      {params.exploreMode === 'crystal-mp' && (
        <CrystalMeltingScene
          group={chemistry.activeCrystalGroup}
          hydrideSeries={chemistry.hydridePeriodSeries}
          scanTempC={chemistry.scanTempC}
          hydridePeriodCursor={chemistry.hydridePeriodCursor}
          tick={tick}
          containerRef={containerRef}
          vp={vp}
          font={font}
        />
      )}

      {params.exploreMode === 'hydrogen-bond' && (
        <HydrogenBondScene
          activeCase={chemistry.activeHbondCase}
          progress={chemistry.progress}
          tick={tick}
          containerRef={containerRef}
          vp={vp}
          font={font}
        />
      )}

      {params.exploreMode === 'coordination' && (
        <CoordinationScene
          activeCoord={chemistry.activeCoord}
          progress={chemistry.progress}
          tick={tick}
          containerRef={containerRef}
          vp={vp}
          font={font}
        />
      )}

      {params.exploreMode === 'pi-acidity' && (
        <PiAcidityScene
          activePi={chemistry.activePi}
          activeAcidityGroup={chemistry.activeAcidityGroup}
          progress={chemistry.progress}
          tick={tick}
          containerRef={containerRef}
          vp={vp}
          font={font}
        />
      )}
    </div>
  )
}
