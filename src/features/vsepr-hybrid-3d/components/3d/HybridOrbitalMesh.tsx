import React, { useMemo } from 'react'
import * as THREE from 'three'
import type { HybridizationType, AtomNode, BondEdge, LonePairNode, UnhybridizedPOrbital } from '../../types'
import { CHEMISTRY_COLORS } from '@/theme'

interface HybridOrbitalMeshProps {
  hybridization: HybridizationType
  atoms: AtomNode[]
  bonds: BondEdge[]
  lonePairs: LonePairNode[]
  unhybridizedPOrbitals?: UnhybridizedPOrbital[]
}

interface OrbitalDescriptor {
  origin: THREE.Vector3
  direction: THREE.Vector3
  isLonePair: boolean
}

/**
 * 3D 杂化轨道与未杂化 p 轨道电子云组件
 * - 支持多中心原子（如 C₂H₄ / C₂H₂）
 * - 孤电子对轨道更短更肥大近核，成键杂化轨道修长指向键轴
 * - 含 π 键体系补绘未杂化 p 轨道（紫色哑铃）
 * - 超价信息题素材 (hybridization === 'none') 仅渲染电子域方向包络
 */
export const HybridOrbitalMesh: React.FC<HybridOrbitalMeshProps> = ({
  hybridization,
  atoms,
  bonds,
  lonePairs,
  unhybridizedPOrbitals = [],
}) => {
  const atomMap = useMemo(() => {
    const map = new Map<string, AtomNode>()
    atoms.forEach((a) => map.set(a.id, a))
    return map
  }, [atoms])

  const centerAtoms = useMemo(() => {
    const centers = atoms.filter((a) => a.role === 'center')
    return centers.length > 0 ? centers : atoms.slice(0, 1)
  }, [atoms])

  const orbitals = useMemo(() => {
    const list: OrbitalDescriptor[] = []
    const defaultCenter = centerAtoms[0]

    centerAtoms.forEach((cAtom) => {
      const cPos = new THREE.Vector3(...cAtom.position)
      bonds.forEach((bond) => {
        let targetId: string | null = null
        if (bond.fromAtomId === cAtom.id) targetId = bond.toAtomId
        else if (bond.toAtomId === cAtom.id) targetId = bond.fromAtomId

        if (targetId) {
          const targetAtom = atomMap.get(targetId)
          if (targetAtom) {
            const dir = new THREE.Vector3(...targetAtom.position).sub(cPos)
            if (dir.lengthSq() > 1e-6) {
              list.push({ origin: cPos, direction: dir.normalize(), isLonePair: false })
            }
          }
        }
      })
    })

    lonePairs.forEach((lp) => {
      const host = (lp.atomId && atomMap.get(lp.atomId)) || defaultCenter
      if (!host) return
      const dir = new THREE.Vector3(...lp.direction)
      if (dir.lengthSq() > 1e-6) {
        list.push({
          origin: new THREE.Vector3(...host.position),
          direction: dir.normalize(),
          isLonePair: true,
        })
      }
    })

    return list
  }, [centerAtoms, atomMap, bonds, lonePairs])

  const pOrbitals = useMemo(() => {
    return unhybridizedPOrbitals
      .map((p) => {
        const atom = atomMap.get(p.atomId)
        if (!atom) return null
        const dir = new THREE.Vector3(...p.direction)
        if (dir.lengthSq() < 1e-6) return null
        return {
          origin: new THREE.Vector3(...atom.position),
          direction: dir.normalize(),
        }
      })
      .filter((x): x is { origin: THREE.Vector3; direction: THREE.Vector3 } => x !== null)
  }, [unhybridizedPOrbitals, atomMap])

  const isElectronDomainOnly = hybridization === 'none'

  return (
    <group>
      {/* 1. 杂化轨道 / 电子域包络 */}
      {orbitals.map((item, idx) => {
        const { origin, direction: dir, isLonePair } = item
        const quaternion = new THREE.Quaternion()
        quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)

        // 孤电子对更短更胖更近核，体现对成键电子对的强静电排斥力
        const mainDist = isLonePair ? 0.44 : 0.56
        const mainScale: [number, number, number] = isElectronDomainOnly
          ? [0.36, 0.62, 0.36]
          : isLonePair
            ? [0.46, 0.56, 0.46]
            : [0.27, 0.62, 0.27]

        const mainLobePos = origin.clone().addScaledVector(dir, mainDist)
        const tailLobePos = origin.clone().addScaledVector(dir, -0.14)

        const mainColor = isLonePair ? CHEMISTRY_COLORS.pressure : CHEMISTRY_COLORS.electron
        const tailColor = isLonePair ? CHEMISTRY_COLORS.equilibrium : CHEMISTRY_COLORS.ion

        return (
          <group key={`orb-${idx}`}>
            <mesh position={mainLobePos} quaternion={quaternion} scale={mainScale}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial
                color={mainColor}
                transparent
                opacity={isLonePair ? 0.62 : 0.42}
                emissive={isLonePair ? CHEMISTRY_COLORS.equilibrium : CHEMISTRY_COLORS.electron}
                emissiveIntensity={isLonePair ? 0.28 : 0.06}
                roughness={0.12}
                metalness={0.08}
                side={THREE.DoubleSide}
              />
            </mesh>

            {!isElectronDomainOnly && (
              <mesh position={tailLobePos} quaternion={quaternion} scale={[0.13, 0.22, 0.13]}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshStandardMaterial
                  color={tailColor}
                  transparent
                  opacity={0.32}
                  roughness={0.12}
                  metalness={0.08}
                />
              </mesh>
            )}
          </group>
        )
      })}

      {/* 2. 未杂化 p 轨道（对称哑铃瓣，紫色） */}
      {pOrbitals.map((p, idx) => {
        const quatPos = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.direction)
        const quatNeg = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          p.direction.clone().negate(),
        )
        const lobePosA = p.origin.clone().addScaledVector(p.direction, 0.58)
        const lobePosB = p.origin.clone().addScaledVector(p.direction, -0.58)

        return (
          <group key={`p-orb-${idx}`}>
            <mesh position={lobePosA} quaternion={quatPos} scale={[0.21, 0.48, 0.21]}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshStandardMaterial
                color={CHEMISTRY_COLORS.volume}
                transparent
                opacity={0.38}
                roughness={0.15}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={lobePosB} quaternion={quatNeg} scale={[0.21, 0.48, 0.21]}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshStandardMaterial
                color={CHEMISTRY_COLORS.volume}
                transparent
                opacity={0.38}
                roughness={0.15}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}
