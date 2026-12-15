import { createElement } from 'react'
import { describe, it, expect, beforeAll, vi } from 'vitest'
import { fireEvent, render, renderHook } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import katex from 'katex'
import { tokenizeFormulaForFlexWrap } from '@/utils/chemicalEquationFormatter'
import { AVOGADRO_RAW_AUDIT_SAMPLES } from '../hooks/avogadroAuditSamples'
import { AVOGADRO_MAX_TIME, getAvogadroPlaybackMeta } from '../hooks/avogadroStages'
import { useAvogadroChemistry } from '../hooks/useAvogadroChemistry'
import { AvogadroConstantCanvas } from '../AvogadroConstantCanvas'
import { AvogadroCenterView } from '../components/AvogadroCenterView'
import { AvogadroLeftPanel } from '../components/AvogadroLeftPanel'
import { AvogadroMoleculeIonScene } from '../components/AvogadroMoleculeIonScene'
import { AvogadroRightPanel } from '../components/AvogadroRightPanel'
import { AvogadroStateScene } from '../components/AvogadroStateScene'
import { AvogadroSolutionScene } from '../components/AvogadroSolutionScene'
import { AvogadroRedoxScene } from '../components/AvogadroRedoxScene'
import type { AvogadroParams } from '../types'

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
})

const BASE_PARAMS: AvogadroParams = {
  trapCategory: 'state-volume',
  stateItem: 'SO3',
  structureItem: 'P4',
  electrolyteItem: 'CH3COOH',
  redoxItem: 'Cl2-NaOH',
  amountValue: 22.4,
  amountUnit: 'L',
  temperatureCondition: 'standard',
  solutionVolume: 1,
  solutionConcentration: 0.1,
  matrixStepIndex: 0,
}

describe('母题九（阿伏加德罗常数 N_A）全维度学科真理与渲染守卫', () => {
  it('全部子模型均具有非空 substanceWarnings 且全部 formulaLatex 通过 KaTeX 与 FlexWrap 解析', () => {
    expect(AVOGADRO_RAW_AUDIT_SAMPLES.length).toBeGreaterThan(60)
    for (const sample of AVOGADRO_RAW_AUDIT_SAMPLES) {
      expect(sample.result.substanceWarnings.length, `${sample.id} 缺少 substanceWarnings`).toBeGreaterThan(0)

      expect(() => katex.renderToString(sample.result.formulaLatex, { throwOnError: true, strict: false })).not.toThrow()

      const rows = tokenizeFormulaForFlexWrap(sample.result.formulaLatex)
      expect(rows.length, `${sample.id} FlexWrap 结果为空`).toBeGreaterThan(0)
      for (const row of rows) {
        for (const tok of row.tokens) {
          expect(() => katex.renderToString(tok, { throwOnError: true, strict: false })).not.toThrow()
        }
      }
    }
  })

  it('严禁化合价 \\overset 标在整个基团上，且 formulaLatex 中 N_A 下标必须使用正体 \\text{A}', () => {
    for (const sample of AVOGADRO_RAW_AUDIT_SAMPLES) {
      const tex = sample.result.formulaLatex
      expect(tex).not.toMatch(/\\overset\{[^}]+\}\{\\text\{(?:ClO|NO|OH)\}\}/)
      expect(tex).not.toMatch(/N_A(?![a-zA-Z])/)
      expect(tex).not.toContain('≜')
    }
  })

  it('全字段文本 (含 title/subtitle/trapExplanation/teachingPrompt/stageHints) 不得裸露 N_A 或 n_e', () => {
    for (const sample of AVOGADRO_RAW_AUDIT_SAMPLES) {
      const texts = [
        sample.result.title,
        sample.result.subtitle,
        sample.result.correctAnswerSummary,
        ...sample.result.keyPointAnalysis,
        ...sample.result.substanceWarnings.map((w) => w.text),
        ...sample.result.particleStats.map((s) => s.trapExplanation ?? ''),
        sample.result.teachingPrompt?.condition ?? '',
        sample.result.teachingPrompt?.question ?? '',
        sample.result.teachingPrompt?.observation ?? '',
      ]
      for (const t of texts) {
        if (!t) continue
        // 移除 $...$ 内联公式后，不应残留裸 N_A 或 n_e
        const stripped = t.replace(/\$[^$]+\$/g, '')
        expect(stripped, `${sample.id} 文本残留裸 N_A: ${t}`).not.toMatch(/\bN_A\b/)
        expect(stripped, `${sample.id} 文本残留裸 n_e: ${t}`).not.toMatch(/\bn_e\b/)
      }
    }

    for (const unit of ['L', 'mol', 'g'] as const) {
      const hfParams: AvogadroParams = {
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'HF',
        temperatureCondition: 'ambient',
        amountUnit: unit,
      }
      const { result } = renderHook(() => useAvogadroChemistry(hfParams))
      const meta = getAvogadroPlaybackMeta(hfParams, result.current, 0)
      for (const st of meta.stages) {
        const stripped = `${st.label} ${st.hint ?? ''}`.replace(/\$[^$]+\$/g, '')
        expect(stripped).not.toMatch(/\bN_A\b/)
      }
    }
  })

  it('常温 (25℃) 下 Vₘ = 24.5 L/mol 全链路联动，H2O/CH3OH/CCl4/Cl2/O2/Cl2-NaOH 不可硬编码 22.4', () => {
    for (const stateItem of ['H2O', 'CH3OH', 'CCl4', 'SO3'] as const) {
      const { result } = renderHook(() =>
        useAvogadroChemistry({
          ...BASE_PARAMS,
          trapCategory: 'state-volume',
          stateItem,
          temperatureCondition: 'ambient',
          amountValue: 24.5,
          amountUnit: 'L',
        }),
      )
      expect(result.current.vmValue).toBe(24.5)
      expect(result.current.particleStats[0].theoreticalMoles).toBeCloseTo(1.0, 4)
      expect(result.current.formulaLatex).not.toContain('22.4')
    }

    const { result: cl2Ambient } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'redox-electron',
        redoxItem: 'Cl2-NaOH',
        temperatureCondition: 'ambient',
        amountValue: 24.5,
        amountUnit: 'L',
      }),
    )
    expect(cl2Ambient.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)
    expect(cl2Ambient.current.correctAnswerSummary).toContain('常温')
  })

  it('新增新高考高频考点：新戊烷温度反转、O₂/O₃ 最简式、CO/N₂ 等摩尔质量、苯/乙烯/[Cu(NH₃)₄]²⁺/-OH', () => {
    const { result: neoStd } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'neopentane',
        temperatureCondition: 'standard',
        amountValue: 22.4,
        amountUnit: 'L',
      }),
    )
    expect(neoStd.current.isStateGas).toBe(false)
    expect(neoStd.current.physicalState).toBe('液态')

    const { result: neoAmb } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'neopentane',
        temperatureCondition: 'ambient',
        amountValue: 24.5,
        amountUnit: 'L',
      }),
    )
    expect(neoAmb.current.isStateGas).toBe(true)
    expect(neoAmb.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)

    const { result: mixO } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'O2-O3-mix',
        amountValue: 48,
        amountUnit: 'g',
      }),
    )
    expect(mixO.current.particleStats[0].actualMoles).toBeCloseTo(3.0, 4)

    const { result: mixCO } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'CO-N2-mix',
        amountValue: 28,
        amountUnit: 'g',
      }),
    )
    expect(mixCO.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)
    expect(mixCO.current.particleStats[1].actualMoles).toBeCloseTo(2.0, 4)

    const { result: ben } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'structure-bonds',
        structureItem: 'benzene',
        amountValue: 78,
        amountUnit: 'g',
      }),
    )
    expect(ben.current.particleStats[0].actualMoles).toBe(0) // 0 个 C=C 双键
    expect(ben.current.particleStats[1].actualMoles).toBeCloseTo(12, 4) // 12 mol σ 键

    const { result: cuComplex } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'structure-bonds',
        structureItem: 'Cu-NH3-4',
        amountValue: 1,
        amountUnit: 'mol',
      }),
    )
    expect(cuComplex.current.particleStats[0].actualMoles).toBeCloseTo(16, 4)

    const { result: ohRad } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'structure-bonds',
        structureItem: 'OH-radical',
        amountValue: 17,
        amountUnit: 'g',
      }),
    )
    expect(ohRad.current.particleStats[0].actualMoles).toBeCloseTo(9, 4)
    expect(ohRad.current.particleStats[1].actualMoles).toBeCloseTo(10, 4)
  })

  it('新增溶液与氧化还原陷阱：缺体积、溶剂水含氧、Cl₂溶于水、MnO₂+浓HCl、Fe钝化、CH₄+Cl₂取代', () => {
    const { result: missVol } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'missing-volume',
      }),
    )
    expect(missVol.current.particleStats[0].isIndeterminate).toBe(true)

    const { result: solO } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'solvent-oxygen',
        amountValue: 100,
        amountUnit: 'g',
      }),
    )
    expect(solO.current.particleStats[0].actualMoles).toBeCloseTo(4.0, 4)

    for (const redoxItem of ['Cl2-H2O', 'MnO2-concHCl', 'Fe-passivation', 'CH4-Cl2-sub'] as const) {
      const { result } = renderHook(() =>
        useAvogadroChemistry({
          ...BASE_PARAMS,
          trapCategory: 'redox-electron',
          redoxItem,
          amountValue: 1,
          amountUnit: 'mol',
        }),
      )
      expect(result.current.particleStats[0].isIndicative).toBe(true)
      expect(result.current.particleStats[0].actualMoles).toBeLessThan(result.current.particleStats[0].theoreticalMoles)
    }
  })

  it('FeCl₃ 沸水制胶体使用加热等号 \\xlongequal{\\Delta}，不得混用可逆号', () => {
    const { result } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'FeCl3',
      }),
    )
    expect(result.current.formulaLatex).toContain('\\xlongequal{\\Delta}')
    expect(result.current.formulaLatex).not.toContain('\\rightleftharpoons')
  })

  it('AvogadroConstantCanvas 完整挂载且内含统一播控栏', () => {
    const { container } = render(
      createElement(MemoryRouter, null, createElement(AvogadroConstantCanvas)),
    )
    expect(container.textContent).toContain('阿伏加德罗常数')
    expect(container.textContent).toContain('高频考点一键直达')
  })

  it('P3 收口守卫：CH3OH 无 ℃ KaTeX 告警、O2-O3-mix 仅 g 定值、左屏无裸露 $N_A$、溶液场景规范展示 CH₃COO⁻ 与 OH⁻', () => {
    for (const sample of AVOGADRO_RAW_AUDIT_SAMPLES) {
      expect(sample.result.formulaLatex, `${sample.id} formulaLatex 含 Unicode ℃`).not.toContain('℃')
    }

    const { result: mixMol } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'O2-O3-mix',
        amountValue: 1,
        amountUnit: 'mol',
      }),
    )
    expect(mixMol.current.particleStats[0].isIndeterminate).toBe(true)

    const { result: mixG } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'O2-O3-mix',
        amountValue: 48,
        amountUnit: 'g',
      }),
    )
    expect(mixG.current.particleStats[0].actualMoles).toBeCloseTo(3.0, 4)
    expect(mixG.current.particleStats[0].isIndeterminate).toBeFalsy()

    const { container: leftContainer } = render(
      createElement(AvogadroLeftPanel, {
        params: BASE_PARAMS,
        teachingPrompt: {
          condition: '标况 (0℃, 101 kPa)',
          question: '为何分子数远大于 1 $N_{\\text{A}}$？',
          observation: '观察左侧对比管',
        },
        onUpdateParams: () => {},
        onReset: () => {},
      }),
    )
    expect(leftContainer.textContent).not.toContain('$N_{\\text{A}}$')

    const { container: acSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroSolutionScene, {
          params: { ...BASE_PARAMS, trapCategory: 'electrolyte-hydrolysis', electrolyteItem: 'CH3COOH' },
          animTime: 0,
          font: (n) => n,
        }),
      ),
    )
    expect(acSvg.textContent).toContain('CH₃COO⁻')
    expect(acSvg.textContent).not.toContain('Ac⁻')

    const { container: h2oSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroSolutionScene, {
          params: { ...BASE_PARAMS, trapCategory: 'electrolyte-hydrolysis', electrolyteItem: 'pureH2O' },
          animTime: 0,
          font: (n) => n,
        }),
      ),
    )
    expect(h2oSvg.textContent).toContain('H⁺')
    expect(h2oSvg.textContent).toContain('OH⁻')
  })

  it('P4 播控与过程动画守卫：timed 三段式阶段、五步矩阵隐藏播控、平衡态标记与 MnO₂/Fe 钝化单向终态', () => {
    for (const trapCategory of ['state-volume', 'structure-bonds', 'electrolyte-hydrolysis', 'redox-electron'] as const) {
      const p: AvogadroParams = { ...BASE_PARAMS, trapCategory }
      const { result } = renderHook(() => useAvogadroChemistry(p))
      const meta = getAvogadroPlaybackMeta(p, result.current, 0)
      expect(meta.hasProcessTimeline).toBe(true)
      expect(meta.stages.map((s) => s.time)).toEqual([0, 3, 6])
    }

    const matrixParams: AvogadroParams = { ...BASE_PARAMS, trapCategory: '5-step-matrix' }
    const { result: matrixRes } = renderHook(() => useAvogadroChemistry(matrixParams))
    expect(getAvogadroPlaybackMeta(matrixParams, matrixRes.current, 0).hasProcessTimeline).toBe(false)

    // 平衡体系到达终点时 equilibriumReached = true；非平衡体系始终 false
    const eqParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'electrolyte-hydrolysis',
      electrolyteItem: 'CH3COOH',
    }
    const { result: eqRes } = renderHook(() => useAvogadroChemistry(eqParams))
    expect(getAvogadroPlaybackMeta(eqParams, eqRes.current, 4).equilibriumReached).toBe(false)
    expect(getAvogadroPlaybackMeta(eqParams, eqRes.current, AVOGADRO_MAX_TIME).equilibriumReached).toBe(true)

    const nonEqParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'redox-electron',
      redoxItem: 'MnO2-concHCl',
    }
    const { result: nonEqRes } = renderHook(() => useAvogadroChemistry(nonEqParams))
    expect(getAvogadroPlaybackMeta(nonEqParams, nonEqRes.current, AVOGADRO_MAX_TIME).equilibriumReached).toBe(false)

    // 画布不再使用 loop 模式（不渲染 "循环运行中"），改为 timed 播控
    const { container: canvasContainer } = render(
      createElement(MemoryRouter, null, createElement(AvogadroConstantCanvas)),
    )
    expect(canvasContainer.textContent).not.toContain('循环运行中')
    expect(canvasContainer.textContent).toContain('重播')

    // MnO2 + 浓 HCl 在 t=8s 时永久停止
    const { container: mno2Svg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroRedoxScene, {
          params: nonEqParams,
          animTime: 8,
          font: (n) => n,
        }),
      ),
    )
    expect(mno2Svg.textContent).toContain('已变稀')
    expect(mno2Svg.textContent).toContain('反应停止')

    // Fe 钝化在 t=8s 时氧化膜永久封锁
    const { container: feSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroRedoxScene, {
          params: { ...BASE_PARAMS, trapCategory: 'redox-electron', redoxItem: 'Fe-passivation' },
          animTime: 8,
          font: (n) => n,
        }),
      ),
    )
    expect(feSvg.textContent).toContain('化学变化生成致密氧化膜')
    expect(feSvg.textContent).toContain('氧化膜已封锁反应')
  })

  it('审校回归守卫：单位契约、HF 口径一致性、pureH2O 游标隔离、五步矩阵隐藏播控与无 useSceneScale 告警', () => {
    // 1. missing-volume unit 规范为 $N_{\\text{A}}$（绝不拼出 "0.10 无法确定"）
    const { result: missVol } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'electrolyte-hydrolysis',
        electrolyteItem: 'missing-volume',
      }),
    )
    expect(missVol.current.particleStats[0].unit).toBe('$N_{\\text{A}}$')

    // 2. O2-O3-mix (g) 的分子总数诚实标为 isIndeterminate: true
    const { result: mixG } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'state-volume',
        stateItem: 'O2-O3-mix',
        amountValue: 48,
        amountUnit: 'g',
      }),
    )
    expect(mixG.current.particleStats[1].isIndeterminate).toBe(true)

    // 3. AvogadroStateScene 常温 HF (L) 与 AvogadroSolutionScene (missing-volume) 无裸露 N_A
    const hfAmbLParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'state-volume',
      stateItem: 'HF',
      temperatureCondition: 'ambient',
      amountValue: 24.5,
      amountUnit: 'L',
    }
    const { result: hfRes } = renderHook(() => useAvogadroChemistry(hfAmbLParams))
    const { container: hfSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroStateScene, {
          params: hfAmbLParams,
          chemistry: hfRes.current,
          animTime: 8,
          font: (n) => n,
          sceneScale: { scaleX: 1, scaleY: 1, originX: 0, originY: 0 } as never,
          gasMolecules: [],
        }),
      ),
    )
    expect(hfSvg.textContent).toContain('HF 单元 > 1')
    expect(hfSvg.textContent).not.toContain('N_A')

    const { container: mvSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroSolutionScene, {
          params: { ...BASE_PARAMS, trapCategory: 'electrolyte-hydrolysis', electrolyteItem: 'missing-volume' },
          animTime: 7,
          font: (n) => n,
        }),
      ),
    )
    expect(mvSvg.textContent).not.toContain('N_A')

    // 4. 切回 state-volume 但残留 electrolyteItem: 'pureH2O' 时，游标单位不得泄漏 ×10⁻⁷
    const leakedParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'state-volume',
      stateItem: 'Cl2',
      electrolyteItem: 'pureH2O',
    }
    const { result: cl2Res } = renderHook(() => useAvogadroChemistry(leakedParams))
    const { container: centerContainer } = render(
      createElement(AvogadroCenterView, {
        params: leakedParams,
        chemistry: cl2Res.current,
        animTime: 8,
        currentStageIndex: 2,
        currentStageLabel: 'Vₘ 定量换算',
      }),
    )
    expect(centerContainer.textContent).not.toContain('×10⁻⁷')
    expect(centerContainer.textContent).not.toContain('$')

    // 5. 挂载无 [useSceneScale] 警告，且点击切换到「五步秒杀」后播控栏隐藏
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container: canvasContainer, getByText } = render(
      createElement(MemoryRouter, null, createElement(AvogadroConstantCanvas)),
    )
    expect(warnSpy.mock.calls.flat().join(' ')).not.toContain('[useSceneScale]')
    warnSpy.mockRestore()

    expect(canvasContainer.textContent).toContain('非气态')
    expect(canvasContainer.textContent).toContain('重播')
    fireEvent.click(getByText('五步秒杀'))
    expect(canvasContainer.textContent).not.toContain('重播')
  })

  it('方案 B 新增陷阱与合规守卫：苯去 Π₆⁶、He 单原子、NH₄Cl 水解、粗铜电解精炼及标签口径修正', () => {
    // 1. 苯（benzene）不出现 Π₆⁶ 或 "1 mol" 大 π 键计数
    const { result: ben } = renderHook(() =>
      useAvogadroChemistry({
        ...BASE_PARAMS,
        trapCategory: 'structure-bonds',
        structureItem: 'benzene',
        amountValue: 1,
        amountUnit: 'mol',
      }),
    )
    const benAllText = [
      ben.current.title,
      ben.current.subtitle,
      ben.current.formulaLatex,
      ben.current.correctAnswerSummary,
      ...ben.current.keyPointAnalysis,
      ...ben.current.substanceWarnings.map((w) => w.text),
      ...ben.current.stepByStepMatrix.map((s) => `${s.checkTarget} ${s.finding}`),
    ].join('\n')
    expect(benAllText).not.toContain('Π₆⁶')
    expect(benAllText).not.toContain('\\Pi_6^6')
    expect(benAllText).not.toContain('1 mol 大 π 键')
    expect(benAllText).not.toContain('1 mol 离域大 π 键')
    expect(benAllText).toContain('离域大')

    const { container: benSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroMoleculeIonScene, {
          structureItem: 'benzene',
          animTime: 7,
          font: (n) => n,
        }),
      ),
    )
    expect(benSvg.textContent).not.toContain('Π₆⁶')
    expect(benSvg.textContent).toContain('大 π 键')

    // 2. T2O / D2O / SiO2 标签不再出现 "摩尔数"
    for (const structureItem of ['T2O', 'D2O', 'SiO2'] as const) {
      const { result } = renderHook(() =>
        useAvogadroChemistry({
          ...BASE_PARAMS,
          trapCategory: 'structure-bonds',
          structureItem,
        }),
      )
      expect(result.current.particleStats.every((s) => !s.label.includes('摩尔数'))).toBe(true)
    }

    // 3. He 单原子分子：22.4 L 标况 & 4 g 均为 1 NA 原子，错预估 2 NA，场景不画共价键
    const heParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'state-volume',
      stateItem: 'He',
      amountValue: 22.4,
      amountUnit: 'L',
      temperatureCondition: 'standard',
    }
    const { result: heRes } = renderHook(() => useAvogadroChemistry(heParams))
    expect(heRes.current.isStateGas).toBe(true)
    expect(heRes.current.particleStats[0].actualMoles).toBeCloseTo(1.0, 4)
    expect(heRes.current.particleStats[0].theoreticalMoles).toBeCloseTo(2.0, 4)

    const { container: heSvg } = render(
      createElement(
        'svg',
        null,
        createElement(AvogadroStateScene, {
          params: heParams,
          chemistry: heRes.current,
          animTime: 8,
          font: (n) => n,
          sceneScale: { scaleX: 1, scaleY: 1, originX: 0, originY: 0 } as never,
          gasMolecules: [{ base: [50, 70], seed: 1.1, rot0: 15 }],
        }),
      ),
    )
    expect(heSvg.textContent).toContain('单原子分子')

    // 4. NH4Cl 水解：平衡标志为 true，NH4+ 标为 isIndicative 且 < 1
    const nh4Params: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'electrolyte-hydrolysis',
      electrolyteItem: 'NH4Cl',
      solutionVolume: 1,
      solutionConcentration: 1,
    }
    const { result: nh4Res } = renderHook(() => useAvogadroChemistry(nh4Params))
    expect(nh4Res.current.particleStats[0].isIndicative).toBe(true)
    expect(nh4Res.current.particleStats[0].actualMoles).toBeLessThan(1.0)
    expect(nh4Res.current.particleStats[1].actualMoles).toBeCloseTo(1.0, 4)
    expect(getAvogadroPlaybackMeta(nh4Params, nh4Res.current, AVOGADRO_MAX_TIME).equilibriumReached).toBe(true)

    // 5. 粗铜电解精炼：阳极减重不定，阴极纯 Cu 增重 64 g 恒转移 2 NA，右屏单位括号明确提示
    const cuParams: AvogadroParams = {
      ...BASE_PARAMS,
      trapCategory: 'redox-electron',
      redoxItem: 'electrolysis-Cu',
      amountValue: 64,
      amountUnit: 'g',
    }
    const { result: cuRes } = renderHook(() => useAvogadroChemistry(cuParams))
    expect(cuRes.current.particleStats[0].isIndeterminate).toBe(true)
    expect(cuRes.current.particleStats[1].actualMoles).toBeCloseTo(2.0, 4)

    const { container: rightContainer } = render(
      createElement(AvogadroRightPanel, {
        params: cuParams,
        chemistry: cuRes.current,
      }),
    )
    expect(rightContainer.textContent).toContain('(粗铜含杂质/阳极泥)')
  })
})
