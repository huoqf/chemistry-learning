import { describe, it, expect } from 'vitest'
import { ION_DATA } from '../constants'
import { CONFLICT_MAP } from '../data/coexistenceConflictMap'
import { MECHANISM_ITEMS_FLAT } from '../data/mechanismGridData'
import { computeStepChemistry } from '../components/IonMatrixChemistry'
import { COLORLESS_SOLUTION_RGBA, isColoredIon } from '../utils/ionDisplay'

/**
 * inorganicChemistryTruthAuditor.test.ts
 *
 * 高中化学真理性与新高考命题合规性自动化守门测试套件
 */
describe('无机离子与共存互斥矩阵 — 新高考化学真理性自动化守门审计', () => {
  describe('1. 试剂特异性与氧化还原介质铁律', () => {
    it('NO₃⁻ 检验试剂严禁使用浓硫酸，必须使用稀硫酸提供 H⁺', () => {
      const no3 = ION_DATA.find((i) => i.id === 'NO3-')
      expect(no3).toBeDefined()
      expect(no3?.testReagent).toContain('稀硫酸')
      expect(no3?.testReagent).not.toContain('浓硫酸')

      const optimal = no3?.reagentOptions.find((r) => r.isOptimal)
      expect(optimal?.name).toContain('稀硫酸')
      expect(optimal?.name).not.toContain('浓硫酸')
      expect(optimal?.feedback).toMatch(/稀硫酸|酸性条件/)
    })

    it('中性环境下 NO₃⁻ 严禁显示强氧化性', () => {
      const no3 = ION_DATA.find((i) => i.id === 'NO3-')
      const neutralTrap = no3?.reagentOptions.find((r) => r.id === 'no3-cu-only')
      expect(neutralTrap).toBeDefined()
      expect(neutralTrap?.isOptimal).toBe(false)
      expect(neutralTrap?.feedback).toMatch(/中性.*不显氧化性|必须在 H⁺/)
    })

    it('Fe²⁺ 检验必须涵盖“先加 KSCN 不变红再加氯水”以及含 Fe³⁺ 时改用 K₃[Fe(CN)₆]', () => {
      const fe2 = ION_DATA.find((i) => i.id === 'Fe2+')
      expect(fe2).toBeDefined()
      expect(fe2?.standardProcedure).toMatch(/先.*KSCN.*(无明显|不变).*再.*(氯水|H₂O₂|双氧水)/)
      expect(fe2?.standardProcedure).toContain('K₃[Fe(CN)₆]')
      const optimal = fe2?.reagentOptions.find((r) => r.isOptimal)
      expect(optimal?.name).toContain('KSCN')
      expect(optimal?.name).toMatch(/氯水|氧化剂/)
      const k3 = fe2?.reagentOptions.find((r) => r.id === 'fe2-k3fecn6')
      expect(k3?.isOptimal).toBe(true)
      const trap = fe2?.reagentOptions.find((r) => r.id === 'fe2-kscn-only')
      expect(trap?.isOptimal).toBe(false)
    })
  })

  describe('2. 离子方程式书写与教材规范铁律', () => {
    it('氨水体系生成银氨配离子的方程式中，反应物必须规范书写为 NH₃·H₂O 且两边守恒', () => {
      const ag = ION_DATA.find((i) => i.id === 'Ag+')
      expect(ag).toBeDefined()
      expect(ag?.testEquation).toMatch(/NH_3\\cdot H_2O/)
      expect(ag?.testEquation).toContain('2H_2O')
    })

    it('Fe³⁺ 与 SCN⁻ 显色反应必须保留教材原版可逆平衡符号 ⇌', () => {
      const fe3 = ION_DATA.find((i) => i.id === 'Fe3+')
      expect(fe3).toBeDefined()
      expect(fe3?.testEquation).toContain('\\rightleftharpoons')
    })

    it('S₂O₃²⁻ 歧化产物必须包含沉淀号与气体号', () => {
      const s2o3 = ION_DATA.find((i) => i.id === 'S2O32-')
      expect(s2o3).toBeDefined()
      expect(s2o3?.testEquation).toContain('S\\downarrow')
      expect(s2o3?.testEquation).toContain('SO_2\\uparrow')
    })

    it('所有无机加热方程式严禁出现自造符号，NH₄⁺ 加热采用 \\xlongequal{\\Delta}', () => {
      const nh4 = ION_DATA.find((i) => i.id === 'NH4+')
      expect(nh4?.testEquation).toContain('\\xlongequal{\\Delta}')
    })

    it('磷酸根三步酸化与氨盐双水解方程式必须守恒且符合离子方程式规范', () => {
      const hPo4 = CONFLICT_MAP['H+:PO43-']
      expect(hPo4.equation).toContain('HPO_4^{2-} + H^+ \\rightleftharpoons H_2PO_4^-')

      const nh4Alo2 = CONFLICT_MAP['NH4+:[Al(OH)4]-']
      expect(nh4Alo2.equation).toContain('NH_3\\cdot H_2O')

      const agS2o3 = CONFLICT_MAP['Ag+:S2O32-']
      expect(agS2o3.equation).not.toContain('H_2SO_4')
      expect(agS2o3.equation).toContain('2H^+ + SO_4^{2-}')
    })
  })

  describe('3. 高考实验大题“四步标准化模板”守门', () => {
    it('所有 40 种离子的 standardProcedure 必须包含取样、试剂操作、特征现象、结论四要素', () => {
      ION_DATA.forEach((ion) => {
        const text = ion.standardProcedure
        expect(text, `离子 [${ion.id}] 规范答题必须包含取样说明`).toMatch(/取.*(样|液|少量)/)
        expect(text, `离子 [${ion.id}] 规范答题必须包含试剂加入或试验操作`).toMatch(/加|滴|通入|蘸取|灼烧/)
        expect(text, `离子 [${ion.id}] 规范答题必须包含现象描述`).toMatch(/若|出现|生成|产生|变|观察|呈|闻到|气味/)
        expect(text, `离子 [${ion.id}] 规范答题必须包含证明结论`).toMatch(/证明.*含/)
      })
    })

    it('现象描述严禁出现违背高中阅卷标准的超纲或主观词', () => {
      const no2 = ION_DATA.find((i) => i.id === 'NO2-')
      expect(no2?.testPhenomenon).not.toContain('淡蓝色')
      no2?.reagentOptions.forEach((opt) => {
        expect(opt.phenomenon).not.toContain('淡蓝色')
      })

      const ch3coo = ION_DATA.find((i) => i.id === 'CH3COO-')
      expect(ch3coo?.testPhenomenon).not.toMatch(/FeCl.*红褐色沉淀/)
      expect(ch3coo?.testPhenomenon).toMatch(/FeCl.*(深红|配合物)/)
    })
  })

  describe('4. 全量 40 离子 × 全部试剂选项动画相变巡检守门 (严禁串台或无中生有)', () => {
    it('所有无色离子原液 colorRgb 必须保持无色外观，绝不染成红/蓝/黄/紫色', () => {
      ION_DATA.forEach((ion) => {
        if (!isColoredIon(ion.id) && ion.id !== 'Mn2+' && ion.id !== 'NO2-') {
          expect(ion.colorRgb, `[${ion.id}] 为无色离子，原液必须使用无色水相`).toBe(
            COLORLESS_SOLUTION_RGBA
          )
        }
      })
    })

    it('所有 tag === ineffective 的无效试剂绝不允许产生沉淀、气体、试纸变色或异常变色', () => {
      ION_DATA.forEach((ion) => {
        ion.reagentOptions.forEach((opt) => {
          if (opt.tag === 'ineffective') {
            for (const drop of [1, 2]) {
              const st = computeStepChemistry(ion.id, opt.id, drop, ion.colorRgb)
              expect(
                st.hasPrecipitate,
                `无效试剂 [${ion.id} + ${opt.id}] 不得生成沉淀`
              ).toBe(false)
              expect(
                st.hasGas,
                `无效试剂 [${ion.id} + ${opt.id}] 不得产生气体`
              ).toBe(false)
              expect(
                st.litmusChange,
                `无效试剂 [${ion.id} + ${opt.id}] 不得引起石蕊变色`
              ).toBe(false)
              expect(
                st.fillColor,
                `无效试剂 [${ion.id} + ${opt.id}] 不得改变溶液颜色`
              ).toBe(ion.colorRgb)
            }
          }
        })
      })
    })

    it('有沉淀/产气标记的试剂必须在对应动画阶段真实呈现沉淀或气体', () => {
      ION_DATA.forEach((ion) => {
        ion.reagentOptions.forEach((opt) => {
          const s1 = computeStepChemistry(ion.id, opt.id, 1, ion.colorRgb)
          const s2 = computeStepChemistry(ion.id, opt.id, 2, ion.colorRgb)
          if (opt.precipitate) {
            expect(
              s1.hasPrecipitate || s2.hasPrecipitate,
              `[${ion.id} + ${opt.id}] 声明有沉淀但动画未呈现沉淀`
            ).toBe(true)
          }
          if (opt.hasGas) {
            expect(
              s1.hasGas || s2.hasGas,
              `[${ion.id} + ${opt.id}] 声明有气体但动画未呈现气泡`
            ).toBe(true)
          }
        })
      })
    })
  })

  describe('5. 离子共存互斥矩阵分类与化学准确性守门', () => {
    it('所有 conflict 项必须具备明确的高考互斥分类与化学反应方程式/机理解释', () => {
      Object.entries(CONFLICT_MAP).forEach(([pairKey, cell]) => {
        if (cell.status === 'conflict') {
          expect(cell.category, `[${pairKey}] 互斥必须拥有分类且不能为 none`).not.toBe('none')
          expect(cell.reason.length, `[${pairKey}] 互斥必须给出详尽化学原因`).toBeGreaterThanOrEqual(4)
        }
      })
    })

    it('Al³⁺ 与 F⁻ 不发生沉淀互斥，应归类为络合共存 (生成可溶性 [AlF₆]³⁻)', () => {
      const alF = CONFLICT_MAP['Al3+:F-']
      expect(alF).toBeDefined()
      expect(alF.status).toBe('coexist')
      expect(alF.category).toBe('complex')
      expect(alF.equation).toContain('[AlF_6]^{3-}')
      expect(alF.reason).toMatch(/配离子|配位/)
    })

    it('酸性介质诱发的氧化还原陷阱必须标记为 acid-medium-trap，且 Cr₂O₇²⁻ 依新高考口径直接判为氧化还原冲突', () => {
      const acidTraps = Object.values(CONFLICT_MAP).filter(
        (c) => c.category === 'acid-medium-trap'
      )
      expect(acidTraps.length).toBeGreaterThanOrEqual(1)
      acidTraps.forEach((trap) => {
        expect(trap.reason).toMatch(/酸性|H⁺|氧化/)
      })

      const feNo3 = CONFLICT_MAP['Fe2+:NO3-']
      expect(feNo3.category).toBe('acid-medium-trap')

      const feCr2o7 = CONFLICT_MAP['Fe2+:Cr2O72-']
      expect(feCr2o7.status).toBe('conflict')
      expect(feCr2o7.category).toBe('redox')
    })

    it('Al³⁺ 与弱酸根的剧烈双水解必须生成氢氧化铝沉淀与气体/弱酸', () => {
      const alHco3 = CONFLICT_MAP['Al3+:HCO3-']
      expect(alHco3.status).toBe('conflict')
      expect(alHco3.category).toBe('double-hydrolysis')
      expect(alHco3.equation).toContain('Al(OH)_3\\downarrow')
      expect(alHco3.equation).toContain('CO_2\\uparrow')

      const alAlO2 = CONFLICT_MAP['Al3+:[Al(OH)4]-']
      expect(alAlO2.status).toBe('conflict')
      expect(alAlO2.category).toBe('double-hydrolysis')
      expect(alAlO2.equation).toContain('Al(OH)_3\\downarrow')
    })

    it('Cu²⁺ NaOH 沉淀不溶于过量强碱，而浓氨水可过量配位溶解；Ca²⁺ 焰色与沉淀互不串台', () => {
      const cu2 = ION_DATA.find((i) => i.id === 'Cu2+')!
      const cuNaohS2 = computeStepChemistry('Cu2+', 'cu2-naoh', 2, cu2.colorRgb)
      expect(cuNaohS2.hasPrecipitate).toBe(true)

      const cuNh3S1 = computeStepChemistry('Cu2+', 'cu2-nh3-excess', 1, cu2.colorRgb)
      const cuNh3S2 = computeStepChemistry('Cu2+', 'cu2-nh3-excess', 2, cu2.colorRgb)
      expect(cuNh3S1.hasPrecipitate).toBe(true)
      expect(cuNh3S2.hasPrecipitate).toBe(false)

      const ca2 = ION_DATA.find((i) => i.id === 'Ca2+')!
      const caFlame = computeStepChemistry('Ca2+', 'ca-flame', 1, ca2.colorRgb)
      expect(caFlame.deliveryMode).toBe('flame')
      expect(caFlame.hasPrecipitate).toBe(false)

      const caPptS1 = computeStepChemistry('Ca2+', 'ca-na2co3', 1, ca2.colorRgb)
      const caPptS2 = computeStepChemistry('Ca2+', 'ca-na2co3', 2, ca2.colorRgb)
      expect(caPptS1.hasPrecipitate).toBe(true)
      expect(caPptS2.hasPrecipitate).toBe(false)
      expect(caPptS2.hasGas).toBe(true)
    })

    it('MnO₄⁻ + Na₂SO₃ 检验注明稀硫酸酸化；Cr³⁺:ClO⁻ 方程式介质一致且 Fe³⁺+I⁻ 保留可逆号', () => {
      const mno4 = ION_DATA.find((i) => i.id === 'MnO4-')!
      const mno4So3 = mno4.reagentOptions.find((r) => r.id === 'mno4-na2so3')
      expect(mno4So3?.name).toContain('稀硫酸')

      const crClo = CONFLICT_MAP['Cr3+:ClO-']
      const crCloEq = crClo.equation ?? ''
      expect(crCloEq.includes('CrO_4^{2-}') && crCloEq.includes('H^+')).toBe(false)
      expect(crCloEq).toContain('Cr_2O_7^{2-}')

      const fe3I = MECHANISM_ITEMS_FLAT.find((m) => m.id === 'rx-fe3-i')
      expect(fe3I?.equation).toContain('\\rightleftharpoons')
    })
  })
})
