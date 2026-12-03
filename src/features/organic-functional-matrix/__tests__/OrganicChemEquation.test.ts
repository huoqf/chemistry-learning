import { describe, it, expect } from 'vitest'
import katex from 'katex'
import { formatLatexForWrap, prepareEquationLatex } from '../utils/equationFormat'

describe('OrganicChemEquation 有机方程式排版与折行算法测试', () => {
  it('验证长有机方程式（如阿司匹林水解）KaTeX 渲染无错误且正确对齐', () => {
    const aspirinEq = 'CH_3COO-C_6H_4-COOH + 3NaOH \\xrightarrow{\\Delta} CH_3COONa + NaO-C_6H_4-COONa + 2H_2O'

    // 验证 KaTeX 渲染不抛错
    expect(() => {
      katex.renderToString(aspirinEq, {
        throwOnError: true,
        displayMode: false,
      })
    }).not.toThrow()
  })

  it('验证甲酸苯酯银镜反应和二价银氨络离子方程式解析无误', () => {
    const formicEsterSilver = 'HCOO-C_6H_5 + 2[Ag(NH_3)_2]OH \\xrightarrow{\\Delta} (NH_4)_2CO_3 + C_6H_5OH + 2Ag\\downarrow + 2NH_3\\uparrow (银镜产生)'

    // 匹配括号提取现象
    const match = formicEsterSilver.match(/\s*[（(]([\u4e00-\u9fa5a-zA-Z0-9_、，+\-\s]+)[)）]\s*$/)
    expect(match).toBeTruthy()
    expect(match?.[1]).toBe('银镜产生')

    const cleanFormula = formicEsterSilver.slice(0, match!.index).trim()
    expect(() => {
      katex.renderToString(cleanFormula, {
        throwOnError: true,
        displayMode: false,
      })
    }).not.toThrow()
  })

  it('验证带嵌套花括号及 + 号条件的箭头折行与正体化学式输出均能零错误零警告渲染', () => {
    const cases = [
      'R-X + NaOH \\xrightarrow{H_2O, \\Delta} R-OH + NaX',
      "R-CO-R' + H_2 \\xrightarrow{Ni, \\Delta} R-CH(OH)-R'",
      'R-COOH + CH_3OH \\xrightleftharpoons{\\text{浓}H_2SO_4, \\Delta} R-COOCH_3 + H_2O',
      'R-COOCH_3 + H_2O \\xrightarrow{H_2O + H^+, \\Delta} R-COOH + CH_3OH',
      'CH_2=CH_2 + Br_2 \\rightarrow CH_2Br-CH_2Br',
    ]

    for (const eq of cases) {
      const wrapped = formatLatexForWrap(eq)
      expect(wrapped).toContain('\\begin{aligned}')
      const upright = prepareEquationLatex(eq)
      expect(upright).toContain('\\mathrm{')
      expect(() => {
        katex.renderToString(upright, { throwOnError: true, strict: 'error', displayMode: false })
      }).not.toThrow()
    }
    expect(formatLatexForWrap('CH_2=CH_2 + Br_2 \\rightarrow CH_2Br-CH_2Br')).toContain('CH_2=CH_2')
    expect(prepareEquationLatex('n CH_2=CH_2 \\xrightarrow{\\text{引发剂}} -[CH_2-CH_2]_n-')).toContain(
      '\\mathrm{CH}'
    )
  })
})
