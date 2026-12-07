import React, { useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { CANVAS_COLORS } from '@/theme'
import type { VseprMoleculeData, DisplayMode } from '../../types'
import { MoleculeMesh } from './MoleculeMesh'
import { HybridOrbitalMesh } from './HybridOrbitalMesh'
import { LonePairMesh } from './LonePairMesh'
import { BondAngleAnnotation } from './BondAngleAnnotation'
import { VseprPolyhedronFrame } from './VseprPolyhedronFrame'
import { RepulsionVectors } from './RepulsionVectors'

interface SceneInvalidatorProps {
  depsKey: string
}

/** 在 demand 模式下仅于时间轴/状态变化时触发单帧重绘 */
const SceneInvalidator: React.FC<SceneInvalidatorProps> = ({ depsKey }) => {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
  }, [depsKey, invalidate])

  return null
}

interface VseprSceneProps {
  molecule: VseprMoleculeData
  displayMode: DisplayMode
  showAngleAnnotation: boolean
  showSpaceFilling: boolean
  compressionProgress?: number
  className?: string
}

/**
 * 3D VSEPR 场景组件 (全程按需 frameloop="demand"，由外部时间轴驱动形变进度)
 */
export const VseprScene: React.FC<VseprSceneProps> = ({
  molecule,
  displayMode,
  showAngleAnnotation,
  showSpaceFilling,
  compressionProgress = 1,
  className = '',
}) => {
  const centerAtom =
    (molecule.focusCenterAtomId
      ? molecule.atoms.find((a) => a.id === molecule.focusCenterAtomId)
      : undefined) ||
    molecule.atoms.find((a) => a.role === 'center') ||
    molecule.atoms[0]

  const animatedPositions = useMemo(() => {
    if (
      displayMode !== 'repulsion_demo' ||
      !molecule.idealAtomPositions ||
      compressionProgress >= 0.999
    ) {
      return undefined
    }
    const t = Math.max(0, Math.min(1, compressionProgress))
    const map: Record<string, [number, number, number]> = {}
    for (const atom of molecule.atoms) {
      const ideal = molecule.idealAtomPositions[atom.id]
      if (ideal) {
        map[atom.id] = [
          ideal[0] + (atom.position[0] - ideal[0]) * t,
          ideal[1] + (atom.position[1] - ideal[1]) * t,
          ideal[2] + (atom.position[2] - ideal[2]) * t,
        ]
      }
    }
    return map
  }, [displayMode, molecule, compressionProgress])

  const depsKey = `${molecule.id}|${displayMode}|${showAngleAnnotation}|${showSpaceFilling}|${compressionProgress.toFixed(4)}`

  return (
    <div className={`w-full h-full relative select-none ${className}`} style={{ touchAction: 'none' }}>
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{
          position: [2.8, 2.2, 3.2],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        style={{ background: CANVAS_COLORS.objectFillNeutral }}
      >
        <SceneInvalidator depsKey={depsKey} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={0.9} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={0.3} />

        {/* 1. 分子球棍与空间填充模型 (4 种模式基座) */}
        <MoleculeMesh
          atoms={molecule.atoms}
          bonds={molecule.bonds}
          showSpaceFilling={showSpaceFilling}
          animatedPositions={animatedPositions}
        />

        {/* 2. 模式 A: VSEPR 理想模型 (vsepr_cloud) */}
        {displayMode === 'vsepr_cloud' && (
          <>
            {molecule.lonePairNodes.length > 0 && (
              <LonePairMesh
                lonePairs={molecule.lonePairNodes}
                centerPosition={centerAtom.position}
                showRepulsionHalo={false}
              />
            )}
            <VseprPolyhedronFrame
              atoms={molecule.atoms}
              bonds={molecule.bonds}
              lonePairs={molecule.lonePairNodes}
              focusCenterAtomId={molecule.focusCenterAtomId}
            />
          </>
        )}

        {/* 3. 模式 B: 杂化轨道模式 (hybrid_orbital) */}
        {displayMode === 'hybrid_orbital' && (
          <HybridOrbitalMesh
            hybridization={molecule.hybridization}
            atoms={molecule.atoms}
            bonds={molecule.bonds}
            lonePairs={molecule.lonePairNodes}
            unhybridizedPOrbitals={molecule.unhybridizedPOrbitals}
          />
        )}

        {/* 4. 模式 C: 静电排斥演示 (repulsion_demo) */}
        {displayMode === 'repulsion_demo' && (
          <>
            {molecule.lonePairNodes.length > 0 && (
              <LonePairMesh
                lonePairs={molecule.lonePairNodes}
                centerPosition={centerAtom.position}
                showRepulsionHalo={true}
              />
            )}
            <RepulsionVectors
              atoms={molecule.atoms}
              lonePairs={molecule.lonePairNodes}
              isAngleCompressed={molecule.actualAngle < molecule.theoreticalAngle}
              animatedPositions={animatedPositions}
              compressionProgress={compressionProgress}
            />
          </>
        )}

        {/* 5. 3D 空间成键电子对键角标注 */}
        {showAngleAnnotation && (
          <BondAngleAnnotation
            angles={molecule.angles}
            atoms={molecule.atoms}
            animatedPositions={animatedPositions}
            compressionProgress={compressionProgress}
          />
        )}

        {/* 6. 交互控制器 (关闭 damping 满足 demand 模式铁律) */}
        <OrbitControls enableDamping={false} makeDefault />
      </Canvas>
    </div>
  )
}
