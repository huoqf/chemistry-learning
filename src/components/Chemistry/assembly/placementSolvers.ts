/**
 * src/components/Chemistry/assembly/placementSolvers.ts
 * 全站通用实验器材几何锚点与装配求解器（SSOT）
 *
 * 供所有业务页面直接调用，消除手算 `y - 0.13*h - 6`、铁夹穿壁、漏斗劈穿烧杯壁等问题。
 * 本文件为纯几何计算层，无 React/DOM 依赖。
 */

import {
  getErlenmeyerFlaskPorts,
  getIronSupportPorts,
  type ErlenmeyerFlaskPorts,
} from '../apparatusPorts'

export type ErlenmeyerStopperGeometry = ErlenmeyerFlaskPorts

/**
 * 计算带双孔橡皮塞锥形瓶的颈部孔位与液面绝对坐标。
 */
export function getErlenmeyerStopperGeometry(
  x: number,
  y: number,
  width = 80,
  height = 110,
  fillLevel = 0,
): ErlenmeyerStopperGeometry {
  return getErlenmeyerFlaskPorts(x, y, width, height, fillLevel)
}

/**
 * 计算烧杯内部液面的绝对 Y 坐标（设计坐标，px）。
 */
export function getBeakerLiquidSurfaceY(
  y: number,
  height = 100,
  fillLevel = 0,
  width = 80,
): number {
  const wallT = Math.max(2, width * 0.04)
  const spoutH = Math.max(3, height * 0.07)
  const rimH = Math.max(2, height * 0.035)
  const maxLiquidH = height - spoutH - wallT - rimH
  const liquidH = maxLiquidH * Math.min(1, Math.max(0, fillLevel))
  return y + height - wallT - liquidH
}

/**
 * 计算容量瓶红色刻度线的绝对 Y 坐标（设计坐标，px）。
 */
export function getVolumetricMarkY(y: number, height = 130): number {
  const neckH = height * 0.45
  return y + neckH * 0.6
}

/**
 * 计算倾斜试管顶部中心参考坐标（设计坐标，px）。
 */
export function computeTiltedTubeMouth(
  x: number,
  y: number,
  width: number,
  tiltAngleDeg: number,
  offsetTopY = -6,
): { x: number; y: number } {
  const pivotX = x + width * 0.5
  const pivotY = y
  const rad = (tiltAngleDeg * Math.PI) / 180
  return {
    x: pivotX - offsetTopY * Math.sin(rad),
    y: pivotY + offsetTopY * Math.cos(rad),
  }
}

/**
 * 计算试管内部液面的绝对 Y 坐标（设计坐标，px）。
 */
export function getTestTubeLiquidSurfaceY(
  y: number,
  height = 120,
  fillLevel = 0,
  width = 30,
): number {
  const wallT = Math.max(1.5, width * 0.05)
  const maxLiquidH = height - wallT - 8
  const liquidH = maxLiquidH * Math.min(1, Math.max(0, fillLevel))
  return y + height - liquidH
}

/**
 * 计算球形干燥管支撑竖杆落于桌面 `baseY` 所需的精确 `holderHeight`（px）。
 */
export function getSphericalDryingTubeHolderHeight(
  dryY: number,
  dryH: number,
  baseY: number,
): number {
  return Math.max(10, Math.floor(baseY - (dryY + dryH * 0.9)))
}

/**
 * 计算蒸发皿底弧最低点的绝对 Y 坐标（设计坐标，px）。
 */
export function getEvaporatingDishBottomY(dishY: number, dishH = 45): number {
  return dishY + dishH * 0.75
}

/**
 * 计算倾斜试管底部中心的绝对坐标（设计坐标，px）。
 */
export function computeTiltedTubeBottom(
  x: number,
  y: number,
  width: number,
  height: number,
  tiltAngleDeg: number,
): { x: number; y: number } {
  const pivotX = x + width * 0.5
  const pivotY = y
  const rad = (tiltAngleDeg * Math.PI) / 180
  return {
    x: pivotX - height * Math.sin(rad),
    y: pivotY + height * Math.cos(rad),
  }
}

/**
 * 计算酒精灯外焰顶端的绝对 Y 坐标（设计坐标，px）。
 */
export function getAlcoholLampFlameTipY(lampY: number, lampH: number): number {
  return lampY - 0.13 * lampH - 6
}

export interface AlcoholLampPlacement {
  /** 酒精灯左上角 y（设计坐标，px） */
  lampY: number
  /** 酒精灯外焰顶端 y（设计坐标，px） */
  flameTipY: number
  /** 垫在酒精灯底部的木垫块高度（无需垫块时为 0） */
  blockHeight: number
  /** 木垫块左上角 y（blockHeight > 0 时有效） */
  blockY: number
}

/**
 * 求解使酒精灯外焰顶端精准接触受热面底部的垂直定位（必要时自动配木垫块落在桌面 `baseY`）。
 */
export function solveAlcoholLampPlacement(
  targetBottomY: number,
  baseY: number,
  lampH = 115,
): AlcoholLampPlacement {
  const idealLampY = Math.round(targetBottomY + 0.13 * lampH + 8)
  if (idealLampY + lampH < baseY) {
    return {
      lampY: idealLampY,
      flameTipY: getAlcoholLampFlameTipY(idealLampY, lampH),
      blockHeight: baseY - (idealLampY + lampH),
      blockY: idealLampY + lampH,
    }
  }
  const lampY = baseY - lampH
  return {
    lampY,
    flameTipY: getAlcoholLampFlameTipY(lampY, lampH),
    blockHeight: 0,
    blockY: baseY,
  }
}

/** 兼容旧调用名称 */
export const getAlcoholLampPlacement = solveAlcoholLampPlacement

/**
 * 计算铁架台立柱中心的绝对 X 坐标（设计坐标，px）。
 */
export function getIronSupportPoleCenterX(
  x: number,
  width = 100,
  baseAlign: 'right' | 'left' = 'right',
): number {
  return getIronSupportPorts(x, 0, width, 240, 0.35, 0.65, 35, baseAlign).poleCenterX
}

/**
 * 计算倾斜试管在沿管身向下 `distanceFromTop` 处左/右外壁的绝对坐标（设计坐标，px）。
 */
export function computeTiltedTubeWallPoint(
  x: number,
  y: number,
  width: number,
  distanceFromTop: number,
  tiltAngleDeg: number,
  side: 'left' | 'right',
): { x: number; y: number } {
  const pivotX = x + width * 0.5
  const pivotY = y
  const rad = (tiltAngleDeg * Math.PI) / 180
  const dx = side === 'left' ? -width * 0.5 : width * 0.5
  const dy = distanceFromTop
  return {
    x: pivotX + dx * Math.cos(rad) - dy * Math.sin(rad),
    y: pivotY + dx * Math.sin(rad) + dy * Math.cos(rad),
  }
}

export interface IronStandPlacement {
  x: number
  y: number
  width: number
  height: number
  baseAlign: 'right' | 'left'
  clampSide: 'right' | 'left'
  targetClampPoint: { x: number; y: number }
  poleCenterX: number
}

/**
 * 根据目标器皿外壁坐标反解铁架台放置位置与夹持方向，彻底避免铁夹反向或插穿管内。
 */
export function solveIronStandForVessel(opts: {
  vesselWallX: number
  clampY: number
  standY: number
  baseY: number
  /** 器皿位于立柱哪一侧（'right' = 立柱在左，向右夹持；'left' = 立柱在右，向左夹持） */
  clampSide: 'right' | 'left'
  standWidth?: number
  clearance?: number
}): IronStandPlacement {
  const standWidth = opts.standWidth ?? 96
  const clearance = opts.clearance ?? 45
  const poleOffsetRel = getIronSupportPoleCenterX(0, standWidth, 'right')
  const x =
    opts.clampSide === 'right'
      ? Math.round(opts.vesselWallX - clearance - poleOffsetRel)
      : Math.round(opts.vesselWallX + clearance - poleOffsetRel)
  const poleCenterX = getIronSupportPoleCenterX(x, standWidth, 'right')

  return {
    x,
    y: opts.standY,
    width: standWidth,
    height: opts.baseY - opts.standY,
    baseAlign: 'right',
    clampSide: opts.clampSide,
    targetClampPoint: { x: opts.vesselWallX, y: opts.clampY },
    poleCenterX,
  }
}

export interface FunnelBeakerPlacement {
  beakerX: number
  beakerY: number
  wallT: number
}

/**
 * 根据过滤/分液漏斗 45° 斜切尖嘴触点反解接收烧杯的精确位置（严格紧靠内壁，零穿壁）。
 */
export function solveBeakerForFunnelTip(
  tipContactPort: { x: number; y: number },
  beakerW: number,
  beakerH: number,
  baseY: number,
  tipSide: 'left' | 'right' = 'left',
): FunnelBeakerPlacement {
  const wallT = Math.max(2, beakerW * 0.04)
  const beakerX =
    tipSide === 'left'
      ? tipContactPort.x - wallT
      : tipContactPort.x - (beakerW - wallT)
  return {
    beakerX,
    beakerY: baseY - beakerH,
    wallT,
  }
}
