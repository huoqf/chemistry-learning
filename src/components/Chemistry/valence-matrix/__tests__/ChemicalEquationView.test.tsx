import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { ChemicalEquationView } from '../ChemicalEquationView'
import { VALENCE_MATRIX_DATA } from '@/data/valence-matrix'

describe('ChemicalEquationView', () => {
  it('应当正确渲染简单离子反应方程式并保留运算符分块', () => {
    const { container } = render(
      <ChemicalEquationView equation="2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻" />
    )
    expect(container.textContent).toContain('2Fe')
    expect(container.innerHTML).toContain('<sup>2+</sup>')
    expect(container.innerHTML).toContain('<sub>2</sub>')
    expect(container.textContent).toContain('+')
    expect(container.textContent).toContain('=')
  })

  it('微粒项应使用 whitespace-nowrap 保持不可切断', () => {
    const { container } = render(
      <ChemicalEquationView equation="Fe + 2Fe³⁺ = 3Fe²⁺" />
    )
    const nowrapSpans = container.querySelectorAll('.whitespace-nowrap')
    expect(nowrapSpans.length).toBeGreaterThanOrEqual(3)
  })

  it('空字符串时不产生崩溃并安全返回空', () => {
    const { container } = render(<ChemicalEquationView equation="" />)
    expect(container.firstChild).toBeNull()
  })

  it('烯烃碳碳双键 CH₂=CH₂ 必须保持在同一个不可分割微粒块内', () => {
    const { container } = render(
      <ChemicalEquationView equation="CH₃CH₂Br + KOH =醇/△= CH₂=CH₂↑ + KBr + H₂O" />
    )
    const nowrapTexts = Array.from(container.querySelectorAll('.whitespace-nowrap')).map(
      el => el.textContent
    )
    expect(nowrapTexts).toContain('CH2=CH2↑')
    expect(container.textContent).toContain('醇/Δ')
  })

  it('带反应条件的可逆/等号连接符应当完整提取条件而不拆散', () => {
    const { container } = render(
      <ChemicalEquationView equation="2SO₂ + O₂ ⇌V₂O₅/450℃⇌ 2SO₃" />
    )
    expect(container.textContent).toContain('V2O5/450℃')
    expect(container.textContent).toContain('⇌')

    const { container: parenContainer } = render(
      <ChemicalEquationView equation="N₂ + 3H₂ ⇌(高温高压/催化剂) 2NH₃" />
    )
    expect(parenContainer.textContent).toContain('高温高压/催化剂')
    expect(parenContainer.textContent).toContain('⇌')
  })

  it('分号分隔的多步方程式应当分行展示', () => {
    const { container } = render(
      <ChemicalEquationView equation="Fe²⁺ + 2OH⁻ = Fe(OH)₂↓ ; 4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃" />
    )
    const rows = container.firstElementChild?.children
    expect(rows?.length).toBe(2)
  })

  it('左侧含碳碳双键 R-CH=CH₂ 时不应与右侧 =条件= 误配对', () => {
    const { container } = render(
      <ChemicalEquationView equation="R-CH=CH₂ + H₂ =Ni/△= R-CH₂-CH₃" />
    )
    const nowrapTexts = Array.from(container.querySelectorAll('.whitespace-nowrap')).map(
      el => el.textContent
    )
    expect(nowrapTexts).toContain('R-CH=CH2')
    expect(nowrapTexts).toContain('R-CH2-CH3')
    expect(container.textContent).toContain('Ni/Δ')
    expect(container.textContent).not.toContain('Ni/△=')
  })

  it('全库 40 元素所有方程式均能无残留 =条件= 或断裂双键正常渲染', () => {
    for (const elem of Object.values(VALENCE_MATRIX_DATA)) {
      const eqs = [
        ...elem.items.map(i => i.equation).filter((e): e is string => Boolean(e)),
        ...elem.transformations.map(t => t.equation),
      ]
      for (const eq of eqs) {
        const { container } = render(<ChemicalEquationView equation={eq} />)
        const nowrapTexts = Array.from(container.querySelectorAll('.whitespace-nowrap')).map(
          el => el.textContent || ''
        )
        for (const token of nowrapTexts) {
          expect(token, `元素 ${elem.symbol} 方程式 "${eq}" 存在残留等号条件片段: "${token}"`).not.toMatch(/^=|=$/)
        }
      }
    }
  })
})
