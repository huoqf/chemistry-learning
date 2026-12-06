import { useMemo } from 'react'
import type {
  CrystalTypeData,
  ElementCountDetail,
  CrystalCalculationResult,
  CalculationMode,
  LengthUnit,
} from '../types'

const NA = 6.02e23 // 阿伏加德罗常数 (高中化学计算标准取值 6.02×10²³ mol⁻¹，与 KaTeX 数值展示同源)

function formatNum(n: number, digits = 3): string {
  return Number(n.toFixed(digits)).toString()
}

export function useCrystalChemistry(
  crystalData: CrystalTypeData,
  calculationMode: CalculationMode = 'algebraic',
  lengthUnit: LengthUnit = 'pm',
): CrystalCalculationResult {
  return useMemo(() => {
    const M = crystalData.molarMass
    const aPm = crystalData.defaultEdgeLengthPm
    const aCm = aPm * 1e-10
    const unitScaleExponent: -30 | -21 = lengthUnit === 'pm' ? -30 : -21
    const factorLatex = lengthUnit === 'pm' ? '10^{-10}' : '10^{-7}'
    const volScaleLatex = lengthUnit === 'pm' ? '10^{-30}' : '10^{-21}'

    const aDisplay = lengthUnit === 'pm' ? String(aPm) : formatNum(aPm / 1000, 4)
    const edgeLengthDisplay = `${aDisplay} ${lengthUnit}`

    // 1. 按元素归类统计均摊数（跳过装饰性卫星原子，如 CO₂ 中的 O）
    const elementMap = new Map<string, ElementCountDetail>()

    for (const atom of crystalData.atoms) {
      if (atom.excludeFromCount) continue

      if (!elementMap.has(atom.element)) {
        elementMap.set(atom.element, {
          element: atom.element,
          color: atom.color,
          cornerCount: 0,
          edgeCount: 0,
          faceCount: 0,
          bodyCount: 0,
          internalCount: 0,
          netCount: 0,
        })
      }

      const detail = elementMap.get(atom.element)!
      switch (atom.locationType) {
        case 'corner':
          detail.cornerCount += 1
          detail.netCount += atom.sharingRatio
          break
        case 'edge':
          detail.edgeCount += 1
          detail.netCount += atom.sharingRatio
          break
        case 'face':
          detail.faceCount += 1
          detail.netCount += atom.sharingRatio
          break
        case 'body':
          detail.bodyCount += 1
          detail.netCount += atom.sharingRatio
          break
        case 'internal':
          detail.internalCount += 1
          detail.netCount += atom.sharingRatio
          break
      }
    }

    const geomType = crystalData.cellGeometryType

    const elementDetails = Array.from(elementMap.values()).map((detail) => {
      const normalizedNet = Math.round(detail.netCount * 1000) / 1000
      let cornerFormula: string | undefined
      let cornerUnitLabel = '1/8'

      if (geomType === 'hexagonal-parallelepiped') {
        cornerUnitLabel = '1/12, 1/6'
        if (detail.cornerCount > 0) cornerFormula = '4×1/12 + 4×1/6'
      } else if (geomType === 'hexagonal-prism') {
        cornerUnitLabel = '1/6'
        if (detail.cornerCount > 0) cornerFormula = `${detail.cornerCount}×1/6`
      } else if (detail.cornerCount > 0) {
        cornerFormula = `${detail.cornerCount}×1/8`
      }

      return {
        ...detail,
        netCount: normalizedNet,
        cornerDetailFormula: cornerFormula,
        cornerUnitLabel,
      }
    })

    // 2. 几何与净化学式单位数 Z
    let totalZ = 1
    let formulaRatioStr = ''

    switch (crystalData.id) {
      case 'nacl':
        totalZ = 4
        formulaRatioStr = 'Na₄Cl₄ ➔ 4 NaCl'
        break
      case 'cscl':
        totalZ = 1
        formulaRatioStr = 'Cs₁Cl₁ ➔ CsCl'
        break
      case 'cu-fcc':
        totalZ = 4
        formulaRatioStr = 'Cu₄ (N = 4)'
        break
      case 'fe-bcc':
        totalZ = 2
        formulaRatioStr = 'Fe₂ (N = 2)'
        break
      case 'diamond':
        totalZ = 8
        formulaRatioStr = 'C₈ (N = 8)'
        break
      case 'caf2':
        totalZ = 4
        formulaRatioStr = 'Ca₄F₈ ➔ 4 CaF₂'
        break
      case 'zns':
        totalZ = 4
        formulaRatioStr = 'Zn₄S₄ ➔ 4 ZnS'
        break
      case 'catio3':
        totalZ = 1
        formulaRatioStr = 'Ca₁Ti₁O₃ ➔ CaTiO₃'
        break
      case 'co2':
        totalZ = 4
        formulaRatioStr = '(CO₂)₄ ➔ 4 CO₂'
        break
      case 'tio2-tetragonal':
        totalZ = 2
        formulaRatioStr = 'Ti₂O₄ ➔ 2 TiO₂'
        break
      case 'hcp-mg':
        totalZ = 2
        formulaRatioStr = 'Mg₂ (N = 2)'
        break
      case 'hex-prism-mg':
        totalZ = 6
        formulaRatioStr = 'Mg₆ (N = 6)'
        break
    }

    // 3. 单个晶胞质量 (g)
    const cellMassGram = (totalZ * M) / NA
    const totalMassNumer = formatNum(totalZ * M, 1)
    const numerPowLatex = lengthUnit === 'pm' ? '10^{30}' : '10^{21}'
    const reducedPowLatex = lengthUnit === 'pm' ? '10^{7}' : '10^{-2}'
    const cellMassLatex = `\\begin{aligned} m &= \\frac{ZM}{N_{\\text{A}}} \\\\ &= \\frac{${totalZ} \\times ${M}}{N_{\\text{A}}}\\text{ g} \\end{aligned}`

    // 4. 晶胞体积 (cm³) 与高考双模导出式（14px 标准字号多行 aligned，杜绝右屏横向滚动）
    let cellVolumeCm3 = 0
    let cellVolumeLatex = ''
    let densityAlgebraicLatex = ''
    let densityNumericalLatex = ''
    let naReverseFormulaLatex = ''
    let heightDisplay: string | undefined

    if (geomType === 'hexagonal-parallelepiped') {
      const cPm = crystalData.defaultHeightPm || Math.round(Math.sqrt(8 / 3) * aPm)
      const cCm = cPm * 1e-10
      const cDisplay = lengthUnit === 'pm' ? String(cPm) : formatNum(cPm / 1000, 4)
      heightDisplay = `${cDisplay} ${lengthUnit}`

      cellVolumeCm3 = aCm * aCm * Math.sin(Math.PI / 3) * cCm
      cellVolumeLatex = `\\begin{aligned} V &= a^2 c\\sin 60^\\circ \\cdot ${volScaleLatex} \\\\ &= \\frac{\\sqrt{3}}{2}a^2 c \\cdot ${volScaleLatex}\\text{ cm}^3 \\end{aligned}`
      densityAlgebraicLatex = `\\rho = \\frac{${totalZ * 2}M}{\\sqrt{3}\\,a^2 c \\cdot ${volScaleLatex} \\cdot N_{\\text{A}}}`
      densityNumericalLatex = `\\begin{aligned} \\rho &= \\frac{${totalZ * 2} \\times ${M} \\times ${numerPowLatex}}{\\sqrt{3} \\cdot ${aDisplay}^2 \\cdot ${cDisplay} \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{${formatNum(totalZ * 2 * M, 1)} \\times ${reducedPowLatex}}{\\sqrt{3} \\cdot ${aDisplay}^2 \\cdot ${cDisplay} \\cdot 6.02} \\end{aligned}`
      naReverseFormulaLatex = `N_{\\text{A}} = \\frac{${totalZ * 2}M}{\\sqrt{3}\\,\\rho\\,a^2 c \\cdot ${volScaleLatex}}`
    } else if (geomType === 'hexagonal-prism') {
      const cPm = crystalData.defaultHeightPm || Math.round(Math.sqrt(8 / 3) * aPm)
      const cCm = cPm * 1e-10
      const cDisplay = lengthUnit === 'pm' ? String(cPm) : formatNum(cPm / 1000, 4)
      heightDisplay = `${cDisplay} ${lengthUnit}`

      cellVolumeCm3 = 3 * aCm * aCm * Math.sin(Math.PI / 3) * cCm
      cellVolumeLatex = `\\begin{aligned} V &= 6 \\cdot \\frac{\\sqrt{3}}{4} a^2 c \\cdot ${volScaleLatex} \\\\ &= \\frac{3\\sqrt{3}}{2} a^2 c \\cdot ${volScaleLatex}\\text{ cm}^3 \\end{aligned}`
      densityAlgebraicLatex = `\\begin{aligned} \\rho &= \\frac{${totalZ}M}{\\frac{3\\sqrt{3}}{2} a^2 c \\cdot ${volScaleLatex} \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{4M}{\\sqrt{3}\\,a^2 c \\cdot ${volScaleLatex} \\cdot N_{\\text{A}}} \\end{aligned}`
      densityNumericalLatex = `\\begin{aligned} \\rho &= \\frac{4 \\times ${M} \\times ${numerPowLatex}}{\\sqrt{3} \\cdot ${aDisplay}^2 \\cdot ${cDisplay} \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{${formatNum(4 * M, 1)} \\times ${reducedPowLatex}}{\\sqrt{3} \\cdot ${aDisplay}^2 \\cdot ${cDisplay} \\cdot 6.02} \\end{aligned}`
      naReverseFormulaLatex = `N_{\\text{A}} = \\frac{4M}{\\sqrt{3}\\,\\rho\\,a^2 c \\cdot ${volScaleLatex}}`
    } else if (geomType === 'tetragonal') {
      const cPm = crystalData.defaultHeightPm || aPm
      const cCm = cPm * 1e-10
      const cDisplay = lengthUnit === 'pm' ? String(cPm) : formatNum(cPm / 1000, 4)
      heightDisplay = `${cDisplay} ${lengthUnit}`

      cellVolumeCm3 = aCm * aCm * cCm
      cellVolumeLatex = `\\begin{aligned} V &= a^2 c \\cdot ${volScaleLatex} \\\\ &= ${aDisplay}^2 \\cdot ${cDisplay} \\cdot ${volScaleLatex}\\text{ cm}^3 \\end{aligned}`
      densityAlgebraicLatex = `\\rho = \\frac{${totalZ}M}{a^2 c \\cdot ${volScaleLatex} \\cdot N_{\\text{A}}}`
      densityNumericalLatex = `\\begin{aligned} \\rho &= \\frac{${totalZ} \\times ${M} \\times ${numerPowLatex}}{${aDisplay}^2 \\cdot ${cDisplay} \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{${totalMassNumer} \\times ${reducedPowLatex}}{${aDisplay}^2 \\cdot ${cDisplay} \\cdot 6.02} \\end{aligned}`
      naReverseFormulaLatex = `N_{\\text{A}} = \\frac{${totalZ}M}{\\rho \\cdot a^2 c \\cdot ${volScaleLatex}}`
    } else {
      cellVolumeCm3 = Math.pow(aCm, 3)
      cellVolumeLatex = `\\begin{aligned} V &= (${aDisplay} \\times ${factorLatex})^3 \\\\ &= ${aDisplay}^3 \\cdot ${volScaleLatex}\\text{ cm}^3 \\end{aligned}`
      densityAlgebraicLatex = `\\rho = \\frac{${totalZ}M}{a^3 \\cdot ${volScaleLatex} \\cdot N_{\\text{A}}}`
      densityNumericalLatex = `\\begin{aligned} \\rho &= \\frac{${totalZ} \\times ${M} \\times ${numerPowLatex}}{${aDisplay}^3 \\cdot N_{\\text{A}}} \\\\[4pt] &= \\frac{${totalMassNumer} \\times ${reducedPowLatex}}{${aDisplay}^3 \\cdot 6.02} \\end{aligned}`
      naReverseFormulaLatex = `N_{\\text{A}} = \\frac{${totalZ}M}{\\rho \\cdot a^3 \\cdot ${volScaleLatex}}`
    }

    // 5. 密度数值计算
    const densityValue = cellMassGram / cellVolumeCm3
    const densityLatex =
      calculationMode === 'algebraic' ? densityAlgebraicLatex : densityNumericalLatex

    // 6. 空间利用率 % (针对常见单质金属与金刚石，严格分母有理化 + 2 行 aligned)
    let spaceOccupancyPercent: number | undefined
    let spaceOccupancyLatex: string | undefined

    if (
      crystalData.id === 'cu-fcc' ||
      crystalData.id === 'hcp-mg' ||
      crystalData.id === 'hex-prism-mg'
    ) {
      spaceOccupancyPercent = 74.05
      spaceOccupancyLatex =
        '\\begin{aligned} \\eta &= \\frac{V_{\\text{原子}}}{V_{\\text{晶胞}}} \\\\ &= \\frac{\\sqrt{2}\\pi}{6} \\approx 74.05\\% \\end{aligned}'
    } else if (crystalData.id === 'fe-bcc') {
      spaceOccupancyPercent = 68.02
      spaceOccupancyLatex =
        '\\begin{aligned} \\eta &= \\frac{V_{\\text{原子}}}{V_{\\text{晶胞}}} \\\\ &= \\frac{\\sqrt{3}\\pi}{8} \\approx 68.02\\% \\end{aligned}'
    } else if (crystalData.id === 'diamond') {
      spaceOccupancyPercent = 34.01
      spaceOccupancyLatex =
        '\\begin{aligned} \\eta &= \\frac{V_{\\text{原子}}}{V_{\\text{晶胞}}} \\\\ &= \\frac{\\sqrt{3}\\pi}{16} \\approx 34.01\\% \\end{aligned}'
    }

    return {
      calculationMode,
      lengthUnit,
      unitScaleExponent,
      edgeLengthDisplay,
      heightDisplay,
      elementDetails,
      formulaRatioStr,
      totalZ,
      cellMassGram,
      cellMassLatex,
      cellVolumeCm3,
      cellVolumeLatex,
      densityValue,
      densityLatex,
      densityAlgebraicLatex,
      densityNumericalLatex,
      naReverseFormulaLatex,
      spaceOccupancyPercent,
      spaceOccupancyLatex,
    }
  }, [crystalData, calculationMode, lengthUnit])
}
