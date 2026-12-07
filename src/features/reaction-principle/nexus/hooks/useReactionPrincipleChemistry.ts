import { useMemo } from 'react'
import { REACTION_SYSTEMS } from '../data/reactionSystems'
import {
  buildBoltzmannData,
  buildEnergyProfile,
  buildKineticsCurvesData,
  buildLeChatelierHistory,
} from './kineticsSolvers'
import {
  buildAlphaTpData,
  buildCompetitionData,
  buildEquilibriumFlagsAndFeedData,
  buildSpontaneityData,
  buildVantHoffAndRateData,
} from './equilibriumSolvers'
import type { NexusParams } from '../types'

export { REACTION_SYSTEMS }

export function useReactionPrincipleChemistry(params: NexusParams) {
  const system = REACTION_SYSTEMS[params.reactionId] || REACTION_SYSTEMS['no2-n2o4']

  const energyProfile = useMemo(
    () => buildEnergyProfile(system, params.catalyst),
    [system, params.catalyst],
  )

  const boltzmannData = useMemo(
    () => buildBoltzmannData(system, params.temperature, energyProfile.eaForward),
    [system, params.temperature, energyProfile.eaForward],
  )

  const vantHoffData = useMemo(
    () =>
      buildVantHoffAndRateData(
        system,
        energyProfile.eaForward,
        energyProfile.eaReverse,
        params.temperature,
      ),
    [system, energyProfile.eaForward, energyProfile.eaReverse, params.temperature],
  )

  const alphaTpData = useMemo(
    () => buildAlphaTpData(system, params.temperature, params.pressure),
    [system, params.temperature, params.pressure],
  )

  const spontaneityData = useMemo(
    () => buildSpontaneityData(system, params.temperature),
    [system, params.temperature],
  )

  const kineticsCurvesData = useMemo(
    () =>
      buildKineticsCurvesData(
        system,
        params.temperature,
        params.pressure,
        params.catalyst,
        params.kineticsCompareMode,
      ),
    [system, params.temperature, params.pressure, params.catalyst, params.kineticsCompareMode],
  )

  const equilibriumFlagsData = useMemo(
    () =>
      buildEquilibriumFlagsAndFeedData(
        system,
        params.temperature,
        params.pressure,
        params.feedRatio,
        params.vesselMode,
      ),
    [system, params.temperature, params.pressure, params.feedRatio, params.vesselMode],
  )

  const competitionData = useMemo(
    () =>
      buildCompetitionData(
        system,
        params,
        vantHoffData.currentLnK,
        vantHoffData.currentKDisplay,
      ),
    [system, params, vantHoffData.currentLnK, vantHoffData.currentKDisplay],
  )

  const history = useMemo(() => buildLeChatelierHistory(system, params), [system, params])

  return {
    system,
    eaForward: energyProfile.eaForward,
    eaReverse: energyProfile.eaReverse,
    isMultistep: energyProfile.isMultistep,
    tsPoints: energyProfile.tsPoints,
    stepBarriers: energyProfile.stepBarriers,
    rdsIndex: energyProfile.rdsIndex,
    boltzmannData,
    vantHoffData,
    alphaTpData,
    spontaneityData,
    kineticsCurvesData,
    equilibriumFlagsData,
    competitionData,
    history,
  }
}

export type ReactionPrincipleChemistryResult = ReturnType<typeof useReactionPrincipleChemistry>
