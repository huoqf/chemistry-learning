import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { VSEPR_MOLECULE_LIST, VSEPR_MOLECULE_MAP } from '../data/vseprData'
import { useVseprChemistry } from '../hooks/useVseprChemistry'

describe('母题五 VSEPR 与杂化轨道化学正确性测试', () => {
  it('应当包含完整 37 种高考高频分子、离子与信息题素材', () => {
    expect(VSEPR_MOLECULE_LIST.length).toBe(37)
    expect(VSEPR_MOLECULE_MAP.becl2).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.cs2).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.pcl3).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.of2).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.ccl4).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.cocl2).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.o3).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.ph3).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.h2s).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.nf3).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.hcn).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.hcho).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.ch3cl).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.c2h4).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.c2h2).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.no2_minus).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.nh2_minus).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.bf4_minus).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.clo4_minus).toBeDefined()
    expect(VSEPR_MOLECULE_MAP.clo3_minus).toBeDefined()
  })

  it('CO2 (直线形, sp) 键角为 180° 且计算步骤准确', () => {
    const co2 = VSEPR_MOLECULE_MAP.co2
    const { result } = renderHook(() => useVseprChemistry(co2))

    expect(result.current.vseprFormulaText).toContain('2 + \\frac{4 - 2 \\times 2}{2} = 2')
    expect(co2.vseprGeometryName).toBe('直线形')
    expect(co2.molecularGeometryName).toBe('直线形')
    expect(co2.actualAngle).toBe(180)
  })

  it('经典硫系微粒四剑客 (SO2 / SO3 / SO3²⁻ / SO4²⁻) 构型与杂化辨析准确', () => {
    const so2 = VSEPR_MOLECULE_MAP.so2
    const so3 = VSEPR_MOLECULE_MAP.so3
    const so3_2minus = VSEPR_MOLECULE_MAP.so3_2minus
    const so4_2minus = VSEPR_MOLECULE_MAP.so4_2minus

    expect(so2.hybridization).toBe('sp2')
    expect(so2.lonePairs).toBe(1)
    expect(so2.molecularGeometryName).toBe('V形 (折线形)')

    expect(so3.hybridization).toBe('sp2')
    expect(so3.lonePairs).toBe(0)
    expect(so3.molecularGeometryName).toBe('平面三角形')

    expect(so3_2minus.hybridization).toBe('sp3')
    expect(so3_2minus.lonePairs).toBe(1)
    expect(so3_2minus.molecularGeometryName).toBe('三角锥形')

    expect(so4_2minus.hybridization).toBe('sp3')
    expect(so4_2minus.lonePairs).toBe(0)
    expect(so4_2minus.molecularGeometryName).toBe('正四面体形')
  })

  it('稀有气体超价素材 (XeF2 / XeF4) 标为【信息题素材】且不输出超纲杂化', () => {
    const xef2 = VSEPR_MOLECULE_MAP.xef2
    const xef4 = VSEPR_MOLECULE_MAP.xef4

    const { result: rXef2 } = renderHook(() => useVseprChemistry(xef2))
    const { result: rXef4 } = renderHook(() => useVseprChemistry(xef4))

    expect(xef2.vseprPairs).toBe(5)
    expect(xef2.lonePairs).toBe(3)
    expect(xef2.hybridization).toBe('none')
    expect(xef2.molecularGeometryName).toBe('直线形')
    expect(rXef2.current.vseprCalculationSteps).toContain('【信息题素材】')
    expect(rXef2.current.vseprCalculationSteps).not.toContain('sp3d')

    expect(xef4.vseprPairs).toBe(6)
    expect(xef4.lonePairs).toBe(2)
    expect(xef4.hybridization).toBe('none')
    expect(xef4.molecularGeometryName).toBe('平面正方形')
    expect(rXef4.current.vseprCalculationSteps).toContain('【信息题素材】')
    expect(rXef4.current.vseprCalculationSteps).not.toContain('sp3d2')
  })

  describe('高考结构必考：37/37 全表 σ/π 键精确计数与极性判定', () => {
    const SIGMA_PI_TABLE: Record<string, [number, number]> = {
      co2: [2, 2],
      cs2: [2, 2],
      becl2: [2, 0],
      so2: [2, 1],
      o3: [2, 1],
      so3: [3, 1],
      bf3: [3, 0],
      ch4: [4, 0],
      nh3: [3, 0],
      h2o: [2, 0],
      ph3: [3, 0],
      h2s: [2, 0],
      nf3: [3, 0],
      pcl3: [3, 0],
      of2: [2, 0],
      hcn: [2, 2],
      hcho: [3, 1],
      ch3cl: [4, 0],
      ccl4: [4, 0],
      cocl2: [3, 1],
      c2h4: [5, 1],
      c2h2: [3, 2],
      co3_2minus: [3, 1],
      no3_minus: [3, 1],
      no2_minus: [2, 1],
      nh4_plus: [4, 0],
      h3o_plus: [3, 0],
      nh2_minus: [2, 0],
      bf4_minus: [4, 0],
      so4_2minus: [4, 0],
      so3_2minus: [3, 0],
      clo4_minus: [4, 0],
      clo3_minus: [3, 0],
      pcl5: [5, 0],
      sf6: [6, 0],
      xef2: [2, 0],
      xef4: [4, 0],
    }

    it('37/37 全表 σ/π 键计数与平均键级自洽 (Σ bondOrder = σ + π)', () => {
      expect(Object.keys(SIGMA_PI_TABLE).sort()).toEqual(
        VSEPR_MOLECULE_LIST.map((m) => m.id).sort(),
      )

      for (const [id, [sigma, pi]] of Object.entries(SIGMA_PI_TABLE)) {
        const mol = VSEPR_MOLECULE_MAP[id]
        expect(mol).toBeDefined()
        expect(mol.sigmaBonds, `${mol.formula} σ 键数`).toBe(sigma)
        expect(mol.piBonds, `${mol.formula} π 键数`).toBe(pi)
        expect(mol.bonds.length, `${mol.formula} 边数`).toBe(sigma)

        const sumBondOrder = mol.bonds.reduce((acc, b) => acc + b.bondOrder, 0)
        expect(sumBondOrder, `${mol.formula} Σ bondOrder`).toBeCloseTo(sigma + pi, 9)
      }
    })

    it('新高考极性分子反例与非对称陷阱判定准确', () => {
      expect(VSEPR_MOLECULE_MAP.o3.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.hcn.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.hcho.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.ch3cl.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.c2h4.polarity).toBe('nonpolar')
      expect(VSEPR_MOLECULE_MAP.c2h2.polarity).toBe('nonpolar')
      expect(VSEPR_MOLECULE_MAP.becl2.polarity).toBe('nonpolar')
      expect(VSEPR_MOLECULE_MAP.cs2.polarity).toBe('nonpolar')
      expect(VSEPR_MOLECULE_MAP.ccl4.polarity).toBe('nonpolar')
      expect(VSEPR_MOLECULE_MAP.pcl3.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.of2.polarity).toBe('polar')
      expect(VSEPR_MOLECULE_MAP.cocl2.polarity).toBe('polar')
    })

    it('PCl₅ 三角双锥必须给出 90° 与 120° 两套键角，且不声称完全对称', () => {
      const pcl5 = VSEPR_MOLECULE_MAP.pcl5
      const degrees = pcl5.angles.map((a) => a.angleDegree).sort((a, b) => a - b)
      expect(degrees).toEqual([90, 120])

      const { result } = renderHook(() => useVseprChemistry(pcl5))
      expect(result.current.lonePairRepulsionDescription).toContain('90°')
      expect(result.current.lonePairRepulsionDescription).toContain('120°')
      expect(result.current.lonePairRepulsionDescription).not.toContain('完全对称')
    })
  })
})
