/**
 * src/features/electrochemical-twin/__tests__/electrochemicalTruthAuditor.test.ts
 *
 * 母题二：原电池 vs 电解池双对比解题工具
 * 高中化学学科真理性与新高考命题合规性自动化守门测试套件
 */

import { createElement } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { fireEvent, render, renderHook, screen } from '@testing-library/react'
import { useElectrochemicalTwin } from '../hooks/useElectrochemicalTwin'
import { ElectrochemicalTwinLeftPanel } from '../components/ElectrochemicalTwinLeftPanel'
import { ElectrochemicalTwinRightPanel } from '../components/ElectrochemicalTwinRightPanel'
import { ElectrochemicalTwinCanvas } from '../ElectrochemicalTwinCanvas'
import { ClassicTwinScene } from '../components/scenes/ClassicTwinScene'
import { BatteryChargeScene } from '../components/scenes/BatteryChargeScene'
import { MembraneCellScene } from '../components/scenes/MembraneCellScene'
import { QuantitativeSeriesScene } from '../components/scenes/QuantitativeSeriesScene'
import { FuelCellScene } from '../components/scenes/FuelCellScene'
import { CorrosionProtectionScene } from '../components/scenes/CorrosionProtectionScene'
import { modelElectrochemicalTwin } from '@/data/quiz/model-electrochemical-twin'
import type { ElectrochemicalParams } from '../types'

describe('母题二：原电池 vs 电解池 高中化学学科真理与新高考合规守门审计', () => {
  const createParams = (overrides?: Partial<ElectrochemicalParams>): ElectrochemicalParams => ({
    mode: 0,
    batteryState: 0,
    membraneType: 1,
    currentAmp: 2.0,
    timeSec: 96.485,
    electrolyteConc: 1.0,
    showElectrons: 1,
    showIons: 1,
    showMembraneFlow: 1,
    classicSubtype: 0,
    batteryType: 0,
    fuelType: 0,
    fuelMedium: 0,
    corrosionSubtype: 0,
    ...overrides,
  })

  describe('1. 模式 0（经典双池、极性反转与粗铜精炼）高中教材吻合度审计', () => {
    it('铜锌原电池：负极失电子氧化，正极得电子还原，电荷守恒且反应式配平无误', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 0 })))
      const details = result.current.cellDetails

      expect(details.leftElectrode.poleType).toBe('negative')
      expect(details.leftElectrode.reactionFormula).toContain('\\text{Zn} - 2e^-')
      expect(details.leftElectrode.phenomenon).toContain('锌片逐渐溶解')

      expect(details.rightElectrode.poleType).toBe('positive')
      expect(details.rightElectrode.reactionFormula).toContain('\\text{Cu}^{2+} + 2e^-')
      expect(details.rightElectrode.phenomenon).toContain('析出红色固体')

      expect(details.membraneFunction).toContain('K⁺ 移向正极')
      expect(details.membraneFunction).toContain('Cl⁻ 移向负极')
      expect(details.membraneFunction).not.toContain('液接电势')
    })

    it('外接硫酸铜电解池：阳极碳棒氧化析出氧气，阴极铜棒还原析出铜，化学计量比严格正确', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 0 })))
      const details = result.current.cellDetails

      expect(details.secondaryLeftElectrode?.poleType).toBe('anode')
      expect(details.secondaryLeftElectrode?.reactionFormula).toContain('2\\text{H}_2\\text{O} - 4e^- = \\text{O}_2')
      expect(details.secondaryRightElectrode?.poleType).toBe('cathode')
      expect(details.secondaryRightElectrode?.reactionFormula).toContain('\\text{Cu}^{2+} + 2e^- = \\text{Cu}')
    })

    it('Mg-Al-NaOH 极性反转与粗铜电解精炼：Al 作负极溶解，粗铜阳极产生阳极泥', () => {
      const { result } = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 0, classicSubtype: 1 }))
      )
      const details = result.current.cellDetails

      expect(details.leftElectrode.name).toContain('Al')
      expect(details.leftElectrode.reactionFormula).toContain('[\\text{Al(OH)}_4]^-')
      expect(details.rightElectrode.name).toContain('Mg')
      expect(details.rightElectrode.reactionFormula).toContain('\\text{H}_2\\uparrow')
      expect(details.secondaryLeftElectrode?.reactionFormula).toContain('\\text{Cu} - 2e^- = \\text{Cu}^{2+}')
      expect(details.membraneFunction).toContain('阳极泥')
    })
  })

  describe('2. 模式 1（全钒液流与铅蓄电池）新高考充放电反转铁律审计', () => {
    it('全钒液流放电模式（原电池）：负极 V²⁺ 氧化为 V³⁺，正极 VO₂⁺ 还原为 VO²⁺，质子向正极区移动', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 1, batteryState: 0 })))
      const details = result.current.cellDetails

      expect(details.cellType).toBe('galvanic')
      expect(details.leftElectrode.reactionFormula).toContain('\\text{V}^{2+} - e^-')
      expect(details.rightElectrode.reactionFormula).toContain('\\text{VO}_2^+ + 2\\text{H}^+ + e^-')
      expect(details.membraneFunction).toContain('向正极')
    })

    it('全钒液流充电模式（电解池）：阴极 V³⁺ 还原为 V²⁺，阳极 VO²⁺ 氧化为 VO₂⁺，质子向阴极区移动', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 1, batteryState: 1 })))
      const details = result.current.cellDetails

      expect(details.cellType).toBe('electrolytic')
      expect(details.leftElectrode.reactionFormula).toContain('\\text{V}^{3+} + e^-')
      expect(details.rightElectrode.reactionFormula).toContain('\\text{VO}^{2+} + \\text{H}_2\\text{O} - e^-')
      expect(details.membraneFunction).toContain('向阴极')
    })

    it('同屏二次电池反转对照完整性：无论主状态为何，同时导出相反状态电极以支撑双态对比', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 1, batteryState: 0 })))
      const details = result.current.cellDetails

      expect(details.secondaryLeftElectrode).toBeDefined()
      expect(details.secondaryRightElectrode).toBeDefined()
      expect(details.secondaryOverallReaction).toContain('\\xrightarrow{\\text{充电}}')
    })

    it('铅蓄电池充放电：放电两极均生成 PbSO₄ 且均增重，充电质量变化符号反转', () => {
      const discharge = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 1, batteryType: 1, batteryState: 0 }))
      )
      const charge = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 1, batteryType: 1, batteryState: 1 }))
      )

      expect(discharge.result.current.cellDetails.leftElectrode.reactionFormula).toContain('\\text{PbSO}_4')
      expect(discharge.result.current.quantResult.massChangeLeft).toBeGreaterThan(0)
      expect(discharge.result.current.quantResult.massChangeRight).toBeGreaterThan(0)

      expect(charge.result.current.cellDetails.cellType).toBe('electrolytic')
      expect(charge.result.current.quantResult.massChangeLeft).toBeLessThan(0)
      expect(charge.result.current.quantResult.massChangeRight).toBeLessThan(0)
    })
  })

  describe('3. 模式 2（工业离子交换膜与双极膜）膜选择透过性审计', () => {
    it('氯碱工业电解饱和食盐水：阳极析出 Cl₂，阴极析出 H₂ 并富集 NaOH，产气比严格为 1:1', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 2, membraneType: 1 })))
      const quant = result.current.quantResult
      const details = result.current.cellDetails

      expect(details.leftElectrode.reactionFormula).toContain('2\\text{Cl}^- - 2e^-')
      expect(details.rightElectrode.reactionFormula).toContain('2\\text{H}_2\\text{O} + 2e^-')
      expect(quant.gasVolumeLeft).toBeGreaterThan(0)
      expect(quant.gasVolumeRight).toBeGreaterThan(0)
      expect(quant.gasVolumeLeft).toBe(quant.gasVolumeRight)
    })

    it('双极膜 (BPM) 模式：四室结构且阳极生成 O₂ 与 2H₂O 原子守恒', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 2, membraneType: 3 })))
      const details = result.current.cellDetails

      expect(details.subtitle).toContain('双极膜 BPM')
      expect(details.leftElectrode.reactionFormula).toContain('4\\text{OH}^- - 4e^- = \\text{O}_2\\uparrow + 2\\text{H}_2\\text{O}')
    })
  })

  describe('4. 模式 3（串联电解池与电子守恒定量）严密计算与复原试剂审计', () => {
    it('电子守恒：n(e⁻) = (I * t) / F，转移电子摩尔数与铜沉积量、产氧量、串联产气量严谨对应', () => {
      const { result } = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 3, currentAmp: 2.0, timeSec: 96.485 }))
      )
      const quant = result.current.quantResult

      expect(quant.molesElectron).toBeCloseTo(0.002, 5)
      expect(quant.molesProductRight).toBeCloseTo(0.001, 5)
      expect(quant.massChangeRight).toBeCloseTo(0.064, 3)
      expect(quant.molesProductLeft).toBeCloseTo(0.0005, 5)
      expect(quant.gasVolumeLeft).toBeCloseTo(0.011, 3)
      expect(quant.restorationReagent).toBe('CuO 或 CuCO₃')
      expect(quant.seriesCl2Volume).toBeCloseTo(0.022, 3)
    })

    it('Cu²⁺ 耗尽后转为电解水（UI 滑块上限可达）：净产酸锁定 2c₀，析 H₂ 且复原切换为 Cu(OH)₂/Cu₂(OH)₂CO₃', () => {
      const { result } = renderHook(() =>
        useElectrochemicalTwin(
          createParams({ mode: 3, electrolyteConc: 0.2, currentAmp: 10.0, timeSec: 10000 })
        )
      )
      const quant = result.current.quantResult

      expect(quant.molesElectron).toBeGreaterThan(1.0)
      expect(quant.netAcidMoles).toBeCloseTo(0.4, 4)
      expect(quant.gasVolumeRight).toBeGreaterThan(0)
      expect(quant.restorationReagent).toBe('Cu(OH)₂ 或 Cu₂(OH)₂CO₃')
    })
  })

  describe('5. 模式 4（燃料电池四介质）与模式 5（金属腐蚀防护）覆盖审计', () => {
    it('H₂ 与 CH₄ 燃料电池四大介质：电极式配平正确，酸性 H⁺ 向正极，碱/熔融/固体阴离子向负极', () => {
      const acidH2 = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 4, fuelType: 0, fuelMedium: 0 }))
      )
      const alkCH4 = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 4, fuelType: 1, fuelMedium: 1 }))
      )
      const carbonateCH4 = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 4, fuelType: 1, fuelMedium: 2 }))
      )
      const oxideH2 = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 4, fuelType: 0, fuelMedium: 3 }))
      )

      expect(acidH2.result.current.cellDetails.membraneFunction).toContain('向正极')
      expect(alkCH4.result.current.cellDetails.leftElectrode.reactionFormula).toContain('10\\text{OH}^-')
      expect(alkCH4.result.current.cellDetails.membraneFunction).toContain('向负极')
      expect(carbonateCH4.result.current.cellDetails.leftElectrode.reactionFormula).toContain('4\\text{CO}_3^{2-}')
      expect(carbonateCH4.result.current.cellDetails.rightElectrode.reactionFormula).toContain('2\\text{CO}_2')
      expect(oxideH2.result.current.cellDetails.rightElectrode.reactionFormula).toContain('2\\text{O}^{2-}')
    })

    it('金属电化学腐蚀与防护：区分析氢/吸氧腐蚀，牺牲阳极法(原电池) vs 外加电流法(电解池)', () => {
      const corrosion = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 5, corrosionSubtype: 0 }))
      )
      const protection = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 5, corrosionSubtype: 1 }))
      )

      expect(corrosion.result.current.cellDetails.rightElectrode.reactionFormula).toContain('2\\text{H}^+ + 2e^- = \\text{H}_2\\uparrow')
      expect(corrosion.result.current.cellDetails.secondaryRightElectrode?.reactionFormula).toContain('\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-')

      expect(protection.result.current.cellDetails.leftElectrode.poleType).toBe('negative')
      expect(protection.result.current.cellDetails.secondaryRightElectrode?.poleType).toBe('cathode')
      expect(protection.result.current.quantResult.massChangeLeft).toBeLessThan(0)
      expect(protection.result.current.quantResult.massChangeRight).toBe(0)
    })
  })

  describe('6. 右屏化学量与模式的纯净隔离审计', () => {
    it('全钒液流电池 (模式 1) 下，电极质量变化严格为 0，无固相沉淀干扰', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 1 })))
      const quant = result.current.quantResult

      expect(quant.massChangeLeft).toBe(0)
      expect(quant.massChangeRight).toBe(0)
      expect(quant.gasVolumeLeft).toBe(0)
      expect(quant.gasVolumeRight).toBe(0)
    })

    it('工业氯碱电解 (模式 2) 下，电极质量变化严格为 0，仅产气与溶液富集', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 2 })))
      const quant = result.current.quantResult

      expect(quant.massChangeLeft).toBe(0)
      expect(quant.massChangeRight).toBe(0)
    })

    it('模式 2 双极膜 (BPM) 切为四室制酸碱：阳极 O₂ 与阴极 H₂ 体积比严格为 1:2，且不生成 Cl₂', () => {
      const { result } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 2, membraneType: 3 })))
      const { quantResult, cellDetails } = result.current

      expect(cellDetails.overallReaction).not.toContain('Cl_2')
      expect(cellDetails.leftElectrode.reactionFormula).toContain('\\text{O}_2')
      expect(quantResult.gasVolumeRight).toBeCloseTo((quantResult.gasVolumeLeft ?? 0) * 2, 3)
    })
  })

  describe('7. 左屏规范化、中屏 AnimationControls 与回归守门审计', () => {
    it('左屏使用标准 SegmentedControl / ToggleSwitch / 重置按钮，不含无用数字序号与冗余时间滑块', () => {
      const onChange = vi.fn()
      const onReset = vi.fn()
      const { container } = render(
        createElement(ElectrochemicalTwinLeftPanel, {
          params: createParams({ mode: 0 }),
          onChange,
          onReset,
        })
      )

      const text = container.textContent ?? ''
      expect(text).not.toMatch(/[①②③④⑤⑥]/)
      expect(text).not.toContain('反应时间 t')
      expect(screen.getByRole('button', { name: '重置参数' })).toBeInTheDocument()
      expect(screen.getAllByRole('radiogroup').length).toBeGreaterThanOrEqual(2)
      expect(screen.getAllByRole('switch').length).toBeGreaterThanOrEqual(2)
    })

    it('中屏挂载标准 timed AnimationControls（播放/暂停、重置、倍速、进度条）并保留 KCl 盐桥', () => {
      if (typeof globalThis.ResizeObserver === 'undefined') {
        globalThis.ResizeObserver = class {
          observe() {}
          unobserve() {}
          disconnect() {}
        } as unknown as typeof ResizeObserver
      }
      const { container } = render(
        createElement(MemoryRouter, null, createElement(ElectrochemicalTwinCanvas))
      )

      expect(screen.getByRole('button', { name: /暂停|播放/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '重置' })).toBeInTheDocument()
      expect(screen.getByRole('radiogroup', { name: '播放速度' })).toBeInTheDocument()
      expect(screen.getByRole('slider', { name: '动画时间进度' })).toBeInTheDocument()
      expect(container.textContent).toContain('KCl 盐桥')
    })

    it('初始加载从 t=0 开始播放，切换核心模型时动画时间归 0 并从头播放', () => {
      if (typeof globalThis.ResizeObserver === 'undefined') {
        globalThis.ResizeObserver = class {
          observe() {}
          unobserve() {}
          disconnect() {}
        } as unknown as typeof ResizeObserver
      }
      render(createElement(MemoryRouter, null, createElement(ElectrochemicalTwinCanvas)))

      const slider = screen.getByRole('slider', { name: '动画时间进度' }) as HTMLInputElement
      expect(slider.value).toBe('0')
      expect(screen.getByRole('button', { name: '暂停' })).toBeInTheDocument()

      fireEvent.change(slider, { target: { value: '12' } })
      expect(slider.value).toBe('12')

      fireEvent.click(screen.getByRole('radio', { name: '蓄电池充放' }))
      expect(slider.value).toBe('0')
      expect(screen.getByRole('button', { name: '暂停' })).toBeInTheDocument()
    })

    it('回归守门：铅蓄电池两极反应式原子守恒（含 2H₂O 与 SO₄²⁻），串联中段电子方向为 B阳极→A阴极', () => {
      const dummyScale = {
        scaleX: 1,
        scaleY: 1,
        scale: 1,
        originX: 420,
        originY: 325,
        maxVectorLength: 100,
        refMagnitudes: { electron: 50, ion: 50 },
      }
      const { result: batRes } = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 1, batteryType: 1, batteryState: 0 }))
      )
      const { container: batContainer } = render(
        createElement(
          'svg',
          null,
          createElement(BatteryChargeScene, {
            params: createParams({ mode: 1, batteryType: 1, batteryState: 0 }),
            quantResult: batRes.current.quantResult,
            tick: 0.5,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      const batText = batContainer.textContent ?? ''
      expect(batText).toContain('= PbSO₄↓ + 2H₂O')
      expect(batText).toContain('= PbO₂ + 4H⁺ + SO₄²⁻')

      const { result: serRes } = renderHook(() =>
        useElectrochemicalTwin(createParams({ mode: 3 }))
      )
      const { container: serContainer } = render(
        createElement(
          'svg',
          null,
          createElement(QuantitativeSeriesScene, {
            params: createParams({ mode: 3 }),
            quantResult: serRes.current.quantResult,
            tick: 0.5,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(serContainer.textContent).toContain('B 阳极流向 A 阴极')
    })
  })

  describe('8. 深度回归守门：模式3酸性阴极、全场景/右屏覆盖、高亮开关、停机与题库正体', () => {
    const dummyScale = {
      scaleX: 1,
      scaleY: 1,
      scale: 1,
      originX: 420,
      originY: 325,
      maxVectorLength: 100,
      refMagnitudes: { electron: 50, ion: 50 },
    }

    it('模式 3 Cu²⁺ 耗尽后 A 池阴极采用酸性介质式 2H⁺ + 2e⁻ = H₂↑，且大浓度下不出现虚假拐点书签', () => {
      const depletedParams = createParams({ mode: 3, electrolyteConc: 0.2, currentAmp: 10.0, timeSec: 10000 })
      const { result } = renderHook(() => useElectrochemicalTwin(depletedParams))

      expect(result.current.cellDetails.rightElectrode.reactionFormula).toBe('2\\text{H}^+ + 2e^- = \\text{H}_2\\uparrow')
      expect(result.current.cellDetails.rightElectrode.reactionFormula).not.toContain('2\\text{OH}^-')
      expect(result.current.cellDetails.overallReaction).toContain('2\\text{H}_2\\text{O}')

      const { container } = render(
        createElement(
          'svg',
          null,
          createElement(QuantitativeSeriesScene, {
            params: depletedParams,
            quantResult: result.current.quantResult,
            tick: 0.5,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(container.textContent).toContain('2H⁺ + 2e⁻ = H₂↑ (Cu²⁺耗尽·酸性)')

      if (typeof globalThis.ResizeObserver === 'undefined') {
        globalThis.ResizeObserver = class {
          observe() {}
          unobserve() {}
          disconnect() {}
        } as unknown as typeof ResizeObserver
      }
      render(createElement(MemoryRouter, null, createElement(ElectrochemicalTwinCanvas)))
      fireEvent.click(screen.getByRole('radio', { name: '串联定量' }))
      const concSlider = screen.getByRole('slider', { name: /CuSO₄ 初始浓度/ })
      fireEvent.change(concSlider, { target: { value: '1' } })
      expect(screen.queryByRole('button', { name: /Cu²⁺ 耗尽拐点/ })).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: /未达耗尽态/ })).toBeInTheDocument()
    })

    it('全场景覆盖与膜穿透细节高亮开关：Classic(1)/Membrane/Fuel(CO3)/Corrosion 正常渲染，铅蓄电池隐藏膜开关', () => {
      const { result: c1 } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 0, classicSubtype: 1 })))
      const { container: c1Box } = render(
        createElement(
          'svg',
          null,
          createElement(ClassicTwinScene, {
            params: createParams({ mode: 0, classicSubtype: 1 }),
            quantResult: c1.current.quantResult,
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(c1Box.textContent).toContain('阳极泥(Au/Ag)')
      expect(c1Box.textContent).toContain('[Al(OH)₄]⁻')

      const { container: memBpmOn } = render(
        createElement(
          'svg',
          null,
          createElement(MembraneCellScene, {
            params: createParams({ mode: 2, membraneType: 3, showMembraneFlow: 1 }),
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(memBpmOn.querySelectorAll('[data-testid="membrane-highlight"]').length).toBe(3)
      expect(memBpmOn.textContent).toContain('AEM (透 Cl⁻)')

      const { container: memCemOff } = render(
        createElement(
          'svg',
          null,
          createElement(MembraneCellScene, {
            params: createParams({ mode: 2, membraneType: 1, showMembraneFlow: 0 }),
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(memCemOff.querySelectorAll('[data-testid="membrane-highlight"]').length).toBe(0)

      const { result: batVan } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 1, batteryType: 0 })))
      const { container: batVanBox } = render(
        createElement(
          'svg',
          null,
          createElement(BatteryChargeScene, {
            params: createParams({ mode: 1, batteryType: 0, showMembraneFlow: 1 }),
            quantResult: batVan.current.quantResult,
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(batVanBox.querySelectorAll('[data-testid="membrane-highlight"]').length).toBe(2)

      const { container: leadLeft } = render(
        createElement(ElectrochemicalTwinLeftPanel, {
          params: createParams({ mode: 1, batteryType: 1 }),
          onChange: vi.fn(),
          onReset: vi.fn(),
        })
      )
      expect(leadLeft.textContent).not.toContain('膜穿透细节高亮')

      const { result: fuelRes } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 4, fuelType: 1, fuelMedium: 2 })))
      const { container: fuelBox } = render(
        createElement(
          'svg',
          null,
          createElement(FuelCellScene, {
            params: createParams({ mode: 4, fuelType: 1, fuelMedium: 2 }),
            quantResult: fuelRes.current.quantResult,
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(fuelBox.textContent).toContain('O₂ + CO₂')

      const { result: cor0 } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 5, corrosionSubtype: 0 })))
      const { container: cor0Box } = render(
        createElement(
          'svg',
          null,
          createElement(CorrosionProtectionScene, {
            params: createParams({ mode: 5, corrosionSubtype: 0 }),
            quantResult: cor0.current.quantResult,
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(cor0Box.textContent).toContain('Fe(OH)₃ → 铁锈')

      const { result: cor1 } = renderHook(() => useElectrochemicalTwin(createParams({ mode: 5, corrosionSubtype: 1 })))
      const { container: cor1Box } = render(
        createElement(
          'svg',
          null,
          createElement(CorrosionProtectionScene, {
            params: createParams({ mode: 5, corrosionSubtype: 1 }),
            quantResult: cor1.current.quantResult,
            tick: 0.4,
            isPlaying: true,
            sceneScale: dummyScale,
            f: (n: number) => n,
          })
        )
      )
      expect(cor1Box.textContent).toContain('牺牲阳极法')
      expect(cor1Box.textContent).toContain('外加电流法')
    })

    it('右屏化学量与公式严谨性：铅蓄电池标消耗/再生 H₂SO₄，微电池隐藏电流 I，串联守恒链区分 A阴', () => {
      const leadParams = createParams({ mode: 1, batteryType: 1, batteryState: 0 })
      const leadHook = renderHook(() => useElectrochemicalTwin(leadParams))
      const { container: leadRight } = render(
        createElement(ElectrochemicalTwinRightPanel, {
          params: leadParams,
          cellDetails: leadHook.result.current.cellDetails,
          quantResult: leadHook.result.current.quantResult,
        })
      )
      expect(leadRight.textContent).toContain('消耗 H₂SO₄ 物质的量')
      expect(leadRight.textContent).not.toContain('迁移 H⁺ 物质的量')

      const corParams = createParams({ mode: 5, corrosionSubtype: 0 })
      const corHook = renderHook(() => useElectrochemicalTwin(corParams))
      const { container: corRight } = render(
        createElement(ElectrochemicalTwinRightPanel, {
          params: corParams,
          cellDetails: corHook.result.current.cellDetails,
          quantResult: corHook.result.current.quantResult,
        })
      )
      expect(corRight.textContent).not.toContain('回路电流强度 I')
      expect(corRight.textContent).toContain('等效模拟')

      const serParams = createParams({ mode: 3 })
      const serHook = renderHook(() => useElectrochemicalTwin(serParams))
      const { container: serRight } = render(
        createElement(ElectrochemicalTwinRightPanel, {
          params: serParams,
          cellDetails: serHook.result.current.cellDetails,
          quantResult: serHook.result.current.quantResult,
        })
      )
      expect(serRight.textContent).toContain('A阴')
    })

    it('停机一致性与题库 KaTeX 正体规范：点击重置暂停后气泡停止、电源归 0.0A，题库公式使用 \\text{}', () => {
      if (typeof globalThis.ResizeObserver === 'undefined') {
        globalThis.ResizeObserver = class {
          observe() {}
          unobserve() {}
          disconnect() {}
        } as unknown as typeof ResizeObserver
      }
      const { container } = render(createElement(MemoryRouter, null, createElement(ElectrochemicalTwinCanvas)))
      expect(container.querySelectorAll('[data-testid="gas-bubbles"]').length).toBeGreaterThan(0)

      fireEvent.click(screen.getByRole('button', { name: '重置' }))
      expect(screen.getByRole('button', { name: '播放' })).toBeInTheDocument()
      expect(container.textContent).toContain('0.0A 0.0V')
      expect(container.querySelectorAll('[data-testid="gas-bubbles"]').length).toBe(0)

      const quiz3 = modelElectrochemicalTwin.variantQuizzes.find((q) => q.id === 'quiz-twin-3')
      const quiz6 = modelElectrochemicalTwin.variantQuizzes.find((q) => q.id === 'quiz-twin-6')
      expect(quiz3?.contextDescription).toContain('\\text{LiCoO}_2')
      expect(quiz6?.options.map((o) => o.text).join('')).toContain('\\text{CH}_4')
      expect(quiz6?.options.map((o) => o.text).join('')).not.toMatch(/\$CH_4|\$OH\^-/)
    })
  })
})
