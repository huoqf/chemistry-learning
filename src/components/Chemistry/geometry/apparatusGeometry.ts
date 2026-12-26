/**
 * src/components/Chemistry/geometry/apparatusGeometry.ts
 * 实验器材纯几何同源计算层（SSOT）
 *
 * 组件渲染与 `getXxxPorts()` 均消费本文件导出的纯函数，
 * 彻底消灭端口锚点与实际渲染 SVG 轮廓之间的坐标漂移。
 * 本文件无 React / DOM / Store 依赖。
 */

export interface DistillationFlaskGeometry {
  neckW: number
  neckH: number
  neckLeft: number
  neckRight: number
  bulbR: number
  halfNeck: number
  centerDy: number
  /** 烧瓶实际可见总高度（颈顶至圆底最低点） */
  visualH: number
  sideTubeY: number
  sideTubeW: number
  sideTubeH: number
  topNeckPort: { x: number; y: number; direction: 'up' }
  sideArmPort: { x: number; y: number; direction: 'right' }
  clampPoint: { x: number; y: number }
  /** 圆底最底端真实切点坐标（绝对坐标） */
  bottomPort: { x: number; y: number; direction: 'down' }
}

/**
 * 具支蒸馏烧瓶同源几何计算
 */
export function computeDistillationFlaskGeometry(
  x: number,
  y: number,
  width = 90,
  height = 140,
): DistillationFlaskGeometry {
  const neckW = width * 0.28
  const neckH = height * 0.4
  const neckLeft = (width - neckW) / 2
  const neckRight = neckLeft + neckW
  const bulbR = width * 0.42
  const halfNeck = neckW / 2
  const centerDy = Math.sqrt(Math.max(0, bulbR ** 2 - halfNeck ** 2))
  const visualH = neckH + centerDy + bulbR

  const sideTubeY = neckH * 0.35
  const sideTubeW = width * 0.35
  const sideTubeH = 10

  return {
    neckW,
    neckH,
    neckLeft,
    neckRight,
    bulbR,
    halfNeck,
    centerDy,
    visualH,
    sideTubeY,
    sideTubeW,
    sideTubeH,
    topNeckPort: { x: x + width * 0.5, y, direction: 'up' },
    sideArmPort: { x: x + neckRight + sideTubeW, y: y + sideTubeY + 9, direction: 'right' },
    clampPoint: { x: x + width * 0.5, y: y + neckH * 0.5 },
    bottomPort: { x: x + width * 0.5, y: y + visualH, direction: 'down' },
  }
}

export interface NoHeatGeneratorGeometry {
  flaskW: number
  flaskH: number
  flaskLeft: number
  flaskTopY: number
  neckLeft: number
  neckRight: number
  neckW: number
  stopperTopY: number
  stopperBottomY: number
  leftHoleX: number
  rightHoleX: number
  funnelW: number
  funnelTotalH: number
  funnelLeft: number
  funnelTopY: number
  stemInBottleY: number
  stemTotalLength: number
  outletPort: { x: number; y: number }
  funnelTopPort: { x: number; y: number }
}

/**
 * 固-液不加热锥形瓶发生装置同源几何计算
 * 坐标约定：x = 装置水平中心，y = 桌面基准线（baseY）
 */
export function computeNoHeatGeneratorGeometry(x: number, y: number): NoHeatGeneratorGeometry {
  const flaskW = 90
  const flaskH = 110
  const neckW = flaskW * 0.35
  const neckLeftRel = (flaskW - neckW) / 2
  const stopperTopRelY = -Math.round(flaskH * 0.08)

  const flaskLeft = x - flaskW / 2
  const flaskTopY = y - flaskH
  const neckLeft = flaskLeft + neckLeftRel
  const neckRight = neckLeft + neckW
  const stopperTopY = flaskTopY + stopperTopRelY
  const stopperBottomY = flaskTopY + 4

  const leftHoleX = neckLeft + neckW * 0.3
  const rightHoleX = neckLeft + neckW * 0.7

  const funnelW = 80
  const funnelTotalH = 120 + 58 // 178：与实际渲染一致，消除 40px 漂移
  const funnelLeft = leftHoleX - funnelW * 0.5
  const stemInBottleY = stopperTopY + 18
  const bulbBottomY = stopperTopY - 85
  const stemTotalLength = stemInBottleY - bulbBottomY
  const funnelTopY = stemInBottleY - funnelTotalH

  return {
    flaskW,
    flaskH,
    flaskLeft,
    flaskTopY,
    neckLeft,
    neckRight,
    neckW,
    stopperTopY,
    stopperBottomY,
    leftHoleX,
    rightHoleX,
    funnelW,
    funnelTotalH,
    funnelLeft,
    funnelTopY,
    stemInBottleY,
    stemTotalLength,
    outletPort: { x: rightHoleX, y: stopperTopY },
    funnelTopPort: { x: funnelLeft + funnelW * 0.5, y: funnelTopY },
  }
}

export interface AntiSiphonFunnelGeometry {
  beakerTopY: number
  beakerBottomY: number
  topConnectPort: { x: number; y: number; direction: 'up' }
  bottomPort: { x: number; y: number; direction: 'down' }
  beakerBottomPort: { x: number; y: number; direction: 'down' }
}

/**
 * 防倒吸倒置漏斗与外围吸收烧杯同源几何计算
 */
export function computeAntiSiphonFunnelGeometry(
  x: number,
  y: number,
  width = 80,
  height = 100,
  beakerHeight = 65,
): AntiSiphonFunnelGeometry {
  const beakerTopY = y + height - Math.round(beakerHeight * 0.38)
  const beakerBottomY = beakerTopY + beakerHeight
  return {
    beakerTopY,
    beakerBottomY,
    topConnectPort: { x: x + width * 0.5, y: y - 20, direction: 'up' },
    bottomPort: { x: x + width * 0.5, y: y + height, direction: 'down' },
    beakerBottomPort: { x: x + width * 0.5, y: beakerBottomY, direction: 'down' },
  }
}

export interface SyringeGeometry {
  clamped: number
  len: number
  dia: number
  tipLen: number
  barrelLen: number
  barrelStart: number
  plungerX: number
  handleEnd: number
  tailRight: number
  tipPort: { x: number; y: number; direction: 'left' | 'down' }
  plungerEndPort: { x: number; y: number }
}

/**
 * 实验室注射器同源几何计算（水平 / 竖直尖嘴朝下）
 * 竖直态渲染采用 `translate(x, y + height) rotate(-90)`，将局部 `(lx, ly)` 映射为 `(x + ly, y + height - lx)`。
 */
export function computeSyringeGeometry(
  x: number,
  y: number,
  width = 130,
  height = 34,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  plungerRatio = 0.4,
): SyringeGeometry {
  const clamped = Math.max(0, Math.min(1, plungerRatio))
  const isVertical = orientation === 'vertical'
  const len = isVertical ? height : width
  const dia = isVertical ? width : height
  const tipLen = Math.min(16, len * 0.12)
  const barrelLen = len * 0.4
  const rodLen = barrelLen + Math.max(6, len * 0.05)
  const barrelStart = tipLen
  const plungerX = barrelStart + barrelLen * clamped
  const handleEnd = plungerX + rodLen
  const tailRight = handleEnd + 5

  if (isVertical) {
    const cx = x + dia * 0.5
    return {
      clamped,
      len,
      dia,
      tipLen,
      barrelLen,
      barrelStart,
      plungerX,
      handleEnd,
      tailRight,
      tipPort: { x: cx, y: y + height, direction: 'down' },
      plungerEndPort: { x: cx, y: y + height - tailRight },
    }
  }

  const cy = y + dia * 0.5
  return {
    clamped,
    len,
    dia,
    tipLen,
    barrelLen,
    barrelStart,
    plungerX,
    handleEnd,
    tailRight,
    tipPort: { x, y: cy, direction: 'left' },
    plungerEndPort: { x: x + tailRight, y: cy },
  }
}

export interface RoundBottomFlaskGeometry {
  neckW: number
  neckH: number
  neckLeft: number
  neckRight: number
  bulbR: number
  centerDy: number
  visualH: number
  topNeckPort: { x: number; y: number; direction: 'up' }
  clampPoint: { x: number; y: number }
  bottomPort: { x: number; y: number; direction: 'down' }
}

/** 普通圆底烧瓶同源几何计算 */
export function computeRoundBottomFlaskGeometry(
  x: number,
  y: number,
  width = 90,
  height = 140,
): RoundBottomFlaskGeometry {
  const neckW = width * 0.28
  const neckH = height * 0.38
  const neckLeft = (width - neckW) / 2
  const neckRight = neckLeft + neckW
  const bulbR = width * 0.44
  const centerDy = Math.sqrt(Math.max(0, bulbR ** 2 - (neckW / 2) ** 2))
  const visualH = neckH + centerDy + bulbR

  return {
    neckW,
    neckH,
    neckLeft,
    neckRight,
    bulbR,
    centerDy,
    visualH,
    topNeckPort: { x: x + width * 0.5, y, direction: 'up' },
    clampPoint: { x: x + width * 0.5, y: y + neckH * 0.5 },
    bottomPort: { x: x + width * 0.5, y: y + visualH, direction: 'down' },
  }
}

export interface ThreeNeckFlaskGeometry {
  cx: number
  neckW: number
  sideNeckW: number
  bulbR: number
  bulbCy: number
  centerTopY: number
  sideTopY: number
  shoulderY: number
  leftCx: number
  rightCx: number
  visualH: number
  liquidH: number
  liquidSurfaceY: number
  leftNeckPort: { x: number; y: number; direction: 'up' }
  centerNeckPort: { x: number; y: number; direction: 'up' }
  rightNeckPort: { x: number; y: number; direction: 'up' }
  clampPoint: { x: number; y: number }
  bottomPort: { x: number; y: number; direction: 'down' }
}

/** 三颈烧瓶同源几何计算 */
export function computeThreeNeckFlaskGeometry(
  x: number,
  y: number,
  width = 130,
  height = 140,
  fillLevel = 0.4,
): ThreeNeckFlaskGeometry {
  const cx = width * 0.5
  const neckW = width * 0.16
  const sideNeckW = width * 0.13
  const bulbR = width * 0.4
  const centerTopY = 0
  const sideTopY = 6
  const shoulderY = height - bulbR * 1.82
  const leftCx = width * 0.22
  const rightCx = width * 0.78
  const halfChord = rightCx + sideNeckW * 0.5 - cx
  const centerDy = Math.sqrt(Math.max(0, bulbR ** 2 - halfChord ** 2))
  const visualH = shoulderY + 14 + centerDy + bulbR
  const bulbCy = shoulderY + 14 + centerDy
  const clampedFill = Math.max(0, Math.min(1, fillLevel))
  const liquidH = bulbR * 1.8 * clampedFill
  const liquidSurfaceY = y + visualH - liquidH

  return {
    cx,
    neckW,
    sideNeckW,
    bulbR,
    bulbCy,
    centerTopY,
    sideTopY,
    shoulderY,
    leftCx,
    rightCx,
    visualH,
    liquidH,
    liquidSurfaceY,
    leftNeckPort: { x: x + leftCx, y: y + sideTopY, direction: 'up' },
    centerNeckPort: { x: x + cx, y: y + centerTopY, direction: 'up' },
    rightNeckPort: { x: x + rightCx, y: y + sideTopY, direction: 'up' },
    clampPoint: { x: x + cx, y: y + height * 0.34 * 0.5 },
    bottomPort: { x: x + cx, y: y + visualH, direction: 'down' },
  }
}

export interface GasBuretteGeometry {
  buretteX: number
  buretteW: number
  buretteH: number
  bottleX: number
  bottleW: number
  bottleH: number
  liquidYLeft: number
  liquidYRight: number
  bottleY: number
  bottleInnerLiquidY: number
  gasInletPort: { x: number; y: number }
  levelBottleTopPort: { x: number; y: number }
}

/** 量气管与水准瓶同源几何计算 */
export function computeGasBuretteGeometry(
  x: number,
  y: number,
  width = 110,
  height = 220,
  gasVolume = 25,
  isLevelMatched = true,
): GasBuretteGeometry {
  const buretteX = 10
  const buretteW = 20
  const buretteH = height - 30
  const clampedVol = Math.max(0, Math.min(50, gasVolume))
  const liquidYLeft = buretteH * 0.2 + (clampedVol / 50) * (buretteH * 0.5)
  const liquidYRight = isLevelMatched ? liquidYLeft : Math.max(18, liquidYLeft - 26)
  const bottleX = width - 35
  const bottleW = 26
  const bottleH = 54
  const bottleY = Math.max(8, Math.min(buretteH - bottleH, liquidYRight - bottleH * 0.52))
  const bottleInnerLiquidY = Math.max(bottleY + 12, Math.min(bottleY + bottleH - 4, liquidYRight))

  return {
    buretteX,
    buretteW,
    buretteH,
    bottleX,
    bottleW,
    bottleH,
    liquidYLeft,
    liquidYRight,
    bottleY,
    bottleInnerLiquidY,
    gasInletPort: { x: x + buretteX + buretteW * 0.5, y: y - 10 },
    levelBottleTopPort: { x: x + bottleX + bottleW * 0.5, y: y + bottleY + 10 },
  }
}
