/**
 * 专题五实验装置几何锚点计算（薄重导出层）
 *
 * 唯一实现已上收至 `@/components/Chemistry/assembly/placementSolvers`，
 * 供全站所有实验页面复用。
 */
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
  getAlcoholLampPlacement,
  solveAlcoholLampPlacement,
  getIronSupportPoleCenterX,
  computeTiltedTubeWallPoint,
  solveIronStandForVessel,
  solveBeakerForFunnelTip,
  type ErlenmeyerStopperGeometry,
  type AlcoholLampPlacement,
  type IronStandPlacement,
  type FunnelBeakerPlacement,
} from '@/components/Chemistry'
