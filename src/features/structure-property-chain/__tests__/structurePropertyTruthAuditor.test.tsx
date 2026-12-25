import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDRIDE_PERIOD_SERIES,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '../data/structurePropertyData'
import { StructurePropertyChainCanvas } from '../StructurePropertyChainCanvas'
import { computeStagedScanTemp } from '../hooks/useStructurePropertyChemistry'
import { assertGaokaoModelContract } from '@/test/gaokaoModelContract'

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

  it('4. 9 种离域大 π 键电子数严格满足 totalValenceElectrons - sigmaAndLonePairsElectrons === piSystemCount * electronCountN', () => {
    expect(DELOCALIZED_PI_PRESETS.length).toBe(9)
    DELOCALIZED_PI_PRESETS.forEach((p) => {
      expect(p.syllabusTier).toBe('【信息题素材】')
      expect(
        p.totalValenceElectrons - p.sigmaAndLonePairsElectrons,
        `微粒 ${p.formula} 大 π 键电子数不自洽`
      ).toBe(p.piSystemCount * p.electronCountN)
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
    expect(screen.getAllByText(/共价晶体熔点阶梯/)[0]).toBeDefined()

    fireEvent.click(screen.getByText('氢键与溶解'))
    expect(screen.getAllByText(/分子间氢键 vs 分子内氢键/)[0]).toBeDefined()

    fireEvent.click(screen.getByText('配合物内外界'))
    expect(screen.getAllByText(/四氨合铜/)[0]).toBeDefined()

    // 切换至 6 配位 [Co(NH₃)₅Cl]Cl₂，校验 5 个 NH₃ 与 1 个 Cl⁻ 全部画出
    fireEvent.click(screen.getByText('[Co(NH₃)₅Cl]Cl₂'))
    expect(screen.getAllByText('NH₃').length).toBeGreaterThanOrEqual(5)
    expect(screen.getAllByText('Cl⁻').length).toBeGreaterThanOrEqual(1)

    fireEvent.click(screen.getByText('大π键与酸性'))
    expect(screen.getAllByText(/CO₃²⁻/)[0]).toBeDefined()
  })

  it('7. 配合物外界符号不得退化为裸数字，且 LaTeX 方程式不被整式 \\mathrm 包裹（保证可自动折行）', () => {
    COORDINATION_PRESETS.forEach((c) => {
      expect(c.outerSphereSymbol.trim().length).toBeGreaterThan(0)
      expect(c.outerSphereSymbol).not.toMatch(/^\d+$/)
      expect(c.innerFormula.length).toBeLessThanOrEqual(20)
      expect(c.formationLatex).not.toMatch(/^\\mathrm\{[^}]*=[^}]*\}$/)
      expect(c.ionizationLatex).not.toMatch(/^\\mathrm\{[^}]*=[^}]*\}$/)
    })
  })

  it('8. 四族氢化物周期递变完整且满足 VA 族 SbH₃ > NH₃ 与 IVA 族单调递增', () => {
    expect(HYDRIDE_PERIOD_SERIES.length).toBe(4)
    const va = HYDRIDE_PERIOD_SERIES.find((s) => s.family === 'VA')
    const iva = HYDRIDE_PERIOD_SERIES.find((s) => s.family === 'IVA')
    expect(va).toBeDefined()
    expect(iva).toBeDefined()
    const nh3 = va!.points.find((p) => p.formula === 'NH₃')!
    const sbh3 = va!.points.find((p) => p.formula === 'SbH₃')!
    expect(sbh3.bpC).toBeGreaterThan(nh3.bpC)
    for (let i = 1; i < iva!.points.length; i++) {
      expect(iva!.points[i].bpC).toBeGreaterThan(iva!.points[i - 1].bpC)
    }
  })

  it('9. 氢键 6 个情景图型互不重复，且 HF / 冰 / 乙烷不出现“自身闭合”错误表述', () => {
    const kinds = HYDROGEN_BOND_CASES.map((c) => c.diagramKind)
    expect(new Set(kinds).size).toBe(6)

    render(
      <MemoryRouter>
        <StructurePropertyChainCanvas />
      </MemoryRouter>
    )
    fireEvent.click(screen.getByText('氢键与溶解'))
    for (const label of ['H₂O vs HF 沸点', '冰与水密度反常', '氢键促溶对比']) {
      fireEvent.click(screen.getByText(label))
      expect(screen.queryByText(/自身闭合/)).toBeNull()
    }
  })

  it('10. 符合高考母题通用合约（零告警、播控唯一、无原生 checkbox、跨视角自动回切）', () => {
    assertGaokaoModelContract({
      element: <StructurePropertyChainCanvas />,
      expectedSwitchCount: 0,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByText('配合物内外界'))
      },
    })
  })

  it('11. 四个构-性维度均采用 timed 三阶段播控，禁用无进度条/无暂停的 loop 模式，且对羟基苯甲醛结构正确', () => {
    render(
      <MemoryRouter>
        <StructurePropertyChainCanvas />
      </MemoryRouter>
    )

    for (const tab of ['晶体熔沸点', '氢键与溶解', '配合物内外界', '大π键与酸性']) {
      fireEvent.click(screen.getByText(tab))
      expect(screen.queryByText('循环运行中')).toBeNull()
      expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeDefined()
      expect(screen.getByRole('group', { name: '化学过程阶段' })).toBeDefined()
    }

    fireEvent.click(screen.getByText('氢键与溶解'))
    fireEvent.click(screen.getByText('分子内/间氢键'))
    expect(screen.queryByText('HO—')).toBeNull()
    expect(screen.getAllByText('OHC—').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('—OH').length).toBeGreaterThanOrEqual(2)
  })

  it('12. 分段升温映射确保 Stage 1 不提前熔化、Stage 2 形成对照、Stage 3 全部相变；支链沸点显示液态分子；四族折线含 IVA 对照', () => {
    CRYSTAL_MELTING_GROUPS.filter((g) => !g.isHydrideChart).forEach((g) => {
      const lowest = Math.min(...g.items.map((i) => i.meltingPointC))
      const highest = Math.max(...g.items.map((i) => i.meltingPointC))
      expect(computeStagedScanTemp(g, 0.25), `[${g.id}] Stage 1 不得提前相变`).toBeLessThan(lowest)
      expect(computeStagedScanTemp(g, 0.65), `[${g.id}] Stage 2 末应已跨过低温项`).toBeGreaterThan(lowest)
      expect(computeStagedScanTemp(g, 0.65), `[${g.id}] Stage 2 末不应跨过最高项`).toBeLessThan(highest)
      expect(computeStagedScanTemp(g, 1), `[${g.id}] Stage 3 末应高于最高项`).toBeGreaterThan(highest)
    })

    render(
      <MemoryRouter>
        <StructurePropertyChainCanvas />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByText('支链与沸点'))
    expect(screen.getAllByText('液态分子').length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByText('固态振动')).toBeNull()

    fireEvent.click(screen.getByText('四族氢化物沸点'))
    expect(screen.getAllByText(/CH₄/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/SbH₃/).length).toBeGreaterThanOrEqual(1)
  })
})
