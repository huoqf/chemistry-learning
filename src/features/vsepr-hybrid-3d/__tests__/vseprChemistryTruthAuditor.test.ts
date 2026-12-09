import { describe, it, expect } from 'vitest'
import { VSEPR_MOLECULE_LIST, VSEPR_MOLECULE_MAP } from '../data/vseprData'
import { computeSpaceFillingScale } from '../data/geometryHelpers'
import { useVseprChemistry } from '../hooks/useVseprChemistry'
import { renderHook } from '@testing-library/react'
import { findClaimViolations } from '@/data/__tests__/helpers/chemistryClaimGuard'
import type { HybridizationType, VseprGeometryType, MolecularGeometryType } from '../types'

/**
 * vseprChemistryTruthAuditor.test.ts
 *
 * 高中化学物质结构 (VSEPR 与杂化轨道) 真理性与新高考命题合规性自动化守门测试套件
 */
describe('母题五：VSEPR 与杂化轨道高中化学真理性守门审计', () => {
  const VALID_VSEPR_GEOMETRY_NAMES: Record<VseprGeometryType, string[]> = {
    linear: ['直线形'],
    trigonal_planar: ['平面三角形'],
    tetrahedral: ['四面体形', '正四面体形'],
    trigonal_bipyramidal: ['三角双锥形'],
    octahedral: ['正八面体形'],
  }

  const VALID_MOLECULAR_GEOMETRY_NAMES: Record<MolecularGeometryType, string[]> = {
    linear: ['直线形', '直线形 (4 原子共线)'],
    trigonal_planar: ['平面三角形', '平面三角形 (全分子共面)'],
    bent: ['V形 (折线形)', 'V形'],
    tetrahedral: ['正四面体形', '正四面体', '四面体形'],
    trigonal_pyramidal: ['三角锥形'],
    square_planar: ['平面正方形'],
    trigonal_bipyramidal: ['三角双锥形'],
    octahedral: ['正八面体形'],
  }

  describe('防线 1：课标孤电子对公式与离子电荷修正守门', () => {
    it('全量 37 种微粒孤电子对数与价层对数必须 100% 满足课标公式', () => {
      expect(VSEPR_MOLECULE_LIST.length).toBe(37)

      VSEPR_MOLECULE_LIST.forEach((mol) => {
        const a = mol.centerValenceElectrons
        const x = mol.terminalAtomCount
        const q = mol.charge

        const chargeOffset = q < 0 ? Math.abs(q) : -q
        const correctedCentralElectrons = a + chargeOffset

        const totalDemand = mol.ligandTerms
          ? mol.ligandTerms.reduce((acc, term) => acc + term.count * term.need, 0)
          : x * mol.terminalAtomElectronNeed

        const expectedLonePairs = (correctedCentralElectrons - totalDemand) / 2
        const expectedTotalPairs = x + expectedLonePairs

        expect(
          mol.lonePairs,
          `微粒 [${mol.formula}] 孤电子对数计算错误：期望 ${expectedLonePairs}，实际 ${mol.lonePairs}`,
        ).toBe(expectedLonePairs)

        expect(mol.lonePairs, `微粒 [${mol.formula}] 孤电子对数不能为负数`).toBeGreaterThanOrEqual(0)

        expect(
          mol.vseprPairs,
          `微粒 [${mol.formula}] 价层对数计算错误：期望 ${expectedTotalPairs}，实际 ${mol.vseprPairs}`,
        ).toBe(expectedTotalPairs)

        expect(
          mol.bondPairs,
          `微粒 [${mol.formula}] σ 键电子对数 (${mol.bondPairs}) 必须等于配位原子数 x (${x})`,
        ).toBe(x)
      })
    })

    it('踩分推导字符串严格匹配课标符号行与代入行', () => {
      VSEPR_MOLECULE_LIST.forEach((mol) => {
        const { result } = renderHook(() => useVseprChemistry(mol))
        const { vseprFormulaText, vseprCalculationSteps } = result.current

        expect(vseprFormulaText, `微粒 [${mol.formula}] KaTeX 公式未遵循课标`).toContain('\\text{价层对数}')
        expect(vseprCalculationSteps, `微粒 [${mol.formula}] 步骤未标明中心价电子 a`).toContain('价电子数 a =')
        expect(vseprCalculationSteps, `微粒 [${mol.formula}] 步骤未标明配位数 x`).toContain('配位原子数 x =')
      })

      const { result: co3Res } = renderHook(() => useVseprChemistry(VSEPR_MOLECULE_MAP.co3_2minus))
      expect(co3Res.current.vseprFormulaText).toContain('a + |q| - xb')
      expect(co3Res.current.vseprFormulaText).toContain('4 + 2 - 3 \\times 2')
    })
  })

  describe('防线 2：高中课标杂化类型与三层归属红线守门', () => {
    it('课标微粒严格映射 sp/sp2/sp3；超价信息素材不得标注 sp3d/sp3d2', () => {
      const EXPECTED_HYBRID: Record<number, HybridizationType> = {
        2: 'sp',
        3: 'sp2',
        4: 'sp3',
        5: 'none',
        6: 'none',
      }

      VSEPR_MOLECULE_LIST.forEach((mol) => {
        const expected = EXPECTED_HYBRID[mol.vseprPairs]
        expect(
          mol.hybridization,
          `微粒 [${mol.formula}] 价层电子对数为 ${mol.vseprPairs}，杂化类型应为 ${expected}`,
        ).toBe(expected)

        if (mol.category === 'Expanded') {
          expect(mol.syllabusTier).toBe('info-material')
          expect(mol.examNotes).toContain('【信息题素材】')
        } else {
          expect(mol.syllabusTier).toBe('curriculum')
        }
      })
    })
  })

  describe('防线 3：新高考阅卷采分术语与化学表述合规守门', () => {
    it('立体构型名称必须符合高考规范，严禁出现非规范"角形"及离子极性混用', () => {
      VSEPR_MOLECULE_LIST.forEach((mol) => {
        expect(mol.molecularGeometryName).not.toContain('(角形)')
        expect(mol.molecularGeometryName).not.toBe('角形')

        const validMolList = VALID_MOLECULAR_GEOMETRY_NAMES[mol.molecularGeometry]
        expect(
          validMolList.includes(mol.molecularGeometryName),
          `微粒 [${mol.formula}] 空间构型术语 [${mol.molecularGeometryName}] 不在高考规范白名单中`,
        ).toBe(true)

        const validVseprList = VALID_VSEPR_GEOMETRY_NAMES[mol.vseprGeometry]
        expect(
          validVseprList.includes(mol.vseprGeometryName),
          `微粒 [${mol.formula}] VSEPR 模型术语 [${mol.vseprGeometryName}] 与类型 [${mol.vseprGeometry}] 不符`,
        ).toBe(true)

        if (mol.category === 'Ion') {
          expect(mol.polarityReason).not.toContain('极性离子')
          expect(mol.polarityReason).not.toContain('正负电荷中心')
          expect(mol.polarityReason).not.toContain('偶极矩')
        }

        const violations = [
          ...findClaimViolations(mol.examNotes),
          ...findClaimViolations(mol.polarityReason),
          ...(mol.piBondNote ? findClaimViolations(mol.piBondNote) : []),
        ]
        expect(violations, `微粒 [${mol.formula}] 触发错误表述守卫`).toEqual([])
      })
    })

    it('无孤电子对分子其 VSEPR 理想模型与实际空间构型类型必须一致', () => {
      VSEPR_MOLECULE_LIST.filter((m) => m.lonePairs === 0).forEach((mol) => {
        expect(mol.vseprGeometry).toBe(mol.molecularGeometry)
      })
    })

    it('含孤电子对分子其实际构型严禁与 VSEPR 模型混淆', () => {
      VSEPR_MOLECULE_LIST.filter((m) => m.lonePairs > 0).forEach((mol) => {
        expect(mol.vseprGeometry as string).not.toBe(mol.molecularGeometry)
      })
    })
  })

  describe('防线 4：孤电子对、电负性与配位成键键角物理规律守门', () => {
    it('同周期 sp³ 杂化严格满足键角递减律：CH₄ > NH₃ > H₂O 且 NH₄⁺ > NH₃ > NH₂⁻', () => {
      expect(VSEPR_MOLECULE_MAP.ch4.actualAngle).toBe(109.5)
      expect(VSEPR_MOLECULE_MAP.nh3.actualAngle).toBeLessThan(VSEPR_MOLECULE_MAP.ch4.actualAngle)
      expect(VSEPR_MOLECULE_MAP.h2o.actualAngle).toBeLessThan(VSEPR_MOLECULE_MAP.nh3.actualAngle)

      expect(VSEPR_MOLECULE_MAP.nh4_plus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.nh3.actualAngle)
      expect(VSEPR_MOLECULE_MAP.nh3.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.nh2_minus.actualAngle)
    })

    it('同中心原子孤电子对挤压规律：SO₃ > SO₂、NO₃⁻ > NO₂⁻、ClO₄⁻ > ClO₃⁻', () => {
      expect(VSEPR_MOLECULE_MAP.so3.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.so2.actualAngle)
      expect(VSEPR_MOLECULE_MAP.no3_minus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.no2_minus.actualAngle)
      expect(VSEPR_MOLECULE_MAP.clo4_minus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.clo3_minus.actualAngle)
    })

    it('电负性影响键角规律：NH₃ > NF₃ > PH₃ 且 H₂O > OF₂ > H₂S，以及畸变/共价键对照规律', () => {
      expect(VSEPR_MOLECULE_MAP.nh3.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.nf3.actualAngle)
      expect(VSEPR_MOLECULE_MAP.nf3.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.ph3.actualAngle)
      expect(VSEPR_MOLECULE_MAP.h2o.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.of2.actualAngle)
      expect(VSEPR_MOLECULE_MAP.of2.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.h2s.actualAngle)
      expect(VSEPR_MOLECULE_MAP.h2o.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.nh2_minus.actualAngle)
      expect(VSEPR_MOLECULE_MAP.cocl2.actualAngle).toBeLessThan(VSEPR_MOLECULE_MAP.hcho.actualAngle)
      expect(VSEPR_MOLECULE_MAP.hcho.actualAngle).toBeLessThan(120)
      expect(VSEPR_MOLECULE_MAP.pcl3.actualAngle).toBeLessThan(109.5)
      expect(VSEPR_MOLECULE_MAP.ccl4.actualAngle).toBe(109.5)
      expect(VSEPR_MOLECULE_MAP.cs2.actualAngle).toBe(180)
    })

    it('配位成键前后对比：NH₄⁺ > NH₃，而 BF₃(120°) > BF₄⁻(109.5°)', () => {
      expect(VSEPR_MOLECULE_MAP.nh4_plus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.nh3.actualAngle)
      expect(VSEPR_MOLECULE_MAP.h3o_plus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.h2o.actualAngle)
      expect(VSEPR_MOLECULE_MAP.so4_2minus.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.so3_2minus.actualAngle)
      expect(VSEPR_MOLECULE_MAP.bf3.actualAngle).toBeGreaterThan(VSEPR_MOLECULE_MAP.bf4_minus.actualAngle)
    })

    it('有孤电子对微粒的实际键角不得大于其理想对称几何键角', () => {
      VSEPR_MOLECULE_LIST.filter((m) => m.lonePairs > 0).forEach((mol) => {
        expect(mol.actualAngle).toBeLessThanOrEqual(mol.theoreticalAngle)
      })
    })
  })

  describe('防线 5：经典等电子体对偶立体构型一致性守门', () => {
    it('等电子体对偶微粒具备相同价层对数、杂化类型与立体构型', () => {
      const isoelectronicPairs = [
        { molA: VSEPR_MOLECULE_MAP.co3_2minus, molB: VSEPR_MOLECULE_MAP.no3_minus, desc: 'CO₃²⁻ 与 NO₃⁻' },
        { molA: VSEPR_MOLECULE_MAP.ch4, molB: VSEPR_MOLECULE_MAP.nh4_plus, desc: 'CH₄ 与 NH₄⁺' },
        { molA: VSEPR_MOLECULE_MAP.nh3, molB: VSEPR_MOLECULE_MAP.h3o_plus, desc: 'NH₃ 与 H₃O⁺' },
        { molA: VSEPR_MOLECULE_MAP.so2, molB: VSEPR_MOLECULE_MAP.o3, desc: 'SO₂ 与 O₃' },
        { molA: VSEPR_MOLECULE_MAP.h2o, molB: VSEPR_MOLECULE_MAP.nh2_minus, desc: 'H₂O 与 NH₂⁻' },
        { molA: VSEPR_MOLECULE_MAP.so4_2minus, molB: VSEPR_MOLECULE_MAP.clo4_minus, desc: 'SO₄²⁻ 与 ClO₄⁻' },
        { molA: VSEPR_MOLECULE_MAP.co2, molB: VSEPR_MOLECULE_MAP.cs2, desc: 'CO₂ 与 CS₂' },
      ]

      isoelectronicPairs.forEach(({ molA, molB, desc }) => {
        expect(molA.vseprPairs, `[${desc}] 价层对数不一致`).toBe(molB.vseprPairs)
        expect(molA.lonePairs, `[${desc}] 孤电子对数不一致`).toBe(molB.lonePairs)
        expect(molA.hybridization, `[${desc}] 杂化轨道不一致`).toBe(molB.hybridization)
        expect(molA.molecularGeometry, `[${desc}] 空间构型不一致`).toBe(molB.molecularGeometry)
      })
    })
  })

  describe('防线 6：3D 空间几何精度、比例模型防悬空与超价排布守门', () => {
    it('全部 37 种微粒的 3D 坐标键角与声明误差 < 0.5°，且比例模型球体 100% 物理交叠', () => {
      VSEPR_MOLECULE_LIST.forEach((mol) => {
        const atomMap = new Map(mol.atoms.map((a) => [a.id, a]))

        if (!mol.isMultiCenter) {
          expect(mol.atoms.length).toBe(mol.terminalAtomCount + 1)
          expect(mol.bonds.length).toBe(mol.terminalAtomCount)
        }

        expect(mol.lonePairNodes.length).toBe(mol.lonePairs)
        expect(mol.angles.length).toBeGreaterThan(0)

        // 校核 3D 坐标角度与标注 angles[].angleDegree 严格一致
        mol.angles.forEach((ang) => {
          const a1 = atomMap.get(ang.atom1Id)!
          const c = atomMap.get(ang.centerAtomId)!
          const a2 = atomMap.get(ang.atom2Id)!
          const v1 = [a1.position[0] - c.position[0], a1.position[1] - c.position[1], a1.position[2] - c.position[2]]
          const v2 = [a2.position[0] - c.position[0], a2.position[1] - c.position[1], a2.position[2] - c.position[2]]
          const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]
          const len1 = Math.hypot(v1[0], v1[1], v1[2])
          const len2 = Math.hypot(v2[0], v2[1], v2[2])
          const deg3D = (Math.acos(Math.max(-1, Math.min(1, dot / (len1 * len2)))) * 180) / Math.PI
          expect(Math.abs(deg3D - ang.angleDegree), `[${mol.formula}] 3D 夹角 ${deg3D.toFixed(2)}° 与声明 ${ang.angleDegree}° 偏差过大`).toBeLessThan(0.5)
        })

        // 校核比例模型下任意成键原子对绝不悬空分离
        const scale = computeSpaceFillingScale(mol.atoms, mol.bonds)
        mol.bonds.forEach((bond) => {
          const a1 = atomMap.get(bond.fromAtomId)!
          const a2 = atomMap.get(bond.toAtomId)!
          const dist = Math.hypot(
            a2.position[0] - a1.position[0],
            a2.position[1] - a1.position[1],
            a2.position[2] - a1.position[2],
          )
          const rSumScaled = (a1.radius + a2.radius) * scale
          expect(
            rSumScaled,
            `[${mol.formula}] 比例模型球体悬空分离: rSum=${rSumScaled.toFixed(3)} <= dist=${dist.toFixed(3)}`,
          ).toBeGreaterThan(dist * 1.1)
        })
      })
    })

    it('超价微粒 XeF₂ 与 XeF₄ 的孤对空间分布严格符合 VSEPR 排斥最小原理', () => {
      const xef2 = VSEPR_MOLECULE_MAP.xef2
      const xef4 = VSEPR_MOLECULE_MAP.xef4

      xef2.lonePairNodes.forEach((lp) => {
        expect(Math.abs(lp.direction[1])).toBeCloseTo(0, 4)
      })
      xef2.atoms
        .filter((a) => a.role === 'terminal')
        .forEach((f) => {
          expect(f.position[0]).toBeCloseTo(0, 4)
          expect(f.position[2]).toBeCloseTo(0, 4)
        })

      xef4.lonePairNodes.forEach((lp) => {
        expect(lp.direction[0]).toBeCloseTo(0, 4)
        expect(lp.direction[2]).toBeCloseTo(0, 4)
        expect(Math.abs(lp.direction[1])).toBeGreaterThan(0.5)
      })
      xef4.atoms
        .filter((a) => a.role === 'terminal')
        .forEach((f) => {
          expect(f.position[1]).toBeCloseTo(0, 4)
        })
    })
  })
})
