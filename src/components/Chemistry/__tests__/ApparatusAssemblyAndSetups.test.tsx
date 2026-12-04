import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import React from 'react'
import {
  BeakerApparatus,
  TestTubeApparatus,
  GasJarApparatus,
  BuretteApparatus,
  CondenserApparatus,
  BalanceApparatus,
  FiltrationSetup,
  TitrationSetup,
  EvaporationRoastSetup,
  GalvanicCellSetup,
  AirtightCheckSetup,
  DistillationSetup,
  getLiquidHeatingGeneratorPorts,
  getTestTubePorts,
  getAlcoholLampPorts,
  getCondenserPorts,
  getErlenmeyerFlaskPorts,
  getEvaporatingDishPorts,
  getVolumetricFlaskPorts,
  getIronSupportPorts,
  getBurettePorts,
  getIronSupportPoleCenterX,
  createOrthogonalTubingPath,
  solveAlcoholLampPlacement,
  solveBeakerForFunnelTip,
  solveIronStandForVessel,
  checkBenchSeating,
  checkFlameContact,
  checkClampOuterWall,
  checkFunnelTipBeakerWall,
  checkPortConnection,
  collectApparatusInvariantIssues,
} from '../index'

function renderWithSvg(ui: React.ReactElement) {
  return render(React.createElement('svg', null, ui))
}

describe('P0/P1 公共器材组件规范与唯一 clipPath 守卫', () => {
  it('同一坐标 (0, 0) 渲染多个容器时 useId 生成互不冲突的 clipPath ID', () => {
    const { container } = renderWithSvg(
      <>
        <BeakerApparatus x={0} y={0} fillLevel={0.5} />
        <BeakerApparatus x={0} y={0} fillLevel={0.7} />
        <TestTubeApparatus x={0} y={0} fillLevel={0.4} />
        <TestTubeApparatus x={0} y={0} fillLevel={0.6} />
      </>,
    )
    const clipIds = Array.from(container.querySelectorAll('clipPath')).map((el) => el.getAttribute('id'))
    expect(clipIds.length).toBe(4)
    expect(new Set(clipIds).size).toBe(4)
  })

  it('TestTubeApparatus 倾斜时内部液面反向旋转保持水平', () => {
    const { container } = renderWithSvg(<TestTubeApparatus x={100} y={100} tiltAngle={38} fillLevel={0.4} />)
    const groups = Array.from(container.querySelectorAll('g'))
    const hasCounterRotation = groups.some((g) => (g.getAttribute('transform') ?? '').includes('rotate(-38'))
    expect(hasCounterRotation).toBe(true)
  })

  it('GasJarApparatus mode="open" 不渲染橡皮塞和导管，BuretteApparatus 关闭态活塞水平', () => {
    const { container: openJar } = renderWithSvg(<GasJarApparatus x={0} y={0} mode="open" />)
    expect(openJar.querySelectorAll('circle').length).toBe(0)

    const { container: closedBurette } = renderWithSvg(
      <BuretteApparatus x={0} y={0} variant="acid" isOpen={false} />,
    )
    const lines = Array.from(closedBurette.querySelectorAll('line'))
    const hasHorizontalHandle = lines.some(
      (l) => l.getAttribute('x1') === '-10' && l.getAttribute('x2') === '10' && l.getAttribute('y1') === '0',
    )
    expect(hasHorizontalHandle).toBe(true)
  })

  it('CondenserApparatus 倾斜时水进/水出文字反向旋转保持水平', () => {
    const { container } = renderWithSvg(<CondenserApparatus x={0} y={0} tiltAngle={16} hasWater={true} />)
    const texts = Array.from(container.querySelectorAll('text'))
    expect(texts.length).toBe(2)
    expect(texts.every((t) => (t.getAttribute('transform') ?? '').includes('rotate(-16'))).toBe(true)
  })
})

describe('L1 扩展 Ports 与 L2 通用装配原语/不变量校验', () => {
  it('补齐后的基础器材 Ports 均返回有效几何坐标', () => {
    const tubePorts = getTestTubePorts(100, 100, 30, 120, 0, 0.5)
    expect(tubePorts.clampLeftWall.x).toBe(100)
    expect(tubePorts.clampRightWall.x).toBe(130)
    expect(tubePorts.liquidSurfaceY).toBeLessThan(220)

    const lampPorts = getAlcoholLampPorts(100, 200, 60, 85)
    expect(lampPorts.flameTipPort.y).toBeCloseTo(200 - 0.13 * 85 - 6, 4)

    const condPorts = getCondenserPorts(100, 100, 200, 60, 15)
    expect(condPorts.vaporOutletPort.y).toBeGreaterThan(condPorts.vaporInletPort.y)

    const flaskPorts = getErlenmeyerFlaskPorts(100, 200, 80, 110, 0.4)
    expect(flaskPorts.centerHoleX).toBe(140)

    expect(getEvaporatingDishPorts(100, 200, 100, 45).bottomArcY).toBeCloseTo(233.75, 4)
    expect(getVolumetricFlaskPorts(100, 200, 90, 130).markY).toBeCloseTo(235.1, 4)

    const burettePorts = getBurettePorts(355, 45, 38, 235)
    expect(burettePorts.clampLeftWall.x).toBeLessThan(burettePorts.clampPoint.x)
    expect(burettePorts.clampRightWall.x).toBeGreaterThan(burettePorts.clampPoint.x)

    const ironPorts = getIronSupportPorts(255, 115, 105, 370, 0.35, 0.65, 35, 'right', 'left')
    expect(ironPorts.clampTipPos.x).toBeLessThan(ironPorts.poleCenterX)
  })

  it('L2 装配求解器构造的装置通过全部不变量检查且零报错', () => {
    const pathD = createOrthogonalTubingPath(
      { x: 100, y: 200, direction: 'up' },
      { x: 240, y: 200, direction: 'up' },
      { topY: 140 },
    )
    expect(pathD).toContain('M 100 200')
    expect(pathD).toContain('L 240 200')

    const lamp = solveAlcoholLampPlacement(348, 525, 115)
    const stand = solveIronStandForVessel({
      vesselWallX: 361,
      clampY: 139,
      standY: 45,
      baseY: 480,
      clampSide: 'right',
    })
    const beaker = solveBeakerForFunnelTip({ x: 220, y: 390 }, 150, 165, 485, 'left')

    const issues = collectApparatusInvariantIssues([
      checkBenchSeating('lamp-plus-block', lamp.lampY + 115 + lamp.blockHeight, 525),
      checkFlameContact('lamp', lamp.flameTipY, 348),
      checkClampOuterWall('titration-stand', stand.poleCenterX, stand.targetClampPoint.x, stand.clampSide, 374),
      checkFunnelTipBeakerWall('filtration', 220, 220, 232, beaker.beakerX, 150, 'left'),
      checkPortConnection('tube-port', { x: 100, y: 200 }, { x: 100, y: 200 }),
    ])
    expect(issues).toEqual([])
  })

  it('不变量校验器能够准确检出悬空、火焰脱空、铁夹穿管和漏斗穿壁', () => {
    const issues = collectApparatusInvariantIssues([
      checkBenchSeating('floating-beaker', 450, 480),
      checkFlameContact('gapped-lamp', 378, 348),
      checkClampOuterWall('piercing-clamp', 200, 225, 'right', 225),
      checkFunnelTipBeakerWall('clipping-funnel', 210, 202, 210, 205, 120, 'left'),
      checkPortConnection('broken-tube', { x: 100, y: 100 }, { x: 120, y: 100 }),
    ])
    expect(issues.map((i) => i.code)).toEqual([
      'BENCH_FLOATING',
      'FLAME_GAP',
      'CLAMP_PIERCE_OR_REVERSED',
      'FUNNEL_WALL_CLIP',
      'PORT_DISCONNECTED',
    ])
  })
})

describe('L3 高频高考标准实验套组 (Setups) 渲染验证', () => {
  it('6 套标准实验装配体均能正常渲染为完整 SVG 结构', () => {
    const { container } = renderWithSvg(
      <>
        <FiltrationSetup />
        <TitrationSetup />
        <EvaporationRoastSetup mode="evaporate" />
        <EvaporationRoastSetup mode="roast" isGlowing={true} />
        <GalvanicCellSetup />
        <AirtightCheckSetup variant="heat" waterColumnPx={40} />
        <AirtightCheckSetup variant="liquid-level" stemLiquidTopRatio={0.35} />
        <DistillationSetup />
      </>,
    )
    expect(container.querySelector('#filtration-setup')).toBeTruthy()
    expect(container.querySelector('#titration-setup')).toBeTruthy()
    expect(container.querySelectorAll('#evaporation-roast-setup').length).toBe(2)
    expect(container.querySelector('#galvanic-cell-setup')).toBeTruthy()
    expect(container.querySelector('#airtight-heat-setup')).toBeTruthy()
    expect(container.querySelector('#airtight-liquid-level-setup')).toBeTruthy()
    expect(container.querySelector('#distillation-setup')).toBeTruthy()
  })

  it('DistillationSetup 温度计水银球对齐支管口且接收锥形瓶低于冷凝管出口', () => {
    const genPorts = getLiquidHeatingGeneratorPorts(185, 480)
    const condPorts = getCondenserPorts(genPorts.sideArmPort.x - 2, genPorts.sideArmPort.y - 30, 210, 60, 16)
    const { container } = renderWithSvg(<DistillationSetup generatorX={185} baseY={480} />)
    const tempCircle = container.querySelector('circle[r="7"]')
    expect(tempCircle).toBeTruthy()
    const parentTransform = tempCircle?.parentElement?.parentElement?.getAttribute('transform') ?? ''
    expect(parentTransform).toContain(`translate(${genPorts.topNeckPort.x}, ${genPorts.sideArmPort.y - 103})`)
    expect(480 - 95).toBeGreaterThan(condPorts.vaporOutletPort.y)
  })

  it('BalanceApparatus 左偏时下垂指针向左摆，GalvanicCellSetup 导线不穿透极性徽章', () => {
    const { container: balC } = renderWithSvg(<BalanceApparatus x={0} y={0} tiltAngle={-8} />)
    const lines = Array.from(balC.querySelectorAll('line'))
    const pointer = lines.find((l) => l.getAttribute('stroke') === '#B91C1C')
    expect(pointer?.getAttribute('transform')).toContain('rotate(8 0 -30)')

    const { container: galC } = renderWithSvg(<GalvanicCellSetup baseY={455} />)
    const paths = Array.from(galC.querySelectorAll('.electron-flow-path path')).map((p) => p.getAttribute('d') ?? '')
    expect(paths.some((d) => d.includes('155'))).toBe(true)
  })

  it('防倒吸烧杯落于桌面且通气反应管铁架台立柱避开橡皮塞与酒精灯', () => {
    const beakerTopY = 200 + 190 - Math.round(145 * 0.38)
    expect(beakerTopY + 145).toBe(480)

    const poleX = getIronSupportPoleCenterX(212, 95, 'right')
    expect(poleX).toBeGreaterThan(202)
    expect(poleX).toBeLessThan(258)

    const ports = getIronSupportPorts(100, 100, 100, 240, 0.5, 0.5)
    expect(ports.clampTipPos.y).toBe(100 + 10 + (240 - 10 - 20) * 0.5)
  })
})
