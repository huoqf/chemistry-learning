import { ATOM_COLORS } from '@/theme'
import type { CrystalTypeData } from '../types'

const HEX_CELL = { a: 1, b: 1, c: 1.633, alpha: 90, beta: 90, gamma: 120 }
const TETRAGONAL_TIO2_CELL = { a: 1, b: 1, c: 296 / 459, alpha: 90, beta: 90, gamma: 90 }

/** 四方晶系与六方晶系（平行六面体 / 正六棱柱）晶胞数据 */
export const NON_CUBIC_CRYSTALS: Pick<
  Record<'tio2-tetragonal' | 'hcp-mg' | 'hex-prism-mg', CrystalTypeData>,
  'tio2-tetragonal' | 'hcp-mg' | 'hex-prism-mg'
> = {
  'tio2-tetragonal': {
    id: 'tio2-tetragonal',
    name: 'TiO₂ 金红石 (四方)',
    chemicalFormula: 'TiO₂',
    crystalCategory: 'ionic',
    cellGeometryType: 'tetragonal',
    description:
      '四方晶系 (a = b ≠ c)。Ti⁴⁺ 位于 8 个顶点 (8×1/8 = 1) 与体心 (1×1 = 1)，共 2 个；O²⁻ 位于上下底面上 4 个点 (4×1/2 = 2) 与晶胞内部 2 个点 (2×1 = 2)，共 4 个，化学式为 TiO₂。',
    cellParams: TETRAGONAL_TIO2_CELL,
    defaultEdgeLengthPm: 459,
    defaultHeightPm: 296,
    molarMass: 80,
    tangentFormulaLatex: '\\begin{aligned} V &= a^2 c \\\\ d(\\text{Ti—O}) &\\approx 0.3\\sqrt{2}\\,a \\end{aligned}',
    tangentDescription:
      '底面为边长 a 的正方形，高为 c (c < a)，晶胞体积 V = a²c。体内 O²⁻ 与体心 Ti⁴⁺ 在 z = 1/2 水平面相切，水平键长 d = 0.3√2 a ≈ 195 pm。',
    coordNumberDescription:
      'Ti⁴⁺ 配位数为 6（周围 6 个 O²⁻ 构成畸变八面体）；O²⁻ 配位数为 3（平面三角形）。',
    sameIonCoordDescription:
      '与一个 Ti⁴⁺ 最近邻的 Ti⁴⁺ 为沿 c 轴上下相邻的 2 个（间距 c = 296 pm）。',
    tangentRadii: { 'Ti⁴⁺': 0.132, 'O²⁻': 0.296 },
    tangentLines: [
      { startFrac: [0.5, 0.5, 0.5], endFrac: [0.2, 0.8, 0.5], label: 'Ti-O 水平配位键 d ≈ 0.3√2 a' },
      { startFrac: [0.5, 0.5, 0.5], endFrac: [0.3, 0.3, 0] },
    ],
    atoms: [
      // Ti⁴⁺ 顶点 8 + 体心 1 (indices 0..8)
      { id: 'tio2-ti-c0', element: 'Ti⁴⁺', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c1', element: 'Ti⁴⁺', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c2', element: 'Ti⁴⁺', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c3', element: 'Ti⁴⁺', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c4', element: 'Ti⁴⁺', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c5', element: 'Ti⁴⁺', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c6', element: 'Ti⁴⁺', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-c7', element: 'Ti⁴⁺', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'tio2-ti-b0', element: 'Ti⁴⁺', fracPos: [0.5, 0.5, 0.5], locationType: 'body', sharingRatio: 1, sharingLabel: '体心 (1)', color: ATOM_COLORS.Ti, radius: 0.14, label: 'Ti⁴⁺ 体心' },
      // O²⁻ 上下底面上 4 个 (indices 9..12) + 内部 2 个 (indices 13..14)
      { id: 'tio2-o-f0', element: 'O²⁻', fracPos: [0.3, 0.3, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面上 (1/2)', color: ATOM_COLORS.O, radius: 0.18, label: 'O²⁻ 面上' },
      { id: 'tio2-o-f1', element: 'O²⁻', fracPos: [0.7, 0.7, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面上 (1/2)', color: ATOM_COLORS.O, radius: 0.18 },
      { id: 'tio2-o-f2', element: 'O²⁻', fracPos: [0.3, 0.3, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面上 (1/2)', color: ATOM_COLORS.O, radius: 0.18 },
      { id: 'tio2-o-f3', element: 'O²⁻', fracPos: [0.7, 0.7, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面上 (1/2)', color: ATOM_COLORS.O, radius: 0.18 },
      { id: 'tio2-o-in0', element: 'O²⁻', fracPos: [0.2, 0.8, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.O, radius: 0.18, label: 'O²⁻ 内部' },
      { id: 'tio2-o-in1', element: 'O²⁻', fracPos: [0.8, 0.2, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.O, radius: 0.18 },
    ],
    bonds: [
      { fromIndex: 8, toIndex: 9 },
      { fromIndex: 8, toIndex: 10 },
      { fromIndex: 8, toIndex: 11 },
      { fromIndex: 8, toIndex: 12 },
      { fromIndex: 8, toIndex: 13 },
      { fromIndex: 8, toIndex: 14 },
    ],
  },

  'hcp-mg': {
    id: 'hcp-mg',
    name: 'Mg 六方平行六面体',
    chemicalFormula: 'Mg',
    crystalCategory: 'metallic',
    cellGeometryType: 'hexagonal-parallelepiped',
    description:
      '六方平行六面体晶胞。Mg 原子位于 8 个顶角 (4个60°顶角×1/12 + 4个120°顶角×1/6 = 1) 与 1 个内部 (1×1 = 1)，单个晶胞净含 2 个 Mg 原子。',
    cellParams: HEX_CELL,
    defaultEdgeLengthPm: 321,
    defaultHeightPm: 521,
    molarMass: 24.3,
    tangentFormulaLatex: '\\begin{aligned} a &= 2r \\\\ c &= \\sqrt{\\tfrac{8}{3}}\\,a \\approx 1.633a \\end{aligned}',
    tangentDescription:
      '底面边长 a = 2r，六方晶胞高 c 与底面边长 a 满足 c/a = √(8/3) ≈ 1.633，底面积 S = (√3/2)a²。',
    coordNumberDescription: '配位数为 12（同层 6 个，上下层各 3 个）。空间利用率为 74.05%。',
    sameIonCoordDescription: '同层最近邻 6 个，上下层各 3 个，间距均为 2r = a。',
    originShiftNote:
      '本模型为严格晶体学六方晶胞（Z = 2），体积恰好是正六棱柱惯用画法（Z = 6）的 1/3，二者算出的理论密度完全一致。',
    tangentRadii: { 'Mg': 0.5 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [1, 0, 0], label: '底面边相切 2r=a' },
      { startFrac: [0, 0, 0], endFrac: [0, 1, 0] },
      { startFrac: [1 / 3, 2 / 3, 0.5], endFrac: [0, 1, 1], label: '层间相切球距 2r=a' },
    ],
    atoms: [
      { id: 'mg-c0', element: 'Mg', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '120° 顶角 (1/6)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c1', element: 'Mg', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 12, sharingLabel: '60° 顶角 (1/12)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c2', element: 'Mg', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 12, sharingLabel: '60° 顶角 (1/12)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c3', element: 'Mg', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '120° 顶角 (1/6)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c4', element: 'Mg', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '120° 顶角 (1/6)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c5', element: 'Mg', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 12, sharingLabel: '60° 顶角 (1/12)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c6', element: 'Mg', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 12, sharingLabel: '60° 顶角 (1/12)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-c7', element: 'Mg', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '120° 顶角 (1/6)', color: ATOM_COLORS.Mg, radius: 0.22 },
      { id: 'mg-in0', element: 'Mg', fracPos: [1 / 3, 2 / 3, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.Mg, radius: 0.22, label: 'Mg 内部' },
    ],
    bonds: [
      { fromIndex: 8, toIndex: 0 }, { fromIndex: 8, toIndex: 2 }, { fromIndex: 8, toIndex: 3 },
      { fromIndex: 8, toIndex: 4 }, { fromIndex: 8, toIndex: 6 }, { fromIndex: 8, toIndex: 7 },
    ],
  },

  'hex-prism-mg': {
    id: 'hex-prism-mg',
    name: 'Mg 正六棱柱 (惯用)',
    chemicalFormula: 'Mg',
    crystalCategory: 'metallic',
    cellGeometryType: 'hexagonal-prism',
    description:
      '由 3 个六方平行六面体拼成的正六棱柱惯用结构单元（非最小晶胞）。12 个顶点 (12×1/6 = 2) + 2 个底面心 (2×1/2 = 1) + 3 个内部原子 (3×1 = 3)，总净原子数 Z = 6。',
    cellParams: HEX_CELL,
    defaultEdgeLengthPm: 321,
    defaultHeightPm: 521,
    molarMass: 24.3,
    tangentFormulaLatex: '\\begin{aligned} a &= 2r \\\\ V &= \\frac{3\\sqrt{3}}{2}a^2 c \\end{aligned}',
    tangentDescription:
      '正六边形底面由 6 个边长为 a 的正三角形组成，底面积 S = (3√3/2)a²；正六棱柱均摊规则：顶点 1/6、侧棱 1/3、底棱 1/4、面心 1/2、内部 1。',
    coordNumberDescription: '配位数为 12（同层 6 个，上下层各 3 个）。空间利用率为 74.05%。',
    sameIonCoordDescription: '内部 3 个 B 层原子构成边长为 a 的正三角形，与上下 A 层各 3 个原子紧密相切。',
    originShiftNote:
      '正六棱柱体积 V = 3 × V(平行六面体)，净原子数 Z = 6 = 3 × 2，化简后密度公式与六方平行六面体完全等价。',
    tangentRadii: { 'Mg': 0.5 },
    tangentLines: [
      { startFrac: [1, 0, 0], endFrac: [1, 1, 0], label: '底面边相切 2r=a' },
      { startFrac: [0, 0, 0], endFrac: [1, 0, 0] },
      { startFrac: [2 / 3, 1 / 3, 0.5], endFrac: [1, 0, 1], label: '层间相切球距 2r=a' },
    ],
    atoms: [
      // 底面 6 顶点 (indices 0..5)
      { id: 'hp-b0', element: 'Mg', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-b1', element: 'Mg', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-b2', element: 'Mg', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-b3', element: 'Mg', fracPos: [-1, 0, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-b4', element: 'Mg', fracPos: [-1, -1, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-b5', element: 'Mg', fracPos: [0, -1, 0], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      // 顶面 6 顶点 (indices 6..11)
      { id: 'hp-t0', element: 'Mg', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-t1', element: 'Mg', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-t2', element: 'Mg', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-t3', element: 'Mg', fracPos: [-1, 0, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-t4', element: 'Mg', fracPos: [-1, -1, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-t5', element: 'Mg', fracPos: [0, -1, 1], locationType: 'corner', sharingRatio: 1 / 6, sharingLabel: '六棱柱顶点 (1/6)', color: ATOM_COLORS.Mg, radius: 0.20 },
      // 上下底面心 (indices 12..13)
      { id: 'hp-fc0', element: 'Mg', fracPos: [0, 0, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '底面心 (1/2)', color: ATOM_COLORS.Mg, radius: 0.20, label: '底面心' },
      { id: 'hp-fc1', element: 'Mg', fracPos: [0, 0, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '底面心 (1/2)', color: ATOM_COLORS.Mg, radius: 0.20 },
      // 内部 3 个 B 层原子 (indices 14..16)
      { id: 'hp-in0', element: 'Mg', fracPos: [2 / 3, 1 / 3, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.Mg, radius: 0.20, label: 'B 层内部' },
      { id: 'hp-in1', element: 'Mg', fracPos: [-1 / 3, 1 / 3, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.Mg, radius: 0.20 },
      { id: 'hp-in2', element: 'Mg', fracPos: [-1 / 3, -2 / 3, 0.5], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部 (1)', color: ATOM_COLORS.Mg, radius: 0.20 },
    ],
    bonds: [
      // 内部 3 个原子相互连接成正三角形
      { fromIndex: 14, toIndex: 15 }, { fromIndex: 15, toIndex: 16 }, { fromIndex: 16, toIndex: 14 },
      // 内部 0 (14) 连底面 (0,1,12) 与顶面 (6,7,13)
      { fromIndex: 14, toIndex: 0 }, { fromIndex: 14, toIndex: 1 }, { fromIndex: 14, toIndex: 12 },
      { fromIndex: 14, toIndex: 6 }, { fromIndex: 14, toIndex: 7 }, { fromIndex: 14, toIndex: 13 },
      // 内部 1 (15) 连底面 (2,3,12) 与顶面 (8,9,13)
      { fromIndex: 15, toIndex: 2 }, { fromIndex: 15, toIndex: 3 }, { fromIndex: 15, toIndex: 12 },
      { fromIndex: 15, toIndex: 8 }, { fromIndex: 15, toIndex: 9 }, { fromIndex: 15, toIndex: 13 },
      // 内部 2 (16) 连底面 (4,5,12) 与顶面 (10,11,13)
      { fromIndex: 16, toIndex: 4 }, { fromIndex: 16, toIndex: 5 }, { fromIndex: 16, toIndex: 12 },
      { fromIndex: 16, toIndex: 10 }, { fromIndex: 16, toIndex: 11 }, { fromIndex: 16, toIndex: 13 },
    ],
  },
}
