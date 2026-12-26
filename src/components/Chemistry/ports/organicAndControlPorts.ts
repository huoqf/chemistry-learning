/**
 * 有机合成、气控计量与辅助类实验器材端口（Ports）计算
 *
 * 集中存放 P2 新增器材与补齐器材（Adapter/WaterBath）的 `getXxxPorts()` 纯几何计算函数，
 * 由 `apparatusPorts.ts` 与 `@/components/Chemistry` 统一重导出。
 * 本文件无 React / DOM / Store 依赖。
 */

import { applyRotate } from '@/utils/svgTransform'
import {
  computeSyringeGeometry,
  computeRoundBottomFlaskGeometry,
  computeThreeNeckFlaskGeometry,
} from '../geometry/apparatusGeometry'

export interface ThreeNeckFlaskPorts {
  leftNeckPort: { x: number; y: number; direction: 'up' }
  centerNeckPort: { x: number; y: number; direction: 'up' }
  rightNeckPort: { x: number; y: number; direction: 'up' }
  clampPoint: { x: number; y: number }
  bottomPort: { x: number; y: number; direction: 'down' }
  liquidSurfaceY: number
}

/** 静态计算三颈烧瓶关键端口（与组件渲染同源） */
export function getThreeNeckFlaskPorts(
  x: number,
  y: number,
  width = 130,
  height = 140,
  fillLevel = 0.4,
): ThreeNeckFlaskPorts {
  const geo = computeThreeNeckFlaskGeometry(x, y, width, height, fillLevel)
  return {
    leftNeckPort: geo.leftNeckPort,
    centerNeckPort: geo.centerNeckPort,
    rightNeckPort: geo.rightNeckPort,
    clampPoint: geo.clampPoint,
    bottomPort: geo.bottomPort,
    liquidSurfaceY: geo.liquidSurfaceY,
  }
}

export interface RoundBottomFlaskPorts {
  topNeckPort: { x: number; y: number; direction: 'up' }
  clampPoint: { x: number; y: number }
  bottomPort: { x: number; y: number; direction: 'down' }
}

/** 静态计算普通圆底烧瓶关键端口（与组件渲染同源） */
export function getRoundBottomFlaskPorts(
  x: number,
  y: number,
  width = 90,
  height = 140,
): RoundBottomFlaskPorts {
  const geo = computeRoundBottomFlaskGeometry(x, y, width, height)
  return {
    topNeckPort: geo.topNeckPort,
    clampPoint: geo.clampPoint,
    bottomPort: geo.bottomPort,
  }
}

export interface HardGlassTubePorts {
  inletPort: { x: number; y: number; direction: 'left' }
  outletPort: { x: number; y: number; direction: 'right' }
  heatingCenterPort: { x: number; y: number }
  bottomHeatingY: number
  clampLeftPoint: { x: number; y: number }
  clampRightPoint: { x: number; y: number }
}

/** 静态计算硬质玻璃管反应装置关键端口（设计坐标） */
export function getHardGlassTubePorts(
  x: number,
  y: number,
  width = 220,
  height = 38,
): HardGlassTubePorts {
  const cy = y + height * 0.5
  return {
    inletPort: { x: x - 18, y: cy, direction: 'left' },
    outletPort: { x: x + width + 18, y: cy, direction: 'right' },
    heatingCenterPort: { x: x + width * 0.5, y: y + height },
    bottomHeatingY: y + height,
    clampLeftPoint: { x: x + width * 0.22, y: cy },
    clampRightPoint: { x: x + width * 0.78, y: cy },
  }
}

export interface SyringePorts {
  tipPort: { x: number; y: number; direction: 'left' | 'down' }
  plungerEndPort: { x: number; y: number }
}

/** 静态计算注射器关键端口（支持水平/竖直尖嘴朝下，与组件渲染同源） */
export function getSyringePorts(
  x: number,
  y: number,
  width = 130,
  height = 34,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  plungerRatio = 0.4,
): SyringePorts {
  const geo = computeSyringeGeometry(x, y, width, height, orientation, plungerRatio)
  return {
    tipPort: geo.tipPort,
    plungerEndPort: geo.plungerEndPort,
  }
}

export interface GraduatedCylinderPorts {
  topMouthPort: { x: number; y: number }
  liquidSurfaceY: number
  bottomPort: { x: number; y: number }
}

/** 静态计算量筒关键端口与液面高度 */
export function getGraduatedCylinderPorts(
  x: number,
  y: number,
  width = 48,
  height = 170,
  fillLevel = 0.5,
): GraduatedCylinderPorts {
  const baseH = 10
  const bodyBottom = y + height - baseH
  const maxLiquidH = height - baseH - 18
  const clamped = Math.max(0, Math.min(1, fillLevel))
  return {
    topMouthPort: { x: x + width * 0.5, y },
    liquidSurfaceY: bodyBottom - maxLiquidH * clamped,
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface StopcockClampPorts {
  centerPort: { x: number; y: number }
  leftPort: { x: number; y: number }
  rightPort: { x: number; y: number }
}

/** 静态计算止水夹/弹簧夹/旋塞关键端口 */
export function getStopcockClampPorts(
  x: number,
  y: number,
  size = 24,
): StopcockClampPorts {
  return {
    centerPort: { x, y },
    leftPort: { x: x - size * 0.5, y },
    rightPort: { x: x + size * 0.5, y },
  }
}

export interface CombustionSpoonPorts {
  spoonBowlPort: { x: number; y: number }
  handleTopPort: { x: number; y: number }
}

/** 静态计算燃烧匙关键端口 */
export function getCombustionSpoonPorts(
  x: number,
  y: number,
  height = 120,
): CombustionSpoonPorts {
  return {
    spoonBowlPort: { x, y: y + height },
    handleTopPort: { x, y },
  }
}

export interface AsbestosMeshPorts {
  topCenterPort: { x: number; y: number }
  bottomCenterPort: { x: number; y: number }
}

/** 静态计算独立陶土网/石棉网关键端口 */
export function getAsbestosMeshPorts(
  x: number,
  y: number,
  width = 96,
  height = 8,
): AsbestosMeshPorts {
  return {
    topCenterPort: { x: x + width * 0.5, y },
    bottomCenterPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface ReagentBottlePorts {
  topMouthPort: { x: number; y: number }
  bottomPort: { x: number; y: number }
}

/** 静态计算试剂瓶关键端口 */
export function getReagentBottlePorts(
  x: number,
  y: number,
  width = 64,
  height = 110,
): ReagentBottlePorts {
  return {
    topMouthPort: { x: x + width * 0.5, y },
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface WaterBathPorts {
  topCenterPort: { x: number; y: number }
  liquidSurfaceY: number
  bottomPort: { x: number; y: number }
}

/** 静态计算水浴/油浴锅关键端口 */
export function getWaterBathPorts(
  x: number,
  y: number,
  width = 120,
  height = 90,
  fillLevel = 0.7,
): WaterBathPorts {
  const clamped = Math.max(0, Math.min(1, fillLevel))
  const wallT = Math.max(2, width * 0.04)
  const innerH = (height - 16) * clamped
  return {
    topCenterPort: { x: x + width * 0.5, y },
    liquidSurfaceY: y + height - wallT - innerH,
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface AdapterPorts {
  inletPort: { x: number; y: number }
  outletPort: { x: number; y: number }
  dripPoint: { x: number; y: number }
}

/** 静态计算牛角管（接液管）关键端口（支持 angle 绕进气口旋转） */
export function getAdapterPorts(
  x: number,
  y: number,
  width = 50,
  height = 60,
  angle = 0,
): AdapterPorts {
  const tubeW = Math.max(8, width * 0.25)
  const pivotX = x + tubeW * 0.7
  const pivotY = y + tubeW * 0.5
  const inlet = applyRotate({ x: x + tubeW * 0.7, y }, angle, pivotX, pivotY)
  const outlet = applyRotate({ x: x + width - tubeW * 0.5, y: y + height }, angle, pivotX, pivotY)
  return {
    inletPort: inlet,
    outletPort: outlet,
    dripPoint: { x: outlet.x, y: outlet.y + 6 },
  }
}
