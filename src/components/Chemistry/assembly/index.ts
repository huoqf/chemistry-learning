export {
  createOrthogonalTubingPath,
  type TubingEndpoint,
  type OrthogonalTubingOptions,
} from './tubingRouter'

export {
  getErlenmeyerStopperGeometry,
  getBeakerLiquidSurfaceY,
  getVolumetricMarkY,
  computeTiltedTubeMouth,
  getTestTubeLiquidSurfaceY,
  getSphericalDryingTubeHolderHeight,
  getEvaporatingDishBottomY,
  computeTiltedTubeBottom,
  getAlcoholLampFlameTipY,
  solveAlcoholLampPlacement,
  getAlcoholLampPlacement,
  getIronSupportPoleCenterX,
  computeTiltedTubeWallPoint,
  solveIronStandForVessel,
  solveBeakerForFunnelTip,
  type ErlenmeyerStopperGeometry,
  type AlcoholLampPlacement,
  type IronStandPlacement,
  type FunnelBeakerPlacement,
} from './placementSolvers'

export {
  checkBenchSeating,
  checkFlameContact,
  checkClampOuterWall,
  checkFunnelTipBeakerWall,
  checkPortConnection,
  collectApparatusInvariantIssues,
  type ApparatusInvariantIssue,
} from './invariants'
