// @vitest-environment jsdom
import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import {
  getGasWashingBottlePorts,
  getAntiSiphonFunnelPorts,
  getCruciblePorts,
  getGasBurettePorts,
  getRefluxCondenserPorts,
  getDistillationFlaskPorts,
  getIronSupportPorts,
  CondenserApparatus,
  WaterBathApparatus,
  DcPowerSupplyApparatus,
  GraduatedCylinderApparatus,
  FlameTestApparatus,
} from '../index'

describe('化学器材锚点 (Anchor Ports System) 测试', () => {
  it('getGasWashingBottlePorts 能够计算出洗气瓶进出气口锚点', () => {
    const ports = getGasWashingBottlePorts(100, 200, 90, 140)
    expect(ports.inletPort.x).toBe(138)
    expect(ports.outletPort.x).toBe(152)
    expect(ports.bottomPort.y).toBe(340)
  })

  it('getAntiSiphonFunnelPorts 能够计算防倒吸漏斗顶部连接点', () => {
    const ports = getAntiSiphonFunnelPorts(100, 100, 80, 100)
    expect(ports.topConnectPort).toEqual({ x: 140, y: 80, direction: 'up' })
    expect(ports.bottomPort).toEqual({ x: 140, y: 200, direction: 'down' })
  })

  it('getCruciblePorts 能够计算瓷坩埚开口与底部中心', () => {
    const ports = getCruciblePorts(50, 50, 60, 50)
    expect(ports.topPort).toEqual({ x: 80, y: 50 })
    expect(ports.bottomPort).toEqual({ x: 80, y: 100 })
  })

  it('getGasBurettePorts 能够计算量气管与水准瓶入口', () => {
    const ports = getGasBurettePorts(0, 0, 110, 220)
    expect(ports.gasInletPort).toEqual({ x: 20, y: -10 })
    expect(ports.levelBottleTopPort.x).toBe(88)
    expect(ports.levelBottleTopPort.y).toBeGreaterThan(18)
  })

  it('getRefluxCondenserPorts 能够计算球形回流冷凝管连接点', () => {
    const ports = getRefluxCondenserPorts(100, 100, 50, 180)
    expect(ports.bottomNeckPort).toEqual({ x: 125, y: 280 })
    expect(ports.waterInletPort).toEqual({ x: 150, y: 250 })
  })

  it('getDistillationFlaskPorts 能够精准计算具支蒸馏烧瓶支管口', () => {
    const ports = getDistillationFlaskPorts(100, 100, 90, 140)
    expect(ports.sideArmPort.x).toBeGreaterThan(100)
    expect(ports.sideArmPort.y).toBeGreaterThan(100)
  })

  it('getIronSupportPorts 能够实时计算铁架台铁夹爪尖端坐标', () => {
    const ports = getIronSupportPorts(50, 50, 100, 240, 0.4)
    expect(ports.clampTipPos.y).toBeGreaterThan(50)
  })
})

describe('新增器材 props 与标签防重回归测试', () => {
  it('CondenserApparatus 传入 showWaterLabels={false} 时不渲染内置水进/水出文字', () => {
    const { container: hiddenDom } = render(
      React.createElement('svg', null, React.createElement(CondenserApparatus, { x: 0, y: 0, hasWater: true, showWaterLabels: false }))
    )
    expect(hiddenDom.textContent).not.toContain('水进')
    expect(hiddenDom.textContent).not.toContain('水出')

    const { container: defaultDom } = render(
      React.createElement('svg', null, React.createElement(CondenserApparatus, { x: 0, y: 0, hasWater: true }))
    )
    expect(defaultDom.textContent).toContain('水进')
    expect(defaultDom.textContent).toContain('水出')
  })

  it('WaterBathApparatus beaker-bath 对已含“水浴/油浴”的 tempLabel 不重复拼接前缀', () => {
    const { container: c1 } = render(
      React.createElement('svg', null, React.createElement(WaterBathApparatus, { x: 0, y: 0, variant: 'beaker-bath', tempLabel: '60℃ 水浴' }))
    )
    expect(c1.textContent?.trim()).toBe('60℃ 水浴')

    const { container: c2 } = render(
      React.createElement('svg', null, React.createElement(WaterBathApparatus, { x: 0, y: 0, variant: 'beaker-bath', tempLabel: '冰水浴' }))
    )
    expect(c2.textContent?.trim()).toBe('冰水浴')

    const { container: c3 } = render(
      React.createElement('svg', null, React.createElement(WaterBathApparatus, { x: 0, y: 0, variant: 'beaker-bath', tempLabel: '60℃' }))
    )
    expect(c3.textContent?.trim()).toBe('水浴 60℃')
  })

  it('DcPowerSupplyApparatus polarityOrder="neg-left" 时渲染电压电流、正负极及正确左右极性', () => {
    const { container } = render(
      React.createElement('svg', null, React.createElement(DcPowerSupplyApparatus, {
        x: 0,
        y: 0,
        voltage: 3.0,
        current: 2.5,
        polarityOrder: 'neg-left',
      }))
    )
    expect(container.textContent).toContain('3V 2.5A')
    expect(container.textContent).toContain('负极')
    expect(container.textContent).toContain('正极')
    const negIdx = container.textContent?.indexOf('负极') ?? -1
    const posIdx = container.textContent?.indexOf('正极') ?? -1
    expect(negIdx).toBeGreaterThanOrEqual(0)
    expect(posIdx).toBeGreaterThan(negIdx)
  })

  it('GraduatedCylinderApparatus showScale={false} 隐藏刻度，FlameTestApparatus 支持 x/y 定位', () => {
    const { container: cylHidden } = render(
      React.createElement('svg', null, React.createElement(GraduatedCylinderApparatus, { x: 0, y: 0, label: '', showScale: false }))
    )
    expect(cylHidden.textContent).toBe('')
    expect(cylHidden.querySelectorAll('#graduated-cylinder-apparatus line').length).toBe(0)

    const { container: cylVisible } = render(
      React.createElement('svg', null, React.createElement(GraduatedCylinderApparatus, { x: 0, y: 0, showScale: true }))
    )
    expect(cylVisible.textContent).toContain('50')
    expect(cylVisible.textContent).toContain('30')

    const { container: flameDom } = render(
      React.createElement('svg', null, React.createElement(FlameTestApparatus, { x: 120, y: 80, dropCount: 1, flameColor: '#F59E0B', flameFlicker: 1 }))
    )
    expect(flameDom.querySelector('#flame-test-apparatus')?.getAttribute('transform')).toBe('translate(120, 80)')
  })
})
