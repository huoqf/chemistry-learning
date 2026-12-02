import { describe, it, expect } from 'vitest'
import { ION_DATA, COEXISTENCE_CONFLICTS } from '../constants'
import { FLAME_COLORS } from '@/theme'

describe('无机离子特征检验与共存排斥矩阵数据审计', () => {
  it('应包含 40 种新高考核心阴阳离子全集 (15 阳离子 + 25 阴离子)', () => {
    expect(ION_DATA.length).toBe(40)

    const cations = ION_DATA.filter((i) => i.type === 'cation')
    const anions = ION_DATA.filter((i) => i.type === 'anion')

    expect(cations.length).toBe(15)
    expect(anions.length).toBe(25)

    const cationIds = cations.map((i) => i.id)
    expect(cationIds).toEqual(
      expect.arrayContaining([
        'Fe3+',
        'Fe2+',
        'Cu2+',
        'Al3+',
        'NH4+',
        'Ba2+',
        'Ag+',
        'Mg2+',
        'H+',
        'Na+',
        'K+',
        'Ca2+',
        'Zn2+',
        'Mn2+',
        'Cr3+',
      ])
    )

    const anionIds = anions.map((i) => i.id)
    expect(anionIds).toEqual(
      expect.arrayContaining([
        'SO42-',
        'Cl-',
        'Br-',
        'I-',
        'F-',
        'S2-',
        'CO32-',
        'SO32-',
        'NO3-',
        'OH-',
        'HCO3-',
        '[Al(OH)4]-',
        'ClO-',
        'MnO4-',
        'SiO32-',
        'S2O32-',
        'CH3COO-',
        'NO2-',
        'PO43-',
        'SCN-',
        'HSO3-',
        'HS-',
        'Cr2O72-',
        'CrO42-',
        'C2O42-',
      ])
    )
  })

  it('每种离子的特效试剂、现象、方程式与高考标准答题句式必须完整且规范', () => {
    ION_DATA.forEach((ion) => {
      expect(ion.name).toBeTruthy()
      expect(ion.formula).toBeTruthy()
      expect(ion.colorInSolution).toBeTruthy()
      expect(ion.colorRgb).toBeTruthy()
      expect(ion.testReagent).toBeTruthy()
      expect(ion.testPhenomenon).toBeTruthy()
      expect(ion.testEquation).toBeTruthy()
      expect(ion.interference).toBeTruthy()
      expect(ion.standardProcedure.length).toBeGreaterThan(15)
      expect(ion.reagentOptions).toBeDefined()
      expect(ion.reagentOptions.length).toBeGreaterThanOrEqual(3)
      expect(ion.reagentOptions.some((r) => r.isOptimal)).toBe(true)
    })
  })

  it('共存互斥规则库必须覆盖生成沉淀、氧化还原、剧烈双水解、气体、络合等维度', () => {
    const types = COEXISTENCE_CONFLICTS.map((c) => c.type)
    expect(types).toContain('precipitate')
    expect(types).toContain('redox')
    expect(types).toContain('double-hydrolysis')
    expect(types).toContain('gas')
    expect(types).toContain('complex')

    const alCo3 = COEXISTENCE_CONFLICTS.find(
      (c) =>
        (c.ionA === 'Al3+' && c.ionB === 'CO32-') || (c.ionA === 'CO32-' && c.ionB === 'Al3+')
    )
    expect(alCo3).toBeDefined()
    expect(alCo3?.type).toBe('double-hydrolysis')

    const fe3I = COEXISTENCE_CONFLICTS.find(
      (c) => (c.ionA === 'Fe3+' && c.ionB === 'I-') || (c.ionA === 'I-' && c.ionB === 'Fe3+')
    )
    expect(fe3I).toBeDefined()
    expect(fe3I?.type).toBe('redox')

    const fe3Scn = COEXISTENCE_CONFLICTS.find(
      (c) => (c.ionA === 'Fe3+' && c.ionB === 'SCN-') || (c.ionA === 'SCN-' && c.ionB === 'Fe3+')
    )
    expect(fe3Scn).toBeDefined()
    expect(fe3Scn?.type).toBe('complex')
  })

  it('分步连续滴加必须符合高中化学相变状态转移 (含新增 Cr3+ / Fe2+ 铁氰化钾 / 增补阴离子)', async () => {
    const { computeStepChemistry } = await import('../components/IonMatrixChemistry')

    // 1. Al3+ 两性氢氧化物：少量沉淀 -> 过量完全溶解
    const alStep0 = computeStepChemistry('Al3+', 'al3-naoh-drop', 0, 'rgba(224, 242, 254, 0.45)')
    expect(alStep0.hasPrecipitate).toBe(false)

    const alStep1 = computeStepChemistry('Al3+', 'al3-naoh-drop', 1, 'rgba(224, 242, 254, 0.45)')
    expect(alStep1.hasPrecipitate).toBe(true)
    expect(alStep1.precipitateLevel).toBeGreaterThan(0)

    const alStep2 = computeStepChemistry('Al3+', 'al3-naoh-drop', 2, 'rgba(224, 242, 254, 0.45)')
    expect(alStep2.hasPrecipitate).toBe(false)
    expect(alStep2.precipitateLevel).toBe(0)

    // 2. Cr3+ 两性氢氧化物：少量灰绿沉淀 -> 过量完全溶解为绿色
    const crStep1 = computeStepChemistry('Cr3+', 'cr3-naoh-drop', 1, 'rgba(22, 163, 74, 0.72)')
    expect(crStep1.hasPrecipitate).toBe(true)
    const crStep2 = computeStepChemistry('Cr3+', 'cr3-naoh-drop', 2, 'rgba(22, 163, 74, 0.72)')
    expect(crStep2.hasPrecipitate).toBe(false)

    // 3. Fe2+ 两种标配方法：KSCN+氯水 与 铁氰化钾 K3[Fe(CN)6]
    const fe2Step1 = computeStepChemistry('Fe2+', 'fe2-kscn-cl2', 1, 'rgba(16, 185, 129, 0.7)')
    expect(fe2Step1.fillColor).toContain('16, 185, 129')
    const fe2Step2 = computeStepChemistry('Fe2+', 'fe2-kscn-cl2', 2, 'rgba(16, 185, 129, 0.7)')
    expect(fe2Step2.fillColor).toContain('185, 28, 28')

    const fe2K3 = computeStepChemistry('Fe2+', 'fe2-k3fecn6', 1, 'rgba(16, 185, 129, 0.7)')
    expect(fe2K3.hasPrecipitate).toBe(true)
    expect(fe2K3.precipitateColor).toBe('#1E40AF')

    // 4. SO42- 排除干扰：先加酸无沉淀 -> 后加钡盐白色沉淀
    const so4Step1 = computeStepChemistry('SO42-', 'so4-hcl-bacl2', 1, 'rgba(224, 242, 254, 0.45)')
    expect(so4Step1.hasPrecipitate).toBe(false)
    const so4Step2 = computeStepChemistry('SO42-', 'so4-hcl-bacl2', 2, 'rgba(224, 242, 254, 0.45)')
    expect(so4Step2.hasPrecipitate).toBe(true)

    // 5. MnO4- 与 Cr2O72- 氧化还原褪色/变色
    const mno4Step2 = computeStepChemistry('MnO4-', 'mno4-feso4-acid', 2, 'rgba(126, 34, 206, 0.88)')
    expect(mno4Step2.fillColor).not.toContain('126, 34, 206')

    const cr2o7Step2 = computeStepChemistry('Cr2O72-', 'cr2o7-h2so4-feso4', 2, 'rgba(234, 88, 12, 0.85)')
    expect(cr2o7Step2.fillColor).toContain('22, 163, 74')

    // 6. S2O32- 酸性自身歧化 & SCN- 血红络合
    const s2o3Step2 = computeStepChemistry('S2O32-', 's2o3-h2so4', 2, 'rgba(224, 242, 254, 0.45)')
    expect(s2o3Step2.hasPrecipitate).toBe(true)
    expect(s2o3Step2.hasGas).toBe(true)

    const scnStep1 = computeStepChemistry('SCN-', 'scn-fecl3', 1, 'rgba(224, 242, 254, 0.45)')
    expect(scnStep1.fillColor).toContain('185, 28, 28')
  })

  it('必须完全符合高中化学教材科学事实：萃取双液层、淀粉无沉淀、焰色试验与导气管模式', async () => {
    const { computeStepChemistry } = await import('../components/IonMatrixChemistry')

    // 1. Br- 萃取分层：下层橙红 CCl4，绝无沉淀
    const brStep = computeStepChemistry('Br-', 'br-cl2-ccl4', 1, 'rgba(224, 242, 254, 0.45)')
    expect(brStep.hasPrecipitate).toBe(false)
    expect(brStep.extractionLayer).toBeDefined()
    expect(brStep.extractionLayer?.bottomColor).toContain('234, 88, 12')

    // 2. I- 遇淀粉：溶液变深蓝，无沉淀
    const iStep = computeStepChemistry('I-', 'i-cl2-starch', 1, 'rgba(224, 242, 254, 0.45)')
    expect(iStep.hasPrecipitate).toBe(false)
    expect(iStep.fillColor).toContain('30, 58, 138')

    // 3. [Al(OH)4]- 加强酸与通入 CO2 导气管模式
    const alo2Step1 = computeStepChemistry('[Al(OH)4]-', 'alo2-hcl-drop', 1, 'rgba(224, 242, 254, 0.45)')
    expect(alo2Step1.hasPrecipitate).toBe(true)
    const alo2Step2 = computeStepChemistry('[Al(OH)4]-', 'alo2-hcl-drop', 2, 'rgba(224, 242, 254, 0.45)')
    expect(alo2Step2.hasPrecipitate).toBe(false)

    const alo2Co2 = computeStepChemistry('[Al(OH)4]-', 'alo2-co2', 1, 'rgba(224, 242, 254, 0.45)')
    expect(alo2Co2.deliveryMode).toBe('gas-tube')
    expect(alo2Co2.hasPrecipitate).toBe(true)

    // 4. 焰色试验仅在选中 flame 试剂时激活，选中 NaOH 绝不误激活本生灯
    const naFlame = computeStepChemistry('Na+', 'na-flame', 1, 'rgba(224, 242, 254, 0.45)')
    expect(naFlame.isFlameTest).toBe(true)
    expect(naFlame.flameColor).toBe(FLAME_COLORS.Na)

    const naNaoh0 = computeStepChemistry('Na+', 'na-naoh', 0, 'rgba(224, 242, 254, 0.45)')
    expect(naNaoh0.isFlameTest).toBe(false)

    const kFlame = computeStepChemistry('K+', 'k-flame-cobalt', 1, 'rgba(224, 242, 254, 0.45)')
    expect(kFlame.isFlameTest).toBe(true)
    expect(kFlame.hasCobaltGlass).toBe(true)
  })
})
