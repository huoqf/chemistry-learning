import type { AtomNode, BondEdge } from '../types'

const DEG_TO_RAD = Math.PI / 180

/** 直线形末端坐标（默认沿 X 轴） */
export function buildLinearPositions(
  bondLen: number,
  axis: 'x' | 'y' = 'x',
): [[number, number, number], [number, number, number]] {
  if (axis === 'y') {
    return [
      [0, bondLen, 0],
      [0, -bondLen, 0],
    ]
  }
  return [
    [-bondLen, 0, 0],
    [bondLen, 0, 0],
  ]
}

/** 精确平面正三角形 3 个顶点坐标（120°，XY 平面） */
export function buildTrigonalPlanarPositions(
  bondLen: number,
): [[number, number, number], [number, number, number], [number, number, number]] {
  const s = Math.sin((120 * DEG_TO_RAD))
  const c = Math.cos((120 * DEG_TO_RAD))
  return [
    [0, bondLen, 0],
    [-bondLen * s, bondLen * c, 0],
    [bondLen * s, bondLen * c, 0],
  ]
}

/**
 * sp² V形（折线形）精确几何：
 * - 中心原子居中 [0, -0.15, 0]
 * - 孤对沿 +Y 方向 [0, 1, 0]
 * - 2 个配位原子在 XY 平面内关于 -Y 对称，夹角精确等于 angleDeg
 * - 孤对–成键角 = 180° - angleDeg / 2 > angleDeg
 */
export function buildBentSP2Geometry(bondLen: number, angleDeg: number): {
  centerPos: [number, number, number]
  terminalPositions: [[number, number, number], [number, number, number]]
  lonePairDir: [number, number, number]
  idealTerminalPositions: [[number, number, number], [number, number, number]]
} {
  const cy = -0.15
  const half = (angleDeg / 2) * DEG_TO_RAD
  const dx = bondLen * Math.sin(half)
  const dy = bondLen * Math.cos(half)

  const idealHalf = 60 * DEG_TO_RAD
  const idx = bondLen * Math.sin(idealHalf)
  const idy = bondLen * Math.cos(idealHalf)

  return {
    centerPos: [0, cy, 0],
    terminalPositions: [
      [-dx, cy - dy, 0],
      [dx, cy - dy, 0],
    ],
    lonePairDir: [0, 1, 0],
    idealTerminalPositions: [
      [-idx, cy - idy, 0],
      [idx, cy - idy, 0],
    ],
  }
}

/** 精确正四面体 4 个顶点坐标（键角 109.4712°） */
export function buildTetrahedralPositions(
  bondLen: number,
): [
  [number, number, number],
  [number, number, number],
  [number, number, number],
  [number, number, number],
] {
  const cosTheta = -1 / 3
  const sinTheta = Math.sqrt(1 - cosTheta * cosTheta)
  const angles = [0, 120, 240]
  const base = angles.map((deg) => {
    const phi = deg * DEG_TO_RAD
    return [
      bondLen * sinTheta * Math.cos(phi),
      bondLen * cosTheta,
      bondLen * sinTheta * Math.sin(phi),
    ] as [number, number, number]
  })
  return [[0, bondLen, 0], base[0], base[1], base[2]]
}

/**
 * sp³ 三角锥形（C3v 对称）精确几何：
 * - 孤对沿 +Y 方向 [0, 1, 0]
 * - 3 个配位原子围绕 Y 轴 120° 对称分布，键角精确等于 angleDeg
 * - cos(β) = -sqrt((1 + 2*cos(θ)) / 3)，自动保证孤对–成键角 β > θ
 */
export function buildTrigonalPyramidalGeometry(bondLen: number, angleDeg: number): {
  centerPos: [number, number, number]
  terminalPositions: [
    [number, number, number],
    [number, number, number],
    [number, number, number],
  ]
  lonePairDir: [number, number, number]
  idealTerminalPositions: [
    [number, number, number],
    [number, number, number],
    [number, number, number],
  ]
} {
  const cy = 0.2
  const makeVerts = (deg: number): [
    [number, number, number],
    [number, number, number],
    [number, number, number],
  ] => {
    const theta = deg * DEG_TO_RAD
    const cosBeta = -Math.sqrt(Math.max(0, (1 + 2 * Math.cos(theta)) / 3))
    const sinBeta = Math.sqrt(1 - cosBeta * cosBeta)
    const phis = [0, 120, 240]
    const pts = phis.map((p) => {
      const rad = p * DEG_TO_RAD
      return [
        bondLen * sinBeta * Math.cos(rad),
        cy + bondLen * cosBeta,
        bondLen * sinBeta * Math.sin(rad),
      ] as [number, number, number]
    })
    return [pts[0], pts[1], pts[2]]
  }

  const idealDeg = Math.acos(-1 / 3) / DEG_TO_RAD
  return {
    centerPos: [0, cy, 0],
    terminalPositions: makeVerts(angleDeg),
    lonePairDir: [0, 1, 0],
    idealTerminalPositions: makeVerts(idealDeg),
  }
}

/**
 * sp³ V形（C2v 对称）精确几何：
 * - 2 个配位原子在 XY 平面内关于 -Y 对称，夹角精确等于 angleDeg
 * - 2 对孤电子对位于垂直的 YZ 平面内，关于 +Y 对称，且孤对–孤对 > 孤对–成键 > 成键–成键
 */
export function buildBentSP3Geometry(bondLen: number, angleDeg: number): {
  centerPos: [number, number, number]
  terminalPositions: [[number, number, number], [number, number, number]]
  lonePairDirs: [[number, number, number], [number, number, number]]
  idealTerminalPositions: [[number, number, number], [number, number, number]]
} {
  const cy = 0.05
  const half = (angleDeg / 2) * DEG_TO_RAD
  const dx = bondLen * Math.sin(half)
  const dy = bondLen * Math.cos(half)

  // 保证孤对-成键角略大于理想四面体角 (109.47°)，孤对-孤对角更大
  const targetLpBondCos = -1 / 3
  const cosTilt = Math.min(0.92, Math.max(0.25, -targetLpBondCos / Math.cos(half)))
  const sinTilt = Math.sqrt(1 - cosTilt * cosTilt)

  const idealHalf = (Math.acos(-1 / 3) / 2)
  const idx = bondLen * Math.sin(idealHalf)
  const idy = bondLen * Math.cos(idealHalf)

  return {
    centerPos: [0, cy, 0],
    terminalPositions: [
      [-dx, cy - dy, 0],
      [dx, cy - dy, 0],
    ],
    lonePairDirs: [
      [0, cosTilt, sinTilt],
      [0, cosTilt, -sinTilt],
    ],
    idealTerminalPositions: [
      [-idx, cy - idy, 0],
      [idx, cy - idy, 0],
    ],
  }
}

/**
 * 计算空间填充/比例模型的最小球半径缩放系数，
 * 确保全部成键原子对的球体真实相切/交叠，绝不出现悬空分离。
 */
export function computeSpaceFillingScale(atoms: AtomNode[], bonds: BondEdge[]): number {
  const atomMap = new Map<string, AtomNode>()
  atoms.forEach((a) => atomMap.set(a.id, a))

  let requiredScale = 1.85
  for (const bond of bonds) {
    const a1 = atomMap.get(bond.fromAtomId)
    const a2 = atomMap.get(bond.toAtomId)
    if (!a1 || !a2) continue
    const dist = Math.hypot(
      a2.position[0] - a1.position[0],
      a2.position[1] - a1.position[1],
      a2.position[2] - a1.position[2],
    )
    const rSum = a1.radius + a2.radius
    if (rSum > 1e-6) {
      // 目标：缩放后球半径之和至少为键长的 1.22 倍，形成饱满交叠的比例模型
      const minScale = (dist * 1.22) / rSum
      if (minScale > requiredScale) {
        requiredScale = minScale
      }
    }
  }
  return Number(requiredScale.toFixed(3))
}
