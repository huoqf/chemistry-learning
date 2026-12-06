import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import * as THREE from 'three'
import { useCrystalChemistry } from '../useCrystalChemistry'
import { CRYSTAL_DATA_MAP } from '../../data/crystalData'
import { modelCrystal3dSplit } from '@/data/quiz/model-crystal-3d-split'
import {
  buildCellClippingPlanes,
  buildCellWireframeSegments,
  computeRealDistance,
} from '../../utils/cellGeometry'

describe('母题三：3D晶胞均摊与密度计算严谨性测试', () => {
  it('12 大晶胞完整覆盖四大晶体类型与四大晶系几何原型', () => {
    const all = Object.values(CRYSTAL_DATA_MAP)
    expect(all.length).toBe(12)

    const categories = new Set(all.map((c) => c.crystalCategory))
    expect(categories).toEqual(new Set(['ionic', 'metallic', 'covalent', 'molecular']))

    const geometries = new Set(all.map((c) => c.cellGeometryType))
    expect(geometries).toEqual(
      new Set(['cubic', 'tetragonal', 'hexagonal-parallelepiped', 'hexagonal-prism']),
    )
  })

  it('六方平行六面体晶胞 (Mg) 顶角空间几何均摊份额严谨符合立体几何', () => {
    const mgData = CRYSTAL_DATA_MAP['hcp-mg']
    const { result } = renderHook(() => useCrystalChemistry(mgData, 'algebraic'))

    const mgDetail = result.current.elementDetails.find((d) => d.element === 'Mg')
    expect(mgDetail).toBeDefined()
    expect(mgDetail?.cornerCount).toBe(8)
    expect(mgDetail?.internalCount).toBe(1)
    expect(mgDetail?.netCount).toBe(2)
    expect(mgDetail?.cornerDetailFormula).toBe('4×1/12 + 4×1/6')
    expect(result.current.totalZ).toBe(2)
    expect(result.current.densityAlgebraicLatex).toContain('a^2 c')
    expect(result.current.spaceOccupancyLatex).toContain('\\frac{\\sqrt{2}\\pi}{6}')
    expect(result.current.spaceOccupancyLatex).not.toContain('\\sqrt{18}')
  })

  it('正六棱柱惯用晶胞 (Mg) Z=6 且理论密度与六方平行六面体严格一致', () => {
    const hcp = CRYSTAL_DATA_MAP['hcp-mg']
    const prism = CRYSTAL_DATA_MAP['hex-prism-mg']

    const { result: resHcp } = renderHook(() => useCrystalChemistry(hcp, 'algebraic'))
    const { result: resPrism } = renderHook(() => useCrystalChemistry(prism, 'algebraic'))

    const mgPrism = resPrism.current.elementDetails.find((d) => d.element === 'Mg')
    expect(mgPrism?.cornerCount).toBe(12)
    expect(mgPrism?.faceCount).toBe(2)
    expect(mgPrism?.internalCount).toBe(3)
    expect(mgPrism?.netCount).toBe(6)
    expect(resPrism.current.totalZ).toBe(6)
    expect(resPrism.current.densityValue).toBeCloseTo(resHcp.current.densityValue, 6)
  })

  it('四方晶系 (TiO₂ 金红石) 均摊、化学式、体积与理论密度计算准确', () => {
    const tio2 = CRYSTAL_DATA_MAP['tio2-tetragonal']
    const { result } = renderHook(() => useCrystalChemistry(tio2, 'algebraic', 'nm'))

    const ti = result.current.elementDetails.find((d) => d.element === 'Ti⁴⁺')
    const o = result.current.elementDetails.find((d) => d.element === 'O²⁻')
    expect(ti?.netCount).toBe(2)
    expect(o?.netCount).toBe(4)
    expect(result.current.totalZ).toBe(2)
    expect(result.current.formulaRatioStr).toBe('Ti₂O₄ ➔ 2 TiO₂')
    expect(result.current.densityAlgebraicLatex).toContain('a^2 c \\cdot 10^{-21}')
    expect(result.current.densityValue).toBeCloseTo(4.26, 1)
  })

  it('分子晶体干冰 (CO₂) 均摊表仅统计 CO₂ 分子 (Z=4) 且不重复计入卫星 O 原子', () => {
    const co2 = CRYSTAL_DATA_MAP['co2']
    const { result } = renderHook(() => useCrystalChemistry(co2, 'numerical'))

    expect(result.current.elementDetails.length).toBe(1)
    expect(result.current.elementDetails[0]?.element).toBe('CO₂')
    expect(result.current.elementDetails[0]?.netCount).toBe(4)
    expect(result.current.totalZ).toBe(4)
    expect(result.current.densityValue).toBeCloseTo(1.647, 2)
  })

  it('pm 与 nm 单位切换不改变理论密度数值，仅切换 10^-30 / 10^-21 换算因子', () => {
    const nacl = CRYSTAL_DATA_MAP['nacl']
    const { result: resPm } = renderHook(() => useCrystalChemistry(nacl, 'algebraic', 'pm'))
    const { result: resNm } = renderHook(() => useCrystalChemistry(nacl, 'algebraic', 'nm'))

    expect(resPm.current.unitScaleExponent).toBe(-30)
    expect(resNm.current.unitScaleExponent).toBe(-21)
    expect(resPm.current.densityAlgebraicLatex).toContain('10^{-30}')
    expect(resNm.current.densityAlgebraicLatex).toContain('10^{-21}')
    expect(resPm.current.densityValue).toBeCloseTo(resNm.current.densityValue, 8)
  })

  it('立方晶系 (CaTiO3 钙钛矿) 均摊净数与化学式吻合，且满足双相切与离子半径大小顺序', () => {
    const data = CRYSTAL_DATA_MAP['catio3']
    const { result } = renderHook(() => useCrystalChemistry(data, 'algebraic'))

    const ti = result.current.elementDetails.find((d) => d.element === 'Ti⁴⁺')
    const ca = result.current.elementDetails.find((d) => d.element === 'Ca²⁺')
    const o = result.current.elementDetails.find((d) => d.element === 'O²⁻')

    expect(ti?.netCount).toBe(1)
    expect(ca?.netCount).toBe(1)
    expect(o?.netCount).toBe(3)
    expect(result.current.totalZ).toBe(1)
    expect(result.current.densityAlgebraicLatex).toContain('a^3 \\cdot 10^{-30}')

    const rTi = data.tangentRadii['Ti⁴⁺']
    const rO = data.tangentRadii['O²⁻']
    const rCa = data.tangentRadii['Ca²⁺']
    expect(rO).toBeGreaterThan(rCa)
    expect(rCa).toBeGreaterThan(rTi)
    expect(rTi + rO).toBeCloseTo(0.5, 3)
    expect(rCa + rO).toBeCloseTo(Math.SQRT2 / 2, 3)
  })

  it('CaF₂ 萤石满足 r(F⁻) > r(Ca²⁺) 且小立方体体对角线相切约束成立', () => {
    const caf2 = CRYSTAL_DATA_MAP['caf2']
    const rCa = caf2.tangentRadii['Ca²⁺']
    const rF = caf2.tangentRadii['F⁻']
    expect(rF).toBeGreaterThan(rCa)
    expect(rCa + rF).toBeCloseTo(Math.sqrt(3) / 4, 3)
  })

  it('NaCl 晶胞配位键起点必须精准指向体心 Na⁺ (index=26)', () => {
    const nacl = CRYSTAL_DATA_MAP['nacl']
    expect(nacl.atoms[26]?.id).toBe('na-b0')
    expect(nacl.bonds).toBeDefined()
    for (const bond of nacl.bonds ?? []) {
      expect(bond.fromIndex).toBe(26)
      expect(nacl.atoms[bond.toIndex]?.locationType).toBe('face')
    }
  })

  it('3D 立体剖切平面与线框、双微粒空间测距几何精确无误', () => {
    const origin = new THREE.Vector3(0, 0, 0)
    for (const crystal of Object.values(CRYSTAL_DATA_MAP)) {
      const planes = buildCellClippingPlanes(crystal, 0)
      const segments = buildCellWireframeSegments(crystal)
      if (crystal.cellGeometryType === 'hexagonal-prism') {
        expect(planes.length).toBe(8)
        expect(segments.length).toBe(18)
      } else {
        expect(planes.length).toBe(6)
        expect(segments.length).toBe(12)
      }
      for (const p of planes) {
        expect(p.distanceToPoint(origin)).toBeGreaterThan(0)
      }
    }

    const diamond = CRYSTAL_DATA_MAP['diamond']
    const dCC = computeRealDistance([0, 0, 0], [0.25, 0.25, 0.25], diamond, 'pm')
    expect(dCC.symbolicFormula).toBe('\\frac{\\sqrt{3}}{4}a')
    expect(dCC.distancePm).toBeCloseTo((Math.sqrt(3) / 4) * 357, 3)

    const mg = CRYSTAL_DATA_MAP['hcp-mg']
    const dMgLayer = computeRealDistance([1 / 3, 2 / 3, 0.5], [0, 1, 1], mg, 'pm')
    const expectedMgLayer = Math.sqrt((321 * 321) / 3 + (521 / 2) * (521 / 2))
    expect(dMgLayer.distancePm).toBeCloseTo(expectedMgLayer, 3)
  })

  it('母题三题库无错配插图、无剧透、无化学失真、无漏转义控制字符与裸露符号', () => {
    const step2 = modelCrystal3dSplit.scoringSteps.find((s) => s.id === 'step-2')
    expect(step2?.revealFormulaAfterSubmit).toBe(true)
    expect(step2?.placeholder).not.toBe('-30')

    const serialized = JSON.stringify(modelCrystal3dSplit)
    expect(serialized).not.toContain('C-C 单键')
    expect(serialized).not.toContain('M_m')
    expect(serialized).not.toMatch(/[^\\]N_A/)
    // 确保没有任何因 JS 单反斜杠引起的控制字符（\t \f \r \b）
    const hasControlChar = Array.from(serialized).some((ch) =>
      [8, 9, 11, 12, 13].includes(ch.charCodeAt(0)),
    )
    expect(hasControlChar).toBe(false)

    for (const quiz of modelCrystal3dSplit.variantQuizzes) {
      expect(quiz.diagramType).toBeUndefined()
      expect(quiz.diagramConfig).toBeUndefined()
    }
  })

  it('右屏必须复用共享 FormulaSection 与 WarningSection，禁止嵌套滚动条与缩小公式字号', () => {
    const rightPanelSrc =
      Object.values(
        import.meta.glob<string>('../../components/Crystal3DRightPanel.tsx', {
          query: '?raw',
          import: 'default',
          eager: true,
        }),
      )[0] ?? ''
    expect(rightPanelSrc.length).toBeGreaterThan(100)
    expect(rightPanelSrc).toContain('FormulaSection')
    expect(rightPanelSrc).toContain('WarningSection')
    expect(rightPanelSrc).not.toContain('overflow-x-auto')
    expect(rightPanelSrc).not.toContain('!text-xs')
    expect(rightPanelSrc).not.toContain('10^{calcResult.unitScaleExponent}')

    // 验证全部 12 晶胞 × 2 模式 × 2 单位下的导出公式均为规范多行 aligned 且无控制字符
    for (const crystal of Object.values(CRYSTAL_DATA_MAP)) {
      for (const unit of ['pm', 'nm'] as const) {
        const { result } = renderHook(() =>
          useCrystalChemistry(crystal, 'numerical', unit),
        )
        expect(result.current.cellMassLatex).toContain('\\begin{aligned}')
        expect(result.current.cellVolumeLatex).toContain('\\begin{aligned}')
        expect(result.current.densityNumericalLatex).toContain('\\begin{aligned}')
        if (result.current.spaceOccupancyLatex) {
          expect(result.current.spaceOccupancyLatex).toContain('\\begin{aligned}')
        }
        const allLatex = [
          result.current.cellMassLatex,
          result.current.cellVolumeLatex,
          result.current.densityAlgebraicLatex,
          result.current.densityNumericalLatex,
          result.current.naReverseFormulaLatex,
          result.current.spaceOccupancyLatex ?? '',
        ].join(' ')
        const hasCtrl = Array.from(allLatex).some((ch) =>
          [8, 9, 11, 12, 13].includes(ch.charCodeAt(0)),
        )
        expect(hasCtrl).toBe(false)
      }
    }
  })
})
