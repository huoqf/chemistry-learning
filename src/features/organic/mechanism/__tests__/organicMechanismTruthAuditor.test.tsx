import { describe, it, expect } from 'vitest'
import katex from 'katex'
import { render } from '@testing-library/react'
import {
  MECHANISM_DETAILS,
  getMechanismQuantities,
  getMechanismFormulas,
  getMechanismWarnings,
  getMechanismFormulaBadge,
  getMechanismSyllabusTier,
} from '../constants'
import { CONDITION_CLEAVAGE_MATRIX } from '../conditionMatrixData'
import { modelOrganicMechanism } from '@/data/quiz/model-organic-mechanism'
import { EliminationScene } from '../scenes/EliminationScene'
import { AlcoholDehydrationScene } from '../scenes/AlcoholDehydrationScene'

const identityFont = (n: number) => n

describe('母题六（有机反应机理与键位断裂重组）科学性真理审计', () => {
  it('覆盖 12 大核心有机反应机制与 19 组条件控向矩阵', () => {
    expect(Object.keys(MECHANISM_DETAILS)).toHaveLength(12)
    expect(CONDITION_CLEAVAGE_MATRIX.length).toBeGreaterThanOrEqual(19)
  })

  it('全部 12 大机制及全部分支的 LaTeX 方程式均可被 KaTeX 无报错渲染，且无同位素错位/违禁符号', () => {
    const allLatex: string[] = []
    for (let mech = 0; mech <= 11; mech++) {
      const condModes = mech === 7 ? [0, 1, 2, 3] : [0, 1]
      for (const cond of condModes) {
        for (const stage of [0, 1, 2]) {
          const formulas = getMechanismFormulas(mech, stage, 1, 0, 0, cond)
          expect(formulas.length).toBeGreaterThan(0)
          formulas.forEach((f) => {
            allLatex.push(f.latex)
            expect(() => katex.renderToString(f.latex, { throwOnError: true, displayMode: true })).not.toThrow()
          })
          expect(getMechanismQuantities(mech, stage, 1, 0, 0, cond).length).toBeGreaterThan(0)
          expect(getMechanismWarnings(mech, stage, 1, 0, 0, cond).length).toBeGreaterThan(0)
          expect(getMechanismFormulaBadge(mech, 1, 0, 0, cond).length).toBeGreaterThan(0)
        }
      }
    }

    for (const step of modelOrganicMechanism.scoringSteps) {
      if (step.formulaLatex) {
        allLatex.push(step.formulaLatex)
        expect(() => katex.renderToString(step.formulaLatex!, { throwOnError: true, displayMode: true })).not.toThrow()
      }
    }

    const joined = allLatex.join('\n')
    // 1. 禁止 ¹⁸O 贴错原子
    expect(joined).not.toContain('CH_3CH_2^{18}OH')
    expect(joined).not.toContain('CH_3CO^{18}OCH_2CH_3')
    // 2. 禁止违禁 -2[H] / +[O]
    expect(joined).not.toContain('-2[H]')
    expect(joined).not.toContain('+[O]')
    // 3. 酯化必须含可逆号，肽键常规缩合与酸/碱水解条件不同，方程式不用可逆号
    const esterFinal = getMechanismFormulas(3, 2, 1, 0, 0, 0)[0].latex
    expect(esterFinal).toContain('\\xrightleftharpoons')
    const peptideFinal = getMechanismFormulas(5, 2, 1, 0, 0, 0)[0].latex
    expect(peptideFinal).not.toContain('\\xrightleftharpoons')
    // 4. 清除无依据数字与超纲机理术语
    const allQuantitiesText = Array.from({ length: 12 }, (_, m) =>
      [0, 1, 2].map((s) => JSON.stringify(getMechanismQuantities(m, s, 1, 0, 0, 0))).join('\n')
    ).join('\n')
    const allFormulaConditions = Array.from({ length: 12 }, (_, m) =>
      [0, 1, 2].map((s) => JSON.stringify(getMechanismFormulas(m, s, 1, 0, 0, 0))).join('\n')
    ).join('\n')
    const combined = `${joined}\n${allQuantitiesText}\n${allFormulaConditions}`
    expect(combined).not.toContain('> 90%')
    expect(combined).not.toContain('约 67%')
    expect(combined).not.toContain('仲碳正离子')
    expect(combined).not.toContain('亲电加成')
    expect(combined).not.toContain('亲电取代')
  })

  it('课标三层归属与顶栏徽章判定一致（0-0/8-0/8-1/9-0 为信息题素材，其余教材主线）', () => {
    expect(getMechanismSyllabusTier(0, 0)).toBe('信息题素材')
    expect(getMechanismSyllabusTier(0, 1)).toBe('教材主线')
    expect(getMechanismSyllabusTier(8, 0)).toBe('信息题素材')
    expect(getMechanismSyllabusTier(8, 1)).toBe('信息题素材')
    expect(getMechanismSyllabusTier(9, 0)).toBe('信息题素材')
    expect(getMechanismSyllabusTier(9, 1)).toBe('教材主线')
    expect(getMechanismSyllabusTier(10, 0)).toBe('教材主线')
  })

  it('修正命名与题库化学硬伤：氯化苄不误称氯甲苯，Diels-Alder 4-甲基环己烯对应 1,3-丁二烯 + 丙烯', () => {
    const arSide = CONDITION_CLEAVAGE_MATRIX.find((r) => r.id === 'ar-side')
    expect(arSide?.productSummary).toContain('苯基氯甲烷')
    expect(arSide?.productSummary).not.toMatch(/^氯甲苯/)

    const varOrg8 = modelOrganicMechanism.variantQuizzes.find((q) => q.id === 'var-org-8')
    const correctOpt = varOrg8?.options.find((o) => o.isCorrect)
    expect(correctOpt?.text).toContain('1,3-丁二烯')
    expect(correctOpt?.text).toContain('丙烯')
    expect(varOrg8?.modelAlignmentAnalysis).not.toContain('? 不')
  })

  it('SVG 分子结构原子价态守恒：EliminationScene 无五价碳，AlcoholDehydrationScene 完整展示 CH₂-H', () => {
    const { container: elimContainer } = render(
      <svg>
        <EliminationScene reactionStage={1} font={identityFont} solventMode={0} />
      </svg>,
    )
    const textNodes = Array.from(elimContainer.querySelectorAll('text')).map((el) => el.textContent?.trim())
    // 消去模式 3号碳外拉了一个 H 球，圆圈内必须是 CH（而非 CH₂，避免五价碳）
    expect(textNodes).not.toContain('CH₂')

    const { container: dehydContainer } = render(
      <svg>
        <AlcoholDehydrationScene reactionStage={0} font={identityFont} conditionMode={0} />
      </svg>,
    )
    const dehydTexts = Array.from(dehydContainer.querySelectorAll('text')).map((el) => el.textContent?.trim())
    expect(dehydTexts.filter((t) => t === 'CH₂').length).toBe(2)
    expect(dehydTexts).toContain('H')
    expect(dehydTexts).toContain('OH')
  })
})
