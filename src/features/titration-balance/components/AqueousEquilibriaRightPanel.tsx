import React from 'react'
import { ChemistryPanel } from '@/components/UI'
import { CHEMISTRY_COLORS } from '@/theme'
import type { TitrationParams } from '../types'
import type { useAqueousEquilibria } from '../hooks/useAqueousEquilibria'

interface AqueousEquilibriaRightPanelProps {
  params: TitrationParams
  equilibria: ReturnType<typeof useAqueousEquilibria>
}

export const AqueousEquilibriaRightPanel: React.FC<AqueousEquilibriaRightPanelProps> = ({
  params,
  equilibria,
}) => {
  const mode = params.exploreMode ?? 'titration'

  if (mode === 'distribution') {
    const { acid, ph, currentDist, speciesOrderingText } = equilibria
    return (
      <div className="w-full p-2">
        <ChemistryPanel
          scrollable={false}
          title={`二元酸分布图谱：${acid.formula}`}
          quantities={[
            { label: '当前 pH', value: ph.toFixed(2), unit: '', color: CHEMISTRY_COLORS.pH },
            { label: `δ(${acid.h2aLabel})`, value: `${(currentDist.delta0 * 100).toFixed(1)}%`, unit: '', color: CHEMISTRY_COLORS.acid },
            { label: `δ(${acid.haLabel})`, value: `${(currentDist.delta1 * 100).toFixed(1)}%`, unit: '', color: CHEMISTRY_COLORS.equilibrium },
            { label: `δ(${acid.a2Label})`, value: `${(currentDist.delta2 * 100).toFixed(1)}%`, unit: '', color: CHEMISTRY_COLORS.base },
          ]}
          formulas={[
            {
              name: '交点求解电离常数公式',
              latex: `\\begin{aligned} & \\mathrm{pH}_{1\\text{交}} = \\mathrm{p}K_{a1} = ${acid.pKa1} \\\\ & \\mathrm{pH}_{2\\text{交}} = \\mathrm{p}K_{a2} = ${acid.pKa2} \\end{aligned}`,
              note: `当前粒子浓度排序：${speciesOrderingText}。`,
              level: 'core',
            },
            {
              name: `${acid.saltName} 酸碱性判据`,
              latex: `K_{h2} = \\frac{K_w}{K_{a1}} \\text{ vs } K_{a2}`,
              note: acid.saltReason,
              level: 'important',
            },
          ]}
          gaokaoPoints={[
            { text: '两曲线交点处必有两物种分布分数相等（δᵢ = δⱼ），代入 Ka 表达式可直接消去浓度得 c(H⁺) = Ka！', importance: 'gaokao' },
            { text: '中间酸式盐 (HA⁻) 占比峰值严格出现在 pH = (pKa1 + pKa2)/2 处。', importance: 'core' },
          ]}
          warnings={[
            { text: '【高频陷阱】：切勿把所有酸式盐都当成酸性或碱性——NaHSO₃、NaHC₂O₄ 显酸性，而 NaHCO₃、NaHS 显碱性！', level: 'danger' },
          ]}
        />
      </div>
    )
  }

  const { precipIon, ph, testPm, eqPmAtPh, amphotericDissolved, precipState, activePrecipLine } = equilibria
  return (
    <div className="w-full p-2">
      <ChemistryPanel
        scrollable={false}
        title={`沉淀溶解平衡：${precipIon.hydroxideFormula}`}
        quantities={[
          { label: '当前溶液 pH', value: ph.toFixed(1), unit: '', color: CHEMISTRY_COLORS.pH },
          { label: '平衡态 pM', value: eqPmAtPh.toFixed(2), unit: `n = ${precipIon.chargeN}`, color: CHEMISTRY_COLORS.equilibrium },
          { label: '测试点 pM', value: testPm.toFixed(2), unit: amphotericDissolved ? '两性溶解为 [Al(OH)₄]⁻' : precipState === 'precipitate' ? 'Q > Ksp 沉淀' : precipState === 'unsaturated' ? 'Q < Ksp 澄清' : '饱和平衡', color: !amphotericDissolved && precipState === 'precipitate' ? CHEMISTRY_COLORS.acid : CHEMISTRY_COLORS.base },
          { label: '完全沉淀 pH (10⁻⁵ mol/L)', value: activePrecipLine.completePh, unit: `开始(0.1 mol/L): ${activePrecipLine.startPh}`, color: CHEMISTRY_COLORS.salt },
        ]}
        formulas={[
          {
            name: 'pM — pH 直线截距与斜率',
            latex: `\\begin{aligned} \\mathrm{p}M &= -\\lg c(\\mathrm{M}^{${precipIon.chargeN}+}) \\\\ &= \\mathrm{p}K_{sp} - ${precipIon.chargeN}(14 - \\mathrm{pH}) \\end{aligned}`,
            note: `斜率 = +${precipIon.chargeN}（等于阳离子电荷数 n），当前 pKsp = ${precipIon.pKsp}。`,
            level: 'core',
          },
        ]}
        gaokaoPoints={[
          { text: '由斜率一眼区分价态：Fe(OH)₃/Al(OH)₃ 为 +3 价，斜率为 3；Cu(OH)₂/Fe(OH)₂ 为 +2 价，斜率为 2。', importance: 'gaokao' },
          { text: '坐标轴方向陷阱：pM = −lg c(Mⁿ⁺) 越大代表离子浓度越小！因此直线“下方”才是过饱和沉淀区，“上方”是不饱和溶液区。', importance: 'core' },
        ]}
        warnings={[
          { text: '【坐标方向警示】：若题目纵轴改为 lg c(Mⁿ⁺)（不带负号），则沉淀区与澄清区上下关系恰好反转！读题第一秒先看清是否带负号。', level: 'danger' },
          ...(precipIon.id === 'al3'
            ? [{ text: '【两性氢氧化物特例】：Al(OH)₃ 为两性氢氧化物，当强碱使 pH ≥ 10.5 时溶解生成 [Al(OH)₄]⁻，不能再用单纯 Ksp 直线外推沉淀。', level: 'warning' as const }]
            : []),
        ]}
      />
    </div>
  )
}
