/**
 * 容器、滴定、冷凝与加热类实验器材端口（Ports）计算
 *
 * 按领域从 `apparatusPorts.ts` 拆分，供 `apparatusPorts.ts` 与 `@/components/Chemistry` 统一重导出。
 * 本文件为纯几何/坐标计算层，无 React/DOM 依赖。
 */

import { applyRotate } from '@/utils/svgTransform'

export interface BeakerPorts {
  /** 烧杯左侧内壁坐标 (高考靠壁放液对齐点) */
  innerWallLeft: { x: number; y: number }
  /** 烧杯右侧内壁坐标 */
  innerWallRight: { x: number; y: number }
  /** 烧杯口左上边沿 */
  mouthLeft: { x: number; y: number }
  /** 烧杯底部中心 */
  bottomPort: { x: number; y: number }
}

/**
 * 静态计算烧杯组件的关键连接锚点 (Design Space)
 */
export function getBeakerPorts(
  x: number,
  y: number,
  width = 80,
  height = 100,
): BeakerPorts {
  const wallT = Math.max(2, width * 0.04)
  return {
    innerWallLeft: { x: x + wallT, y: y + 10 },
    innerWallRight: { x: x + width - wallT, y: y + 10 },
    mouthLeft: { x: x + width * 0.3, y: y - 10 },
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface BurettePorts {
  /** 滴定管顶部加液口 */
  topPort: { x: number; y: number }
  /** 滴定管下端尖嘴 (滴落点) */
  tipPort: { x: number; y: number }
  /** 滴定管中心夹持参考点 */
  clampPoint: { x: number; y: number }
  /** 滴定管左外壁夹持点（推荐传给右伸铁夹） */
  clampLeftWall: { x: number; y: number }
  /** 滴定管右外壁夹持点（推荐传给左伸铁夹） */
  clampRightWall: { x: number; y: number }
}

/**
 * 静态计算滴定管组件的关键连接锚点 (Design Space)
 */
export function getBurettePorts(
  x: number,
  y: number,
  width = 30,
  height = 240,
): BurettePorts {
  const tubeW = width * 0.4
  const tubeLeft = (width - tubeW) / 2
  const clampY = y + height * 0.4
  return {
    topPort: { x: x + width * 0.5, y: y },
    tipPort: { x: x + width * 0.5, y: y + height },
    clampPoint: { x: x + width * 0.5, y: clampY },
    clampLeftWall: { x: x + tubeLeft, y: clampY },
    clampRightWall: { x: x + tubeLeft + tubeW, y: clampY },
  }
}

export interface TestTubePorts {
  /** 试管口中心 */
  mouthPort: { x: number; y: number }
  /** 试管圆底最低中心 */
  bottomPort: { x: number; y: number }
  /** 距管口 30% 处左外壁夹持点 */
  clampLeftWall: { x: number; y: number }
  /** 距管口 30% 处右外壁夹持点 */
  clampRightWall: { x: number; y: number }
  /** 未倾斜时管内液面高度 Y */
  liquidSurfaceY: number
}

/**
 * 静态计算试管关键端口（支持任意倾角）
 */
export function getTestTubePorts(
  x: number,
  y: number,
  width = 30,
  height = 120,
  tiltAngleDeg = 0,
  fillLevel = 0,
): TestTubePorts {
  const pivotX = x + width * 0.5
  const pivotY = y
  const clampDist = height * 0.3
  const wallT = Math.max(1.5, width * 0.05)
  const maxLiquidH = height - wallT - 8
  const liquidH = maxLiquidH * Math.min(1, Math.max(0, fillLevel))

  const mouth = applyRotate({ x: pivotX, y: pivotY }, tiltAngleDeg, pivotX, pivotY)
  const bottom = applyRotate({ x: pivotX, y: pivotY + height }, tiltAngleDeg, pivotX, pivotY)
  const clampLeftWall = applyRotate({ x: x, y: pivotY + clampDist }, tiltAngleDeg, pivotX, pivotY)
  const clampRightWall = applyRotate({ x: x + width, y: pivotY + clampDist }, tiltAngleDeg, pivotX, pivotY)

  return {
    mouthPort: mouth,
    bottomPort: bottom,
    clampLeftWall,
    clampRightWall,
    liquidSurfaceY: y + height - liquidH,
  }
}

export interface AlcoholLampPorts {
  /** 外焰顶端坐标 */
  flameTipPort: { x: number; y: number }
  /** 酒精灯底面中心 */
  bottomPort: { x: number; y: number }
}

/**
 * 静态计算酒精灯关键端口（外焰顶在 `y - 0.13 * height - 6`）
 */
export function getAlcoholLampPorts(
  x: number,
  y: number,
  width = 60,
  height = 85,
): AlcoholLampPorts {
  return {
    flameTipPort: { x: x + width * 0.5, y: y - 0.13 * height - 6 },
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface CondenserPorts {
  /** 左端蒸气入口 */
  vaporInletPort: { x: number; y: number }
  /** 右端馏出液出口 */
  vaporOutletPort: { x: number; y: number }
  /** 右下冷却水进水口（下进） */
  waterInletPort: { x: number; y: number }
  /** 左上冷却水出水口（上出） */
  waterOutletPort: { x: number; y: number }
}

/**
 * 静态计算直形/球形冷凝管关键端口（支持绕左中点旋转 `tiltAngleDeg`）
 */
export function getCondenserPorts(
  x: number,
  y: number,
  width = 200,
  height = 60,
  tiltAngleDeg = 0,
): CondenserPorts {
  const pivotX = x
  const pivotY = y + height * 0.5
  const outerH = height * 0.5
  const outerY = (height - outerH) / 2
  return {
    vaporInletPort: applyRotate({ x, y: y + height * 0.5 }, tiltAngleDeg, pivotX, pivotY),
    vaporOutletPort: applyRotate({ x: x + width, y: y + height * 0.5 }, tiltAngleDeg, pivotX, pivotY),
    waterInletPort: applyRotate({ x: x + width * 0.75, y: y + outerY + outerH + 12 }, tiltAngleDeg, pivotX, pivotY),
    waterOutletPort: applyRotate({ x: x + width * 0.25, y: y + outerY - 12 }, tiltAngleDeg, pivotX, pivotY),
  }
}

export interface ErlenmeyerFlaskPorts {
  neckLeft: number
  neckRight: number
  neckW: number
  stopperTopY: number
  stopperBottomY: number
  leftHoleX: number
  rightHoleX: number
  centerHoleX: number
  liquidSurfaceY: number
  bottomPort: { x: number; y: number }
}

/**
 * 静态计算锥形瓶颈部孔位、橡皮塞与液面端口
 */
export function getErlenmeyerFlaskPorts(
  x: number,
  y: number,
  width = 80,
  height = 110,
  fillLevel = 0,
): ErlenmeyerFlaskPorts {
  const neckW = width * 0.35
  const neckH = height * 0.25
  const neckLeft = x + (width - neckW) / 2
  const neckRight = neckLeft + neckW
  const wallT = Math.max(2, width * 0.04)
  const effFill = Math.min(1, Math.max(0, fillLevel))
  const bodyH = height - neckH - wallT
  return {
    neckLeft,
    neckRight,
    neckW,
    stopperTopY: y - height * 0.08,
    stopperBottomY: y + 4,
    leftHoleX: neckLeft + neckW * 0.3,
    rightHoleX: neckLeft + neckW * 0.7,
    centerHoleX: x + width * 0.5,
    liquidSurfaceY: y + height - wallT - bodyH * effFill,
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}

export interface EvaporatingDishPorts {
  topRimCenter: { x: number; y: number }
  bottomArcY: number
}

/**
 * 静态计算蒸发皿关键端口
 */
export function getEvaporatingDishPorts(
  x: number,
  y: number,
  width = 100,
  height = 45,
): EvaporatingDishPorts {
  return {
    topRimCenter: { x: x + width * 0.5, y },
    bottomArcY: y + height * 0.75,
  }
}

export interface VolumetricFlaskPorts {
  topMouthPort: { x: number; y: number }
  markY: number
  bottomPort: { x: number; y: number }
}

/**
 * 静态计算容量瓶关键端口与定容刻度线 Y
 */
export function getVolumetricFlaskPorts(
  x: number,
  y: number,
  width = 90,
  height = 130,
): VolumetricFlaskPorts {
  return {
    topMouthPort: { x: x + width * 0.5, y },
    markY: y + height * 0.45 * 0.6,
    bottomPort: { x: x + width * 0.5, y: y + height },
  }
}
