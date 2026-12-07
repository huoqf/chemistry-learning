import React, { useMemo } from 'react'
import * as THREE from 'three'
import { Line } from '@react-three/drei'
import type { AtomNode, BondEdge, LonePairNode } from '../../types'
import { CHEMISTRY_COLORS } from '@/theme'

interface VseprPolyhedronFrameProps {
  atoms: AtomNode[]
  bonds: BondEdge[]
  lonePairs: LonePairNode[]
  focusCenterAtomId?: string
}

/**
 * VSEPR 理想多面体虚线外框组件 (用于 vsepr_cloud 模式)
 * 仅连接聚焦中心原子直接相连的电子对顶点（成键原子 + 孤电子对顶点）
 */
export const VseprPolyhedronFrame: React.FC<VseprPolyhedronFrameProps> = ({
  atoms,
  bonds,
  lonePairs,
  focusCenterAtomId,
}) => {
  const centerAtom =
    (focusCenterAtomId ? atoms.find((a) => a.id === focusCenterAtomId) : undefined) ||
    atoms.find((a) => a.role === 'center') ||
    atoms[0]
  const centerPos = useMemo(() => new THREE.Vector3(...centerAtom.position), [centerAtom])

  const vertexPositions = useMemo(() => {
    const atomMap = new Map<string, AtomNode>()
    atoms.forEach((a) => atomMap.set(a.id, a))

    const points: THREE.Vector3[] = []
    bonds.forEach((bond) => {
      let neighborId: string | null = null
      if (bond.fromAtomId === centerAtom.id) neighborId = bond.toAtomId
      else if (bond.toAtomId === centerAtom.id) neighborId = bond.fromAtomId
      if (neighborId) {
        const neighbor = atomMap.get(neighborId)
        if (neighbor) points.push(new THREE.Vector3(...neighbor.position))
      }
    })

    lonePairs.forEach((lp) => {
      if (lp.atomId && lp.atomId !== centerAtom.id) return
      const dir = new THREE.Vector3(...lp.direction).normalize()
      const pt = centerPos.clone().add(dir.multiplyScalar(1.3))
      points.push(pt)
    })

    return points
  }, [atoms, bonds, lonePairs, centerAtom.id, centerPos])

  const frameLinePairs = useMemo(() => {
    const pairs: [number, number, number][][] = []
    const n = vertexPositions.length
    if (n < 2) return pairs

    if (n === 2) {
      const p1 = vertexPositions[0].clone().sub(centerPos).multiplyScalar(1.22).add(centerPos)
      const p2 = vertexPositions[1].clone().sub(centerPos).multiplyScalar(1.22).add(centerPos)
      pairs.push([
        [p1.x, p1.y, p1.z],
        [p2.x, p2.y, p2.z],
      ])
      return pairs
    }

    const dirs = vertexPositions.map((pt) => pt.clone().sub(centerPos).normalize())

    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (n >= 5 && dirs[i].dot(dirs[j]) < -0.85) {
          continue
        }
        const p1 = vertexPositions[i]
        const p2 = vertexPositions[j]
        pairs.push([
          [p1.x, p1.y, p1.z],
          [p2.x, p2.y, p2.z],
        ])
      }
    }
    return pairs
  }, [vertexPositions, centerPos])

  return (
    <group>
      {frameLinePairs.map((pair, idx) => (
        <Line
          key={idx}
          points={pair}
          color={CHEMISTRY_COLORS.concentration}
          lineWidth={1.5}
          dashed
          dashSize={0.15}
          gapSize={0.1}
        />
      ))}
    </group>
  )
}
