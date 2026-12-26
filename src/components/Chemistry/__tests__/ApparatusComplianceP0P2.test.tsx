import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import React from 'react'
import {
  KippApparatus,
  SeparatoryFunnelApparatus,
  ConstantPressureFunnelApparatus,
  WaterDisplacementCollectionApparatus,
  DryingTubeApparatus,
  ErlenmeyerFlaskApparatus,
  VolumetricFlaskApparatus,
  RefluxCondenserApparatus,
  BuchnerFunnelApparatus,
  GasBuretteApparatus,
  ThermometerApparatus,
  SafetyBottleApparatus,
  ClayTriangleApparatus,
  CrucibleApparatus,
  BeakerApparatus,
  WaterBathApparatus,
  ThreeNeckFlaskApparatus,
  RoundBottomFlaskApparatus,
  HardGlassTubeApparatus,
  SyringeApparatus,
  GraduatedCylinderApparatus,
  StopcockClampApparatus,
  CombustionSpoonApparatus,
  GlassRodApparatus,
  AsbestosMeshApparatus,
  ReagentBottleApparatus,
  ThreeNeckRefluxSetup,
  HardGlassTubeReactionSetup,
  WaterBathHeatingSetup,
  TitrationSetup,
  DistillationSetup,
  getDistillationFlaskPorts,
  getNoHeatGeneratorPorts,
  getAntiSiphonFunnelPorts,
  getDryingTubePorts,
  getVolumetricFlaskPorts,
  getThreeNeckFlaskPorts,
  getRoundBottomFlaskPorts,
  getHardGlassTubePorts,
  getSyringePorts,
  getGraduatedCylinderPorts,
  getStopcockClampPorts,
  getCombustionSpoonPorts,
  getAsbestosMeshPorts,
  getReagentBottlePorts,
  getWaterBathPorts,
  getAdapterPorts,
  getGasBurettePorts,
  getRefluxCondenserPorts,
  getCondenserPorts,
  getLiquidHeatingGeneratorPorts,
  solveAlcoholLampPlacement,
  getTubingMidpoint,
  createRubberHoseSegment,
  validatePortCompatibility,
  checkBenchSeating,
  checkFlameContact,
  checkThermometerBulbAlignment,
  checkLiquidSeal,
  checkWashBottleLongInShortOut,
  checkAntiSiphonTangent,
  checkCondenserCounterFlow,
  collectApparatusInvariantIssues,
} from '../index'

function renderWithSvg(ui: React.ReactElement) {
  return render(React.createElement('svg', null, ui))
}

describe('P0 高中化学器材画法与定位硬伤回归校验', () => {
  it('KippApparatus 活塞旋向：开启平行于水平导气管 (rotate 90)，关闭垂直 (rotate 0)', () => {
    const openView = renderWithSvg(<KippApparatus x={0} y={0} isOpen={true} />)
    const openHandle = openView.container.querySelector('#stopcock-assembly rect[height="28"]')
    expect(openHandle?.getAttribute('transform')).toBe('rotate(90 12 0)')
    openView.unmount()

    const closedView = renderWithSvg(<KippApparatus x={0} y={0} isOpen={false} />)
    const closedHandle = closedView.container.querySelector('#stopcock-assembly rect[height="28"]')
    expect(closedHandle?.getAttribute('transform')).toBe('rotate(0 12 0)')
  })

  it('SeparatoryFunnel 与 ConstantPressureFunnel 关闭时手柄水平且液体止于旋塞', () => {
    const { container: sepC } = renderWithSvg(
      <SeparatoryFunnelApparatus x={0} y={0} width={80} height={180} bottomFillLevel={0.5} isOpen={false} />,
    )
    const sepHandle = Array.from(sepC.querySelectorAll('line')).find((l) => l.getAttribute('x1') === '-8' && l.getAttribute('x2') === '8')
    expect(sepHandle).toBeTruthy()
    const sepLiquidRect = sepC.querySelector('g[clip-path] rect')
    expect(Number(sepLiquidRect?.getAttribute('y')) + Number(sepLiquidRect?.getAttribute('height'))).toBeLessThan(180)

    const { container: cpC } = renderWithSvg(
      <ConstantPressureFunnelApparatus x={0} y={0} width={110} height={210} fillLevel={0.5} isOpen={false} />,
    )
    const cpHandle = Array.from(cpC.querySelectorAll('line')).find((l) => l.getAttribute('x1') === '-8' && l.getAttribute('x2') === '8')
    expect(cpHandle).toBeTruthy()
    const cpLiquidRect = cpC.querySelector('g[clip-path] rect')
    expect(Number(cpLiquidRect?.getAttribute('y')) + Number(cpLiquidRect?.getAttribute('height'))).toBeLessThan(210)
  })

  it('WaterDisplacementCollectionApparatus 使用敞口倒扣瓶（无橡皮塞）并呈上气下水双相层', () => {
    const { container } = renderWithSvg(<WaterDisplacementCollectionApparatus x={0} y={0} fillLevel={0.4} />)
    expect(container.querySelector('#gasjar-tubes')).toBeNull()
    expect(container.querySelector('#water-displacement-phases')).toBeTruthy()
  })

  it('DryingTubeApparatus U 形管具备双臂空隙，球形干燥管具有唯一 clipPath', () => {
    const { container } = renderWithSvg(
      <>
        <DryingTubeApparatus x={0} y={0} variant="U-shape" width={90} height={140} />
        <DryingTubeApparatus x={120} y={0} variant="spherical" width={110} height={60} />
      </>,
    )
    expect(container.querySelector('#u-shape-drying-tube')).toBeTruthy()
    const clipIds = Array.from(container.querySelectorAll('clipPath')).map((el) => el.getAttribute('id'))
    expect(clipIds.length).toBe(2)
    expect(new Set(clipIds).size).toBe(2)
  })

  it('ErlenmeyerFlaskApparatus 液面宽度随液位下降单调变宽', () => {
    const { container: lowC } = renderWithSvg(<ErlenmeyerFlaskApparatus x={0} y={0} width={80} height={110} fillLevel={0.2} />)
    const { container: highC } = renderWithSvg(<ErlenmeyerFlaskApparatus x={0} y={0} width={80} height={110} fillLevel={0.8} />)
    const getMeniscusSpan = (c: HTMLElement) => {
      const d = c.querySelector('g[clip-path] path:nth-of-type(2)')?.getAttribute('d') ?? ''
      const m = d.match(/M\s+([\d.]+)\s+[\d.]+\s+Q\s+[\d.]+\s+[\d.]+\s+([\d.]+)/)
      return m ? Number(m[2]) - Number(m[1]) : 0
    }
    expect(getMeniscusSpan(lowC)).toBeGreaterThan(getMeniscusSpan(highC))
  })

  it('VolumetricFlaskApparatus 包含 20℃ 标定温度与容量规格', () => {
    const { container } = renderWithSvg(<VolumetricFlaskApparatus x={0} y={0} specification="250mL" />)
    expect(container.textContent).toContain('20℃')
    expect(container.textContent).toContain('250mL')
  })

  it('RefluxCondenserApparatus 含连贯内管与水进/水出标注；BuchnerFunnel 含橡胶塞与 clipPath', () => {
    const { container: refluxC } = renderWithSvg(<RefluxCondenserApparatus x={0} y={0} hasWater={true} />)
    expect(refluxC.textContent).toContain('水进')
    expect(refluxC.textContent).toContain('水出')

    const { container: buchnerC } = renderWithSvg(<BuchnerFunnelApparatus x={0} y={0} fillLevel={0.6} />)
    expect(buchnerC.querySelector('clipPath')).toBeTruthy()
    expect(buchnerC.querySelectorAll('polygon').length).toBeGreaterThanOrEqual(2)
  })

  it('GasBuretteApparatus 低气体量有支撑铁架与裁剪；Thermometer >100℃ 不截断；SafetyBottle 含圆弧标签', () => {
    const { container: gbC } = renderWithSvg(<GasBuretteApparatus x={0} y={0} gasVolume={5} isLevelMatched={true} />)
    expect(gbC.querySelector('#gas-burette-stand')).toBeTruthy()
    expect(gbC.querySelector('clipPath')).toBeTruthy()

    const { container: thC } = renderWithSvg(<ThermometerApparatus x={0} y={0} height={160} tempValue={170} maxTemp={100} />)
    expect(thC.textContent).toContain('170℃')

    const { container: sbC } = renderWithSvg(<SafetyBottleApparatus x={0} y={0} />)
    expect(sbC.textContent).toContain('安全瓶')
  })
})

describe('P1 同源几何、化学不变量与支撑升级', () => {
  it('蒸馏烧瓶/不加热发生器/防倒吸漏斗/干燥管/容量瓶 Ports 默认尺寸与渲染完全同源', () => {
    const distill = getDistillationFlaskPorts(0, 0, 90, 140)
    expect(distill.bottomPort.y).toBeCloseTo(129.4, 0)

    const noHeat = getNoHeatGeneratorPorts(200, 480)
    expect(noHeat.funnelTopPort.y).toBeLessThan(noHeat.outletPort.y - 150)

    const antiSiphon = getAntiSiphonFunnelPorts(100, 100, 80, 100, 65)
    expect(antiSiphon.beakerBottomPort.y).toBeGreaterThan(antiSiphon.bottomPort.y)

    expect(getDryingTubePorts(0, 0).outletPort.x).toBe(110)
    expect(getVolumetricFlaskPorts(0, 0).topMouthPort.x).toBe(35)
  })

  it('5 项化学专项不变量校验器准确放行规范值并拦截违规值', () => {
    const ok = collectApparatusInvariantIssues([
      checkThermometerBulbAlignment('distill-vapor', 237, 237, 'vapor'),
      checkThermometerBulbAlignment('ethylene-liquid', 310, 260, 'liquid', 340),
      checkLiquidSeal('long-neck', 420, 380, 460),
      checkWashBottleLongInShortOut('wash', 450, 360, 400),
      checkAntiSiphonTangent('funnel', 402, 400),
      checkCondenserCounterFlow('condenser', 310, 240),
    ])
    expect(ok).toEqual([])

    const bad = collectApparatusInvariantIssues([
      checkThermometerBulbAlignment('low-bulb', 288, 237, 'vapor'),
      checkLiquidSeal('broken-seal', 360, 380, 460),
      checkWashBottleLongInShortOut('rev-wash', 350, 450, 400),
      checkAntiSiphonTangent('deep-funnel', 440, 400),
      checkCondenserCounterFlow('rev-water', 220, 300),
    ])
    expect(bad.map((i) => i.code)).toEqual([
      'THERMOMETER_MISALIGNED',
      'LIQUID_SEAL_BROKEN',
      'WASH_BOTTLE_REVERSED',
      'ANTI_SIPHON_DEPTH',
      'CONDENSER_FLOW_REVERSED',
    ])
  })

  it('L2 管路扩展、蝴蝶夹、正视泥三角、倾斜烧杯水平液面与双铁架台蒸馏套组正常渲染', () => {
    expect(getTubingMidpoint({ x: 100, y: 200, direction: 'up' }, { x: 260, y: 200, direction: 'up' }, { topY: 140 })).toEqual({ x: 180, y: 140 })
    expect(createRubberHoseSegment(100, 100, 160, 100)).toContain('Q ')
    expect(validatePortCompatibility({ x: 200, y: 100, direction: 'right' }, { x: 100, y: 100 })).toBeTruthy()

    const { container } = renderWithSvg(
      <>
        <ClayTriangleApparatus x={0} y={0} view="elevation" />
        <CrucibleApparatus x={100} y={0} showTongs={true} />
        <BeakerApparatus x={200} y={0} tiltAngle={30} fillLevel={0.5} />
        <TitrationSetup />
        <DistillationSetup />
      </>,
    )
    expect(container.querySelector('#crucible-tongs')).toBeTruthy()
    expect(container.querySelector('#butterfly-clamp')).toBeTruthy()
    expect(container.querySelectorAll('#iron-support').length).toBeGreaterThanOrEqual(2)
  })
})

describe('P2 高频器材库、透明水浴变体与 3 套新 L3 套组', () => {
  it('全部 10 个新增 L1 器材与透明烧杯水浴变体正常渲染', () => {
    const { container } = renderWithSvg(
      <>
        <ThreeNeckFlaskApparatus x={0} y={0} stoppers={{ left: true, center: true, right: true }} />
        <RoundBottomFlaskApparatus x={150} y={0} fillLevel={0.5} hasStopper={true} />
        <HardGlassTubeApparatus x={0} y={180} solidLabel="CuO" />
        <SyringeApparatus x={0} y={240} orientation="horizontal" plungerRatio={0.6} label="20mL" />
        <GraduatedCylinderApparatus x={280} y={0} eyeAngle="high" />
        <StopcockClampApparatus x={200} y={240} isOpen={false} label="K₁" />
        <CombustionSpoonApparatus x={380} y={0} burning={true} />
        <GlassRodApparatus x1={0} y1={300} x2={80} y2={360} />
        <AsbestosMeshApparatus x={100} y={320} label="陶土网" />
        <ReagentBottleApparatus x={240} y={280} variant="brown-dropper" label="AgNO₃" />
        <WaterBathApparatus x={340} y={280} variant="beaker-bath" tempLabel="60℃" />
      </>,
    )
    expect(container.querySelector('#three-neck-flask-apparatus')).toBeTruthy()
    expect(container.querySelector('#round-bottom-flask-apparatus')).toBeTruthy()
    expect(container.querySelector('#hard-glass-tube-apparatus')).toBeTruthy()
    expect(container.querySelector('#syringe-apparatus')).toBeTruthy()
    expect(container.querySelector('#graduated-cylinder-apparatus')).toBeTruthy()
    expect(container.querySelector('#cylinder-eye-line')).toBeTruthy()
    expect(container.querySelector('#stopcock-clamp-apparatus')).toBeTruthy()
    expect(container.querySelector('#combustion-spoon-apparatus')).toBeTruthy()
    expect(container.querySelector('#glass-rod-apparatus')).toBeTruthy()
    expect(container.querySelector('#asbestos-mesh-apparatus')).toBeTruthy()
    expect(container.querySelector('#reagent-bottle-apparatus')).toBeTruthy()
    expect(container.querySelector('#water-bath-beaker')).toBeTruthy()
  })

  it('11 个新增 Ports 函数返回有效坐标且 3 套新 L3 套组均完整渲染', () => {
    expect(getThreeNeckFlaskPorts(0, 0).centerNeckPort.x).toBe(65)
    expect(getRoundBottomFlaskPorts(0, 0).bottomPort.y).toBeCloseTo(130.34, 1)
    expect(getHardGlassTubePorts(100, 200).outletPort.direction).toBe('right')
    expect(getSyringePorts(0, 0).tipPort.direction).toBe('left')
    expect(getGraduatedCylinderPorts(0, 0).bottomPort.y).toBe(170)
    expect(getStopcockClampPorts(50, 50).centerPort).toEqual({ x: 50, y: 50 })
    expect(getCombustionSpoonPorts(10, 20, 100).spoonBowlPort).toEqual({ x: 10, y: 120 })
    expect(getAsbestosMeshPorts(10, 20, 100, 8).bottomCenterPort).toEqual({ x: 60, y: 28 })
    expect(getReagentBottlePorts(0, 0).bottomPort.y).toBe(110)
    expect(getWaterBathPorts(0, 0).bottomPort.y).toBe(90)
    expect(getAdapterPorts(0, 0, 50, 60, 0).dripPoint.y).toBe(66)

    const { container } = renderWithSvg(
      <>
        <ThreeNeckRefluxSetup />
        <HardGlassTubeReactionSetup />
        <WaterBathHeatingSetup />
      </>,
    )
    expect(container.querySelector('#three-neck-reflux-setup')).toBeTruthy()
    expect(container.querySelector('#hard-glass-tube-reaction-setup')).toBeTruthy()
    expect(container.querySelector('#water-bath-heating-setup')).toBeTruthy()
  })

  it('注射器水平/竖直渲染坐标与 Ports 严密一致，且量气管 Ports 随气体量动态同步', () => {
    const pZero = getSyringePorts(10, 20, 130, 34, 'horizontal', 0)
    const pLow = getSyringePorts(10, 20, 130, 34, 'horizontal', 0.2)
    const pHigh = getSyringePorts(10, 20, 130, 34, 'horizontal', 0.9)
    const pFull = getSyringePorts(10, 20, 130, 34, 'horizontal', 1)
    expect(pHigh.plungerEndPort.x).toBeGreaterThan(pLow.plungerEndPort.x)
    // 推到底时尾柄仍在筒尾法兰（tipLen + barrelLen + 4）之外，绝不穿入玻璃筒内腔
    const barrelFlangeRight = 10 + Math.min(16, 130 * 0.12) + 130 * 0.4 + 4
    expect(pZero.plungerEndPort.x).toBeGreaterThan(barrelFlangeRight)
    // 满拉时不显著超出组件宽度
    expect(pFull.plungerEndPort.x).toBeLessThanOrEqual(10 + 130 + 2)

    const horizView = renderWithSvg(<SyringeApparatus x={10} y={20} width={130} height={34} orientation="horizontal" plungerRatio={0.9} />)
    const tailRect = horizView.container.querySelector('[data-syringe-tail="true"]')
    const renderedTailRight = 10 + Number(tailRect?.getAttribute('x')) + Number(tailRect?.getAttribute('width'))
    expect(renderedTailRight).toBeCloseTo(pHigh.plungerEndPort.x, 4)
    horizView.unmount()

    const vertPorts = getSyringePorts(20, 30, 34, 130, 'vertical', 0.6)
    expect(vertPorts.tipPort).toEqual({ x: 37, y: 160, direction: 'down' })
    const vertView = renderWithSvg(<SyringeApparatus x={20} y={30} width={34} height={130} orientation="vertical" plungerRatio={0.6} />)
    expect(vertView.container.querySelector('#syringe-apparatus')?.getAttribute('transform')).toBe('translate(20, 160) rotate(-90)')
    const vTailRect = vertView.container.querySelector('[data-syringe-tail="true"]')
    const vTailLocalRight = Number(vTailRect?.getAttribute('x')) + Number(vTailRect?.getAttribute('width'))
    expect(30 + 130 - vTailLocalRight).toBeCloseTo(vertPorts.plungerEndPort.y, 4)
    vertView.unmount()

    const gbLow = getGasBurettePorts(0, 0, 110, 220, 5, true)
    const gbHigh = getGasBurettePorts(0, 0, 110, 220, 45, true)
    expect(gbHigh.levelBottleTopPort.y).toBeGreaterThan(gbLow.levelBottleTopPort.y)
  })

  it('真实 L3 套组几何均通过化学专项不变量与桌面/外焰不变量检查', () => {
    const baseY = 480

    // 1. ThreeNeckRefluxSetup
    const meshY = baseY - 128 - 8
    const flaskLocal = getThreeNeckFlaskPorts(0, 0, 156, 144, 0.45)
    const flaskY = meshY - flaskLocal.bottomPort.y
    const tnPorts = getThreeNeckFlaskPorts(360 - 78, flaskY, 156, 144, 0.45)
    const thermoY = tnPorts.rightNeckPort.y - 20
    const thermoH = Math.max(90, Math.min(tnPorts.bottomPort.y - 16 - thermoY, 136))
    const bulbY = thermoY + thermoH - 7
    const refluxPorts = getRefluxCondenserPorts(tnPorts.centerNeckPort.x - 24, tnPorts.centerNeckPort.y - 176, 48, 176)
    const tnLamp = solveAlcoholLampPlacement(meshY + 8, baseY, 82)

    // 2. HardGlassTubeReactionSetup
    const hgPorts = getHardGlassTubePorts(360 - 120, 260, 240, 38)
    const hgLamp = solveAlcoholLampPlacement(hgPorts.bottomHeatingY, baseY, 90)

    // 3. WaterBathHeatingSetup
    const wbLamp = solveAlcoholLampPlacement(baseY - 128, baseY, 80)

    // 4. DistillationSetup
    const genPorts = getLiquidHeatingGeneratorPorts(185, baseY)
    const condPorts = getCondenserPorts(genPorts.sideArmPort.x - 2, genPorts.sideArmPort.y - 30, 210, 60, 16)

    const issues = collectApparatusInvariantIssues([
      checkBenchSeating('three-neck-lamp', tnLamp.lampY + 82 + tnLamp.blockHeight, baseY),
      checkFlameContact('three-neck-flame', tnLamp.flameTipY, meshY + 8),
      checkThermometerBulbAlignment('three-neck-thermo', bulbY, tnPorts.liquidSurfaceY, 'liquid', tnPorts.bottomPort.y),
      checkCondenserCounterFlow('three-neck-reflux', refluxPorts.waterInletPort.y, refluxPorts.waterOutletPort.y),
      checkBenchSeating('hard-tube-lamp', hgLamp.lampY + 90 + hgLamp.blockHeight, baseY),
      checkFlameContact('hard-tube-flame', hgLamp.flameTipY, hgPorts.bottomHeatingY),
      checkBenchSeating('water-bath-lamp', wbLamp.lampY + 80 + wbLamp.blockHeight, baseY),
      checkFlameContact('water-bath-flame', wbLamp.flameTipY, baseY - 128),
      checkCondenserCounterFlow('distill-condenser', condPorts.waterInletPort.y, condPorts.waterOutletPort.y),
    ])
    expect(issues).toEqual([])
  })
})
