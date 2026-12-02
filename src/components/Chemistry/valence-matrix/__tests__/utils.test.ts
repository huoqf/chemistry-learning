import { describe, it, expect } from 'vitest'
import {
  formatValenceLabel,
  findShortestTransformationPath,
  summarizeTransformationDirections,
  computeEdgeCurveOffset,
  getSubstancePhysicalState,
} from '../utils'
import { VALENCE_MATRIX_DATA } from '@/data/valence-matrix'

describe('valence-matrix utils', () => {
  it('formatValenceLabel 正确格式化正负价与 Fe₃O₄ 混合价态', () => {
    expect(formatValenceLabel(0)).toBe('0')
    expect(formatValenceLabel(3)).toBe('+3')
    expect(formatValenceLabel(-2)).toBe('-2')
    expect(formatValenceLabel(2.67)).toBe('+2/+3 (均 +8/3)')
  })

  it('findShortestTransformationPath 能够推演最短多步级联转化路径', () => {
    const feCfg = VALENCE_MATRIX_DATA['Fe']
    // FeO -> Fe(OH)2 (两步：FeO -> FeSO4/FeCl2 -> Fe(OH)2)
    const path = findShortestTransformationPath(
      feCfg.items,
      feCfg.transformations,
      'FeO',
      'Fe(OH)₂',
      3
    )
    expect(path).not.toBeNull()
    expect(path!.length).toBe(2)
    expect(path![0].id).toBe('t-fe-9')
    expect(path![1].id).toBe('t-fe-5')
  })

  it('summarizeTransformationDirections 区分同价转化与纵向变价转化', () => {
    const clCfg = VALENCE_MATRIX_DATA['Cl']
    const summary = summarizeTransformationDirections(clCfg.items, clCfg.transformations)
    expect(summary.sameValenceCount).toBeGreaterThanOrEqual(2)
    expect(summary.redoxShiftCount).toBeGreaterThanOrEqual(7)
  })

  it('computeEdgeCurveOffset 保证双向平行转化边控制点分居连线两侧绝不重合', () => {
    // 设节点 A=(0, 0), B=(100, 0)
    // A -> B: dx = 100, dy = 0 => 左法线 (nx, ny) = (0, 1)
    const offAB = computeEdgeCurveOffset(1, 0, true)
    const midY_AB = 0 + 1 * offAB

    // B -> A: dx = -100, dy = 0 => 左法线 (nx, ny) = (0, -1)
    const offBA = computeEdgeCurveOffset(1, 0, true)
    const midY_BA = 0 + (-1) * offBA

    expect(midY_AB).toBeGreaterThan(0)
    expect(midY_BA).toBeLessThan(0)
    expect(Math.abs(midY_AB - midY_BA)).toBeGreaterThan(30)
  })

  it('getSubstancePhysicalState 正确识别带中文斜杠括号的气体物质且全库气体节点不误判为水溶液', () => {
    const asH3 = VALENCE_MATRIX_DATA['As'].items.find(i => i.substance.includes('AsH₃'))!
    const h2Se = VALENCE_MATRIX_DATA['Se'].items.find(i => i.substance.includes('H₂Se'))!

    expect(getSubstancePhysicalState(asH3)).toBe('气态分子 (气体)')
    expect(getSubstancePhysicalState(h2Se)).toBe('气态分子 (气体)')

    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.items.forEach(item => {
        if (item.colorText.includes('气体') && !item.colorText.includes('溶液')) {
          expect(
            getSubstancePhysicalState(item),
            `[${elem.symbol}] ${item.substance} 外观为 "${item.colorText}"，绝不应判为澄清离子水溶液`
          ).not.toBe('澄清离子水溶液')
        }
      })
    })
  })
})
