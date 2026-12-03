import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useReagentChemistry } from '../hooks/useReagentChemistry'
import { computeReagentDataPoint, resolveActiveStep } from '../hooks/reagentChemistryEngine'
import { REAGENT_SCENES } from '../data/reagentData'
import type { ReagentModeFlags, ReagentSceneId } from '../types'
import { scanEquations } from '@/data/__tests__/helpers/equationBalance'
import { isBalanceWhitelisted } from '@/data/__tests__/helpers/balanceWhitelist'
import { findClaimViolations } from '@/data/__tests__/helpers/chemistryClaimGuard'

const ALL_SCENES_AND_MODES: Array<{
  sceneId: ReagentSceneId
  label: string
  flags: Partial<ReagentModeFlags>
}> = [
  { sceneId: 'multi-cation-comp', label: '多元竞争五段', flags: {} },
  { sceneId: 'al-amphoteric', label: 'Al³⁺ 正滴强碱 3:1', flags: { alMode: 'forward-strong' } },
  { sceneId: 'al-amphoteric', label: 'Al³⁺ 反滴强碱', flags: { alMode: 'reverse-strong' } },
  { sceneId: 'al-amphoteric', label: 'Al³⁺ 弱碱氨水', flags: { alMode: 'forward-weak' } },
  { sceneId: 'al-amphoteric', label: '[Al(OH)₄]⁻ 加酸 1:3', flags: { alMode: 'aluminate-acid' } },
  { sceneId: 'carbonate-hcl', label: 'Na₂CO₃ 滴加 HCl', flags: { carbonateMode: 'forward' } },
  { sceneId: 'carbonate-hcl', label: 'HCl 滴加 Na₂CO₃', flags: { carbonateMode: 'reverse' } },
  { sceneId: 'redox-comp', label: 'FeI₂ + 氯水', flags: { redoxMode: 'fei2' } },
  { sceneId: 'redox-comp', label: 'FeBr₂ + 氯水', flags: { redoxMode: 'febr2' } },
  { sceneId: 'ag-trans', label: '银盐梯级沉淀转化', flags: { precipMode: 'ag-cascade' } },
  { sceneId: 'ag-trans', label: '锅炉除水垢 CaSO₄→CaCO₃', flags: { precipMode: 'boiler-scale' } },
  { sceneId: 'ag-trans', label: 'AgCl 氨水配位溶解', flags: { precipMode: 'agcl-ammonia' } },
  { sceneId: 'fe-air-ox', label: 'Fe²⁺ 暴露空气氧化', flags: { isAirIsolated: false } },
  { sceneId: 'fe-air-ox', label: 'Fe²⁺ 隔绝空气液封', flags: { isAirIsolated: true } },
  { sceneId: 'cu-ammonia', label: 'Cu²⁺ 氨水先沉后络合', flags: {} },
  { sceneId: 'fe-test', label: 'Fe²⁺ 检验先 KSCN 后氯水', flags: { feTestOrderMode: 'correct-order' } },
  { sceneId: 'fe-test', label: 'Fe²⁺ 检验错序对照', flags: { feTestOrderMode: 'wrong-order' } },
]

describe('useReagentChemistry 专题四真理审计与交互测试', () => {
  it('默认加载多元阳离子分步竞争场景并精准呈现五段定量拐点', () => {
    const { result } = renderHook(() => useReagentChemistry())

    expect(result.current.sceneId).toBe('multi-cation-comp')
    expect(result.current.progress).toBe(0)
    expect(result.current.currentStep.precipitateText).toBe('无沉淀')

    // 0~1 mL 中和 H⁺ 阶段无沉淀
    act(() => result.current.setProgress(0.1))
    expect(result.current.currentPptMass).toBe(0)

    // 4 mL Fe³⁺ 沉淀完 -> 50%
    act(() => result.current.setProgress(0.4))
    expect(result.current.currentPptMass).toBe(50)

    // 7 mL Al³⁺ 沉淀完 -> 100%
    act(() => result.current.setProgress(0.7))
    expect(result.current.currentPptMass).toBe(100)

    // 8 mL NH₄⁺ 平台维持 -> 100%
    act(() => result.current.setProgress(0.8))
    expect(result.current.currentPptMass).toBe(100)

    // 9 mL Al(OH)₃ 溶解完，剩余 Fe(OH)₃ -> 50%
    act(() => result.current.setProgress(0.9))
    expect(result.current.currentPptMass).toBe(50)
  })

  it('Al³⁺ 场景：覆盖 3:1 正滴、反滴、弱碱及 [Al(OH)₄]⁻ 加酸 1:3 镜像', () => {
    const { result } = renderHook(() => useReagentChemistry({ initialSceneId: 'al-amphoteric' }))

    // 正滴 9.0 mL (progress=0.90) 时仍处于溶解中，沉淀不能提前消失为 transparent
    act(() => result.current.setProgress(0.9))
    expect(result.current.currentPptMass).toBeGreaterThan(0)
    expect(result.current.currentStep.precipitateColor).not.toBe('transparent')

    // 正滴 10 mL 完全溶解
    act(() => result.current.setProgress(1.0))
    expect(result.current.currentPptMass).toBe(0)
    expect(result.current.currentStep.precipitateText).toContain('完全溶解')

    // 弱碱氨水 10 mL 绝不溶解
    act(() => {
      result.current.handleAlModeChange('forward-weak')
      result.current.setProgress(1.0)
    })
    expect(result.current.currentPptMass).toBe(100)

    // [Al(OH)₄]⁻ 加酸 1:3：2.5 mL 达最大沉淀 100%，10 mL 溶解至 0%
    act(() => {
      result.current.handleAlModeChange('aluminate-acid')
      result.current.setProgress(0.25)
    })
    expect(result.current.currentPptMass).toBe(100)
    act(() => result.current.setProgress(1.0))
    expect(result.current.currentPptMass).toBe(0)
  })

  it('Na₂CO₃/HCl 互滴与 FeI₂/FeBr₂ 氧化还原竞争曲线符合高中定量规律', () => {
    // 酸滴 Na₂CO₃：0~5 mL 无气泡，5~10 mL 产生 CO₂
    expect(computeReagentDataPoint('carbonate-hcl', 5.0, { carbonateMode: 'forward' }).metricValue).toBe(0)
    expect(computeReagentDataPoint('carbonate-hcl', 10.0, { carbonateMode: 'forward' }).metricValue).toBe(100)
    // 反滴：0~5 mL 立即产气至 50%
    expect(computeReagentDataPoint('carbonate-hcl', 5.0, { carbonateMode: 'reverse' }).metricValue).toBe(50)

    // FeI₂ + 氯水：0~6.67 mL 优先氧化 I⁻，Fe³⁺ = 0%
    expect(computeReagentDataPoint('redox-comp', 5.0, { redoxMode: 'fei2' }).metricValue).toBe(0)
    expect(computeReagentDataPoint('redox-comp', 10.0, { redoxMode: 'fei2' }).metricValue).toBe(100)
    // FeBr₂ + 氯水：0~3.33 mL 优先氧化 Fe²⁺，Fe³⁺ 立即升至 100%
    expect(computeReagentDataPoint('redox-comp', 3.33, { redoxMode: 'febr2' }).metricValue).toBe(100)
  })

  it('Ag⁺ 梯级转化在 2AgI → Ag₂S 阶段沉淀物质的量准确减半且 S²⁻ 水解使 pH 升高', () => {
    const atAgCl = computeReagentDataPoint('ag-trans', 3.33, { precipMode: 'ag-cascade' })
    const atAgI = computeReagentDataPoint('ag-trans', 6.67, { precipMode: 'ag-cascade' })
    const atAg2S = computeReagentDataPoint('ag-trans', 10.0, { precipMode: 'ag-cascade' })

    expect(atAgCl.metricValue).toBe(100)
    expect(atAgI.metricValue).toBe(100)
    expect(atAg2S.metricValue).toBe(50)
    expect(atAg2S.ph).toBeGreaterThan(atAgI.ph + 2)
  })

  it('视觉与曲线一致性不变量：全场景全模式 51 点遍历，只要 pptLevel > 0 则沉淀颜色绝不为 transparent', () => {
    for (const combo of ALL_SCENES_AND_MODES) {
      for (let i = 0; i <= 50; i++) {
        const p = i / 50
        const v = p * 10
        const data = computeReagentDataPoint(combo.sceneId, v, combo.flags)
        const { currentStep } = resolveActiveStep(combo.sceneId, p, combo.flags, data.ph)

        if (data.pptLevel > 0) {
          expect(
            currentStep.precipitateColor,
            `[${combo.label}] p=${p} 时 pptLevel=${data.pptLevel} 但颜色为 transparent`
          ).not.toBe('transparent')
        }
        expect(currentStep.equation.length).toBeGreaterThan(0)
        expect(currentStep.equation).not.toContain('\\to')
        expect(currentStep.equation).toContain('\\mathrm')
      }
    }
  })

  it('方程式守恒与课标合规守卫：全部场景与模式覆盖下的方程式及文案均零违规', () => {
    const eqEntries: { source: string; equation: string }[] = []
    const texts: string[] = []

    for (const scene of Object.values(REAGENT_SCENES)) {
      texts.push(scene.title, scene.subtitle, scene.keyWarning, ...scene.examPoints)
    }

    for (const combo of ALL_SCENES_AND_MODES) {
      for (let i = 0; i <= 10; i++) {
        const p = i / 10
        const data = computeReagentDataPoint(combo.sceneId, p * 10, combo.flags)
        const { currentStep } = resolveActiveStep(combo.sceneId, p, combo.flags, data.ph)
        eqEntries.push({
          source: `${combo.sceneId}(${combo.label})@p=${p}`,
          equation: currentStep.equation,
        })
        texts.push(currentStep.title, currentStep.description)
      }
    }

    const balanceIssues = scanEquations(eqEntries, isBalanceWhitelisted)
    expect(balanceIssues, '专题四存在原子或电荷不守恒方程式').toEqual([])

    const claimViolations = texts.flatMap((t) => findClaimViolations(t))
    expect(claimViolations, '专题四存在超纲或错误现象表述').toEqual([])
  })

  it('切换场景与任意对比模式均安全重置进度并暂停自动播放', () => {
    const { result } = renderHook(() => useReagentChemistry({ initialSceneId: 'al-amphoteric' }))

    act(() => {
      result.current.setProgress(0.8)
      result.current.setIsAutoPlaying(true)
    })
    act(() => result.current.handleAlModeChange('reverse-strong'))
    expect(result.current.progress).toBe(0)
    expect(result.current.isAutoPlaying).toBe(false)

    act(() => {
      result.current.handleSceneChange('carbonate-hcl')
      result.current.setProgress(0.6)
    })
    act(() => result.current.handleCarbonateModeChange('reverse'))
    expect(result.current.progress).toBe(0)

    act(() => {
      result.current.handleSceneChange('fe-air-ox')
      result.current.setProgress(0.5)
    })
    act(() => result.current.handleToggleAirIsolated())
    expect(result.current.progress).toBe(0)
    expect(result.current.isAirIsolated).toBe(true)
  })
})
