import { useMemo } from 'react'
import { CHART_COLORS } from '@/theme'
import type { DiproticAcidId, PrecipIonId, TitrationParams } from '../types'

export interface DiproticAcidConfig {
  id: DiproticAcidId
  name: string
  formula: string
  h2aLabel: string
  haLabel: string
  a2Label: string
  pKa1: number
  pKa2: number
  saltName: string
  saltIsAcidic: boolean
  saltReason: string
}

export const DIPROTIC_ACIDS: Record<DiproticAcidId, DiproticAcidConfig> = {
  h2c2o4: {
    id: 'h2c2o4',
    name: '草酸 (乙二酸)',
    formula: 'H₂C₂O₄',
    h2aLabel: 'H₂C₂O₄',
    haLabel: 'HC₂O₄⁻',
    a2Label: 'C₂O₄²⁻',
    pKa1: 1.25,
    pKa2: 4.27,
    saltName: 'NaHC₂O₄',
    saltIsAcidic: true,
    saltReason: 'HC₂O₄⁻ 的电离常数 Ka2 (10⁻⁴·²⁷) > 水解常数 Kh2 (10⁻¹²·⁷⁵)，电离大于水解，溶液显酸性。',
  },
  h2so3: {
    id: 'h2so3',
    name: '亚硫酸',
    formula: 'H₂SO₃',
    h2aLabel: 'H₂SO₃',
    haLabel: 'HSO₃⁻',
    a2Label: 'SO₃²⁻',
    pKa1: 1.85,
    pKa2: 7.20,
    saltName: 'NaHSO₃',
    saltIsAcidic: true,
    saltReason: 'HSO₃⁻ 的电离常数 Ka2 (10⁻⁷·²⁰) > 水解常数 Kh2 (10⁻¹²·¹⁵)，电离大于水解，溶液显酸性。',
  },
  h2co3: {
    id: 'h2co3',
    name: '碳酸',
    formula: 'H₂CO₃',
    h2aLabel: 'H₂CO₃',
    haLabel: 'HCO₃⁻',
    a2Label: 'CO₃²⁻',
    pKa1: 6.37,
    pKa2: 10.25,
    saltName: 'NaHCO₃',
    saltIsAcidic: false,
    saltReason: 'HCO₃⁻ 的水解常数 Kh2 = Kw/Ka1 (10⁻⁷·⁶³) > 电离常数 Ka2 (10⁻¹⁰·²⁵)，水解大于电离，溶液显碱性！',
  },
}

export interface PrecipHydroxideConfig {
  id: PrecipIonId
  ionLabel: string
  hydroxideFormula: string
  chargeN: number
  pKsp: number
  color: string
}

export const PRECIP_HYDROXIDES: Record<PrecipIonId, PrecipHydroxideConfig> = {
  fe3: {
    id: 'fe3',
    ionLabel: 'Fe³⁺',
    hydroxideFormula: 'Fe(OH)₃',
    chargeN: 3,
    pKsp: 38.6,
    color: CHART_COLORS.compareB,
  },
  al3: {
    id: 'al3',
    ionLabel: 'Al³⁺',
    hydroxideFormula: 'Al(OH)₃',
    chargeN: 3,
    pKsp: 32.9,
    color: CHART_COLORS.compareA,
  },
  cu2: {
    id: 'cu2',
    ionLabel: 'Cu²⁺',
    hydroxideFormula: 'Cu(OH)₂',
    chargeN: 2,
    pKsp: 19.7,
    color: CHART_COLORS.primary,
  },
  fe2: {
    id: 'fe2',
    ionLabel: 'Fe²⁺',
    hydroxideFormula: 'Fe(OH)₂',
    chargeN: 2,
    pKsp: 16.3,
    color: CHART_COLORS.compareC,
  },
}

export function computeDistributionAtPh(acid: DiproticAcidConfig, ph: number) {
  const h = Math.pow(10, -ph)
  const ka1 = Math.pow(10, -acid.pKa1)
  const ka2 = Math.pow(10, -acid.pKa2)
  const denom = h * h + ka1 * h + ka1 * ka2
  const delta0 = (h * h) / denom
  const delta1 = (ka1 * h) / denom
  const delta2 = (ka1 * ka2) / denom
  return { delta0, delta1, delta2 }
}

export function computeEquilibriumPm(ion: PrecipHydroxideConfig, ph: number) {
  return ion.pKsp - ion.chargeN * (14 - ph)
}

export function useAqueousEquilibria(params: TitrationParams) {
  const acidId = params.diproticAcidId ?? 'h2c2o4'
  const ph = params.aqueousPh ?? 4.27
  const precipId = params.precipIonId ?? 'fe3'
  const testPm = params.precipLogConc ?? 2.0

  return useMemo(() => {
    const acid = DIPROTIC_ACIDS[acidId]
    const distSeries0: Array<{ x: number; y: number }> = []
    const distSeries1: Array<{ x: number; y: number }> = []
    const distSeries2: Array<{ x: number; y: number }> = []

    for (let p = 0; p <= 14.001; p += 0.2) {
      const roundedPh = Math.round(p * 10) / 10
      const d = computeDistributionAtPh(acid, roundedPh)
      distSeries0.push({ x: roundedPh, y: Math.round(d.delta0 * 1000) / 1000 })
      distSeries1.push({ x: roundedPh, y: Math.round(d.delta1 * 1000) / 1000 })
      distSeries2.push({ x: roundedPh, y: Math.round(d.delta2 * 1000) / 1000 })
    }

    const currentDist = computeDistributionAtPh(acid, ph)
    const speciesSorted = [
      { label: acid.h2aLabel, fraction: currentDist.delta0 },
      { label: acid.haLabel, fraction: currentDist.delta1 },
      { label: acid.a2Label, fraction: currentDist.delta2 },
    ].sort((a, b) => b.fraction - a.fraction)

    const precipIon = PRECIP_HYDROXIDES[precipId]
    const allPrecipLines = (Object.values(PRECIP_HYDROXIDES) as PrecipHydroxideConfig[]).map((cfg) => {
      const points: Array<{ x: number; y: number }> = []
      for (let p = 0; p <= 14; p += 0.5) {
        const pm = computeEquilibriumPm(cfg, p)
        if (pm >= -2 && pm <= 12) {
          points.push({ x: p, y: Math.round(pm * 100) / 100 })
        }
      }
      const startPh = Math.round((14 - (cfg.pKsp - 1) / cfg.chargeN) * 100) / 100
      const completePh = Math.round((14 - (cfg.pKsp - 5) / cfg.chargeN) * 100) / 100
      return {
        config: cfg,
        points,
        startPh,
        completePh,
      }
    })

    const eqPmAtPh = computeEquilibriumPm(precipIon, ph)
    // pM = -lg c(M^{n+}): 纵坐标越靠下(pM 越小)，离子浓度越高；故 pM < pM_eq 时 Q > Ksp（过饱和沉淀）
    const precipState: 'precipitate' | 'equilibrium' | 'unsaturated' =
      Math.abs(testPm - eqPmAtPh) < 0.15
        ? 'equilibrium'
        : testPm < eqPmAtPh
        ? 'precipitate'
        : 'unsaturated'

    const activePrecipLine = allPrecipLines.find((l) => l.config.id === precipId) || allPrecipLines[0]

    return {
      acid,
      ph,
      currentDist,
      speciesSorted,
      distSeries0,
      distSeries1,
      distSeries2,
      precipIon,
      testPm,
      eqPmAtPh: Math.round(eqPmAtPh * 100) / 100,
      precipState,
      allPrecipLines,
      activePrecipLine,
    }
  }, [acidId, ph, precipId, testPm])
}
