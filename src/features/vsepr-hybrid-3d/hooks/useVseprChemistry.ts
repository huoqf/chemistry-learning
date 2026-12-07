import { useMemo } from 'react'
import type { VseprMoleculeData, VseprChemistryResult } from '../types'
import { formatHybridization } from '../types'

/**
 * 纯化学 VSEPR 计算 Hook
 *
 * @param molecule 当前选中分子/离子数据
 * @returns 格式化后的计算步骤、推导公式与排斥原理说明
 */
export function useVseprChemistry(molecule: VseprMoleculeData): VseprChemistryResult {
  return useMemo(() => {
    const {
      id,
      centerAtomSymbol,
      centerValenceElectrons: a,
      terminalAtomCount: x,
      terminalAtomElectronNeed: b,
      ligandTerms,
      charge,
      isMultiCenter,
      vseprPairs,
      lonePairs,
      hybridization,
      vseprGeometryName,
      molecularGeometryName,
      actualAngle,
      angleDisplay,
    } = molecule

    const chargeDesc =
      charge === 0
        ? ''
        : charge < 0
          ? ` (阴离子加 ${Math.abs(charge)} 个电子)`
          : ` (阳离子减 ${charge} 个电子)`

    const chargeNumTex = charge === 0 ? '' : charge < 0 ? ` + ${Math.abs(charge)}` : ` - ${charge}`
    const chargeSymbolTex = charge === 0 ? '' : charge < 0 ? ' + |q|' : ' - q'

    let vseprFormulaText = ''
    let step2Text = ''
    let step3Text = ''

    if (ligandTerms && ligandTerms.length > 0) {
      const termsTex = ligandTerms.map((t) => `${t.count} \\times ${t.need}`).join(' + ')
      const termsPlain = ligandTerms.map((t) => `${t.count}×${t.need}`).join(' + ')
      const ligandSummary = ligandTerms.map((t) => `${t.count} 个 ${t.symbol}(b=${t.need})`).join('、')
      vseprFormulaText = `\\begin{aligned} \\text{价层对数} &= x + \\frac{a${chargeSymbolTex} - \\sum b_i}{2} \\\\[2pt] &= ${x} + \\frac{${a}${chargeNumTex} - (${termsTex})}{2} = ${vseprPairs} \\end{aligned}`
      step2Text = `2. ${isMultiCenter ? '聚焦单个中心原子，' : ''}配位原子数 x = ${x} (${ligandSummary})；`
      step3Text = `3. 代入公式计算中心原子孤电子对数 n = [${a}${chargeNumTex} - (${termsPlain})] / 2 = ${lonePairs}；`
    } else {
      vseprFormulaText = `\\begin{aligned} \\text{价层对数} &= x + \\frac{a${chargeSymbolTex} - xb}{2} \\\\[2pt] &= ${x} + \\frac{${a}${chargeNumTex} - ${x} \\times ${b}}{2} = ${vseprPairs} \\end{aligned}`
      step2Text = `2. 确定配位原子数 x = ${x} (每个配位原子需求电子数 b = ${b})；`
      step3Text = `3. 代入公式计算中心原子孤电子对数 n = (${a}${chargeNumTex} - ${x}×${b}) / 2 = ${lonePairs}；`
    }

    const hybridDisplay = formatHybridization(hybridization)
    const step5Header =
      hybridization === 'none'
        ? `5. 构型推断：${vseprPairs} 对电子域（【信息题素材】课标不要求杂化类型，仅按 VSEPR 电子域推断构型）；`
        : `5. 判断杂化类型与构型：${vseprPairs} 对 ➔ ${hybridDisplay} 杂化；`

    const vseprCalculationSteps = `
1. 确定${isMultiCenter ? '单个' : ''}中心原子 (${centerAtomSymbol}) 价电子数 a = ${a}${chargeDesc}；
${step2Text}
${step3Text}
4. 计算价层电子对总数 = x + n = ${x} + ${lonePairs} = ${vseprPairs}；
${step5Header}
   • VSEPR 理想模型：${vseprGeometryName}
   • 分子/离子实际空间构型：${molecularGeometryName}。
`.trim()

    let lonePairRepulsionDescription = ''
    if (id === 'ph3') {
      lonePairRepulsionDescription =
        '中心 P 含 1 对孤电子对；因电负性 P < N（且 P-H 键更长），成键电子对远离中心 P，成键对间排斥力显著减弱，故键角压缩至 93.6°（远小于 NH₃ 的 107.3°）。'
    } else if (id === 'h2s') {
      lonePairRepulsionDescription =
        '中心 S 含 2 对孤电子对；因电负性 S < O（且 S-H 键更长），成键电子对远离中心 S，成键对间排斥力弱于 H₂O，故键角压缩至 92.1°（远小于 H₂O 的 104.5°）。'
    } else if (id === 'nf3') {
      lonePairRepulsionDescription =
        '中心 N 含 1 对孤电子对；因配位原子电负性 F > H，N-F 成键电子对强烈偏向 F 原子、远离 N 核，成键对排斥力减小而孤对排斥占优，故键角被压至 102.5°（小于 NH₃ 的 107.3°）。'
    } else if (id === 'hcho' || id === 'c2h4') {
      lonePairRepulsionDescription =
        '中心 C 无孤电子对，但双键（C=O 或 C=C）含有 σ+π 两对成键电子，电子云密度更大，对单键的排斥力强于单键间排斥，导致单键夹角被压小至 116.5°~117°。'
    } else if (id === 'ch3cl') {
      lonePairRepulsionDescription =
        '中心 C 无孤电子对，但 C-Cl 键与 C-H 键电负性及键长不等，四面体发生轻微畸变，Cl-C-H 键角约为 108.4°，H-C-H 键角约为 110.5°。'
    } else if (lonePairs === 0) {
      const angleText = angleDisplay ?? `理想夹角 ${actualAngle}°`
      lonePairRepulsionDescription = `中心原子无孤电子对，${x} 对成键电子对尽可能远离排布，实际键角为 ${angleText}。`
    } else if (actualAngle === molecule.theoreticalAngle) {
      lonePairRepulsionDescription = `中心原子含 ${lonePairs} 对孤电子对。孤对优先占据斥力较小的位置（三角双锥的赤道面、八面体的轴向），使分子空间构型变为 ${molecularGeometryName}；由于成键电子对所受净挤压对称抵消，实际键角仍保持理想值 ${actualAngle}°。`
    } else if (lonePairs === 1) {
      lonePairRepulsionDescription = `中心原子含 1 对孤电子对。孤电子对对成键电子对的静电排斥力大于成键电子对之间的排斥力，将键角挤压至 ${actualAngle}°。`
    } else {
      lonePairRepulsionDescription = `中心原子含 ${lonePairs} 对孤电子对。孤电子对-孤电子对及孤电子对-成键电子对的排斥效应显著叠加，将键角大幅压缩至 ${actualAngle}°。`
    }

    return {
      currentMolecule: molecule,
      vseprFormulaText,
      vseprCalculationSteps,
      lonePairRepulsionDescription,
    }
  }, [molecule])
}
