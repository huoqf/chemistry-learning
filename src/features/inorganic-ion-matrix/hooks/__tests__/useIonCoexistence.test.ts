import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useIonCoexistence } from '../useIonCoexistence'

describe('useIonCoexistence', () => {
  it('should detect Ba2+ and SO42- precipitate conflict', () => {
    const { result } = renderHook(() => useIonCoexistence(['Ba2+', 'SO42-']))
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts.length).toBe(1)
    expect(result.current.conflicts[0].type).toBe('precipitate')
  })

  it('should detect Fe3+ and I- redox conflict', () => {
    const { result } = renderHook(() => useIonCoexistence(['Fe3+', 'I-']))
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts[0].type).toBe('redox')
  })

  it('should detect Fe3+ and SCN- complex conflict', () => {
    const { result } = renderHook(() => useIonCoexistence(['Fe3+', 'SCN-']))
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts[0].type).toBe('complex')
  })

  it('should detect Al3+ and CO32- double hydrolysis conflict', () => {
    const { result } = renderHook(() => useIonCoexistence(['Al3+', 'CO32-']))
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts[0].type).toBe('double-hydrolysis')
  })

  it('should detect anion-anion acid-base conflicts (OH- with HCO3-, HSO3-, HS-, Cr2O72-)', () => {
    for (const acidAnion of ['HCO3-', 'HSO3-', 'HS-', 'Cr2O72-']) {
      const { result } = renderHook(() => useIonCoexistence(['OH-', acidAnion]))
      expect(result.current.canCoexist, `OH- 与 ${acidAnion} 必须互斥`).toBe(false)
      expect(result.current.conflicts.length).toBeGreaterThanOrEqual(1)
    }
  })

  it('should allow benign ions to coexist', () => {
    const { result } = renderHook(() => useIonCoexistence(['Fe2+', 'Cl-']))
    expect(result.current.canCoexist).toBe(true)
    expect(result.current.conflicts.length).toBe(0)
  })

  it('should detect multiple compound conflicts in complex multi-ion mixtures', () => {
    const { result } = renderHook(() =>
      useIonCoexistence(['Fe3+', 'I-', 'Ba2+', 'SO42-'])
    )
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts.length).toBe(2)
    const types = result.current.conflicts.map((c) => c.type)
    expect(types).toContain('redox')
    expect(types).toContain('precipitate')
  })

  it('should allow multi-ion benign mixtures to coexist stably', () => {
    const { result } = renderHook(() =>
      useIonCoexistence(['Mg2+', 'NH4+', 'Cl-', 'Br-'])
    )
    expect(result.current.canCoexist).toBe(true)
    expect(result.current.conflicts.length).toBe(0)
    expect(result.current.selectedIonObjects.length).toBe(4)
  })

  it('中性环境下 Fe2+ 与 NO3-/Cr2O72- 不直接触发硬互斥；引入 H+ 酸化后立刻触发三元氧化还原冲突', () => {
    const { result: neutralRes } = renderHook(() => useIonCoexistence(['Fe2+', 'NO3-']))
    expect(neutralRes.current.canCoexist).toBe(true)
    expect(neutralRes.current.conflicts.length).toBe(0)

    const { result: acidRes } = renderHook(() => useIonCoexistence(['Fe2+', 'NO3-', 'H+']))
    expect(acidRes.current.canCoexist).toBe(false)
    expect(acidRes.current.conflicts.some((c) => c.type === 'redox')).toBe(true)
    expect(acidRes.current.conflicts.some((c) => c.equation.includes('3Fe^{2+} + NO_3^- + 4H^+'))).toBe(true)

    const { result: crAcidRes } = renderHook(() => useIonCoexistence(['H+', 'Cr2O72-', 'Fe2+']))
    expect(crAcidRes.current.canCoexist).toBe(false)
    expect(crAcidRes.current.conflicts.some((c) => c.equation.includes('Cr_2O_7^{2-} + 6Fe^{2+} + 14H^+'))).toBe(true)
  })

  it('should detect H+ + MnO4- + Br- and MnO4- + NO2- / C2O42- redox conflicts', () => {
    const { result: mno4Br } = renderHook(() => useIonCoexistence(['H+', 'MnO4-', 'Br-']))
    expect(mno4Br.current.canCoexist).toBe(false)
    expect(mno4Br.current.conflicts.some((c) => c.equation.includes('5Br_2'))).toBe(true)

    const { result: mno4No2 } = renderHook(() => useIonCoexistence(['MnO4-', 'NO2-']))
    expect(mno4No2.current.canCoexist).toBe(false)

    const { result: mno4C2o4 } = renderHook(() => useIonCoexistence(['H+', 'MnO4-', 'C2O42-']))
    expect(mno4C2o4.current.canCoexist).toBe(false)
  })

  it('should correctly allow Ba2+ and [Al(OH)4]- to coexist without false double-hydrolysis', () => {
    const { result } = renderHook(() => useIonCoexistence(['Ba2+', '[Al(OH)4]-']))
    expect(result.current.canCoexist).toBe(true)
    expect(result.current.conflicts.length).toBe(0)
  })

  it('Al3+ 与 F- 形成可溶性氟配离子、Ca2+ 与 [Al(OH)4]- 特例均不误判为硬互斥冲突', () => {
    const { result: rAlF } = renderHook(() => useIonCoexistence(['Al3+', 'F-']))
    expect(rAlF.current.canCoexist).toBe(true)
    expect(rAlF.current.conflicts.length).toBe(0)

    const { result: rCaAlO2 } = renderHook(() => useIonCoexistence(['Ca2+', '[Al(OH)4]-']))
    expect(rCaAlO2.current.canCoexist).toBe(true)
    expect(rCaAlO2.current.conflicts.length).toBe(0)
  })

  it('强酸性介质 (含 H+) 下 MnO4- 与 S2-、ClO- 与 I- 的氧化还原方程式严禁生成 OH-', () => {
    const { result: rMno4S2 } = renderHook(() => useIonCoexistence(['H+', 'MnO4-', 'S2-']))
    expect(rMno4S2.current.canCoexist).toBe(false)
    const eq1 = rMno4S2.current.conflicts.find((c) => c.id === 'redox-MnO4--S2-')?.equation ?? ''
    expect(eq1).toContain('H^+')
    expect(eq1).not.toContain('OH^-')

    const { result: rCloI } = renderHook(() => useIonCoexistence(['H+', 'ClO-', 'I-']))
    expect(rCloI.current.canCoexist).toBe(false)
    const eq2 = rCloI.current.conflicts.find((c) => c.id === 'redox-ClO--I-')?.equation ?? ''
    expect(eq2).toContain('H^+')
    expect(eq2).not.toContain('OH^-')
  })

  it('碱性介质 (含 OH-) 下 ClO- 与 S2O32- 的氧化还原方程式需配平为消耗 OH- 且不产生 H+', () => {
    const { result } = renderHook(() => useIonCoexistence(['OH-', 'ClO-', 'S2O32-']))
    expect(result.current.canCoexist).toBe(false)
    const eq = result.current.conflicts.find((c) => c.id === 'redox-ClO--S2O32-')?.equation ?? ''
    expect(eq).toBe('4ClO^- + S_2O_3^{2-} + 2OH^- = 4Cl^- + 2SO_4^{2-} + H_2O')
    expect(eq).toContain('2OH^-')
    expect(eq).not.toContain('H^+')
  })

  it('阴离子-阴离子强酸制弱酸沉淀：[Al(OH)4]- 与 HCO3- / HSO3- 应判为沉淀互斥', () => {
    const { result: rHco3 } = renderHook(() => useIonCoexistence(['[Al(OH)4]-', 'HCO3-']))
    expect(rHco3.current.canCoexist).toBe(false)
    expect(rHco3.current.conflicts[0].type).toBe('precipitate')
    expect(rHco3.current.conflicts[0].equation).toContain('Al(OH)_3\\downarrow')

    const { result: rHso3 } = renderHook(() => useIonCoexistence(['[Al(OH)4]-', 'HSO3-']))
    expect(rHso3.current.canCoexist).toBe(false)
    expect(rHso3.current.conflicts[0].type).toBe('precipitate')
    expect(rHso3.current.conflicts[0].equation).toContain('Al(OH)_3\\downarrow')
  })

  it('中性介质下 MnO4-/ClO- 与 C2O42- 方程式不写 OH- 作反应物；含 OH- 碱性介质才写 4OH-/2OH-', () => {
    const { result: rMnNeutral } = renderHook(() => useIonCoexistence(['MnO4-', 'C2O42-']))
    const eqMnNeutral = rMnNeutral.current.conflicts.find((c) => c.id === 'redox-MnO4--C2O42-')?.equation ?? ''
    expect(eqMnNeutral).not.toContain('OH^-')
    expect(eqMnNeutral).toContain('HCO_3^-')

    const { result: rMnBase } = renderHook(() => useIonCoexistence(['OH-', 'MnO4-', 'C2O42-']))
    const eqMnBase = rMnBase.current.conflicts.find((c) => c.id === 'redox-MnO4--C2O42-')?.equation ?? ''
    expect(eqMnBase).toContain('+ 4OH^-')

    const { result: rCloNeutral } = renderHook(() => useIonCoexistence(['ClO-', 'C2O42-']))
    const eqCloNeutral = rCloNeutral.current.conflicts.find((c) => c.id === 'redox-ClO--C2O42-')?.equation ?? ''
    expect(eqCloNeutral).not.toContain('OH^-')
    expect(eqCloNeutral).toContain('2HCO_3^-')

    const { result: rCloBase } = renderHook(() => useIonCoexistence(['OH-', 'ClO-', 'C2O42-']))
    const eqCloBase = rCloBase.current.conflicts.find((c) => c.id === 'redox-ClO--C2O42-')?.equation ?? ''
    expect(eqCloBase).toContain('+ 2OH^-')
  })

  it('H+ + NO3- + S2O32- 仅报二元 H+:S2O32- 冲突，不重复生成 trap-h-no3-S2O32-', () => {
    const { result } = renderHook(() => useIonCoexistence(['H+', 'NO3-', 'S2O32-']))
    expect(result.current.canCoexist).toBe(false)
    expect(result.current.conflicts.some((c) => c.id === 'trap-h-no3-S2O32-')).toBe(false)
    expect(result.current.conflicts.length).toBe(1)
  })
})
