import { ATOM_COLORS } from '@/theme'
import type { AtomSpec, BondSpec, CrystalTypeData } from '../types'

const CUBIC_CELL = { a: 1, b: 1, c: 1, alpha: 90, beta: 90, gamma: 90 }

function createCO2Crystal(): CrystalTypeData {
  const atoms: AtomSpec[] = []
  const bonds: BondSpec[] = []

  const cornerFracs: Array<[number, number, number]> = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
    [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
  ]

  cornerFracs.forEach((pos, i) => {
    const cIndex = atoms.length
    atoms.push({
      id: `co2-c-corner-${i}`,
      element: 'CO₂',
      fracPos: pos,
      locationType: 'corner',
      sharingRatio: 1 / 8,
      sharingLabel: '顶点分子 (1/8)',
      color: ATOM_COLORS.C,
      radius: 0.13,
      label: i === 0 ? 'CO₂ 顶点' : undefined,
    })

    const d = 0.08
    const o1Index = atoms.length
    atoms.push({
      id: `co2-o1-corner-${i}`,
      element: 'O',
      parentElement: 'CO₂',
      excludeFromCount: true,
      fracPos: [pos[0] + d, pos[1] + d, pos[2] + d],
      locationType: 'corner',
      sharingRatio: 1 / 8,
      sharingLabel: '顶点 CO₂ 分子 (1/8)',
      color: ATOM_COLORS.O,
      radius: 0.11,
    })

    const o2Index = atoms.length
    atoms.push({
      id: `co2-o2-corner-${i}`,
      element: 'O',
      parentElement: 'CO₂',
      excludeFromCount: true,
      fracPos: [pos[0] - d, pos[1] - d, pos[2] - d],
      locationType: 'corner',
      sharingRatio: 1 / 8,
      sharingLabel: '顶点 CO₂ 分子 (1/8)',
      color: ATOM_COLORS.O,
      radius: 0.11,
    })

    bonds.push({ fromIndex: cIndex, toIndex: o1Index, color: ATOM_COLORS.C })
    bonds.push({ fromIndex: cIndex, toIndex: o2Index, color: ATOM_COLORS.C })
  })

  const faceFracs: Array<[number, number, number]> = [
    [0.5, 0.5, 0], [0.5, 0.5, 1],
    [0.5, 0, 0.5], [0.5, 1, 0.5],
    [0, 0.5, 0.5], [1, 0.5, 0.5],
  ]
  const faceDirs: Array<[number, number, number]> = [
    [0.08, -0.08, -0.08],
    [0.08, -0.08, -0.08],
    [-0.08, 0.08, -0.08],
    [-0.08, 0.08, -0.08],
    [-0.08, -0.08, 0.08],
    [-0.08, -0.08, 0.08],
  ]

  faceFracs.forEach((pos, i) => {
    const cIndex = atoms.length
    atoms.push({
      id: `co2-c-face-${i}`,
      element: 'CO₂',
      fracPos: pos,
      locationType: 'face',
      sharingRatio: 1 / 2,
      sharingLabel: '面心分子 (1/2)',
      color: ATOM_COLORS.C,
      radius: 0.13,
      label: i === 0 ? 'CO₂ 面心' : undefined,
    })

    const [dx, dy, dz] = faceDirs[i]
    const o1Index = atoms.length
    atoms.push({
      id: `co2-o1-face-${i}`,
      element: 'O',
      parentElement: 'CO₂',
      excludeFromCount: true,
      fracPos: [pos[0] + dx, pos[1] + dy, pos[2] + dz],
      locationType: 'face',
      sharingRatio: 1 / 2,
      sharingLabel: '面心 CO₂ 分子 (1/2)',
      color: ATOM_COLORS.O,
      radius: 0.11,
    })

    const o2Index = atoms.length
    atoms.push({
      id: `co2-o2-face-${i}`,
      element: 'O',
      parentElement: 'CO₂',
      excludeFromCount: true,
      fracPos: [pos[0] - dx, pos[1] - dy, pos[2] - dz],
      locationType: 'face',
      sharingRatio: 1 / 2,
      sharingLabel: '面心 CO₂ 分子 (1/2)',
      color: ATOM_COLORS.O,
      radius: 0.11,
    })

    bonds.push({ fromIndex: cIndex, toIndex: o1Index, color: ATOM_COLORS.C })
    bonds.push({ fromIndex: cIndex, toIndex: o2Index, color: ATOM_COLORS.C })
  })

  return {
    id: 'co2',
    name: 'CO₂ 干冰 (分子晶体)',
    chemicalFormula: 'CO₂',
    crystalCategory: 'molecular',
    cellGeometryType: 'cubic',
    description:
      '典型分子晶体（面心立方）。CO₂ 分子位于 8 个顶点 (8×1/8 = 1) 与 6 个面心 (6×1/2 = 3)，单个晶胞净含 4 个 CO₂ 分子。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 562,
    molarMass: 44,
    tangentFormulaLatex: 'd(\\text{CO}_2\\text{—}\\text{CO}_2) = \\frac{\\sqrt{2}}{2}a',
    tangentDescription:
      '干冰晶胞中顶点 CO₂ 分子与相邻面心 CO₂ 分子心距最近，等于面对角线的一半 √2 a / 2。',
    coordNumberDescription:
      '每个 CO₂ 分子周围最近且等距的 CO₂ 分子有 12 个（同层 4 个，上下层各 4 个）。',
    sameIonCoordDescription:
      '分子间仅以范德华力结合（无离子键与分子间共价键），熔沸点较低、易升华。',
    tangentRadii: { 'CO₂': 0.3535, 'O': 0.14 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [0.5, 0.5, 0], label: '最近分子心距 d = √2a/2' },
      { startFrac: [0, 0, 0], endFrac: [0.5, 0, 0.5] },
    ],
    atoms,
    bonds,
  }
}

/** 立方金属、共价与分子晶体晶胞数据 */
export const METALLIC_COVALENT_MOLECULAR_CRYSTALS: Pick<
  Record<'cu-fcc' | 'fe-bcc' | 'diamond' | 'co2', CrystalTypeData>,
  'cu-fcc' | 'fe-bcc' | 'diamond' | 'co2'
> = {
  'cu-fcc': {
    id: 'cu-fcc',
    name: 'Cu 面心立方 (FCC)',
    chemicalFormula: 'Cu',
    crystalCategory: 'metallic',
    cellGeometryType: 'cubic',
    description:
      '面心立方最密堆积 (FCC)。Cu 原子位于 8 个顶点 (8×1/8 = 1) 与 6 个面心 (6×1/2 = 3)，单个晶胞净含 4 个 Cu 原子。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 361,
    molarMass: 64,
    tangentFormulaLatex: '4r = \\sqrt{2}\\,a',
    tangentDescription: 'Cu 原子在晶胞面对角线上紧密相切，4r 等于面对角线长 √2 a。',
    coordNumberDescription: '配位数为 12（同层 4 个，上下层各 4 个）。空间利用率为 74.05%。',
    sameIonCoordDescription: '最近邻等距原子数为 12（间距 2r = √2 a / 2）。',
    tangentRadii: { 'Cu': 0.3535 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [1, 1, 0], label: '面对角线相切 4r=√2 a' },
      { startFrac: [0, 0, 1], endFrac: [1, 1, 1] },
      { startFrac: [0, 0, 0], endFrac: [0, 1, 1] },
    ],
    atoms: [
      { id: 'cu-c0', element: 'Cu', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c1', element: 'Cu', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c2', element: 'Cu', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c3', element: 'Cu', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c4', element: 'Cu', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c5', element: 'Cu', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c6', element: 'Cu', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-c7', element: 'Cu', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f0', element: 'Cu', fracPos: [0.5, 0.5, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f1', element: 'Cu', fracPos: [0.5, 0.5, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f2', element: 'Cu', fracPos: [0.5, 0, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f3', element: 'Cu', fracPos: [0.5, 1, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f4', element: 'Cu', fracPos: [0, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
      { id: 'cu-f5', element: 'Cu', fracPos: [1, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.Cu, radius: 0.22 },
    ],
    bonds: [
      { fromIndex: 8, toIndex: 0 }, { fromIndex: 8, toIndex: 1 }, { fromIndex: 8, toIndex: 2 }, { fromIndex: 8, toIndex: 3 },
      { fromIndex: 9, toIndex: 4 }, { fromIndex: 9, toIndex: 5 }, { fromIndex: 9, toIndex: 6 }, { fromIndex: 9, toIndex: 7 },
      { fromIndex: 10, toIndex: 0 }, { fromIndex: 10, toIndex: 1 }, { fromIndex: 10, toIndex: 4 }, { fromIndex: 10, toIndex: 5 },
      { fromIndex: 11, toIndex: 2 }, { fromIndex: 11, toIndex: 3 }, { fromIndex: 11, toIndex: 6 }, { fromIndex: 11, toIndex: 7 },
      { fromIndex: 12, toIndex: 0 }, { fromIndex: 12, toIndex: 2 }, { fromIndex: 12, toIndex: 4 }, { fromIndex: 12, toIndex: 6 },
      { fromIndex: 13, toIndex: 1 }, { fromIndex: 13, toIndex: 3 }, { fromIndex: 13, toIndex: 5 }, { fromIndex: 13, toIndex: 7 },
    ],
  },

  'fe-bcc': {
    id: 'fe-bcc',
    name: 'Fe 体心立方 (BCC)',
    chemicalFormula: 'Fe',
    crystalCategory: 'metallic',
    cellGeometryType: 'cubic',
    description:
      '体心立方堆积 (BCC)。Fe 原子位于 8 个顶点 (8×1/8 = 1) 与 1 个体心 (1×1 = 1)，单个晶胞净含 2 个 Fe 原子。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 287,
    molarMass: 56,
    tangentFormulaLatex: '4r = \\sqrt{3}\\,a',
    tangentDescription: 'Fe 原子在晶胞体对角线上相切，4r 等于体对角线长 √3 a。',
    coordNumberDescription: '配位数为 8（体心原子与 8 个顶点原子相切配位）。空间利用率为 68.02%。',
    sameIonCoordDescription: '最近邻原子数为 8（间距 √3 a / 2），次近邻原子数为 6（间距 a）。',
    tangentRadii: { 'Fe': 0.433 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [1, 1, 1], label: '体对角线相切 4r=√3 a' },
      { startFrac: [1, 0, 0], endFrac: [0, 1, 1] },
    ],
    atoms: [
      { id: 'fe-c0', element: 'Fe', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c1', element: 'Fe', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c2', element: 'Fe', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c3', element: 'Fe', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c4', element: 'Fe', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c5', element: 'Fe', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c6', element: 'Fe', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-c7', element: 'Fe', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.Fe, radius: 0.22 },
      { id: 'fe-b0', element: 'Fe', fracPos: [0.5, 0.5, 0.5], locationType: 'body', sharingRatio: 1, sharingLabel: '体心 (1)', color: ATOM_COLORS.Fe, radius: 0.22 },
    ],
    bonds: [
      { fromIndex: 8, toIndex: 0 }, { fromIndex: 8, toIndex: 1 },
      { fromIndex: 8, toIndex: 2 }, { fromIndex: 8, toIndex: 3 },
      { fromIndex: 8, toIndex: 4 }, { fromIndex: 8, toIndex: 5 },
      { fromIndex: 8, toIndex: 6 }, { fromIndex: 8, toIndex: 7 },
    ],
  },

  diamond: {
    id: 'diamond',
    name: '金刚石 (C)',
    chemicalFormula: 'C',
    crystalCategory: 'covalent',
    cellGeometryType: 'cubic',
    description:
      '面心立方 + 4 个内部四面体空隙。C 原子位于顶点 (8×1/8)、面心 (6×1/2) 与内部 (4×1)，晶胞净含 8 个 C 原子。',
    cellParams: CUBIC_CELL,
    defaultEdgeLengthPm: 357,
    molarMass: 12,
    tangentFormulaLatex: '\\begin{aligned} 8r &= \\sqrt{3}\\,a \\\\ d_{\\text{C—C}} &= 2r = \\frac{\\sqrt{3}}{4}a \\end{aligned}',
    tangentDescription: 'C-C 共价键长等于体对角线长的 1/4 (√3/4 a)。',
    coordNumberDescription: '每个 C 原子与周围 4 个 C 原子成正四面体构型，配位数为 4。空间利用率为 34.01%。',
    sameIonCoordDescription:
      '最近邻成键原子数为 4（键长 √3 a / 4）；次近邻 C 原子数为 12（间距 √2 a / 2）。',
    voidFillingDescription:
      '相当于面心立方点阵与 50% 四面体空隙全部由 C 原子占据；晶胞含 8 个 C 原子、16 条 C-C 键（1 mol C 含 2 mol C-C 键）。',
    tangentRadii: { 'C': 0.2165 },
    tangentLines: [
      { startFrac: [0, 0, 0], endFrac: [0.25, 0.25, 0.25], label: '四面体相切 2r=√3/4 a' },
      { startFrac: [1, 1, 0], endFrac: [0.75, 0.75, 0.25] },
      { startFrac: [1, 0, 1], endFrac: [0.75, 0.25, 0.75] },
      { startFrac: [0, 1, 1], endFrac: [0.25, 0.75, 0.75] },
    ],
    atoms: [
      { id: 'd-c0', element: 'C', fracPos: [0, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c1', element: 'C', fracPos: [1, 0, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c2', element: 'C', fracPos: [0, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c3', element: 'C', fracPos: [1, 1, 0], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c4', element: 'C', fracPos: [0, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c5', element: 'C', fracPos: [1, 0, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c6', element: 'C', fracPos: [0, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-c7', element: 'C', fracPos: [1, 1, 1], locationType: 'corner', sharingRatio: 1 / 8, sharingLabel: '顶点 (1/8)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f0', element: 'C', fracPos: [0.5, 0.5, 0], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f1', element: 'C', fracPos: [0.5, 0.5, 1], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f2', element: 'C', fracPos: [0.5, 0, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f3', element: 'C', fracPos: [0.5, 1, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f4', element: 'C', fracPos: [0, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-f5', element: 'C', fracPos: [1, 0.5, 0.5], locationType: 'face', sharingRatio: 1 / 2, sharingLabel: '面心 (1/2)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-in0', element: 'C', fracPos: [0.25, 0.25, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.C, radius: 0.18, label: 'C 内部' },
      { id: 'd-in1', element: 'C', fracPos: [0.75, 0.75, 0.25], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-in2', element: 'C', fracPos: [0.75, 0.25, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.C, radius: 0.18 },
      { id: 'd-in3', element: 'C', fracPos: [0.25, 0.75, 0.75], locationType: 'internal', sharingRatio: 1, sharingLabel: '内部四面体 (1)', color: ATOM_COLORS.C, radius: 0.18 },
    ],
    bonds: [
      { fromIndex: 14, toIndex: 0 }, { fromIndex: 14, toIndex: 8 },
      { fromIndex: 14, toIndex: 10 }, { fromIndex: 14, toIndex: 12 },
      { fromIndex: 15, toIndex: 3 }, { fromIndex: 15, toIndex: 8 },
      { fromIndex: 15, toIndex: 11 }, { fromIndex: 15, toIndex: 13 },
      { fromIndex: 16, toIndex: 5 }, { fromIndex: 16, toIndex: 9 },
      { fromIndex: 16, toIndex: 10 }, { fromIndex: 16, toIndex: 13 },
      { fromIndex: 17, toIndex: 6 }, { fromIndex: 17, toIndex: 9 },
      { fromIndex: 17, toIndex: 11 }, { fromIndex: 17, toIndex: 12 },
    ],
  },

  co2: createCO2Crystal(),
}
