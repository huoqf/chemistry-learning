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
    | 'THERMOMETER_MISALIGNED'
    | 'LIQUID_SEAL_BROKEN'
    | 'WASH_BOTTLE_REVERSED'
    | 'ANTI_SIPHON_DEPTH'
    | 'CONDENSER_FLOW_REVERSED'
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

/** 校验温度计水银球位置：vapor 模式对准支管口（±6px），liquid 模式浸入液面且不触底 */
export function checkThermometerBulbAlignment(
  label: string,
  bulbY: number,
  targetY: number,
  mode: 'vapor' | 'liquid',
  containerBottomY?: number,
  tolerance = 6,
): ApparatusInvariantIssue | null {
  if (mode === 'vapor') {
    if (Math.abs(bulbY - targetY) > tolerance) {
      return {
        code: 'THERMOMETER_MISALIGNED',
        message: `${label} vapor thermometer bulbY (${bulbY}) deviates from sideArmY (${targetY}) by more than ${tolerance}px`,
      }
    }
    return null
  }
  if (bulbY <= targetY) {
    return {
      code: 'THERMOMETER_MISALIGNED',
      message: `${label} liquid thermometer bulbY (${bulbY}) must be submerged below liquidSurfaceY (${targetY})`,
    }
  }
  if (containerBottomY !== undefined && bulbY >= containerBottomY - 2) {
    return {
      code: 'THERMOMETER_MISALIGNED',
      message: `${label} liquid thermometer bulbY (${bulbY}) touches or exceeds containerBottomY (${containerBottomY})`,
    }
  }
  return null
}

/** 校验长颈漏斗液封：末端管口须浸入液面以下且不穿瓶底 */
export function checkLiquidSeal(
  label: string,
  tubeBottomY: number,
  liquidSurfaceY: number,
  containerBottomY: number,
): ApparatusInvariantIssue | null {
  if (tubeBottomY <= liquidSurfaceY || tubeBottomY >= containerBottomY) {
    return {
      code: 'LIQUID_SEAL_BROKEN',
      message: `${label} tubeBottomY (${tubeBottomY}) must satisfy liquidSurfaceY (${liquidSurfaceY}) < tubeBottomY < containerBottomY (${containerBottomY})`,
    }
  }
  return null
}

/** 校验洗气瓶长进短出：进气管伸入液面以下，出气管悬于液面上方 */
export function checkWashBottleLongInShortOut(
  label: string,
  inletBottomY: number,
  outletBottomY: number,
  liquidSurfaceY: number,
): ApparatusInvariantIssue | null {
  if (inletBottomY <= liquidSurfaceY || outletBottomY >= liquidSurfaceY) {
    return {
      code: 'WASH_BOTTLE_REVERSED',
      message: `${label} requires inletBottomY (${inletBottomY}) > liquidSurfaceY (${liquidSurfaceY}) > outletBottomY (${outletBottomY})`,
    }
  }
  return null
}

/** 校验防倒吸倒置漏斗大口相切/微浸入液面（默认 ≤ 6px） */
export function checkAntiSiphonTangent(
  label: string,
  funnelMouthY: number,
  liquidSurfaceY: number,
  maxDepth = 6,
): ApparatusInvariantIssue | null {
  const depth = funnelMouthY - liquidSurfaceY
  if (depth < -2 || depth > maxDepth) {
    return {
      code: 'ANTI_SIPHON_DEPTH',
      message: `${label} funnel depth (${depth}px) outside tangent range [-2, ${maxDepth}]px`,
    }
  }
  return null
}

/** 校验冷凝管冷却水下进上出（SVG Y 向下递增，故 waterInletY > waterOutletY） */
export function checkCondenserCounterFlow(
  label: string,
  waterInletY: number,
  waterOutletY: number,
): ApparatusInvariantIssue | null {
  if (waterInletY <= waterOutletY) {
    return {
      code: 'CONDENSER_FLOW_REVERSED',
      message: `${label} requires waterInletY (${waterInletY}) > waterOutletY (${waterOutletY}) for lower-in upper-out counter flow`,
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
