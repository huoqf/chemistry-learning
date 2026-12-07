import React, { useMemo } from 'react'
import * as THREE from 'three'
import { Line } from '@react-three/drei'
import type { AtomNode, LonePairNode } from '../../types'
import { CHEMISTRY_COLORS } from '@/theme'

interface RepulsionVectorsProps {
  atoms: AtomNode[]
  lonePairs: LonePairNode[]
  /** 键角是否受到孤电子对净挤压压缩；对称抵消无净挤压时隐藏挤压弧线 */
  isAngleCompressed?: boolean
  animatedPositions?: Record<string, [number, number, number]>
  compressionProgress?: number
}

interface RepulsionArcData {
  points: [number, number, number][]
  arrowPos: [number, number, number]
  arrowQuat: THREE.Quaternion
}

/**
 * 静电排斥力挤压作用矢线组件 (用于 repulsion_demo 模式)
 * 从孤电子对指向成键电子对，绘制排斥压制弧线与末端推力锥形箭头
 */
export const RepulsionVectors: React.FC<RepulsionVectorsProps> = ({
  atoms,
  lonePairs,
  isAngleCompressed = true,
  animatedPositions,
  compressionProgress = 1,
}) => {
  const centerAtom = atoms.find((a) => a.role === 'center') || atoms[0]
  const centerPos = useMemo(
    () => new THREE.Vector3(...(animatedPositions?.[centerAtom.id] ?? centerAtom.position)),
    [centerAtom, animatedPositions],
  )

  const terminalAtoms = useMemo(() => atoms.filter((a) => a.role === 'terminal'), [atoms])

  const repulsionArcs = useMemo(() => {
    const arcs: RepulsionArcData[] = []

    lonePairs.forEach((lp) => {
      const lpRaw = new THREE.Vector3(...lp.direction)
      if (lpRaw.lengthSq() < 1e-6) return
      const lpPos = centerPos.clone().add(lpRaw.normalize().multiplyScalar(1.0))

      terminalAtoms.forEach((tAtom) => {
        const tRawPos = animatedPositions?.[tAtom.id] ?? tAtom.position
        const tPos = new THREE.Vector3(...tRawPos)

        const rawMid = new THREE.Vector3().addVectors(lpPos, tPos).multiplyScalar(0.5)
        const toCenter = centerPos.clone().sub(rawMid)
        const midPoint =
          toCenter.lengthSq() > 1e-6
            ? rawMid.clone().add(toCenter.normalize().multiplyScalar(-0.22))
            : rawMid.clone().add(new THREE.Vector3(0, 0.22, 0))

        const curve = new THREE.QuadraticBezierCurve3(lpPos, midPoint, tPos)
        const points = curve.getPoints(16).map((p) => [p.x, p.y, p.z] as [number, number, number])

        const tipPoint = curve.getPoint(0.84)
        const tangent = curve.getTangent(0.84).normalize()
        const arrowQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent)

        arcs.push({
          points,
          arrowPos: [tipPoint.x, tipPoint.y, tipPoint.z],
          arrowQuat,
        })
      })
    })

    return arcs
  }, [lonePairs, terminalAtoms, centerPos, animatedPositions])

  if (lonePairs.length === 0 || !isAngleCompressed || compressionProgress < 0.03) return null

  return (
    <group>
      {repulsionArcs.map((arc, idx) => (
        <group key={idx}>
          <Line
            points={arc.points}
            color={CHEMISTRY_COLORS.temperature}
            lineWidth={2.5}
            dashed
            dashSize={0.12}
            gapSize={0.08}
          />
          <mesh position={arc.arrowPos} quaternion={arc.arrowQuat}>
            <coneGeometry args={[0.062, 0.17, 12]} />
            <meshStandardMaterial color={CHEMISTRY_COLORS.temperature} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
