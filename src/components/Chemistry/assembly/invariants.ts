/**
 * src/components/Chemistry/assembly/invariants.ts
 * 实验室装置几何与画法不变量校验库（供单元测试直接断言）
 */

export interface ApparatusInvariantIssue {
  code:
    | 'BENCH_FLOATING'
    | 'FLAME_GAP'
    | 'CLAMP_PIERCE_OR_REVERSED'
    | 'FUNNEL_WALL_CLIP'
    | 'PORT_DISCONNECTED'
  message: string
}

/** 校验器材底部是否平稳落于桌面基准线 baseY（允许 ±1px） */
export function checkBenchSeating(
  label: string,
  bottomY: number,
  baseY: number,
  tolerance = 1,
): ApparatusInvariantIssue | null {
  if (Math.abs(bottomY - baseY) > tolerance) {
    return {
      code: 'BENCH_FLOATING',
      message: `${label} bottomY (${bottomY}) deviates from baseY (${baseY}) by more than ${tolerance}px`,
    }
  }
  return null
}

/** 校验酒精灯外焰顶与受热底面接触（允许 [-4, +4]px） */
export function checkFlameContact(
  label: string,
  flameTipY: number,
  targetBottomY: number,
  minDelta = -4,
  maxDelta = 4,
): ApparatusInvariantIssue | null {
  const delta = flameTipY - targetBottomY
  if (delta < minDelta || delta > maxDelta) {
    return {
      code: 'FLAME_GAP',
      message: `${label} flameTipY (${flameTipY}) minus targetBottomY (${targetBottomY}) = ${delta}px (expected [${minDelta}, ${maxDelta}])`,
    }
  }
  return null
}

/** 校验铁架台立柱与夹持外壁方向匹配（绝不反向或插穿管内） */
export function checkClampOuterWall(
  label: string,
  poleCenterX: number,
  clampTargetX: number,
  clampSide: 'right' | 'left',
  vesselCenterX?: number,
): ApparatusInvariantIssue | null {
  if (clampSide === 'right' && poleCenterX >= clampTargetX) {
    return {
      code: 'CLAMP_PIERCE_OR_REVERSED',
      message: `${label} right-clamp requires poleCenterX (${poleCenterX}) < clampTargetX (${clampTargetX})`,
    }
  }
  if (clampSide === 'left' && poleCenterX <= clampTargetX) {
    return {
      code: 'CLAMP_PIERCE_OR_REVERSED',
      message: `${label} left-clamp requires poleCenterX (${poleCenterX}) > clampTargetX (${clampTargetX})`,
    }
  }
  if (vesselCenterX !== undefined) {
    if (clampSide === 'right' && clampTargetX >= vesselCenterX) {
      return {
        code: 'CLAMP_PIERCE_OR_REVERSED',
        message: `${label} right-clamp target (${clampTargetX}) penetrates past vesselCenterX (${vesselCenterX})`,
      }
    }
    if (clampSide === 'left' && clampTargetX <= vesselCenterX) {
      return {
        code: 'CLAMP_PIERCE_OR_REVERSED',
        message: `${label} left-clamp target (${clampTargetX}) penetrates past vesselCenterX (${vesselCenterX})`,
      }
    }
  }
  return null
}

/** 校验漏斗 45° 尖嘴贴靠烧杯内壁且细颈不穿壁 */
export function checkFunnelTipBeakerWall(
  label: string,
  tipContactX: number,
  stemLeftX: number,
  stemRightX: number,
  beakerX: number,
  beakerW: number,
  tipSide: 'left' | 'right' = 'left',
): ApparatusInvariantIssue | null {
  const wallT = Math.max(2, beakerW * 0.04)
  const expectedWallX = tipSide === 'left' ? beakerX + wallT : beakerX + beakerW - wallT
  if (Math.abs(tipContactX - expectedWallX) > 1.5) {
    return {
      code: 'FUNNEL_WALL_CLIP',
      message: `${label} tipContactX (${tipContactX}) does not align with beaker inner wall (${expectedWallX})`,
    }
  }
  if (stemLeftX <= beakerX || stemRightX >= beakerX + beakerW) {
    return {
      code: 'FUNNEL_WALL_CLIP',
      message: `${label} funnel stem [${stemLeftX}, ${stemRightX}] clips beaker outer bounds [${beakerX}, ${beakerX + beakerW}]`,
    }
  }
  return null
}

/** 校验导管起止端点与器材 Port 对齐（允许 ≤ 1.5px） */
export function checkPortConnection(
  label: string,
  a: { x: number; y: number },
  b: { x: number; y: number },
  tolerance = 1.5,
): ApparatusInvariantIssue | null {
  const dist = Math.hypot(a.x - b.x, a.y - b.y)
  if (dist > tolerance) {
    return {
      code: 'PORT_DISCONNECTED',
      message: `${label} port gap is ${dist.toFixed(2)}px (> ${tolerance}px)`,
    }
  }
  return null
}

/** 过滤非空不变量问题列表 */
export function collectApparatusInvariantIssues(
  checks: Array<ApparatusInvariantIssue | null>,
): ApparatusInvariantIssue[] {
  return checks.filter((c): c is ApparatusInvariantIssue => c !== null)
}
