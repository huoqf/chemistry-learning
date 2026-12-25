import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { KatexFormula } from '../KatexFormula'
import { KatexText } from '../KatexText'
import { AdaptiveFormula } from '../AdaptiveFormula'
import { FormulaSection, GaokaoSection, WarningSection } from '../ChemistryPanel'

describe('KatexFormula / AdaptiveFormula / FormulaSection 自适应零滚动守卫测试', () => {
  it('KatexFormula mode="inline" 必须渲染为 <span>，mode="block" 渲染为 <div> 且正确渲染 ρ', () => {
    const { container: inlineContainer } = render(
      <KatexFormula formula={'\\rho = 2.16'} mode="inline" />,
    )
    const inlineNode = inlineContainer.firstElementChild
    expect(inlineNode?.tagName).toBe('SPAN')
    const inlineHtml = inlineContainer.querySelector('.katex-html')?.textContent ?? ''
    expect(inlineHtml).toContain('ρ')
    expect(inlineHtml).not.toContain('rho')

    const { container: blockContainer } = render(
      <KatexFormula formula={'\\rho = 2.16'} mode="block" />,
    )
    const blockNode = blockContainer.firstElementChild
    expect(blockNode?.tagName).toBe('DIV')
  })

  it('<p> 内嵌 <KatexText> 不得产生任何 <div> 子节点（杜绝 DOM 嵌套告警）', () => {
    const { container } = render(
      <p>
        <KatexText text={'密度公式 $\\rho = \\frac{ZM}{a^3 N_{\\text{A}}}$ 单位为 $\\text{g}\\cdot\\text{cm}^{-3}$。'} />
      </p>,
    )
    const p = container.querySelector('p')!
    expect(p.querySelectorAll('div').length).toBe(0)
    expect(p.querySelectorAll('.katex').length).toBe(2)
    const htmlText = Array.from(p.querySelectorAll('.katex-html'))
      .map((el) => el.textContent ?? '')
      .join(' ')
    expect(htmlText).toContain('ρ')
    expect(htmlText).not.toContain('rho')
  })

  it('AdaptiveFormula 仅存在一个 .katex-wrap、内部采用 flex-wrap 且 bare 子项继承外层字号', () => {
    const { container } = render(
      <AdaptiveFormula
        className="text-xs"
        formula={
          '\\begin{aligned} \\rho &= \\frac{4 \\times 58.5 \\times 10^{30}}{564^3 \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{234 \\times 10^{7}}{564^3 \\cdot 6.02} \\end{aligned}'
        }
      />,
    )
    expect(container.querySelectorAll('.katex-wrap').length).toBe(1)
    expect(container.querySelectorAll('.katex-display').length).toBe(0)
    expect(container.querySelectorAll('.katex-wrap > .flex-wrap').length).toBe(2)
    expect(container.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(3)

    // bare 子节点不得强写 text-sm 覆盖外层 text-xs
    const innerSpans = container.querySelectorAll('.katex-wrap > .flex-wrap > span')
    expect(innerSpans.length).toBeGreaterThanOrEqual(3)
    innerSpans.forEach((sp) => {
      expect(sp.className).not.toContain('text-sm')
    })
  })

  it('FormulaSection 接入 AdaptiveFormula 并统一支持 condition 中的 $...$ 与裸 LaTeX', () => {
    const { container } = render(
      <FormulaSection
        formulas={[
          {
            name: '晶胞密度',
            latex: '\\rho = \\frac{4M}{a^3 \\cdot 10^{-30} \\cdot N_{\\text{A}}}',
            condition: '边长以 $\\text{pm}$ 计，$1\\text{ pm} = 10^{-10}\\text{ cm}$',
            note: '纯理论推导式 $\\rho$',
            level: 'core',
          },
          {
            name: '辅助条件测试',
            latex: 'V = a^3',
            condition: 'a = 564\\text{ pm}',
            level: 'derived',
          },
        ]}
      />,
    )
    expect(container.querySelectorAll('.katex-display').length).toBe(0)
    expect(container.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(4)
  })

  it('FormulaSection / GaokaoSection / WarningSection 支持自定义 title 与 defaultExpanded', () => {
    const { container, getByRole } = render(
      <div>
        <FormulaSection
          title="三大守恒推导卡片"
          formulas={[{ name: '电荷守恒', latex: 'c(\\text{H}^+) = c(\\text{OH}^-)', level: 'core' }]}
        />
        <GaokaoSection
          title="四步秒杀法"
          defaultExpanded={false}
          points={[{ text: '第 1 步看限制条件', importance: 'core' }]}
        />
        <WarningSection
          title="暗语破译字典"
          warnings={[{ text: '无色溶液排斥有色离子', level: 'warning' }]}
        />
      </div>,
    )

    expect(container.textContent).toContain('三大守恒推导卡片')
    expect(container.textContent).toContain('四步秒杀法')
    expect(container.textContent).toContain('暗语破译字典')
    // 默认折叠时内容不可见
    expect(container.textContent).not.toContain('第 1 步看限制条件')

    fireEvent.click(getByRole('button', { name: /四步秒杀法/ }))
    expect(container.textContent).toContain('第 1 步看限制条件')
  })

  it('AdaptiveFormula 支持 \\xRightarrow 条件箭头并保留 \\displaystyle', () => {
    const { container } = render(
      <AdaptiveFormula
        formula={'\\mathrm{CH_3CH_2OOC\\text{-}COOCH_2CH_3} \\xRightarrow{\\text{切断酯键}} \\mathrm{HOOC\\text{-}COOH + 2CH_3CH_2OH}'}
      />,
    )
    expect(container.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(2)
    expect(container.textContent).toContain('切断酯键')
  })
})
