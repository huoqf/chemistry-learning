import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '../data/structurePropertyData'
import { StructurePropertyChainCanvas } from '../StructurePropertyChainCanvas'

vi.mock('@/utils/useBreakpoint', () => ({
  useBreakpoint: () => 'standard',
}))

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

describe('structurePropertyTruthAuditor — 构-性因果链科学性与渲染审计', () => {
  it('1. 四大晶体熔沸点阶梯严格单调递减，且包含 VA 族 SbH₃ > NH₃ > AsH₃ > PH₃ 真实沸点排序', () => {
    CRYSTAL_MELTING_GROUPS.forEach((group) => {
      for (let i = 1; i < group.items.length; i++) {
        expect(
          group.items[i - 1].meltingPointC,
          `[${group.id}] ${group.items[i - 1].formula} 熔沸点应高于 ${group.items[i].formula}`
        ).toBeGreaterThan(group.items[i].meltingPointC)
      }
    })

    const hydrides = CRYSTAL_MELTING_GROUPS.find((g) => g.id === 'hydride-anomalies')
    expect(hydrides).toBeDefined()
    const sbh3 = hydrides!.items.find((i) => i.formula === 'SbH₃')
    const nh3 = hydrides!.items.find((i) => i.formula === 'NH₃')
    expect(sbh3!.meltingPointC).toBeGreaterThan(nh3!.meltingPointC)
  })

  it('2. 氢键对照情景中 pairA 聚集力/熔沸点/溶解度均高于 pairB', () => {
    HYDROGEN_BOND_CASES.forEach((c) => {
      expect(c.pairA.numericValue).toBeGreaterThan(c.pairB.numericValue)
    })
  })

  it('3. 配合物内外界电离与 1 mol 消耗 AgNO₃ 沉淀数自洽，且无超纲 dsp²/d²sp³ 术语', () => {
    const co5 = COORDINATION_PRESETS.find((c) => c.id === 'co-5nh3-cl')
    const co4 = COORDINATION_PRESETS.find((c) => c.id === 'co-4nh3-cl2')
    expect(co5?.agclRatioPerMol).toBe(2)
    expect(co4?.agclRatioPerMol).toBe(1)

    COORDINATION_PRESETS.forEach((c) => {
      expect(c.ligandsList.length).toBe(c.coordNumber)
      expect(c.emptyOrbitals).not.toMatch(/dsp²|d²sp³/)
      expect(c.formationLatex).toContain('\\mathrm')
      expect(c.ionizationLatex).toContain('\\mathrm')
    })
  })

  it('4. 6 种离域大 π 键电子数严格满足 totalValenceElectrons - sigmaAndLonePairsElectrons === electronCountN', () => {
    expect(DELOCALIZED_PI_PRESETS.length).toBe(6)
    DELOCALIZED_PI_PRESETS.forEach((p) => {
      expect(
        p.totalValenceElectrons - p.sigmaAndLonePairsElectrons,
        `微粒 ${p.formula} 大 π 键电子数不自洽`
      ).toBe(p.electronCountN)
    })
  })

  it('5. 酸性阶梯组弱酸 pKa 单调递增，强酸 HClO₄/HClO₃ 不写超纲负值 pKa', () => {
    ACIDITY_LADDER_GROUPS.forEach((g) => {
      const numericPkas = g.items.map((item) => item.pKa).filter((v): v is number => v !== null)
      for (let i = 1; i < numericPkas.length; i++) {
        expect(numericPkas[i]).toBeGreaterThan(numericPkas[i - 1])
      }
      g.items.forEach((item) => {
        if (item.pKa !== null) {
          expect(item.pKa).toBeGreaterThan(0)
        }
      })
    })
  })

  it('6. StructurePropertyChainCanvas 四维度切换与 6 配位 SVG 配体完整渲染', () => {
    render(
      <MemoryRouter>
        <StructurePropertyChainCanvas />
      </MemoryRouter>
    )

    expect(screen.getByText('母题十一：构-性因果链（熔沸点·氢键·配合物·大π键）')).toBeDefined()
    expect(screen.getAllByText(/共价晶体熔沸点阶梯/)[0]).toBeDefined()

    fireEvent.click(screen.getByText('氢键与溶解'))
    expect(screen.getAllByText(/分子间氢键 vs 分子内氢键/)[0]).toBeDefined()

    fireEvent.click(screen.getByText('配合物内外界'))
    expect(screen.getAllByText(/四氨合铜/)[0]).toBeDefined()

    // 切换至 6 配位 [Co(NH₃)₅Cl]Cl₂，校验 5 个 NH₃ 与 1 个 Cl⁻ 全部画出
    fireEvent.click(screen.getByText('[Co(NH₃)₅Cl]Cl₂'))
    expect(screen.getAllByText('NH₃').length).toBeGreaterThanOrEqual(5)
    expect(screen.getAllByText('Cl⁻').length).toBeGreaterThanOrEqual(1)

    fireEvent.click(screen.getByText('大π键与酸性'))
    expect(screen.getAllByText(/Π₄⁶/)[0]).toBeDefined()
  })
})
