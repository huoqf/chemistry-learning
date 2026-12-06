import { describe, it, expect } from 'vitest'
import katex from 'katex'
import {
  formatChemicalEquation,
  splitTopLevelPlus,
  estimateVisualWidth,
  tokenizeFormulaForFlexWrap,
} from '../chemicalEquationFormatter'
import { CRYSTAL_DATA_MAP } from '@/features/crystal-3d-split/data/crystalData'
import { ION_DATA } from '@/features/inorganic-ion-matrix/constants'
import { toChemistryUprightLatex, parseEquationSteps } from '@/features/inorganic-ion-matrix/utils/equationLatex'
import { FUNCTIONAL_GROUPS } from '@/features/organic-functional-matrix/constants'
import { formatChemLatexToUpright, parseEquationSteps as parseOrganicSteps } from '@/features/organic-functional-matrix/utils/equationFormat'

describe('chemicalEquationFormatter', () => {
  it('should not split ionic signs in splitTopLevelPlus', () => {
    const expr = '5SO_4^{2-} + 2Mn^{2+} + 4H^+'
    const parts = splitTopLevelPlus(expr)
    expect(parts).toEqual(['5SO_4^{2-}', '2Mn^{2+}', '4H^+'])
  })

  it('should preserve short chemical equations in single line', () => {
    const eq = 'Cl_2 + H_2O = HCl + HClO'
    const result = formatChemicalEquation(eq, 26)
    expect(result).toBe(eq)
  })

  it('should wrap long chemical equation at connector and plus signs according to textbook rules', () => {
    const eq = '2Fe + 6H_2SO_4(\\text{浓}) \\xrightarrow{\\Delta} Fe_2(SO_4)_3 + 3SO_2\\uparrow + 6H_2O'
    const result = formatChemicalEquation(eq, 22)
    expect(result).toContain('\\begin{aligned}')
    expect(result).toContain('2Fe + 6H_2SO_4(\\text{浓})')
    expect(result).toContain('\\xrightarrow{\\Delta}')
    expect(result).toContain('Fe_2(SO_4)_3')
    expect(result).toContain('3SO_2\\uparrow')
    expect(result).toContain('6H_2O')
  })

  it('should wrap organic equations cleanly without breaking groups', () => {
    const eq = 'CH_3CH_2CH_2CH_2Br + NaOH \\xrightarrow{H_2O, \\Delta} CH_3CH_2CH_2CH_2OH + NaBr'
    const result = formatChemicalEquation(eq, 22)
    expect(result).toContain('\\begin{aligned}')
    expect(result).toContain('CH_3CH_2CH_2CH_2Br + NaOH')
    expect(result).toContain('CH_3CH_2CH_2CH_2OH')
    expect(result).toContain('+ NaBr')
  })

  it('should preserve nested braces in \\xrightarrow without truncation', () => {
    const eq = 'R-COOH + CH_3OH \\xrightleftharpoons{\\text{浓}\\text{H}_2\\text{SO}_4, \\Delta} R-COOCH_3 + H_2O'
    const result = formatChemicalEquation(eq, 20)
    expect(result).toContain('\\xrightleftharpoons{\\text{浓}\\text{H}_2\\text{SO}_4, \\Delta}')
    expect(() => katex.renderToString(result, { throwOnError: true })).not.toThrow()
  })

  it('should estimate \\frac visual width as max(num, den) rather than sum', () => {
    const fracWidth = estimateVisualWidth('\\frac{2M}{a^3}')
    expect(fracWidth).toBeLessThanOrEqual(4)
  })

  it('tokenizeFormulaForFlexWrap should protect upright organic double bonds, \\left|\\right|, \\text{} parens, and strip \\quad', () => {
    const uprightAlkene = '\\mathrm{CH}_2=\\mathrm{CH}_2 + \\mathrm{Br}_2 \\rightarrow \\mathrm{CH}_2\\mathrm{Br}\\text{-}\\mathrm{CH}_2\\mathrm{Br}'
    const alkeneRows = tokenizeFormulaForFlexWrap(uprightAlkene)
    expect(alkeneRows[0].tokens[0]).toBe('\\mathrm{CH}_2=\\mathrm{CH}_2')

    const carbonyl = '\\mathrm{R}\\text{-}\\mathrm{C}=\\mathrm{O} + \\mathrm{H}_2'
    const carbonylRows = tokenizeFormulaForFlexWrap(carbonyl)
    expect(carbonylRows[0].tokens[0]).toBe('\\mathrm{R}\\text{-}\\mathrm{C}=\\mathrm{O}')

    const alignedWithLeadingSpace = '\\begin{aligned}\n  & a \\\\\n  & \\quad = b\n\\end{aligned}'
    const alignedRows = tokenizeFormulaForFlexWrap(alignedWithLeadingSpace)
    expect(alignedRows[1].indent).toBe(true)
    expect(alignedRows[1].tokens[0]).toBe('= b')

    const absExpr = '\\left| a + b \\right| = c'
    const absRows = tokenizeFormulaForFlexWrap(absExpr)
    expect(absRows[0].tokens).toEqual(['\\left| a + b \\right|', '= c'])

    const textParen = '\\text{1) 注意} + x = y'
    const textParenRows = tokenizeFormulaForFlexWrap(textParen)
    expect(textParenRows[0].tokens).toEqual(['\\text{1) 注意}', '+ x', '= y'])
  })

  it('全库真实方程式压力测试：晶胞、无机离子、有机官能团全部原子块均能通过 KaTeX 严格渲染', () => {
    const allLatex: string[] = []

    for (const c of Object.values(CRYSTAL_DATA_MAP)) {
      allLatex.push(c.tangentFormulaLatex)
    }

    for (const ion of ION_DATA) {
      for (const r of ion.reagentOptions) {
        if (!r.equation) continue
        for (const step of parseEquationSteps(r.equation)) {
          if (!step.isPlainDescription) {
            allLatex.push(toChemistryUprightLatex(step.cleanFormula))
          }
        }
      }
    }

    for (const fg of FUNCTIONAL_GROUPS) {
      if (!fg.testEquation) continue
      for (const step of parseOrganicSteps(fg.testEquation)) {
        allLatex.push(formatChemLatexToUpright(step.cleanFormula))
      }
    }

    expect(allLatex.length).toBeGreaterThan(50)
    for (const latex of allLatex) {
      const rows = tokenizeFormulaForFlexWrap(latex)
      expect(rows.length).toBeGreaterThan(0)
      for (const row of rows) {
        for (const token of row.tokens) {
          expect(
            () => katex.renderToString(token, { throwOnError: true }),
            `KaTeX 渲染原子块失败: "${token}" (来自 "${latex}")`,
          ).not.toThrow()
        }
      }
    }
  })

  it('正确切分离子浓度排序不等号 > / < 与带空白比号 : ，不误切 1:1', () => {
    const ordering = 'c(\\text{Na}^+) > c(\\text{A}^-) > c(\\text{OH}^-) > c(\\text{HA}) > c(\\text{H}^+)'
    const orderingRows = tokenizeFormulaForFlexWrap(ordering)
    expect(orderingRows.length).toBe(1)
    expect(orderingRows[0].tokens).toEqual([
      'c(\\text{Na}^+)',
      '> c(\\text{A}^-)',
      '> c(\\text{OH}^-)',
      '> c(\\text{HA})',
      '> c(\\text{H}^+)',
    ])

    const ratioEq = 'c(\\text{Na}^+) : [c(\\text{A}^-) + c(\\text{HA})] = 20.0 : 20.0'
    const ratioRows = tokenizeFormulaForFlexWrap(ratioEq)
    expect(ratioRows.length).toBe(1)
    expect(ratioRows[0].tokens).toEqual([
      'c(\\text{Na}^+)',
      ': [c(\\text{A}^-) + c(\\text{HA})]',
      '= 20.0',
      ': 20.0',
    ])

    // 紧密比值 1:1 不应拆断
    const tightRatio = 'n(\\text{Na}^+) : n(\\text{Cl}^-) = 1:1'
    const tightRows = tokenizeFormulaForFlexWrap(tightRatio)
    expect(tightRows[0].tokens).toEqual(['n(\\text{Na}^+)', ': n(\\text{Cl}^-)', '= 1:1'])

    for (const token of [...orderingRows[0].tokens, ...ratioRows[0].tokens, ...tightRows[0].tokens]) {
      expect(() => katex.renderToString(token, { throwOnError: true })).not.toThrow()
    }
  })
})
