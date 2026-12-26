/**
 * src/components/Chemistry/assembly/tubingRouter.ts
 * 全站通用正交微圆角玻璃导管路由引擎（SSOT）
 *
 * 高考教材标准规范：
 * 1. 除 90° 弯头倒角处带小半径圆角（默认 radius = 5px）外，其余各段 100% 为水平或垂直直线。
 * 2. 终点精确停在目标器材端口坐标上，绝不穿刺瓶肩或与内置导管重叠。
 */

export interface TubingEndpoint {
  x: number
  y: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

export interface OrthogonalTubingOptions {
  /** 跨器材水平主桥线 Y 坐标（默认 305） */
  topY?: number
  /** 90° 弯头圆角半径（默认 5） */
  radius?: number
  /** 水平侧插口前预留的垂直引出段长度（默认 20） */
  horizontalOffset?: number
}

/**
 * 生成符合高中化学教材规范的正交微圆角玻璃导管 SVG Path
 */
export function createOrthogonalTubingPath(
  start: TubingEndpoint,
  end: TubingEndpoint,
  options: OrthogonalTubingOptions = {},
): string {
  const radius = options.radius ?? 5
  const topY = options.topY ?? 305
  const horizontalOffset = options.horizontalOffset ?? 20

  // 1. 起点朝右（如蒸馏烧瓶支管口、试管侧管、启普发生器出气管）
  if (start.direction === 'right') {
    if (end.direction === 'left') {
      const dy = end.y - start.y
      if (Math.abs(dy) <= 4) {
        return `M ${start.x} ${start.y} L ${end.x} ${end.y}`
      }
      const midX = Math.round((start.x + end.x) / 2)
      const dirY = dy > 0 ? 1 : -1
      const r = Math.min(radius, Math.abs(dy) / 2)
      return [
        `M ${start.x} ${start.y}`,
        `L ${midX - r} ${start.y}`,
        `Q ${midX} ${start.y} ${midX} ${start.y + dirY * r}`,
        `L ${midX} ${end.y - dirY * r}`,
        `Q ${midX} ${end.y} ${midX + r} ${end.y}`,
        `L ${end.x} ${end.y}`,
      ].join(' ')
    }

    const lineY = start.y
    const dy = end.y - lineY
    if (Math.abs(dy) <= 1) {
      return `M ${start.x} ${start.y} L ${end.x} ${end.y}`
    }
    const dirY = dy > 0 ? 1 : -1
    const r = Math.min(radius, Math.abs(dy) / 2)
    return [
      `M ${start.x} ${start.y}`,
      `L ${end.x - r} ${lineY}`,
      `Q ${end.x} ${lineY} ${end.x} ${lineY + dirY * r}`,
      `L ${end.x} ${end.y}`,
    ].join(' ')
  }

  // 2. 终点朝向 left（如球形干燥管左侧大口平插、水平燃烧管/气球进气口）
  if (end.direction === 'left') {
    const safeTopY = Math.min(topY, start.y - 2 * radius)
    const dy = end.y - safeTopY
    if (Math.abs(dy) <= 4) {
      const r = Math.min(radius, Math.abs(start.y - end.y) / 2)
      return [
        `M ${start.x} ${start.y}`,
        `L ${start.x} ${end.y + r}`,
        `Q ${start.x} ${end.y} ${start.x + r} ${end.y}`,
        `L ${end.x} ${end.y}`,
      ].join(' ')
    }
    const dirY = dy > 0 ? 1 : -1
    const rY = Math.min(radius, Math.abs(dy) / 2)
    return [
      `M ${start.x} ${start.y}`,
      `L ${start.x} ${safeTopY + radius}`,
      `Q ${start.x} ${safeTopY} ${start.x + radius} ${safeTopY}`,
      `L ${end.x - horizontalOffset - radius} ${safeTopY}`,
      `Q ${end.x - horizontalOffset} ${safeTopY} ${end.x - horizontalOffset} ${safeTopY + dirY * rY}`,
      `L ${end.x - horizontalOffset} ${end.y - dirY * rY}`,
      `Q ${end.x - horizontalOffset} ${end.y} ${end.x - horizontalOffset + radius} ${end.y}`,
      `L ${end.x} ${end.y}`,
    ].join(' ')
  }

  // 3. 标准教材形态：起点朝上 -> 终点朝上（经典倒 U 形门字跨越桥管，safeTopY 防倒钩）
  const safeTopY = Math.min(topY, start.y - 2 * radius, end.y - 2 * radius)
  return [
    `M ${start.x} ${start.y}`,
    `L ${start.x} ${safeTopY + radius}`,
    `Q ${start.x} ${safeTopY} ${start.x + radius} ${safeTopY}`,
    `L ${end.x - radius} ${safeTopY}`,
    `Q ${end.x} ${safeTopY} ${end.x} ${safeTopY + radius}`,
    `L ${end.x} ${end.y}`,
  ].join(' ')
}

/**
 * 计算导管主横梁/中段坐标（用于在管路上挂载止水夹、弹簧夹或橡胶套管）
 */
export function getTubingMidpoint(
  start: TubingEndpoint,
  end: TubingEndpoint,
  options: OrthogonalTubingOptions = {},
): { x: number; y: number } {
  const radius = options.radius ?? 5
  const topY = options.topY ?? 305
  if (start.direction === 'right' && end.direction === 'left') {
    return { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }
  }
  if (start.direction === 'right') {
    return { x: (start.x + end.x) / 2, y: start.y }
  }
  if (end.direction === 'left') {
    const safeTopY = Math.min(topY, start.y - 2 * radius)
    if (Math.abs(end.y - safeTopY) <= 4) {
      return { x: (start.x + end.x) / 2, y: end.y }
    }
    return { x: (start.x + end.x) / 2, y: safeTopY }
  }
  const safeTopY = Math.min(topY, start.y - 2 * radius, end.y - 2 * radius)
  return { x: (start.x + end.x) / 2, y: safeTopY }
}

/**
 * 生成两根玻璃导管之间的乳胶软管微弧连接 SVG Path
 */
export function createRubberHoseSegment(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  sag = 8,
): string {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 + sag
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`
}

/**
 * 校验两个端口的方向与相对位置是否符合连接习惯
 */
export function validatePortCompatibility(
  start: TubingEndpoint,
  end: TubingEndpoint,
): string | null {
  if (start.direction === 'right' && end.x < start.x) {
    return `right-facing start port (${start.x}, ${start.y}) connects backwards to end (${end.x}, ${end.y})`
  }
  if (end.direction === 'left' && end.x < start.x) {
    return `left-facing end port (${end.x}, ${end.y}) is located to the left of start (${start.x}, ${start.y})`
  }
  return null
}
