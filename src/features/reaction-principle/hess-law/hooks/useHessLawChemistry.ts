import { useMemo } from 'react'
import {
  HESS_PRESETS,
  BOND_PRESETS,
  THERMO_COMPARE_PRESETS,
  NEUTRALIZATION_CASES,
  ENERGY_PROFILE_PRESETS,
  DEFAULT_ENERGY_PROFILE,
  formatDeltaH,
} from '../data/hessLawData'
import type { HessLawParams } from '../types'

export {
  HESS_PRESETS,
  BOND_PRESETS,
  THERMO_COMPARE_PRESETS,
  NEUTRALIZATION_CASES,
  ENERGY_PROFILE_PRESETS,
  DEFAULT_ENERGY_PROFILE,
  formatDeltaH,
}

function parseSpeciesCoeff(token: string): { coeff: number; species: string } {
  const trimmed = token.trim()
  if (trimmed.startsWith('½')) {
    return { coeff: 0.5, species: trimmed.slice(1).trim() }
  }
  const fracMatch = trimmed.match(/^(\d+)\s*\/\s*(\d+)\s*(.+)$/)
  if (fracMatch) {
    return { coeff: Number(fracMatch[1]) / Number(fracMatch[2]), species: fracMatch[3].trim() }
  }
  const numMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s+(.+)$/)
  if (numMatch) {
    return { coeff: Number(numMatch[1]), species: numMatch[2].trim() }
  }
  const attachedNumMatch = trimmed.match(/^(\d+(?:\.\d+)?)([A-Z(].*)$/)
  if (attachedNumMatch) {
    return { coeff: Number(attachedNumMatch[1]), species: attachedNumMatch[2].trim() }
  }
  return { coeff: 1, species: trimmed }
}

function formatSpeciesCoeff(coeff: number): string {
  const absVal = Math.abs(coeff)
  if (Math.abs(absVal - 1) < 1e-6) return ''
  if (Math.abs(absVal - 0.5) < 1e-6) return '½'
  if (Math.abs(absVal - 1.5) < 1e-6) return '3/2'
  if (Math.abs(absVal - 0.25) < 1e-6) return '¼'
  if (Math.abs(absVal - 0.75) < 1e-6) return '¾'
  if (Math.abs(absVal - Math.round(absVal)) < 1e-6) return String(Math.round(absVal))
  return String(Number(absVal.toFixed(2)))
}

function scaleSideText(sideText: string, factor: number): string {
  return sideText
    .split('+')
    .map((item) => {
      const { coeff, species } = parseSpeciesCoeff(item)
      const scaled = coeff * factor
      return `${formatSpeciesCoeff(scaled)}${species}`
    })
    .join(' + ')
}

export function useHessLawChemistry(params: HessLawParams) {
  // 1. 盖斯定律叠加计算（支持 2 式与 3 式联立）
  const currentHessGroup = useMemo(() => {
    const idx = Math.max(0, Math.min(params.hessGroupIndex, HESS_PRESETS.length - 1))
    return HESS_PRESETS[idx] || HESS_PRESETS[0]
  }, [params.hessGroupIndex])

  const hessCalculated = useMemo(() => {
    let totalDeltaH = 0
    const coeffs = [params.k1, params.k2, params.k3 ?? 0]
    const netSpeciesBalance = new Map<string, number>()
    const seenSpecies: string[] = []
    const seenSet = new Set<string>()

    const recordSpecies = (species: string) => {
      if (!seenSet.has(species)) {
        seenSet.add(species)
        seenSpecies.push(species)
      }
    }

    const stepsInfo = currentHessGroup.equations.map((eq, idx) => {
      const k = coeffs[idx] ?? eq.defaultK
      const stepH = k * eq.deltaH
      totalDeltaH += stepH
      const absK = Math.abs(k)

      const expandedEquationText =
        k === 0
          ? '已剔除（不参与叠加）'
          : k < 0
            ? `${scaleSideText(eq.productsText, absK)} = ${scaleSideText(eq.reactantsText, absK)}`
            : `${scaleSideText(eq.reactantsText, absK)} = ${scaleSideText(eq.productsText, absK)}`

      const stepReactants: string[] = []
      const stepProducts: string[] = []

      if (k !== 0) {
        for (const item of eq.reactantsText.split('+')) {
          const { coeff, species } = parseSpeciesCoeff(item)
          if (!species) continue
          recordSpecies(species)
          netSpeciesBalance.set(species, (netSpeciesBalance.get(species) ?? 0) - k * coeff)
          if (k > 0) stepReactants.push(species)
          else stepProducts.push(species)
        }
        for (const item of eq.productsText.split('+')) {
          const { coeff, species } = parseSpeciesCoeff(item)
          if (!species) continue
          recordSpecies(species)
          netSpeciesBalance.set(species, (netSpeciesBalance.get(species) ?? 0) + k * coeff)
          if (k > 0) stepProducts.push(species)
          else stepReactants.push(species)
        }
      }

      return {
        equation: eq,
        k,
        stepH,
        transformedText: expandedEquationText,
        expandedEquationText,
        stepReactants,
        stepProducts,
      }
    })

    const eliminatedIntermediates = seenSpecies.filter(
      (sp) => Math.abs(netSpeciesBalance.get(sp) ?? 0) < 1e-6,
    )

    const netReactants: string[] = []
    const netProducts: string[] = []
    for (const sp of seenSpecies) {
      const bal = netSpeciesBalance.get(sp) ?? 0
      if (bal < -1e-6) {
        netReactants.push(`${formatSpeciesCoeff(Math.abs(bal))}${sp}`)
      } else if (bal > 1e-6) {
        netProducts.push(`${formatSpeciesCoeff(bal)}${sp}`)
      }
    }

    const netEquationText =
      netReactants.length === 0 && netProducts.length === 0
        ? '所有物种完全抵消（净反应为 0）'
        : `${netReactants.join(' + ') || '0'} = ${netProducts.join(' + ') || '0'}`

    const isCoeffsMatched = stepsInfo.every((s) => Math.abs(s.k - s.equation.defaultK) < 1e-6)
    const isMatchTarget =
      Math.abs(totalDeltaH - currentHessGroup.targetDeltaH) < 0.1 && isCoeffsMatched

    return {
      totalDeltaH,
      stepsInfo,
      isMatchTarget,
      isCoeffsMatched,
      eliminatedIntermediates,
      netEquationText,
    }
  }, [currentHessGroup, params.k1, params.k2, params.k3])

  // 2. 键能计算（含正向求 ΔH 与已知 ΔH 反求未知键能）
  const currentBondPreset = useMemo(() => {
    const idx = Math.max(0, Math.min(params.bondMoleculeIndex, BOND_PRESETS.length - 1))
    return BOND_PRESETS[idx] || BOND_PRESETS[0]
  }, [params.bondMoleculeIndex])

  const bondCalculated = useMemo(() => {
    let reactantEnergySum = 0
    currentBondPreset.reactantBonds.forEach((b) => {
      reactantEnergySum += b.bondEnergy * b.count
    })

    let productEnergySum = 0
    currentBondPreset.productBonds.forEach((b) => {
      productEnergySum += b.bondEnergy * b.count
    })

    const deltaH = reactantEnergySum - productEnergySum

    const targetMeta = currentBondPreset.unknownBondTarget ?? {
      side: 'product' as const,
      index: 0,
      promptLabel: 'E(未知键)',
    }
    const targetList =
      targetMeta.side === 'reactant'
        ? currentBondPreset.reactantBonds
        : currentBondPreset.productBonds
    const targetBond = targetList[targetMeta.index] ?? targetList[0]
    const targetTotal = targetBond.bondEnergy * targetBond.count
    const otherSameSideSum =
      targetMeta.side === 'reactant'
        ? reactantEnergySum - targetTotal
        : productEnergySum - targetTotal

    const solvedBondEnergy =
      targetMeta.side === 'reactant'
        ? (deltaH + productEnergySum - otherSameSideSum) / targetBond.count
        : (reactantEnergySum - otherSameSideSum - deltaH) / targetBond.count

    const formulaStep =
      targetMeta.side === 'reactant'
        ? `${targetMeta.promptLabel} = [(${formatDeltaH(deltaH, 0)}) + ${productEnergySum} - ${otherSameSideSum}] ÷ ${targetBond.count} = ${solvedBondEnergy} kJ/mol`
        : `${targetMeta.promptLabel} = [${reactantEnergySum} - ${otherSameSideSum} - (${formatDeltaH(deltaH, 0)})] ÷ ${targetBond.count} = ${solvedBondEnergy} kJ/mol`

    return {
      reactantEnergySum,
      productEnergySum,
      deltaH,
      reverseSolve: {
        side: targetMeta.side,
        index: targetMeta.index,
        promptLabel: targetMeta.promptLabel,
        bondName: targetBond.name,
        count: targetBond.count,
        solvedBondEnergy,
        formulaStep,
      },
    }
  }, [currentBondPreset])

  // 3. 热化学规范与 ΔH 比较
  const currentThermoPreset = useMemo(() => {
    const idx = Math.max(0, Math.min(params.thermoPresetIndex ?? 0, THERMO_COMPARE_PRESETS.length - 1))
    return THERMO_COMPARE_PRESETS[idx] || THERMO_COMPARE_PRESETS[0]
  }, [params.thermoPresetIndex])

  const currentNeutralizationCase = useMemo(() => {
    const idx = Math.max(
      0,
      Math.min(params.neutralizationCaseIndex ?? 0, NEUTRALIZATION_CASES.length - 1),
    )
    return NEUTRALIZATION_CASES[idx] || NEUTRALIZATION_CASES[0]
  }, [params.neutralizationCaseIndex])

  // 4. 反应历程与活化能高程计算（支持放热/吸热体系及分步焓变叠加）
  const currentEnergyPreset = useMemo(() => {
    const idx = Math.max(0, Math.min(params.energyProfileIndex ?? 0, ENERGY_PROFILE_PRESETS.length - 1))
    return ENERGY_PROFILE_PRESETS[idx] || ENERGY_PROFILE_PRESETS[0]
  }, [params.energyProfileIndex])

  const energyProfile = useMemo(() => {
    const {
      id,
      title,
      reactionType,
      equation,
      reactantEnergy,
      productEnergy,
      uncatalyzedEa,
      catalyzedEaStep1,
      catalyzedEaStep2,
      intermediateEnergy,
    } = currentEnergyPreset

    const deltaH = productEnergy - reactantEnergy
    const eaForwardUncat = uncatalyzedEa - reactantEnergy
    const eaReverseUncat = uncatalyzedEa - productEnergy

    const eaForwardCatStep1 = catalyzedEaStep1 - reactantEnergy
    const eaForwardCatStep2 = catalyzedEaStep2 - intermediateEnergy
    const step1DeltaH = intermediateEnergy - reactantEnergy
    const step2DeltaH = productEnergy - intermediateEnergy

    const rdsStepIndex: 1 | 2 = eaForwardCatStep1 >= eaForwardCatStep2 ? 1 : 2
    const maxCatEa = Math.max(eaForwardCatStep1, eaForwardCatStep2)
    const catHighestPeak = Math.max(catalyzedEaStep1, catalyzedEaStep2)
    const catBarrierFromReactant = catHighestPeak - reactantEnergy
    const catReverseBarrierFromProduct = catHighestPeak - productEnergy

    return {
      id,
      title,
      reactionType,
      equation,
      reactantEnergy,
      productEnergy,
      deltaH,
      eaForwardUncat,
      eaReverseUncat,
      uncatalyzedPeak: uncatalyzedEa,
      catalyzedPeak1: catalyzedEaStep1,
      catalyzedPeak2: catalyzedEaStep2,
      intermediateEnergy,
      eaForwardCatStep1,
      eaForwardCatStep2,
      step1DeltaH,
      step2DeltaH,
      rdsStepIndex,
      maxCatEa,
      catHighestPeak,
      catBarrierFromReactant,
      catReverseBarrierFromProduct,
      apparentCatEa: catBarrierFromReactant,
    }
  }, [currentEnergyPreset])

  return {
    currentHessGroup,
    hessCalculated,
    currentBondPreset,
    bondCalculated,
    currentThermoPreset,
    currentNeutralizationCase,
    currentEnergyPreset,
    energyProfile,
  }
}

export type UseHessLawChemistryReturn = ReturnType<typeof useHessLawChemistry>
