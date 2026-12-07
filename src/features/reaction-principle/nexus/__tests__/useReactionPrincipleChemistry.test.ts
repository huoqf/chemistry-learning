import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import katex from 'katex'
import { REACTION_SYSTEMS, useReactionPrincipleChemistry } from '../hooks/useReactionPrincipleChemistry'
import { buildRightPanelData } from '../hooks/reactionPrinciplePanelData'
import { modelReactionPrincipleNexus } from '@/data/quiz/model-reaction-principle-nexus'
import type { CatalystType, ChartTabMode, NexusParams, SystemReactionId } from '../types'

function extractInlineKatex(text: string): string[] {
  const matches = text.match(/\$[^$]+\$/g) ?? []
  return matches.map((m) => m.slice(1, -1))
}

describe('useReactionPrincipleChemistry 化学逻辑核查与测试', () => {
  const defaultParams: NexusParams = {
    chartTab: 'le-chatelier',
    reactionId: 'no2-n2o4',
    catalyst: 'none',
    temperature: 298,
    pressure: 100,
    addedReactant: 0,
    inertGasMode: 'none',
    kineticsCompareMode: 'temp',
    feedRatio: 1.0,
    vesselMode: 'constant-v',
  }

  it('1. 全部 6 大体系 × 3 种催化剂：正逆活化能严格 > 0 且精确满足 Ea(正) - Ea(逆) = ΔH', () => {
    const systems = Object.keys(REACTION_SYSTEMS) as SystemReactionId[]
    const catalysts: CatalystType[] = ['none', 'catalyst-a', 'catalyst-b']

    for (const reactionId of systems) {
      for (const catalyst of catalysts) {
        const { result } = renderHook(() =>
          useReactionPrincipleChemistry({ ...defaultParams, reactionId, catalyst }),
        )
        const { eaForward, eaReverse, system } = result.current
        expect(eaForward).toBeGreaterThan(0)
        expect(eaReverse).toBeGreaterThan(0)
        expect(eaForward - eaReverse).toBeCloseTo(system.deltaH, 1)
      }
    }
  })

  it('2. 催化剂同等降低正逆活化能且不改变 ΔH', () => {
    const { result: withoutCat } = renderHook(() => useReactionPrincipleChemistry(defaultParams))
    const { result: withCatA } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, catalyst: 'catalyst-a' }),
    )

    expect(withCatA.current.eaForward).toBeLessThan(withoutCat.current.eaForward)
    expect(withCatA.current.eaReverse).toBeLessThan(withoutCat.current.eaReverse)
    expect(withCatA.current.eaReverse - withCatA.current.eaForward).toBeCloseTo(
      -withCatA.current.system.deltaH,
      1,
    )
  })

  it('3. 增压扰动: 对于气体分子数减小的体系 (2NO2 ⇌ N2O4)，增压时存在 t=3.99 垂直阶跃前锚点且 4.0s 时 vF > vR', () => {
    const { result } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, pressure: 200 }),
    )
    const prePerturbPoint = result.current.history.find((p) => p.time === 3.99)
    const perturbPoint = result.current.history.find((p) => p.time === 4.0)
    expect(prePerturbPoint).toBeDefined()
    expect(prePerturbPoint!.vForward).toBe(1.0)
    expect(prePerturbPoint!.vReverse).toBe(1.0)
    expect(perturbPoint).toBeDefined()
    expect(perturbPoint!.vForward).toBeGreaterThan(perturbPoint!.vReverse)
  })

  it('4. 升温与恒温恒压充惰性气体扰动方向准确', () => {
    const { result: hot } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, temperature: 398 }),
    )
    const hotPt = hot.current.history.find((p) => p.time === 4.0)
    expect(hotPt!.vReverse).toBeGreaterThan(hotPt!.vForward)

    const { result: inertP } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, inertGasMode: 'constant-p' }),
    )
    const inertPt = inertP.current.history.find((p) => p.time === 4.0)
    expect(inertPt!.vReverse).toBeGreaterThan(inertPt!.vForward)
  })

  it('5. 多步催化路径能垒与决速步自洽（吸热与放热均成立）', () => {
    const { result: exo } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, catalyst: 'catalyst-b' }),
    )
    expect(exo.current.isMultistep).toBe(true)
    expect(exo.current.stepBarriers[1].ea).toBeGreaterThan(exo.current.stepBarriers[0].ea)
    expect(exo.current.rdsIndex).toBe(2)

    const { result: endo } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        reactionId: 'c-co2-reforming',
        temperature: 950,
        catalyst: 'catalyst-b',
      }),
    )
    expect(endo.current.eaReverse).toBeGreaterThan(0)
    expect(endo.current.stepBarriers.every((b) => b.ea > 0)).toBe(true)
  })

  it('6. 玻尔兹曼分布面积严格归一化：升温峰值高度真实降低、峰位右移、活化分子占比增大', () => {
    const { result: lowT } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, temperature: 298 }),
    )
    const { result: highT } = renderHook(() =>
      useReactionPrincipleChemistry({ ...defaultParams, temperature: 450 }),
    )

    const lowPeak = Math.max(...lowT.current.boltzmannData.distribution.map((d) => d.fraction))
    const highPeak = Math.max(...highT.current.boltzmannData.distribution.map((d) => d.fraction))
    expect(highPeak).toBeLessThan(lowPeak)
    expect(highT.current.boltzmannData.peakEnergy).toBeGreaterThan(
      lowT.current.boltzmannData.peakEnergy,
    )
    expect(highT.current.boltzmannData.activatedFraction).toBeGreaterThan(
      lowT.current.boltzmannData.activatedFraction,
    )
    expect(lowT.current.boltzmannData.baselineTemp).toBe(298)
  })

  it('7. α-T-P 与 Kp 三段式 100% 同源：同温同压下二者平衡转化率完全一致，Δng=0 加压不变', () => {
    const { result: no2 } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'alpha-tp',
        reactionId: 'no2-n2o4',
        temperature: 298,
        pressure: 100,
      }),
    )
    expect(no2.current.alphaTpData.currentAlpha).toBe(
      no2.current.competitionData.kpThreeLine.alphaPercent,
    )
    expect(no2.current.alphaTpData.currentAlpha).toBeCloseTo(
      no2.current.alphaTpData.currentAlphaLowP,
      1,
    )

    const { result: hiP1 } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        reactionId: 'hi-synthesis',
        temperature: 450,
        pressure: 100,
      }),
    )
    const { result: hiP4 } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        reactionId: 'hi-synthesis',
        temperature: 450,
        pressure: 400,
      }),
    )
    expect(hiP1.current.alphaTpData.currentAlpha).toBe(hiP4.current.alphaTpData.currentAlpha)
  })

  it('8. 范特霍夫 lnK 与速率常数双线严格自洽，且全部 6 体系 tempRange 两端均在 invTDomain 内并按升序排列', () => {
    const systems = Object.keys(REACTION_SYSTEMS) as SystemReactionId[]
    for (const reactionId of systems) {
      const sys = REACTION_SYSTEMS[reactionId]
      for (const temp of [sys.tempRange[0], sys.defaultTemp, sys.tempRange[1]]) {
        const { result } = renderHook(() =>
          useReactionPrincipleChemistry({
            ...defaultParams,
            reactionId,
            temperature: temp,
          }),
        )
        const vh = result.current.vantHoffData
        expect(vh.currentLnKf - vh.currentLnKr).toBeCloseTo(vh.currentLnK, 1)
        expect(vh.currentInvT1000).toBeGreaterThanOrEqual(vh.invTDomain[0])
        expect(vh.currentInvT1000).toBeLessThanOrEqual(vh.invTDomain[1])
        expect(vh.points[0].invT1000).toBeLessThan(vh.points[vh.points.length - 1].invT1000)
      }
    }
  })

  it('9. ΔG 四象限完整覆盖：含臭氧生成 (3O₂ ⇌ 2O₃) 第 4 象限任意温度均非自发', () => {
    const { result: ozoneLow } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'spontaneity',
        reactionId: 'ozone-formation',
        temperature: 250,
      }),
    )
    const { result: ozoneHigh } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'spontaneity',
        reactionId: 'ozone-formation',
        temperature: 1200,
      }),
    )
    expect(ozoneLow.current.spontaneityData.quadrant).toBe('never-spontaneous')
    expect(ozoneLow.current.spontaneityData.isSpontaneous).toBe(false)
    expect(ozoneHigh.current.spontaneityData.isSpontaneous).toBe(false)
    expect(ozoneLow.current.spontaneityData.criticalTempK).toBeNull()
  })

  it('10. 先拐先平与火山型曲线：HI 加压先拐但平台重合；放热与吸热拐点 turnoverTempK 均严格小于 tMax', () => {
    const { result: hiPress } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'kinetics-curves',
        reactionId: 'hi-synthesis',
        temperature: 450,
        kineticsCompareMode: 'pressure',
      }),
    )
    const kcHi = hiPress.current.kineticsCurvesData
    const earlyPt = kcHi.alphaTPoints.find((p) => p.time === 1.6)!
    expect(earlyPt.alphaCond2).toBeGreaterThan(earlyPt.alphaCond1)
    expect(kcHi.eqAlpha1).toBe(kcHi.eqAlpha2)

    const { result: nh3Volcano } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'kinetics-curves',
        reactionId: 'nh3-synthesis',
        temperature: 400,
      }),
    )
    const kcNh3 = nh3Volcano.current.kineticsCurvesData
    const maxMeasured = Math.max(...kcNh3.volcanoPoints.map((p) => p.alphaMeasured))
    const peakPoint = kcNh3.volcanoPoints.find((p) => p.alphaMeasured === maxMeasured)!
    expect(kcNh3.turnoverTempK).toBe(peakPoint.temperature)
    expect(kcNh3.turnoverTempK).toBeLessThan(kcNh3.tempDomain[1])

    const { result: endoVolcano } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'kinetics-curves',
        reactionId: 'c-co2-reforming',
        temperature: 950,
      }),
    )
    const kcEndo = endoVolcano.current.kineticsCurvesData
    expect(kcEndo.turnoverTempK).toBeLessThan(kcEndo.tempDomain[1])

    for (const pt of kcNh3.volcanoPoints) {
      expect(pt.alphaMeasured).toBeLessThanOrEqual(pt.alphaEq + 0.1)
    }
  })

  it('11. 平衡标志判别与投料比极大值：含固体 C(s) 恒容密度可变，合成氨投料比 3:1 产物含量最大', () => {
    const { result: no2Flags } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'no2-n2o4',
        vesselMode: 'constant-v',
      }),
    )
    const no2Density = no2Flags.current.equilibriumFlagsData.flags.find((f) =>
      f.criterion.includes('密度'),
    )!
    expect(no2Density.isVariable).toBe(false)

    const { result: cFlags } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'c-co2-reforming',
        temperature: 950,
        vesselMode: 'constant-v',
      }),
    )
    const cDensity = cFlags.current.equilibriumFlagsData.flags.find((f) =>
      f.criterion.includes('密度'),
    )!
    expect(cDensity.isVariable).toBe(true)

    const { result: nh3Feed } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'nh3-synthesis',
        temperature: 400,
        pressure: 200,
        feedRatio: 3.0,
      }),
    )
    const pts = nh3Feed.current.equilibriumFlagsData.feedPoints
    const maxProdPt = pts.reduce((best, cur) => (cur.productFrac > best.productFrac ? cur : best))
    expect(maxProdPt.x).toBeCloseTo(3.0, 1)

    const { result: ozoneFlags } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...defaultParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'ozone-formation',
        temperature: 400,
      }),
    )
    const ozoneColorFlag = ozoneFlags.current.equilibriumFlagsData.flags.find((f) =>
      f.criterion.includes('颜色'),
    )!
    expect(ozoneColorFlag.isVariable).toBe(true)
    expect(ozoneColorFlag.reason).toContain('淡蓝色')
    expect(ozoneColorFlag.reason).not.toContain('均为无色气体')
  })

  it('12. 全 6 体系 × 8 图谱 (48 组合) 及题库：无大学超纲符号且全部 KaTeX 公式零解析错误', () => {
    const systems = Object.keys(REACTION_SYSTEMS) as SystemReactionId[]
    const tabs: ChartTabMode[] = [
      'spontaneity',
      'energy-profile',
      'le-chatelier',
      'kinetics-curves',
      'lnk-invt',
      'alpha-tp',
      'equilibrium-flags',
      'competition',
    ]
    const forbidden = /K⊖|ΔG°|ΔH°|ΔS°|\\Delta_r|\\ln\s*K\^\s*\\ominus|E_\{\\text\{peak\}\}|\\int_\{E_a\}|标准态/

    for (const reactionId of systems) {
      const sys = REACTION_SYSTEMS[reactionId]
      for (const chartTab of tabs) {
        const p: NexusParams = {
          ...defaultParams,
          reactionId,
          chartTab,
          temperature: sys.defaultTemp,
          pressure: sys.defaultPressure,
        }
        const { result } = renderHook(() => useReactionPrincipleChemistry(p))
        const panel = buildRightPanelData(p, result.current)
        const panelText = JSON.stringify(panel)
        expect(panelText).not.toMatch(forbidden)
        expect(panelText).not.toContain('**示意**')

        for (const f of panel.formulas) {
          expect(() => katex.renderToString(f.latex, { throwOnError: true })).not.toThrow()
        }
        expect(() =>
          katex.renderToString(result.current.competitionData.kpThreeLine.kpFormulaLatex, {
            throwOnError: true,
          }),
        ).not.toThrow()
      }
    }

    const quizText = JSON.stringify(modelReactionPrincipleNexus)
    expect(quizText).not.toMatch(forbidden)
    expect(quizText).not.toContain('p(NO²)')

    for (const step of modelReactionPrincipleNexus.scoringSteps) {
      if (step.formulaLatex) {
        expect(() => katex.renderToString(step.formulaLatex!, { throwOnError: true })).not.toThrow()
      }
      for (const tex of [
        ...extractInlineKatex(step.title),
        ...extractInlineKatex(step.questionText),
        ...extractInlineKatex(step.explanation),
      ]) {
        expect(() => katex.renderToString(tex, { throwOnError: true })).not.toThrow()
      }
    }

    for (const q of modelReactionPrincipleNexus.variantQuizzes) {
      const texts = [
        q.title,
        q.contextDescription ?? '',
        q.questionText,
        q.modelAlignmentAnalysis ?? '',
        q.detailedExplanation,
        ...q.options.map((o) => o.text),
      ]
      for (const t of texts) {
        for (const tex of extractInlineKatex(t)) {
          expect(() => katex.renderToString(tex, { throwOnError: true })).not.toThrow()
        }
      }
    }
  })
})
