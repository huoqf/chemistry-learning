// @allow-test-rewrite: 底层模型由旧 3 模型重构为 6 大新课标模型，有效通用守卫已全部保留
import { createElement } from 'react'
import { describe, it, expect, beforeAll } from 'vitest'
import { renderHook, act, screen, fireEvent } from '@testing-library/react'
import katex from 'katex'
import { useOrganicRetrosynthesisChemistry } from '../hooks/useOrganicRetrosynthesisChemistry'
import { OrganicRetrosynthesisCanvas } from '../OrganicRetrosynthesisCanvas'
import {
  RETRO_MODELS_DATA,
  RETRO_MODEL_ORDER,
  GAOKAO_PROTECTION_CHEAT_SHEET,
  BENZENE_DIRECTING_RULES,
} from '../data/retrosynthesisData'
import { PROTECTION_GROUPS } from '@/features/organic-functional-matrix/constants'
import { modelOrganicRetrosynthesis } from '@/data/quiz/model-organic-retrosynthesis'
import { tokenizeFormulaForFlexWrap } from '@/utils/chemicalEquationFormatter'
import { assertGaokaoModelContract } from '@/test/gaokaoModelContract'

/**
 * 母题十：有机逆合成切断与官能团保护 —— 课标合规与化学正确性守门测试
 */
describe('母题十 有机逆合成与官能团保护 全面守门审计', () => {
  beforeAll(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as unknown as typeof ResizeObserver
    }
  })

  it('1. 6 大核心模型齐全（3 纯教材主线 + 3 骨架构建与信息迁移），结构完整', () => {
    expect(RETRO_MODEL_ORDER).toHaveLength(6)
    const textbookCount = RETRO_MODEL_ORDER.filter(
      (id) => RETRO_MODELS_DATA[id].difficulty === '教材主线',
    ).length
    expect(textbookCount).toBe(3)

    const LEGAL_IMPORTANCE = new Set(['gaokao', 'hard', 'core', 'basic', 'extend'])

    for (const id of RETRO_MODEL_ORDER) {
      const model = RETRO_MODELS_DATA[id]
      expect(model.steps.length, `${id} 步骤为空`).toBeGreaterThanOrEqual(3)
      expect(model.routeChain.length, `${id} 路线总览为空`).toBeGreaterThanOrEqual(3)
      for (const node of model.routeChain) {
        expect(
          node.stepIndex,
          `${id} routeChain 节点「${node.label}」stepIndex 越界: ${node.stepIndex}`,
        ).toBeGreaterThanOrEqual(0)
        expect(
          node.stepIndex,
          `${id} routeChain 节点「${node.label}」stepIndex 越界: ${node.stepIndex}`,
        ).toBeLessThan(model.steps.length)
      }
      expect(model.gaokaoPoints.length, `${id} 缺少高考要点`).toBeGreaterThan(0)
      for (const gp of model.gaokaoPoints) {
        expect(LEGAL_IMPORTANCE.has(gp.importance), `${id} importance 非法: ${gp.importance}`).toBe(true)
      }
      expect(model.warnings.length, `${id} 缺少易错警示`).toBeGreaterThan(0)
      expect(model.teachingPrompt.questions.length, `${id} 缺少核心设问`).toBeGreaterThan(0)
      expect(model.unprotectedCrashDemo.consequence.length, `${id} 缺少错路说明`).toBeGreaterThan(10)
    }
  })

  it('2. 三层归属口径严格对齐 GAOKAO_CHEMISTRY_RULES（信息题反应不得误标为教材主线）', () => {
    const INFO_ONLY_KEYWORDS = ['Diels-Alder', '羟醛缩合', 'LiAlH₄', 'NaCN']
    for (const id of RETRO_MODEL_ORDER) {
      const model = RETRO_MODELS_DATA[id]
      for (const tier of model.syllabusTiers) {
        if (tier.level === 'textbook') {
          const joined = tier.techniques.join(' ')
          for (const kw of INFO_ONLY_KEYWORDS) {
            expect(joined, `${id} 的教材主线误含信息题技术: ${kw}`).not.toContain(kw)
          }
        }
      }
    }

    const aminoItem = GAOKAO_PROTECTION_CHEAT_SHEET.find((i) => i.targetGroup.includes('氨基'))
    expect(aminoItem?.syllabusTier).toBe('info-item')
    expect(BENZENE_DIRECTING_RULES.length).toBe(2)

    // 速查表全表守卫：每项必须给出耐受性描述与合法层级取值
    const LEGAL_TIERS = new Set(['textbook', 'info-item', 'beyond'])
    expect(GAOKAO_PROTECTION_CHEAT_SHEET.length).toBeGreaterThan(0)
    for (const item of GAOKAO_PROTECTION_CHEAT_SHEET) {
      expect(item.tolerance.length, `${item.targetGroup} 缺少耐受性描述`).toBeGreaterThan(0)
      expect(LEGAL_TIERS.has(item.syllabusTier), `${item.targetGroup} 层级取值非法: ${item.syllabusTier}`).toBe(true)
    }
  })

  it('3. 专题三官能团保护矩阵每一项仍保持【层级】标注守门', () => {
    expect(PROTECTION_GROUPS.length).toBeGreaterThanOrEqual(4)
    const OUT_OF_TEXTBOOK = ['格氏', 'LiAlH₄', 'Pd']
    for (const group of PROTECTION_GROUPS) {
      expect(group.examSignificance, `${group.name} 缺少【层级】标注`).toContain('【层级】')
      expect(group.examSignificance, `${group.name} 未标明保护策略属教材主线`).toContain('【教材主线】')
      const haystack = `${group.examSignificance} ${group.protectionReagent} ${group.deprotectionCondition}`
      if (OUT_OF_TEXTBOOK.some((k) => haystack.includes(k))) {
        expect(group.examSignificance, `${group.name} 含教材未要求的试剂但未标【信息题素材】`).toContain('【信息题素材】')
      }
    }
  })

  it('4. 零超纲术语、零大学缩写、零中英夹杂词黑名单守卫', () => {
    const allPayload = JSON.stringify({
      models: RETRO_MODELS_DATA,
      cheatSheet: GAOKAO_PROTECTION_CHEAT_SHEET,
      directing: BENZENE_DIRECTING_RULES,
      quiz: modelOrganicRetrosynthesis,
    })

    const FORBIDDEN = [
      'Synthons',
      'dypnone',
      'BF₃·Et₂O',
      'HgCl₂',
      'DCC',
      'COOMe',
      'NHAc',
      'Protection',
      'Deprotection',
      'Disconnection',
      '【信息题拓展】',
      '【新高考信息给予拓展】',
      '【信息题给予】',
    ]
    for (const word of FORBIDDEN) {
      expect(allPayload, `母题十数据仍含禁用词: ${word}`).not.toContain(word)
    }
    expect(JSON.stringify(modelOrganicRetrosynthesis), '题库应保留【信息题素材】标注').toContain('【信息题素材】')
  })

  it('5. 全部 6 大模型所有步骤与扩展公式在 KaTeX strict="error" 下零报错、零告警', () => {
    for (const id of RETRO_MODEL_ORDER) {
      const model = RETRO_MODELS_DATA[id]
      for (const st of model.steps) {
        expect(() => {
          katex.renderToString(st.stepFormulaLatex, {
            throwOnError: true,
            strict: 'error',
          })
        }, `${id} step ${st.stepIndex} LaTeX 不合规:\n${st.stepFormulaLatex}`).not.toThrow()
      }
      for (const f of model.extraFormulas) {
        expect(() => {
          katex.renderToString(f.latex, {
            throwOnError: true,
            strict: 'error',
          })
        }, `${id} extraFormula ${f.name} LaTeX 不合规:\n${f.latex}`).not.toThrow()
      }
    }
  })

  it('6. 精确原子经济性、非 100% 氧化/逆推步守卫及乙二醇催化氧化方程回归', () => {
    const esterModel = RETRO_MODELS_DATA['textbook-ester-route']
    expect(esterModel.convergentTree).toBe(true)
    expect(esterModel.steps[0].atomEconomy).toBeNull()
    expect(esterModel.steps[2].stepFormulaLatex).toContain('HOCH_2CH_2OH')
    expect(esterModel.steps[2].stepFormulaLatex).toContain('Cu')
    expect(esterModel.steps[3].atomEconomy).toBeCloseTo(80.2, 1)

    // 酸性 KMnO₄ 氧化步不得误标 100%
    expect(RETRO_MODELS_DATA['double-bond-protection'].steps[1].atomEconomy).toBeNull()
    expect(RETRO_MODELS_DATA['phenol-protection-oxidation'].steps[1].atomEconomy).toBeNull()

    // 逆推步均不得强标数字原子经济性
    for (const id of RETRO_MODEL_ORDER) {
      for (const st of RETRO_MODELS_DATA[id].steps) {
        if (st.stepPhase === 'retro-cut') {
          expect(st.atomEconomy, `${id} retro-cut 步不应标数字原子经济性`).toBeNull()
        }
      }
    }

    expect(RETRO_MODELS_DATA['phenol-protection-oxidation'].steps[0].atomEconomy).toBeCloseTo(71.4, 1)
    expect(RETRO_MODELS_DATA['phenol-protection-oxidation'].steps[2].atomEconomy).toBeCloseTo(60.7, 1)
    expect(RETRO_MODELS_DATA['double-bond-protection'].steps[2].atomEconomy).toBeCloseTo(58.7, 1)
    expect(RETRO_MODELS_DATA['cyano-chain-extension'].steps[1].atomEconomy).toBeCloseTo(28.0, 1)
    expect(RETRO_MODELS_DATA['cyano-chain-extension'].steps[2].atomEconomy).toBeCloseTo(76.6, 1)
    expect(RETRO_MODELS_DATA['carbon-carbon-builder'].steps[2].atomEconomy).toBeCloseTo(92.0, 1)

    const daStep3 = RETRO_MODELS_DATA['diels-alder-acetal'].steps[2]
    expect(daStep3.atomEconomy).toBeCloseTo(59.8, 1)
    expect(daStep3.stepFormulaLatex).toContain('CH_3OH')
  })

  it('7. AdaptiveFormula 分词器正确将 \\xRightarrow 识别为条件箭头并独立成行/块', () => {
    const rows = tokenizeFormulaForFlexWrap(
      '\\begin{aligned} &\\mathrm{A} \\\\[2pt] &\\quad \\xRightarrow{\\text{切断酯键}} \\mathrm{B + C} \\end{aligned}',
    )
    expect(rows.length).toBe(2)
    expect(rows[1].indent).toBe(true)
    expect(rows[1].tokens.some((t) => t.startsWith('\\xRightarrow'))).toBe(true)
  })

  it('8. Hook 行为守卫：默认自动播放、跳步、重置、风险对照与路线遮罩默写状态', () => {
    const { result } = renderHook(() => useOrganicRetrosynthesisChemistry(true))
    expect(result.current.modelId).toBe('textbook-ester-route')
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.timeline.isPlaying).toBe(true)

    act(() => {
      result.current.jumpToStep(2)
    })
    expect(result.current.currentStepIndex).toBe(2)

    act(() => {
      result.current.toggleCrashContrast(true)
      result.current.toggleCheatSheet(true)
    })
    // 互斥守卫：打开速查表自动收起错路对照
    expect(result.current.showCheatSheet).toBe(true)
    expect(result.current.showCrashContrast).toBe(false)

    act(() => {
      result.current.toggleQuizMaskMode(true)
    })
    // 互斥守卫：开启路线遮罩默写自动收起速查表
    expect(result.current.quizMaskMode).toBe(true)
    expect(result.current.showCheatSheet).toBe(false)

    act(() => {
      result.current.toggleRevealIndex(2)
    })
    expect(result.current.revealedIndices).toEqual([2])

    act(() => {
      result.current.revealAllMask()
    })
    expect(result.current.revealedIndices.length).toBe(result.current.currentModel.routeChain.length)

    act(() => {
      result.current.resetAll()
    })
    expect(result.current.showCrashContrast).toBe(false)
    expect(result.current.showCheatSheet).toBe(false)
    expect(result.current.quizMaskMode).toBe(false)
    expect(result.current.revealedIndices).toEqual([])

    act(() => {
      result.current.selectModel('double-bond-protection')
    })
    expect(result.current.modelId).toBe('double-bond-protection')
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.showCrashContrast).toBe(false)
    expect(result.current.showCheatSheet).toBe(false)
    expect(result.current.revealedIndices).toEqual([])
    expect(result.current.stages.length).toBe(3)
  })

  it('9. 左屏规范守卫：通过母题通用合约测试（零告警、具名开关、无原生 checkbox、跨视角回切），无冗余步骤按钮且支持重置', () => {
    assertGaokaoModelContract({
      element: createElement(OrganicRetrosynthesisCanvas),
      expectedSwitchCount: 3,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByRole('button', { name: /双键加 HCl 保护与消去/ }))
      },
    })

    expect(screen.getByText('教学思考与探究提示')).toBeInTheDocument()
    expect(screen.queryByText('步骤切换')).toBeNull()

    const maskSwitch = screen.getByRole('switch', { name: '路线遮罩默写自测' })
    expect(maskSwitch).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(maskSwitch)
    expect(maskSwitch).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(screen.getByRole('button', { name: '重置状态' }))
    expect(maskSwitch).toHaveAttribute('aria-checked', 'false')
  })
})
