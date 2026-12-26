/**
 * src/features/gas-chain/physics/layoutEngine.ts
 * 气体制备/净化/尾气处理装置链 — 装置链物理布局与贝塞尔导管路由 Engine
 *
 * 设计原则（单一事实来源 SSOT）：
 * 1. 此引擎是所有器材坐标与导管端口的唯一真相来源，输出 apparatusLayouts[] 与 routes[]
 * 2. GasChainCenterView 直接使用 apparatusLayouts 中的 {x,y,width,height} 渲染组件
 * 3. 所有 pathD 使用绝对 Design Space 坐标，视图侧无需任何 <g transform> 包裹偏移
 * 4. 端口坐标全部由各组件 getXxxPorts() 生成，渲染与连线 100% 同步
 */

import type { PhysicalChainSolveResult, TubingRouteSegment, ApparatusLayout } from './types'
import { createOrthogonalTubingPath } from '@/components/Chemistry'
import { getGasWashingBottlePorts } from '@/components/Chemistry/apparatusPorts'
import { getDryingTubePorts } from '@/components/Chemistry/apparatusPorts'
import { getGasJarPorts } from '@/components/Chemistry/apparatusPorts'
import { getAntiSiphonFunnelPorts } from '@/components/Chemistry/apparatusPorts'
import { getSolidHeatingGeneratorPorts } from '@/components/Chemistry/apparatusPorts'
import { getLiquidHeatingGeneratorPorts } from '@/components/Chemistry/apparatusPorts'
import { getNoHeatGeneratorPorts } from '@/components/Chemistry/apparatusPorts'
import { getKippApparatusPorts } from '@/components/Chemistry/apparatusPorts'
import { getWaterDisplacementPorts } from '@/components/Chemistry/apparatusPorts'
import { getSafetyBottlePorts } from '@/components/Chemistry/apparatusPorts'

export interface LayoutEngineInput {
  generator: string
  /** 串联洗气/检验/干燥步骤列表（动态 N 个槽位） */
  washingSteps: Array<{
    id: string
    device: 'wash-bottle' | 'dry-tube' | 'acid-bottle'
    reagent: string
    role: 'purify' | 'detect' | 'dry'
    reversed?: boolean
  }>
  collection: string
  tailGas: string
  baseY?: number
}

/**
 * 生成符合高中化学教材规范的绝对坐标标准玻璃导管 SVG Path
 *
 * 高考教材标准规范：
 * 1. 消除任何斜线或波浪曲线：除 90° 弯头倒角处带小半径圆角（radius=5px）外，其余各段必须 100% 为水平直线或垂直直线！
 * 2. 全系统唯一的水平主走线高度 customTopY（默认为 MAIN_TUBE_Y = baseY - 175），所有跨器材横向导管平铺在同一高度！
 * 3. 终点精确停在器材暴露在外的端口上（y=end.y），绝不越俎代庖深入瓶内与瓶体自带导管打架重叠！
 */
function createAbsoluteSmoothTubingPath(
  start: { x: number; y: number; direction?: 'up' | 'down' | 'left' | 'right' },
  end: { x: number; y: number; direction?: 'up' | 'down' | 'left' | 'right' },
  _tubeType: 'bridge' | 'low-bridge' | 'horizontal-socket',
  _isSideArm = false,
  customTopY = 305
): string {
  return createOrthogonalTubingPath(start, end, { topY: customTopY })
}

export function solvePhysicalChainLayout(
  input: LayoutEngineInput
): PhysicalChainSolveResult {
  const { generator, washingSteps, collection, tailGas } = input
  const baseY = input.baseY ?? 480

  const hasCollection = collection !== 'none'
  const hasTailGas = tailGas !== 'none'
  const numWashSteps = washingSteps.length

  // ─── 1. 物理包围盒自适应槽位分布（彻底根除局部拆东墙补西墙）──────────────────
  // 发生装置为复合体（含左侧铁架台与右侧支管口），中心锁定于 125px：
  // 左侧铁架台边缘距画框 57px（呼吸感极佳，绝不顶框），右侧支管口延伸至 170px
  const totalSlots = 1 + numWashSteps + (hasCollection ? 1 : 0) + (hasTailGas ? 1 : 0)
  const allSlotX: number[] = []

  if (totalSlots === 1) {
    allSlotX.push(420)
  } else {
    // 发生装置中心
    allSlotX.push(125)

    // 后续器件均分右侧开阔空间 [270, 750]
    const restCount = totalSlots - 1
    const restStart = 270
    const restEnd = 750
    const restStep = restCount > 1 ? (restEnd - restStart) / (restCount - 1) : 0

    for (let i = 0; i < restCount; i++) {
      allSlotX.push(restStart + i * restStep)
    }
  }

  // 槽位索引分配
  const genSlotIdx = 0
  const washSlotStart = 1
  const collSlotIdx = hasCollection ? washSlotStart + numWashSteps : -1
  const tailSlotIdx = hasTailGas
    ? (hasCollection ? collSlotIdx + 1 : washSlotStart + numWashSteps)
    : -1

  // ─── 2. 计算各器材的精确渲染坐标与端口（单一事实来源）────────────────────
  const apparatusLayouts: ApparatusLayout[] = []

  // ── Slot 0: 发生装置 ────────────────────────────────────────────────────────
  const genX = allSlotX[genSlotIdx]
  let generatorLayout: ApparatusLayout
  if (generator === 'flask-heat') {
    const renderX = genX
    const renderY = baseY
    const ports = getLiquidHeatingGeneratorPorts(renderX, renderY)
    generatorLayout = {
      id: 'generator',
      x: renderX,
      y: renderY,
      width: 120,
      height: 350,
      inletPort: null,
      outletPort: ports.sideArmPort,
    }
  } else if (generator === 'testtube-heat') {
    const renderX = genX - 60
    const renderY = baseY
    const ports = getSolidHeatingGeneratorPorts(renderX, renderY)
    generatorLayout = {
      id: 'generator',
      x: renderX,
      y: renderY,
      width: 180,
      height: 250,
      inletPort: null,
      outletPort: ports.outletPort,
    }
  } else if (generator === 'flask-noheat') {
    const renderX = genX
    const renderY = baseY
    const ports = getNoHeatGeneratorPorts(renderX, renderY)
    generatorLayout = {
      id: 'generator',
      x: renderX,
      y: renderY,
      width: 90,
      height: 260,
      inletPort: null,
      outletPort: ports.outletPort,
    }
  } else {
    // kipp
    const renderX = genX - 45
    const renderY = baseY - 220
    const ports = getKippApparatusPorts(renderX, renderY, 90)
    generatorLayout = {
      id: 'generator',
      x: renderX,
      y: renderY,
      width: 90,
      height: 220,
      inletPort: null,
      outletPort: ports.outletPort,
    }
  }
  apparatusLayouts.push(generatorLayout)

  // ── 2.1 先计算非球形干燥管 / 非水平尾气的占位，用于精确求解全链统一主水平母线 globalTopY ──
  const WASH_W = 90
  const WASH_H = 140
  const DRYER_W = 110
  const DRYER_H = 60

  const isSphericalDryStep = (step: LayoutEngineInput['washingSteps'][number]) =>
    step.device === 'dry-tube' && step.reagent !== 'cacl2'
  const isHorizontalTail = tailGas === 'combustion' || tailGas === 'balloon'

  const washLayouts: Array<ApparatusLayout | null> = washingSteps.map(() => null)
  washingSteps.forEach((step, i) => {
    if (isSphericalDryStep(step)) return
    const slotIdx = washSlotStart + i
    const centerX = allSlotX[slotIdx]

    if (step.device === 'dry-tube') {
      // U型管落地平坐于实验台 (baseY - 140)，holder 仅作底托，严禁穿破桌面
      const curW = 90
      const curH = 140
      const renderX = centerX - curW / 2
      const renderY = baseY - curH
      const ports = getDryingTubePorts(renderX, renderY, curW, curH, 'U-shape')
      washLayouts[i] = {
        id: `wash-${i}` as ApparatusLayout['id'],
        x: renderX,
        y: renderY,
        width: curW,
        height: curH,
        inletPort: ports.inletPort,
        outletPort: ports.outletPort,
        holderHeight: 10,
      }
    } else {
      // 洗气瓶（wash-bottle 或 acid-bottle）
      const renderX = centerX - WASH_W / 2
      const renderY = baseY - WASH_H
      const reversed = step.reversed ?? false
      const ports = getGasWashingBottlePorts(renderX, renderY, WASH_W, WASH_H, reversed)
      washLayouts[i] = {
        id: `wash-${i}` as ApparatusLayout['id'],
        x: renderX,
        y: renderY,
        width: WASH_W,
        height: WASH_H,
        inletPort: ports.inletPort,
        outletPort: ports.outletPort,
      }
    }
  })

  // ── Slot 收集: 收集装置 ────────────────────────────────────────────────────
  const JAR_W = 70
  const JAR_H = 110
  let collectionLayout: ApparatusLayout | null = null
  if (hasCollection && collSlotIdx >= 0) {
    const centerX = allSlotX[collSlotIdx]
    if (collection === 'water-displacement') {
      const W_W = 150
      const W_H = 150
      const renderX = centerX - W_W / 2
      const renderY = baseY - W_H
      const ports = getWaterDisplacementPorts(renderX, renderY, W_W)
      collectionLayout = {
        id: 'collection',
        x: renderX,
        y: renderY,
        width: W_W,
        height: W_H,
        inletPort: ports.inletPort,
        outletPort: ports.outletPort,
      }
    } else {
      const renderX = centerX - JAR_W / 2
      const renderY = baseY - JAR_H
      const ports = getGasJarPorts(renderX, renderY, JAR_W)
      collectionLayout = {
        id: 'collection',
        x: renderX,
        y: renderY,
        width: JAR_W,
        height: JAR_H,
        inletPort: { ...ports.topStopperLeft, direction: 'up' },
        outletPort: { ...ports.topStopperRight, direction: 'up' },
      }
    }
  }

  // ── Slot 尾气（竖直端口器件先计算）───────────────────────────────────────
  let tailgasLayout: ApparatusLayout | undefined
  if (hasTailGas && tailSlotIdx >= 0 && !isHorizontalTail) {
    const centerX = allSlotX[tailSlotIdx]
    if (tailGas === 'inverted-funnel') {
      const renderX = centerX - 40
      const renderY = baseY - 140
      const ports = getAntiSiphonFunnelPorts(renderX, renderY, 80, 100)
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: 80,
        height: 100,
        inletPort: ports.topConnectPort,
        outletPort: null,
      }
    } else if (tailGas === 'safety-bottle') {
      const SAF_W = 80
      const SAF_H = 120
      const renderX = centerX - SAF_W / 2
      const renderY = baseY - SAF_H
      const ports = getSafetyBottlePorts(renderX, renderY, SAF_W)
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: SAF_W,
        height: SAF_H,
        inletPort: ports.inletPort,
        outletPort: ports.outletPort,
      }
    } else if (tailGas === 'naoh-absorber') {
      const renderX = centerX - WASH_W / 2
      const renderY = baseY - WASH_H
      const inletX = centerX - 7
      const inletY = renderY + 6
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: WASH_W,
        height: WASH_H,
        inletPort: { x: inletX, y: inletY, direction: 'up' },
        outletPort: null,
      }
    } else {
      // direct-pipe / 敞口烧杯直通吸收 (高度 100)
      const renderX = centerX - 45
      const renderY = baseY - 100
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: 90,
        height: 100,
        inletPort: { x: centerX, y: renderY + 6, direction: 'up' },
        outletPort: null,
      }
    }
  }

  // ── 2.2 统一求解全链主水平母线 globalTopY（彻底消除倒钩与 Z 字错层）────────
  const upPortYs: number[] = []
  const collectUpPort = (p: { y: number; direction?: string } | null | undefined) => {
    if (!p) return
    if (p.direction === 'up' || p.direction === undefined) {
      upPortYs.push(p.y)
    }
  }
  collectUpPort(generatorLayout.outletPort)
  washLayouts.forEach((wl) => {
    if (!wl) return
    collectUpPort(wl.inletPort)
    collectUpPort(wl.outletPort)
  })
  if (collectionLayout) {
    collectUpPort(collectionLayout.inletPort)
    collectUpPort(collectionLayout.outletPort)
  }
  if (tailgasLayout) {
    collectUpPort(tailgasLayout.inletPort)
    collectUpPort(tailgasLayout.outletPort)
  }

  const genOutletY = generatorLayout.outletPort?.y
  const candidateTopY =
    (generator === 'flask-heat' || generator === 'testtube-heat') && genOutletY !== undefined
      ? genOutletY
      : baseY - 175
  const minUpPortY = upPortYs.length > 0 ? Math.min(...upPortYs) : candidateTopY + 16
  const globalTopY = Math.min(candidateTopY, minUpPortY - 16)

  // ── 2.3 水平端口器件（球形干燥管、燃烧法、气球）主动对齐 globalTopY ────────
  washingSteps.forEach((step, i) => {
    if (!isSphericalDryStep(step)) return
    const slotIdx = washSlotStart + i
    const centerX = allSlotX[slotIdx]
    const renderX = centerX - DRYER_W / 2
    const renderY = Math.round(globalTopY - DRYER_H * 0.5)
    // DryingTubeApparatus spherical 托杆起点为 renderY + h * 0.9，精确延伸至 baseY
    const holderHeight = Math.max(10, Math.round(baseY - (renderY + DRYER_H * 0.9)))
    const ports = getDryingTubePorts(renderX, renderY, DRYER_W, DRYER_H, 'spherical')
    washLayouts[i] = {
      id: `wash-${i}` as ApparatusLayout['id'],
      x: renderX,
      y: renderY,
      width: DRYER_W,
      height: DRYER_H,
      inletPort: ports.inletPort,
      outletPort: ports.outletPort,
      holderHeight,
    }
  })

  if (hasTailGas && tailSlotIdx >= 0 && isHorizontalTail) {
    const centerX = allSlotX[tailSlotIdx]
    if (tailGas === 'combustion') {
      const renderX = centerX - 30
      const renderY = Math.round(globalTopY)
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: 60,
        height: Math.max(60, baseY - renderY),
        inletPort: { x: renderX, y: renderY, direction: 'left' },
        outletPort: null,
      }
    } else {
      // balloon：入口对齐 globalTopY 且补齐 direction: 'left'
      const renderX = centerX - 20
      const renderY = Math.round(globalTopY) - 20
      tailgasLayout = {
        id: 'tailgas',
        x: renderX,
        y: renderY,
        width: 70,
        height: Math.max(80, baseY - renderY),
        inletPort: { x: renderX, y: Math.round(globalTopY), direction: 'left' },
        outletPort: null,
      }
    }
  }

  // 按槽位顺序装入 apparatusLayouts
  const finalizedWashLayouts = washLayouts.filter((wl): wl is ApparatusLayout => wl !== null)
  apparatusLayouts.push(...finalizedWashLayouts)
  if (collectionLayout) apparatusLayouts.push(collectionLayout)
  if (tailgasLayout) apparatusLayouts.push(tailgasLayout)

  // ─── 3. 求解正交微圆角导管路由（全绝对坐标）─────────────────────────────
  const routes: TubingRouteSegment[] = []

  type RouteNode = { slotIdx: number; layout: ApparatusLayout }
  const chain: RouteNode[] = []
  chain.push({ slotIdx: genSlotIdx, layout: generatorLayout })
  finalizedWashLayouts.forEach((wl, i) => {
    chain.push({ slotIdx: washSlotStart + i, layout: wl })
  })
  if (collectionLayout) chain.push({ slotIdx: collSlotIdx, layout: collectionLayout })
  if (tailgasLayout) chain.push({ slotIdx: tailSlotIdx, layout: tailgasLayout })

  for (let i = 0; i < chain.length - 1; i++) {
    const from = chain[i]
    const to = chain[i + 1]
    const fromOutlet = from.layout.outletPort
    const toInlet = to.layout.inletPort

    // 若前级无 outlet (如排水集气)，跳过连线
    if (!fromOutlet || !toInlet) continue

    // 选择管路类型
    let tubeType: 'bridge' | 'low-bridge' | 'horizontal-socket'
    if (i === 0) {
      // 发生装置 -> 第一后级：高架桥管
      tubeType = 'bridge'
    } else if (
      washingSteps[to.slotIdx - washSlotStart]?.device === 'dry-tube' &&
      washingSteps[to.slotIdx - washSlotStart]?.reagent !== 'cacl2'
    ) {
      // 球形干燥管水平插口
      tubeType = 'horizontal-socket'
    } else {
      tubeType = 'low-bridge'
    }

    const isSideArm = from.slotIdx === 0 && generator === 'flask-heat'
    const pathD = createAbsoluteSmoothTubingPath(
      fromOutlet,
      toInlet,
      tubeType,
      isSideArm,
      globalTopY
    )
    routes.push({
      id: `route-${from.slotIdx}-${to.slotIdx}`,
      fromSlot: from.slotIdx,
      toSlot: to.slotIdx,
      startPoint: fromOutlet,
      endPoint: toInlet,
      tubeType,
      pathD,
    })
  }

  return {
    baseY,
    slotX: allSlotX,
    apparatuses: [],
    apparatusLayouts,
    routes,
  }
}
