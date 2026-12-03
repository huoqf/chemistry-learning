import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ReagentStepCenterView } from '../components/ReagentStepCenterView'
import { ReagentStepRightPanel } from '../components/ReagentStepRightPanel'
import { REAGENT_SCENES } from '../data/reagentData'
import {
  computeReagentDataPoint,
  getChartMetricMeta,
  getModeStepsForControls,
  resolveActiveStep,
} from '../hooks/reagentChemistryEngine'

import dropperSrc from '@/components/Chemistry/DropperApparatus.tsx?raw'
import centerViewSrc from '../components/ReagentStepCenterView.tsx?raw'
import competitionSrc from '../data/competitionScenes.ts?raw'
import conversionSrc from '../data/conversionScenes.ts?raw'
import overrideSrc from '../data/modeOverrideSteps.ts?raw'

describe('ReagentStepViews 中/右屏回归与零硬编码守卫', () => {
  beforeAll(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    )
  })

  it('ReagentStepRightPanel：pH 不带无效单位且化学量标签随场景动态切换', () => {
    const carbScene = REAGENT_SCENES['carbonate-hcl']
    const carbData = computeReagentDataPoint('carbonate-hcl', 8.0, { carbonateMode: 'forward' })
    const { stepIndex, currentStep } = resolveActiveStep(
      'carbonate-hcl',
      0.8,
      { carbonateMode: 'forward' },
      carbData.ph
    )
    const chartMetric = getChartMetricMeta('carbonate-hcl', { carbonateMode: 'forward' })

    const { container } = render(
      <MemoryRouter>
        <ReagentStepRightPanel
          currentScene={carbScene}
          stepIndex={stepIndex}
          currentStep={currentStep}
          progress={0.8}
          interpolatedPptLevel={carbData.pptLevel}
          currentMetricValue={carbData.metricValue}
          chartMetric={chartMetric}
          carbonateMode="forward"
        />
      </MemoryRouter>
    )

    expect(screen.getByText('环境估算 pH')).toBeTruthy()
    expect(container.textContent).not.toMatch(/\d+\.\d+\s*pH/)
    expect(screen.getByText('CO₂ 相对生成量')).toBeTruthy()
  })

  it('ReagentStepCenterView：产气场景渲染 CO₂↑，隔绝空气渲染液封标注，反滴切换底液/试剂名', () => {
    const carbScene = REAGENT_SCENES['carbonate-hcl']
    const carbData = computeReagentDataPoint('carbonate-hcl', 8.0, { carbonateMode: 'forward' })
    const { currentStep: carbStep } = resolveActiveStep(
      'carbonate-hcl',
      0.8,
      { carbonateMode: 'forward' },
      carbData.ph
    )

    const { unmount: unmountCarb } = render(
      <MemoryRouter>
        <ReagentStepCenterView
          viewMode="animation"
          currentScene={carbScene}
          progress={0.8}
          setProgress={() => {}}
          isAutoPlaying={false}
          setIsAutoPlaying={() => {}}
          handleSingleDrop={() => {}}
          handleBulkAdd={() => {}}
          handleReset={() => {}}
          currentStep={carbStep}
          interpolatedPptLevel={carbData.pptLevel}
          isAirIsolated={false}
          currentPptMass={carbData.metricValue}
          currentPh={carbData.ph}
          currentGasIntensity={carbData.gasIntensity}
          chartMetric={getChartMetricMeta('carbonate-hcl')}
          modeStepsForControls={getModeStepsForControls('carbonate-hcl')}
          chartData={[{ x: 0, y: 0, ph: 11.6, label: '0.0 mL' }]}
        />
      </MemoryRouter>
    )
    expect(screen.getByText('CO₂↑')).toBeTruthy()
    expect(screen.getByText('底液：Na₂CO₃ 溶液')).toBeTruthy()
    unmountCarb()

    // 隔绝空气液封模式（静置段显示 V = 4.0 mL (静置) 与油封隔绝空气，且不重复显示滴管文字）
    const feScene = REAGENT_SCENES['fe-air-ox']
    const feData = computeReagentDataPoint('fe-air-ox', 7.0, { isAirIsolated: true })
    const { currentStep: feStep } = resolveActiveStep('fe-air-ox', 0.7, { isAirIsolated: true }, feData.ph)

    const { unmount: unmountFe } = render(
      <MemoryRouter>
        <ReagentStepCenterView
          viewMode="animation"
          currentScene={feScene}
          progress={0.7}
          setProgress={() => {}}
          isAutoPlaying={false}
          setIsAutoPlaying={() => {}}
          handleSingleDrop={() => {}}
          handleBulkAdd={() => {}}
          handleReset={() => {}}
          currentStep={feStep}
          interpolatedPptLevel={feData.pptLevel}
          isAirIsolated={true}
          currentPptMass={feData.metricValue}
          currentPh={feData.ph}
          currentGasIntensity={0}
          chartMetric={getChartMetricMeta('fe-air-ox')}
          modeStepsForControls={getModeStepsForControls('fe-air-ox', { isAirIsolated: true })}
          chartData={[{ x: 0, y: 0, ph: 5.8, label: '0.0 mL' }]}
        />
      </MemoryRouter>
    )
    expect(screen.getByText('油封隔绝空气')).toBeTruthy()
    expect(screen.getByText('V = 4.0 mL (静置)')).toBeTruthy()
    unmountFe()

    // 隔绝空气液封滴加段 (progress=0.3)：滴管试剂标注必须位于试管外右侧 (x >= 170)
    const feDropData = computeReagentDataPoint('fe-air-ox', 3.0, { isAirIsolated: true })
    const { currentStep: feDropStep } = resolveActiveStep('fe-air-ox', 0.3, { isAirIsolated: true }, feDropData.ph)
    const { container: feDropContainer, unmount: unmountFeDrop } = render(
      <MemoryRouter>
        <ReagentStepCenterView
          viewMode="animation"
          currentScene={feScene}
          progress={0.3}
          setProgress={() => {}}
          isAutoPlaying={false}
          setIsAutoPlaying={() => {}}
          handleSingleDrop={() => {}}
          handleBulkAdd={() => {}}
          handleReset={() => {}}
          currentStep={feDropStep}
          interpolatedPptLevel={feDropData.pptLevel}
          isAirIsolated={true}
          currentPptMass={feDropData.metricValue}
          currentPh={feDropData.ph}
          currentGasIntensity={0}
          chartMetric={getChartMetricMeta('fe-air-ox')}
          modeStepsForControls={getModeStepsForControls('fe-air-ox', { isAirIsolated: true })}
          chartData={[{ x: 0, y: 0, ph: 5.8, label: '0.0 mL' }]}
        />
      </MemoryRouter>
    )
    const dropperLabelEl = Array.from(feDropContainer.querySelectorAll('svg text')).find(
      (el) => el.textContent === 'NaOH 溶液'
    )
    expect(dropperLabelEl).toBeTruthy()
    expect(Number(dropperLabelEl?.getAttribute('x'))).toBeGreaterThanOrEqual(170)
    unmountFeDrop()

    // redox-comp 末尾 pH <= 2.2
    expect(computeReagentDataPoint('redox-comp', 10.0, { redoxMode: 'fei2' }).ph).toBeLessThanOrEqual(2.2)
    expect(computeReagentDataPoint('redox-comp', 10.0, { redoxMode: 'febr2' }).ph).toBeLessThanOrEqual(2.2)

    // 铝盐反滴模式
    const alScene = REAGENT_SCENES['al-amphoteric']
    const alData = computeReagentDataPoint('al-amphoteric', 5.0, { alMode: 'reverse-strong' })
    const { currentStep: alStep } = resolveActiveStep(
      'al-amphoteric',
      0.5,
      { alMode: 'reverse-strong' },
      alData.ph
    )

    render(
      <MemoryRouter>
        <ReagentStepCenterView
          viewMode="animation"
          currentScene={alScene}
          progress={0.5}
          setProgress={() => {}}
          isAutoPlaying={false}
          setIsAutoPlaying={() => {}}
          handleSingleDrop={() => {}}
          handleBulkAdd={() => {}}
          handleReset={() => {}}
          currentStep={alStep}
          interpolatedPptLevel={alData.pptLevel}
          isAirIsolated={false}
          alMode="reverse-strong"
          isReverseTitration={true}
          currentPptMass={alData.metricValue}
          currentPh={alData.ph}
          currentGasIntensity={0}
          chartMetric={getChartMetricMeta('al-amphoteric', { alMode: 'reverse-strong' })}
          modeStepsForControls={getModeStepsForControls('al-amphoteric', { alMode: 'reverse-strong' })}
          chartData={[{ x: 0, y: 0, ph: 13.0, label: '0.0 mL' }]}
        />
      </MemoryRouter>
    )
    expect(screen.getByText('底液：NaOH 溶液')).toBeTruthy()
    expect(screen.getAllByText('AlCl₃ 溶液').length).toBeGreaterThanOrEqual(1)
  })

  it('fe-air-ox 静置段右屏体积同步锁定为 4.0 mL，终点再点自动滴下支持从 0 重播', () => {
    const feScene = REAGENT_SCENES['fe-air-ox']
    const feData = computeReagentDataPoint('fe-air-ox', 8.0, { isAirIsolated: false })
    const { stepIndex, currentStep } = resolveActiveStep(
      'fe-air-ox',
      0.8,
      { isAirIsolated: false },
      feData.ph
    )

    const { unmount } = render(
      <MemoryRouter>
        <ReagentStepRightPanel
          currentScene={feScene}
          stepIndex={stepIndex}
          currentStep={currentStep}
          progress={0.8}
          interpolatedPptLevel={feData.pptLevel}
          currentMetricValue={feData.metricValue}
          chartMetric={getChartMetricMeta('fe-air-ox')}
        />
      </MemoryRouter>
    )
    const volumeLabel = screen.getByText('滴加体积 (已静置)')
    expect(volumeLabel.closest('div')?.textContent).toContain('4.00')
    unmount()

    const setProgress = vi.fn()
    const setIsAutoPlaying = vi.fn()
    render(
      <MemoryRouter>
        <ReagentStepCenterView
          viewMode="animation"
          currentScene={feScene}
          progress={1.0}
          setProgress={setProgress}
          isAutoPlaying={false}
          setIsAutoPlaying={setIsAutoPlaying}
          handleSingleDrop={() => {}}
          handleBulkAdd={() => {}}
          handleReset={() => {}}
          currentStep={currentStep}
          interpolatedPptLevel={feData.pptLevel}
          isAirIsolated={false}
          currentPptMass={feData.metricValue}
          currentPh={feData.ph}
          currentGasIntensity={0}
          chartMetric={getChartMetricMeta('fe-air-ox')}
          modeStepsForControls={getModeStepsForControls('fe-air-ox')}
          chartData={[{ x: 0, y: 0, ph: 5.8, label: '0.0 mL' }]}
        />
      </MemoryRouter>
    )
    fireEvent.click(screen.getByRole('button', { name: '自动滴下' }))
    expect(setProgress).toHaveBeenCalledWith(0)
    expect(setIsAutoPlaying).toHaveBeenCalledWith(true)
  })

  it('零硬编码颜色守卫：DropperApparatus 与专题四场景/视图源码不得出现裸 hex 或 rgba', () => {
    const files: Array<[string, string]> = [
      ['DropperApparatus.tsx', dropperSrc],
      ['ReagentStepCenterView.tsx', centerViewSrc],
      ['competitionScenes.ts', competitionSrc],
      ['conversionScenes.ts', conversionSrc],
      ['modeOverrideSteps.ts', overrideSrc],
    ]

    for (const [name, src] of files) {
      expect(src, `${name} 存在硬编码 hex 颜色`).not.toMatch(/#[0-9A-Fa-f]{3,8}\b/)
      expect(src, `${name} 存在手写 rgba(`).not.toMatch(/\brgba\(/)
    }
  })
})
