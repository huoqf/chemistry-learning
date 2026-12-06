import * as THREE from 'three'
import { fracToCartesian, fracToWorld } from '@/components/Chemistry3D'
import type { CrystalTypeData, LengthUnit } from '../types'

/**
 * 绕 X 轴旋转 -90°：使晶轴 c (原 Z) 严格竖直朝向世界 +Y，ab 底面水平铺在 XZ 平面。
 */
export function toUprightWorld(pos: readonly [number, number, number]): [number, number, number] {
  return [pos[0], pos[2], -pos[1]]
}

/**
 * 分数坐标 → 竖直居中世界坐标（支持平行六面体与正六棱柱两种晶胞原型）
 */
export function fracToSceneWorld(
  frac: readonly [number, number, number],
  crystalData: Pick<CrystalTypeData, 'cellGeometryType' | 'cellParams'>,
): [number, number, number] {
  if (crystalData.cellGeometryType === 'hexagonal-prism') {
    const cart = fracToCartesian(frac, crystalData.cellParams)
    const center = fracToCartesian([0, 0, 0.5], crystalData.cellParams)
    return toUprightWorld([
      cart[0] - center[0],
      cart[1] - center[1],
      cart[2] - center[2],
    ])
  }
  return toUprightWorld(fracToWorld(frac, crystalData.cellParams))
}

const HEX_PRISM_BOTTOM_FRACS: ReadonlyArray<readonly [number, number, number]> = [
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [-1, 0, 0],
  [-1, -1, 0],
  [0, -1, 0],
]

const PARALLELEPIPED_CORNERS: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
]

const PARALLELEPIPED_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]

/**
 * 构建晶胞线框的所有世界坐标棱边线段
 */
export function buildCellWireframeSegments(
  crystalData: Pick<CrystalTypeData, 'cellGeometryType' | 'cellParams'>,
): Array<[[number, number, number], [number, number, number]]> {
  if (crystalData.cellGeometryType === 'hexagonal-prism') {
    const bottom = HEX_PRISM_BOTTOM_FRACS.map((f) => fracToSceneWorld(f, crystalData))
    const top = HEX_PRISM_BOTTOM_FRACS.map(([x, y]) =>
      fracToSceneWorld([x, y, 1], crystalData),
    )
    const segments: Array<[[number, number, number], [number, number, number]]> = []
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6
      segments.push([bottom[i], bottom[next]])
      segments.push([top[i], top[next]])
      segments.push([bottom[i], top[i]])
    }
    return segments
  }

  const corners = PARALLELEPIPED_CORNERS.map((f) => fracToSceneWorld(f, crystalData))
  return PARALLELEPIPED_EDGES.map(([a, b]) => [corners[a], corners[b]])
}

/**
 * 由三点构造一个指向原点 (0,0,0) 内部、并按 outwardMargin 向外平移的 Three.js 剖切面
 */
function createInwardPlane(
  p1: readonly [number, number, number],
  p2: readonly [number, number, number],
  p3: readonly [number, number, number],
  outwardMargin: number,
): THREE.Plane {
  const v1 = new THREE.Vector3(...p1)
  const v2 = new THREE.Vector3(...p2)
  const v3 = new THREE.Vector3(...p3)
  const plane = new THREE.Plane().setFromCoplanarPoints(v1, v2, v3)
  // 确保法向量指向晶胞内部（即原点在正半空间 distanceToPoint(origin) > 0）
  if (plane.distanceToPoint(new THREE.Vector3(0, 0, 0)) < 0) {
    plane.negate()
  }
  plane.constant += outwardMargin
  return plane
}

/**
 * 构建晶胞边界立体剖切平面组（世界空间，正半空间保留在晶胞内部）
 *
 * - 立方 / 四方 / 六方平行六面体：6 个面
 * - 正六棱柱：8 个面（上底 + 下底 + 6 侧面）
 */
export function buildCellClippingPlanes(
  crystalData: Pick<CrystalTypeData, 'cellGeometryType' | 'cellParams'>,
  outwardMargin = 0,
): THREE.Plane[] {
  if (crystalData.cellGeometryType === 'hexagonal-prism') {
    const bottom = HEX_PRISM_BOTTOM_FRACS.map((f) => fracToSceneWorld(f, crystalData))
    const top = HEX_PRISM_BOTTOM_FRACS.map(([x, y]) =>
      fracToSceneWorld([x, y, 1], crystalData),
    )
    const planes: THREE.Plane[] = [
      createInwardPlane(bottom[0], bottom[1], bottom[2], outwardMargin),
      createInwardPlane(top[0], top[1], top[2], outwardMargin),
    ]
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6
      planes.push(createInwardPlane(bottom[i], bottom[next], top[next], outwardMargin))
    }
    return planes
  }

  const c = PARALLELEPIPED_CORNERS.map((f) => fracToSceneWorld(f, crystalData))
  return [
    createInwardPlane(c[0], c[1], c[2], outwardMargin), // z=0 底面
    createInwardPlane(c[4], c[5], c[6], outwardMargin), // z=1 顶面
    createInwardPlane(c[0], c[1], c[5], outwardMargin), // y=0 前面
    createInwardPlane(c[3], c[2], c[6], outwardMargin), // y=1 后面
    createInwardPlane(c[0], c[3], c[7], outwardMargin), // x=0 左面
    createInwardPlane(c[1], c[2], c[6], outwardMargin), // x=1 右面
  ]
}

export interface DistanceResult {
  distancePm: number
  displayValue: string
  symbolicFormula?: string
  formulaLatex: string
}

function fmtNum(n: number, digits = 2): string {
  return Number(n.toFixed(digits)).toString()
}

/**
 * 计算同一晶胞内任意两分数坐标点之间的真实空间距离与高考符号表达式
 */
export function computeRealDistance(
  fracA: readonly [number, number, number],
  fracB: readonly [number, number, number],
  crystalData: Pick<
    CrystalTypeData,
    'cellGeometryType' | 'cellParams' | 'defaultEdgeLengthPm' | 'defaultHeightPm'
  >,
  unit: LengthUnit = 'pm',
): DistanceResult {
  const aPm = crystalData.defaultEdgeLengthPm
  const cPm = crystalData.defaultHeightPm ?? aPm
  const gammaRad = (crystalData.cellParams.gamma * Math.PI) / 180

  const dx = fracB[0] - fracA[0]
  const dy = fracB[1] - fracA[1]
  const dz = fracB[2] - fracA[2]

  const dxy2 = aPm * aPm * (dx * dx + dy * dy + 2 * dx * dy * Math.cos(gammaRad))
  const dz2 = cPm * cPm * dz * dz
  const distancePm = Math.sqrt(Math.max(0, dxy2 + dz2))

  const displayValue =
    unit === 'pm'
      ? `${fmtNum(distancePm, 1)} pm`
      : `${fmtNum(distancePm / 1000, 4)} nm`

  let symbolicFormula: string | undefined
  let formulaLatex: string

  if (crystalData.cellGeometryType === 'cubic') {
    const ratio = distancePm / aPm
    const presets: Array<{ val: number; latex: string }> = [
      { val: 0.5, latex: '\\frac{a}{2}' },
      { val: Math.SQRT1_2, latex: '\\frac{\\sqrt{2}}{2}a' },
      { val: Math.sqrt(3) / 4, latex: '\\frac{\\sqrt{3}}{4}a' },
      { val: Math.sqrt(3) / 2, latex: '\\frac{\\sqrt{3}}{2}a' },
      { val: 1, latex: 'a' },
      { val: Math.SQRT2, latex: '\\sqrt{2}a' },
      { val: Math.sqrt(3), latex: '\\sqrt{3}a' },
    ]
    const matched = presets.find((p) => Math.abs(ratio - p.val) < 0.005)
    if (matched) {
      symbolicFormula = matched.latex
      formulaLatex = `d = ${matched.latex}`
    } else {
      formulaLatex = `d = a\\sqrt{(${fmtNum(dx, 2)})^2+(${fmtNum(dy, 2)})^2+(${fmtNum(dz, 2)})^2} \\approx ${fmtNum(ratio, 3)}a`
    }
  } else if (crystalData.cellGeometryType === 'tetragonal') {
    if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4 && Math.abs(Math.abs(dz) - 1) < 1e-4) {
      symbolicFormula = 'c'
      formulaLatex = 'd = c'
    } else if (Math.abs(dz) < 1e-4 && Math.abs(dx * dx + dy * dy - 1) < 1e-4) {
      symbolicFormula = 'a'
      formulaLatex = 'd = a'
    } else {
      formulaLatex = `d = \\sqrt{a^2[(${fmtNum(dx, 2)})^2+(${fmtNum(dy, 2)})^2] + c^2(${fmtNum(dz, 2)})^2}`
    }
  } else {
    const ratio = distancePm / aPm
    if (Math.abs(ratio - 1) < 0.01) {
      symbolicFormula = 'a'
      formulaLatex = 'd = a'
    } else if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4 && Math.abs(Math.abs(dz) - 1) < 1e-4) {
      symbolicFormula = 'c'
      formulaLatex = 'd = c'
    } else {
      formulaLatex = `d = \\sqrt{a^2(\\Delta x^2+\\Delta y^2-\\Delta x\\Delta y)+c^2\\Delta z^2}`
    }
  }

  return {
    distancePm,
    displayValue,
    symbolicFormula,
    formulaLatex,
  }
}
