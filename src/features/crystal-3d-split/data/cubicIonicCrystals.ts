import { ATOM_COLORS } from '@/theme'
import type { CrystalTypeData } from '../types'

const CUBIC_CELL = { a: 1, b: 1, c: 1, alpha: 90, beta: 90, gamma: 90 }

/** 5 大立方离子晶体晶胞数据 */
export const CUBIC_IONIC_CRYSTALS: Pick<
  Record<'nacl' | 'cscl' | 'caf2' | 'zns' | 'catio3', CrystalTypeData>,
  'nacl' | 'cscl' | 'caf2' | 'zns' | 'catio3'
> = {
  nacl: {
    id: 'nacl',
    name: 'NaCl 氯化钠',
    chemicalFormula: 'NaCl',
    crystalCategory: 'ionic',
    cellGeometryType: 'cubic',
    description:
      '面心立方点阵。Cl⁻ 位于顶点 (8×1/8) 与面心 (6×1/2)，共 4 个；Na⁺ 位于棱心 (12×1/4) 与体心 (1×1)，共 4 个。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 564,
    molarMass: 58.5,
    tangentFormulaLatex: '2(r(\\text{Na}^+) + r(\\text{Cl}^-)) = a',
    tangentDescription:
      'Na⁺ 与 Cl⁻ 沿晶胞棱边相切，2(r(Na⁺)+r(Cl⁻)) = a。由于 r(Na⁺)/r(Cl⁻) ≈ 102/181 ≈ 0.56，【信息题素材】大于八面体空隙临界半径比 0.414，半径较小的 Na⁺ 反而把 Cl⁻ 撑开，故面对角线上的 Cl⁻ 彼此不接触。',
    coordNumberDescription: 'Na⁺ 与 Cl⁻ 的异号离子配位数均为 6（正八面体包围）。',
    sameIonCoordDescription:
      '同种离子最近邻配位数为 12：与一个 Na⁺ 最近且等距的 Na⁺ 有 12 个（同层 4 个 + 上下层各 4 个），间距 d = √2 a / 2。',
    voidFillingDescription:
      'Cl⁻ 作面心立方最密堆积，Na⁺ 填满全部 4 个八面体空隙（填充率 100%）。',
    originShiftNote:
      'Na⁺ 与 Cl⁻ 构成两套互嵌的面心立方点阵，将晶胞原点平移 (1/2, 0, 0) 后，Na⁺ 位于顶点/面心而 Cl⁻ 位于棱心/体心，两者完全等价。',
    syllabusTierNote: '【教材主线】必考离子晶体模型（半径比 0.414 判据为【信息题素材】）',
    tangentRadii: { 'Cl⁻': 0.31, 'Na⁺': 0.19 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [1, 0, 0], label: '棱边相切 2(r₊+r₋)=a' },
      { startFrac: [0, 0, 0], endFrac: [0, 1, 0] },
    ],
    atoms: [
      // Cl⁻ 顶点 8个
      { id: 'cl-c0', element: 'Cl⁻', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22, label: 'Cl⁻ 顶点' },
      { id: 'cl-c1', element: 'Cl⁻', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c2', element: 'Cl⁻', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c3', element: 'Cl⁻', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c4', element: 'Cl⁻', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c5', element: 'Cl⁻', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c6', element: 'Cl⁻', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-c7', element: 'Cl⁻', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.22 },
      // Cl⁻ 面心 6个
      { id: 'cl-f0', element: 'Cl⁻', fracPos: [0.5, 0.5, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22, label: 'Cl⁻ 面心' },
      { id: 'cl-f1', element: 'Cl⁻', fracPos: [0.5, 0.5, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-f2', element: 'Cl⁻', fracPos: [0.5, 0, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-f3', element: 'Cl⁻', fracPos: [0.5, 1, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-f4', element: 'Cl⁻', fracPos: [0, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22 },
      { id: 'cl-f5', element: 'Cl⁻', fracPos: [1, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cl, radius: 0.22 },
      // Na⁺ 棱心 12个
      { id: 'na-e0', element: 'Na⁺', fracPos: [0.5, 0, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16, label: 'Na⁺ 棱心' },
      { id: 'na-e1', element: 'Na⁺', fracPos: [0.5, 1, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e2', element: 'Na⁺', fracPos: [0.5, 0, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e3', element: 'Na⁺', fracPos: [0.5, 1, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e4', element: 'Na⁺', fracPos: [0, 0.5, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e5', element: 'Na⁺', fracPos: [1, 0.5, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e6', element: 'Na⁺', fracPos: [0, 0.5, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e7', element: 'Na⁺', fracPos: [1, 0.5, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e8', element: 'Na⁺', fracPos: [0, 0, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e9', element: 'Na⁺', fracPos: [1, 0, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e10', element: 'Na⁺', fracPos: [0, 1, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      { id: 'na-e11', element: 'Na⁺', fracPos: [1, 1, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.Na, radius: 0.16 },
      // Na⁺ 体心 1个
      { id: 'na-b0', element: 'Na⁺', fracPos: [0.5, 0.5, 0.5], locationType: 'body', sharingRatio: 1, sharingLabel: '体心 (1)', color: ATOM_COLORS.Na, radius: 0.16, label: 'Na⁺ 体心' },
    ],
    bonds: [
      { fromIndex: 26, toIndex: 8 }, { fromIndex: 26, toIndex: 9 },
      { fromIndex: 26, toIndex: 10 }, { fromIndex: 26, toIndex: 11 },
      { fromIndex: 26, toIndex: 12 }, { fromIndex: 26, toIndex: 13 },
    ],
  },

  cscl: {
    id: 'cscl',
    name: 'CsCl 氯化铯',
    chemicalFormula: 'CsCl',
    crystalCategory: 'ionic',
    cellGeometryType: 'cubic',
    description:
      '简单立方点阵 (立方体心空隙填充)。Cl⁻ 位于 8 个顶点 (8×1/8 = 1)，Cs⁺ 位于立方体心 (1×1 = 1)，最简化学式为 CsCl。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 412,
    molarMass: 168.4,
    tangentFormulaLatex: 'r(\\text{Cs}^+) + r(\\text{Cl}^-) = \\frac{\\sqrt{3}}{2}a',
    tangentDescription: 'Cs⁺ 与 Cl⁻ 沿晶胞体对角线方向相切。',
    coordNumberDescription: 'Cs⁺ 与 Cl⁻ 的异号离子配位数均为 8（立方体顶点与体心相互包围）。',
    sameIonCoordDescription:
      '同种离子最近邻配位数为 6：与一个 Cs⁺（或 Cl⁻）最近且等距的同种离子位于上、下、左、右、前、后相邻晶胞中，共 6 个，间距 d = a。',
    originShiftNote:
      '将原点平移 (1/2, 1/2, 1/2) 后，Cs⁺ 位于 8 个顶点、Cl⁻ 位于体心，两种画法完全等价。',
    tangentRadii: { 'Cs⁺': 0.414, 'Cl⁻': 0.452 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [1, 1, 1], label: '体对角线相切 2(r₊+r₋)=√3 a' },
      { startFrac: [1, 0, 0], endFrac: [0, 1, 1] },
    ],
    atoms: [
      { id: 'cl-c0', element: 'Cl⁻', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c1', element: 'Cl⁻', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c2', element: 'Cl⁻', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c3', element: 'Cl⁻', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c4', element: 'Cl⁻', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c5', element: 'Cl⁻', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c6', element: 'Cl⁻', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cl-c7', element: 'Cl⁻', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cl, radius: 0.25 },
      { id: 'cs-b0', element: 'Cs⁺', fracPos: [0.5, 0.5, 0.5], locationType: 'body', sharingRatio: 1, sharingLabel: '体心 (1)', color: ATOM_COLORS.Cs, radius: 0.21, label: 'Cs⁺ 体心' },
    ],
    bonds: [
      { fromIndex: 8, toIndex: 0 }, { fromIndex: 8, toIndex: 1 },
      { fromIndex: 8, toIndex: 2 }, { fromIndex: 8, toIndex: 3 },
      { fromIndex: 8, toIndex: 4 }, { fromIndex: 8, toIndex: 5 },
      { fromIndex: 8, toIndex: 6 }, { fromIndex: 8, toIndex: 7 },
    ],
  },

  caf2: {
    id: 'caf2',
    name: 'CaF₂ 萤石',
    chemicalFormula: 'CaF₂',
    crystalCategory: 'ionic',
    cellGeometryType: 'cubic',
    description:
      'Ca²⁺ 呈面心立方堆积 (8×1/8 + 6×1/2 = 4)；F⁻ 占满 8 个小立方体体心 (8×1 = 8)，最简化学式为 CaF₂。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 546,
    molarMass: 78,
    tangentFormulaLatex: 'r(\\text{Ca}^{2+}) + r(\\text{F}^-) = \\frac{\\sqrt{3}}{4}a',
    tangentDescription:
      'Ca²⁺ 与 F⁻ 沿小立方体体对角线相切（r(Ca²⁺) < r(F⁻)）。',
    coordNumberDescription: 'Ca²⁺ 的配位数为 8，F⁻ 的配位数为 4（正四面体包围）。',
    sameIonCoordDescription:
      'Ca²⁺ 最近邻同类有 12 个（间距 √2 a / 2）；F⁻ 最近邻同类有 6 个（间距 a / 2）。',
    voidFillingDescription:
      'Ca²⁺ 构成面心立方点阵，F⁻ 填满全部 8 个四面体空隙（填充率 100%）。',
    tangentRadii: { 'Ca²⁺': 0.200, 'F⁻': 0.233 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [0.25, 0.25, 0.25], label: '四面体相切 r₊+r₋=√3/4 a' },
      { startFrac: [1, 1, 0], endFrac: [0.75, 0.75, 0.25] },
    ],
    atoms: [
      // Ca²⁺ 顶点 8（8 配位 r(Ca²⁺) ≈ 112 pm < 4 配位 r(F⁻) ≈ 131 pm）
      { id: 'ca-c0', element: 'Ca²⁺', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c1', element: 'Ca²⁺', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c2', element: 'Ca²⁺', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c3', element: 'Ca²⁺', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c4', element: 'Ca²⁺', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c5', element: 'Ca²⁺', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c6', element: 'Ca²⁺', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-c7', element: 'Ca²⁺', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ca, radius: 0.17 },
      // Ca²⁺ 面心 6
      { id: 'ca-f0', element: 'Ca²⁺', fracPos: [0.5, 0.5, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-f1', element: 'Ca²⁺', fracPos: [0.5, 0.5, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-f2', element: 'Ca²⁺', fracPos: [0.5, 0, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-f3', element: 'Ca²⁺', fracPos: [0.5, 1, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-f4', element: 'Ca²⁺', fracPos: [0, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      { id: 'ca-f5', element: 'Ca²⁺', fracPos: [1, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Ca, radius: 0.17 },
      // F⁻ 内部 8
      { id: 'f-in0', element: 'F⁻', fracPos: [0.25, 0.25, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in1', element: 'F⁻', fracPos: [0.75, 0.25, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in2', element: 'F⁻', fracPos: [0.25, 0.75, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in3', element: 'F⁻', fracPos: [0.75, 0.75, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in4', element: 'F⁻', fracPos: [0.25, 0.25, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in5', element: 'F⁻', fracPos: [0.75, 0.25, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in6', element: 'F⁻', fracPos: [0.25, 0.75, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
      { id: 'f-in7', element: 'F⁻', fracPos: [0.75, 0.75, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.F, radius: 0.20 },
    ],
    bonds: [
      { fromIndex: 14, toIndex: 0 }, { fromIndex: 14, toIndex: 8 }, { fromIndex: 14, toIndex: 10 }, { fromIndex: 14, toIndex: 12 },
      { fromIndex: 15, toIndex: 1 }, { fromIndex: 15, toIndex: 8 }, { fromIndex: 15, toIndex: 10 }, { fromIndex: 15, toIndex: 13 },
      { fromIndex: 16, toIndex: 2 }, { fromIndex: 16, toIndex: 8 }, { fromIndex: 16, toIndex: 11 }, { fromIndex: 16, toIndex: 12 },
      { fromIndex: 17, toIndex: 3 }, { fromIndex: 17, toIndex: 8 }, { fromIndex: 17, toIndex: 11 }, { fromIndex: 17, toIndex: 13 },
      { fromIndex: 18, toIndex: 4 }, { fromIndex: 18, toIndex: 9 }, { fromIndex: 18, toIndex: 10 }, { fromIndex: 18, toIndex: 12 },
      { fromIndex: 19, toIndex: 5 }, { fromIndex: 19, toIndex: 9 }, { fromIndex: 19, toIndex: 10 }, { fromIndex: 19, toIndex: 13 },
      { fromIndex: 20, toIndex: 6 }, { fromIndex: 20, toIndex: 9 }, { fromIndex: 20, toIndex: 11 }, { fromIndex: 20, toIndex: 12 },
      { fromIndex: 21, toIndex: 7 }, { fromIndex: 21, toIndex: 9 }, { fromIndex: 21, toIndex: 11 }, { fromIndex: 21, toIndex: 13 },
    ],
  },

  zns: {
    id: 'zns',
    name: 'ZnS 闪锌矿',
    chemicalFormula: 'ZnS',
    crystalCategory: 'ionic',
    cellGeometryType: 'cubic',
    description:
      'S²⁻ 呈面心立方堆积 (8×1/8 + 6×1/2 = 4)；Zn²⁺ 填入 4 个交替四面体空隙 (4×1 = 4，填充率 50%)，最简化学式为 ZnS。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 541,
    molarMass: 97.5,
    tangentFormulaLatex: 'r(\\text{Zn}^{2+}) + r(\\text{S}^{2-}) = \\frac{\\sqrt{3}}{4}a',
    tangentDescription: 'Zn²⁺ 与 S²⁻ 沿小立方体体对角线相切，四面体间距 d = √3/4 a。',
    coordNumberDescription: 'Zn²⁺ 与 S²⁻ 的异号离子配位数均为 4（正四面体配位）。',
    sameIonCoordDescription:
      '同种离子最近邻配位数为 12：与一个 Zn²⁺（或 S²⁻）最近且等距的同种离子有 12 个，间距 d = √2 a / 2。',
    voidFillingDescription:
      'S²⁻ 构成面心立方点阵（8 个四面体空隙），Zn²⁺ 交错填入其中 4 个（填充率 50%）。',
    tangentRadii: { 'S²⁻': 0.25, 'Zn²⁺': 0.183 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [0.25, 0.25, 0.25], label: '四面体相切 r₊+r₋=√3/4 a' },
      { startFrac: [1, 1, 0], endFrac: [0.75, 0.75, 0.25] },
    ],
    atoms: [
      { id: 's-c0', element: 'S²⁻', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22, label: 'S²⁻ 顶点' },
      { id: 's-c1', element: 'S²⁻', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c2', element: 'S²⁻', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c3', element: 'S²⁻', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c4', element: 'S²⁻', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c5', element: 'S²⁻', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c6', element: 'S²⁻', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-c7', element: 'S²⁻', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-f0', element: 'S²⁻', fracPos: [0.5, 0.5, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22, label: 'S²⁻ 面心' },
      { id: 's-f1', element: 'S²⁻', fracPos: [0.5, 0.5, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-f2', element: 'S²⁻', fracPos: [0.5, 0, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-f3', element: 'S²⁻', fracPos: [0.5, 1, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-f4', element: 'S²⁻', fracPos: [0, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 's-f5', element: 'S²⁻', fracPos: [1, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.S, radius: 0.22 },
      { id: 'zn-in0', element: 'Zn²⁺', fracPos: [0.25, 0.25, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '四面体空隙 (1)', color: ATOM_COLORS.Zn, radius: 0.18, label: 'Zn²⁺ 内部' },
      { id: 'zn-in1', element: 'Zn²⁺', fracPos: [0.75, 0.75, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '四面体空隙 (1)', color: ATOM_COLORS.Zn, radius: 0.18 },
      { id: 'zn-in2', element: 'Zn²⁺', fracPos: [0.75, 0.25, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '四面体空隙 (1)', color: ATOM_COLORS.Zn, radius: 0.18 },
      { id: 'zn-in3', element: 'Zn²⁺', fracPos: [0.25, 0.75, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '四面体空隙 (1)', color: ATOM_COLORS.Zn, radius: 0.18 },
    ],
    bonds: [
      { fromIndex: 14, toIndex: 0 }, { fromIndex: 14, toIndex: 8 }, { fromIndex: 14, toIndex: 10 }, { fromIndex: 14, toIndex: 12 },
      { fromIndex: 15, toIndex: 3 }, { fromIndex: 15, toIndex: 8 }, { fromIndex: 15, toIndex: 11 }, { fromIndex: 15, toIndex: 13 },
      { fromIndex: 16, toIndex: 5 }, { fromIndex: 16, toIndex: 9 }, { fromIndex: 16, toIndex: 10 }, { fromIndex: 16, toIndex: 13 },
      { fromIndex: 17, toIndex: 6 }, { fromIndex: 17, toIndex: 9 }, { fromIndex: 17, toIndex: 11 }, { fromIndex: 17, toIndex: 12 },
    ],
  },

  catio3: {
    id: 'catio3',
    name: 'CaTiO₃ 钙钛矿',
    chemicalFormula: 'CaTiO₃',
    crystalCategory: 'ionic',
    cellGeometryType: 'cubic',
    description:
      '立方钙钛矿 (ABX₃)：Ca²⁺ 位于体心 (1×1 = 1)，Ti⁴⁺ 位于顶点 (8×1/8 = 1)，O²⁻ 位于 12 条棱心 (12×1/4 = 3)。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 384,
    molarMass: 136,
    tangentFormulaLatex: 'r(\\text{Ti}^{4+}) + r(\\text{O}^{2-}) = \\frac{a}{2}',
    tangentDescription:
      'Ti⁴⁺ 与 O²⁻ 沿晶胞棱边相切（r(Ti⁴⁺)+r(O²⁻) = a/2）；Ca²⁺ 与棱心 O²⁻ 间距为 √2 a / 2，且 r(O²⁻) > r(Ca²⁺) > r(Ti⁴⁺)。',
    coordNumberDescription:
      'Ca²⁺ 配位数为 12（周围 12 条棱心 O²⁻，间距 √2a/2）；Ti⁴⁺ 配位数为 6（周围 6 个棱心 O²⁻，间距 a/2）；每个 O²⁻ 最近邻为 2 个 Ti⁴⁺（间距 a/2），次近邻为 4 个 Ca²⁺（间距 √2a/2），二者不等距。',
    sameIonCoordDescription:
      'Ti⁴⁺（或 Ca²⁺）与同种离子最近邻均有 6 个（间距 a）；O²⁻ 与最近邻 O²⁻ 有 8 个（间距 √2 a / 2）。',
    originShiftNote:
      '高考常将 Ca²⁺ 置于顶点、Ti⁴⁺ 置于体心、O²⁻ 置于面心，该画法与本晶胞原点平移 (1/2, 1/2, 1/2) 完全等价，均摊化学式与密度不变。',
    tangentRadii: { 'Ca²⁺': 0.352, 'Ti⁴⁺': 0.145, 'O²⁻': 0.355 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [0.5, 0, 0], label: '棱边相切 r(Ti)+r(O)=a/2' },
      { startFrac: [0, 0, 0], endFrac: [0, 0.5, 0] },
      { startFrac: [0.5, 0.5, 0.5], endFrac: [0.5, 0, 0], label: '体心-棱心 Ca-O 相切 d = √2a/2' },
    ],
    atoms: [
      // Ca²⁺ 体心 1 (12 配位 r(Ca²⁺) ≈ 134 pm < r(O²⁻) ≈ 140 pm)
      { id: 'perov-ca0', element: 'Ca²⁺', fracPos: [0.5, 0.5, 0.5], locationType: 'body', sharingRatio: 1, sharingLabel: '体心 (1)', color: ATOM_COLORS.Ca, radius: 0.19, label: 'Ca²⁺ 体心' },
      // Ti⁴⁺ 顶点 8
      { id: 'perov-ti0', element: 'Ti⁴⁺', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti1', element: 'Ti⁴⁺', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti2', element: 'Ti⁴⁺', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti3', element: 'Ti⁴⁺', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti4', element: 'Ti⁴⁺', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti5', element: 'Ti⁴⁺', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti6', element: 'Ti⁴⁺', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      { id: 'perov-ti7', element: 'Ti⁴⁺', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Ti, radius: 0.14 },
      // O²⁻ 棱心 12
      { id: 'perov-o0', element: 'O²⁻', fracPos: [0.5, 0, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20, label: 'O²⁻ 棱心' },
      { id: 'perov-o1', element: 'O²⁻', fracPos: [0.5, 1, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o2', element: 'O²⁻', fracPos: [0.5, 0, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o3', element: 'O²⁻', fracPos: [0.5, 1, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o4', element: 'O²⁻', fracPos: [0, 0.5, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o5', element: 'O²⁻', fracPos: [1, 0.5, 0], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o6', element: 'O²⁻', fracPos: [0, 0.5, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o7', element: 'O²⁻', fracPos: [1, 0.5, 1], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o8', element: 'O²⁻', fracPos: [0, 0, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o9', element: 'O²⁻', fracPos: [1, 0, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o10', element: 'O²⁻', fracPos: [0, 1, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
      { id: 'perov-o11', element: 'O²⁻', fracPos: [1, 1, 0.5], locationType: 'edge', sharingRatio: 1 / 4, sharingLabel: '棱心 (1/4)', color: ATOM_COLORS.O, radius: 0.20 },
    ],
    bonds: [
      { fromIndex: 9, toIndex: 1 }, { fromIndex: 9, toIndex: 2 },
      { fromIndex: 10, toIndex: 3 }, { fromIndex: 10, toIndex: 4 },
      { fromIndex: 11, toIndex: 5 }, { fromIndex: 11, toIndex: 6 },
      { fromIndex: 12, toIndex: 7 }, { fromIndex: 12, toIndex: 8 },
      { fromIndex: 13, toIndex: 1 }, { fromIndex: 13, toIndex: 3 },
      { fromIndex: 14, toIndex: 2 }, { fromIndex: 14, toIndex: 4 },
      { fromIndex: 15, toIndex: 5 }, { fromIndex: 15, toIndex: 7 },
      { fromIndex: 16, toIndex: 6 }, { fromIndex: 16, toIndex: 8 },
      { fromIndex: 17, toIndex: 1 }, { fromIndex: 17, toIndex: 5 },
      { fromIndex: 18, toIndex: 2 }, { fromIndex: 18, toIndex: 6 },
      { fromIndex: 19, toIndex: 3 }, { fromIndex: 19, toIndex: 7 },
      { fromIndex: 20, toIndex: 4 }, { fromIndex: 20, toIndex: 8 },
    ],
  },
}
