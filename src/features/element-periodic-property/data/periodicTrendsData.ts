import type { RadiusCompareGroup, RadiusGroupId, RadiusParticle } from '../types'

// 高考高频微粒半径多维比较组（涵盖 10e⁻、18e⁻、同元素不同价态、同周期主族原子）
export const RADIUS_COMPARE_GROUPS: Record<RadiusGroupId, RadiusCompareGroup> = {
  '10e': {
    id: '10e',
    title: '10 电子简单离子半径比较',
    subtitle: '核外电子排布均为 1s² 2s² 2p⁶ (2 个电子层)：核电荷数 Z 越大，引力越强 ➔ 半径越小',
    ruleSummary: '电子层数相同，核电荷数越大，半径越小（阳离子 < 阴离子）',
    formulaLatex:
      'r(\\text{N}^{3-}) > r(\\text{O}^{2-}) > r(\\text{F}^-) > r(\\text{Na}^+) > r(\\text{Mg}^{2+}) > r(\\text{Al}^{3+})',
    particles: [
      { symbol: 'N³⁻', name: '氮离子', charge: -3, z: 7, radius: 146, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'O²⁻', name: '氧离子', charge: -2, z: 8, radius: 140, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'F⁻', name: '氟离子', charge: -1, z: 9, radius: 133, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'Na⁺', name: '钠离子', charge: 1, z: 11, radius: 102, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'Mg²⁺', name: '镁离子', charge: 2, z: 12, radius: 72, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'Al³⁺', name: '铝离子', charge: 3, z: 13, radius: 53.5, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
    ],
  },
  '18e': {
    id: '18e',
    title: '18 电子简单离子半径比较',
    subtitle: '核外电子排布均为 [Ne]3s² 3p⁶ (3 个电子层)：核电荷数 Z 越大，半径越小',
    ruleSummary: '18 电子体电子层数多于 10 电子体（如 r(S²⁻) > r(O²⁻)），同组内随 Z 增大而减小',
    formulaLatex:
      'r(\\text{P}^{3-}) > r(\\text{S}^{2-}) > r(\\text{Cl}^-) > r(\\text{K}^+) > r(\\text{Ca}^{2+})',
    particles: [
      { symbol: 'P³⁻', name: '磷离子', charge: -3, z: 15, radius: 212, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
      { symbol: 'S²⁻', name: '硫离子', charge: -2, z: 16, radius: 184, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
      { symbol: 'Cl⁻', name: '氯离子', charge: -1, z: 17, radius: 181, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
      { symbol: 'K⁺', name: '钾离子', charge: 1, z: 19, radius: 138, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
      { symbol: 'Ca²⁺', name: '钙离子', charge: 2, z: 20, radius: 100, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
    ],
  },
  'same-elem': {
    id: 'same-elem',
    title: '同种元素不同价态微粒半径比较',
    subtitle: '核电荷数 Z 相同：核外电子数越多（或电子层越多），电子间斥力越强 ➔ 半径越大',
    ruleSummary: '阴离子 > 原子 > 低价阳离子 > 高价阳离子（例：r(Cl⁻) > r(Cl)，r(Fe) > r(Fe²⁺) > r(Fe³⁺)）',
    formulaLatex:
      'r(\\text{Cl}^-) > r(\\text{Cl}),\\quad r(\\text{Na}) > r(\\text{Na}^+),\\quad r(\\text{Fe}) > r(\\text{Fe}^{2+}) > r(\\text{Fe}^{3+})',
    particles: [
      { symbol: 'Cl⁻', name: '氯离子', charge: -1, z: 17, radius: 181, electronCount: 18, shellCount: 3, configStr: '[Ne]3s²3p⁶' },
      { symbol: 'Cl', name: '氯原子', charge: 0, z: 17, radius: 99, electronCount: 17, shellCount: 3, configStr: '[Ne]3s²3p⁵' },
      { symbol: 'Na', name: '钠原子', charge: 0, z: 11, radius: 186, electronCount: 11, shellCount: 3, configStr: '[Ne]3s¹' },
      { symbol: 'Na⁺', name: '钠离子', charge: 1, z: 11, radius: 102, electronCount: 10, shellCount: 2, configStr: '1s²2s²2p⁶' },
      { symbol: 'Fe', name: '铁原子', charge: 0, z: 26, radius: 126, electronCount: 26, shellCount: 4, configStr: '[Ar]3d⁶4s²' },
      { symbol: 'Fe²⁺', name: '亚铁离子', charge: 2, z: 26, radius: 78, electronCount: 24, shellCount: 3, configStr: '[Ar]3d⁶' },
      { symbol: 'Fe³⁺', name: '铁离子', charge: 3, z: 26, radius: 64.5, electronCount: 23, shellCount: 3, configStr: '[Ar]3d⁵' },
    ],
  },
  'period-3': {
    id: 'period-3',
    title: '第 3 周期主族元素原子半径递变',
    subtitle: '电子层数相同（均为 3 层）：从左到右 Z 增大，原子核吸引力增强 ➔ 半径逐渐减小（不含 0 族 Ar）',
    ruleSummary: '同周期主族原子半径自左向右递减；注意 Ar 测得为范德华半径，不参与共价/金属半径排序',
    formulaLatex:
      'r(\\text{Na}) > r(\\text{Mg}) > r(\\text{Al}) > r(\\text{Si}) > r(\\text{P}) > r(\\text{S}) > r(\\text{Cl})',
    particles: [
      { symbol: 'Na', name: '钠原子', charge: 0, z: 11, radius: 186, electronCount: 11, shellCount: 3, configStr: '[Ne]3s¹' },
      { symbol: 'Mg', name: '镁原子', charge: 0, z: 12, radius: 160, electronCount: 12, shellCount: 3, configStr: '[Ne]3s²' },
      { symbol: 'Al', name: '铝原子', charge: 0, z: 13, radius: 143, electronCount: 13, shellCount: 3, configStr: '[Ne]3s²3p¹' },
      { symbol: 'Si', name: '硅原子', charge: 0, z: 14, radius: 117, electronCount: 14, shellCount: 3, configStr: '[Ne]3s²3p²' },
      { symbol: 'P', name: '磷原子', charge: 0, z: 15, radius: 110, electronCount: 15, shellCount: 3, configStr: '[Ne]3s²3p³' },
      { symbol: 'S', name: '硫原子', charge: 0, z: 16, radius: 102, electronCount: 16, shellCount: 3, configStr: '[Ne]3s²3p⁴' },
      { symbol: 'Cl', name: '氯原子', charge: 0, z: 17, radius: 99, electronCount: 17, shellCount: 3, configStr: '[Ne]3s²3p⁵' },
    ],
  },
}

// 兼容旧导入别名
export const ISO_ELECTRON_SERIES: Record<'10e' | '18e', RadiusParticle[]> = {
  '10e': RADIUS_COMPARE_GROUPS['10e'].particles,
  '18e': RADIUS_COMPARE_GROUPS['18e'].particles,
}
