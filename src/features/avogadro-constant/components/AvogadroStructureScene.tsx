import React from 'react'
import type { FontScaler } from '@/theme'
import type { AvogadroParams } from '../types'
import { AvogadroCrystalScene } from './AvogadroCrystalScene'
import { AvogadroMoleculeIonScene } from './AvogadroMoleculeIonScene'

interface AvogadroStructureSceneProps {
  structureItem: AvogadroParams['structureItem']
  animTime: number
  font: FontScaler
}

const CRYSTAL_ITEMS = new Set<AvogadroParams['structureItem']>([
  'P4',
  'SiO2',
  'diamond',
  'graphite',
  'ice',
  'S8',
])

/**
 * 2. 结构化学微观几何与成键拓扑路由（按领域内聚拆分至晶体均摊子场景与分子/离子子场景）
 */
export const AvogadroStructureScene: React.FC<AvogadroStructureSceneProps> = ({
  structureItem,
  animTime,
  font,
}) => {
  if (CRYSTAL_ITEMS.has(structureItem)) {
    return (
      <AvogadroCrystalScene
        structureItem={structureItem}
        animTime={animTime}
        font={font}
      />
    )
  }

  return (
    <AvogadroMoleculeIonScene
      structureItem={structureItem}
      animTime={animTime}
      font={font}
    />
  )
}
