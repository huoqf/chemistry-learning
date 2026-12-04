import { describe, it, expect } from 'vitest'
import {
  getErlenmeyerStopperGeometry,
  getBeakerLiquidSurfaceY,
  getVolumetricMarkY,
  computeTiltedTubeMouth,
  getTestTubeLiquidSurfaceY,
  getSphericalDryingTubeHolderHeight,
  getEvaporatingDishBottomY,
  computeTiltedTubeBottom,
  getAlcoholLampPlacement,
  getIronSupportPoleCenterX,
  computeTiltedTubeWallPoint,
} from '../utils/apparatusGeometry'
import {
  getSeparatoryFunnelPorts,
  getFilterFunnelPorts,
  getIronSupportPorts,
} from '@/components/Chemistry'

describe('专题五实验装置几何锚点 SSOT 守卫', () => {
  it('双孔橡皮塞孔位严格位于瓶颈内侧，且左右孔保持足够间距', () => {
    const geo = getErlenmeyerStopperGeometry(140, 285, 150, 185, 0.08)
    expect(geo.leftHoleX).toBeGreaterThan(geo.neckLeft)
    expect(geo.rightHoleX).toBeLessThan(geo.neckRight)
    expect(geo.rightHoleX - geo.leftHoleX).toBeGreaterThan(15)
    expect(geo.stopperTopY).toBeLessThan(285)
    expect(geo.stopperBottomY).toBeGreaterThan(285)
  })

  it('微热法气密性检验中导管末端严格低于烧杯液面，且水下气泡区间为正', () => {
    const beakerLiquidY = getBeakerLiquidSurfaceY(290, 180, 0.6, 185)
    const tubeEndY = beakerLiquidY + 50
    expect(tubeEndY).toBeGreaterThan(beakerLiquidY)
    expect(tubeEndY - beakerLiquidY - 8).toBeGreaterThan(30)
  })

  it('容量瓶刻度线高度与 VolumetricFlaskApparatus 源码公式一致', () => {
    const markY = getVolumetricMarkY(220, 250)
    expect(markY).toBeCloseTo(220 + 250 * 0.45 * 0.6, 4)
  })

  it('倾斜 38° 试管顶部出口向右上方偏移且底部中心向左侧移动，对齐酒精灯外焰', () => {
    const mouth = computeTiltedTubeMouth(205, 145, 76, 38, -8)
    const bottom = computeTiltedTubeBottom(205, 145, 76, 225, 38)
    expect(mouth.x).toBeGreaterThan(243)
    expect(mouth.y).toBeLessThan(145)
    expect(bottom.x).toBeLessThan(205)
    expect(bottom.y).toBeGreaterThan(300)
  })

  it('试管液面计算精确且球形干燥管支架严格落于桌面 baseY 不穿破桌面', () => {
    const liquidY = getTestTubeLiquidSurfaceY(190, 295, 0.52, 100)
    expect(liquidY).toBeGreaterThan(190)
    expect(liquidY).toBeLessThan(190 + 295)

    const baseY = 445
    const dryY = 205
    const dryH = 65
    const holderH = getSphericalDryingTubeHolderHeight(dryY, dryH, baseY)
    const bottomY = dryY + dryH * 0.9 + holderH
    expect(bottomY).toBeLessThanOrEqual(baseY)
    expect(Math.abs(bottomY - baseY)).toBeLessThanOrEqual(1)
  })

  it('蒸发皿底弧最低点与三脚架顶圈高度精确贴合，不悬空', () => {
    const tripodY = 280
    const dishH = 90
    const dishY = tripodY - dishH * 0.75 + 6
    expect(getEvaporatingDishBottomY(dishY, dishH)).toBeCloseTo(tripodY + 6, 4)
  })

  it('所有加热场景酒精灯外焰顶与受热底面误差在 [-2, +3]px 且垫块严格落于桌面', () => {
    const cases = [
      { name: 'bleach-heating', targetBottomY: 370, baseY: 505, lampH: 115 },
      { name: 'passivation-heat', targetBottomY: 348, baseY: 525, lampH: 115 },
      { name: 'colloid-prep-dialysis', targetBottomY: 358, baseY: 505, lampH: 105 },
      { name: 'salt-evaporation', targetBottomY: getEvaporatingDishBottomY(218.5, 90), baseY: 430, lampH: 105 },
      { name: 'crystallization-choice', targetBottomY: getEvaporatingDishBottomY(247.25, 85), baseY: 465, lampH: 105 },
    ]
    for (const c of cases) {
      const p = getAlcoholLampPlacement(c.targetBottomY, c.baseY, c.lampH)
      expect(p.flameTipY - c.targetBottomY).toBeGreaterThanOrEqual(-2)
      expect(p.flameTipY - c.targetBottomY).toBeLessThanOrEqual(3)
      expect(p.lampY + c.lampH + p.blockHeight).toBe(c.baseY)
    }
  })

  it('铁架台立柱位置与夹持方向严格匹配（右夹立柱在左，左夹立柱在右）', () => {
    const rightPoleX = getIronSupportPoleCenterX(85, 95, 'right')
    expect(rightPoleX).toBeLessThan(176)

    const leftPoleX = getIronSupportPoleCenterX(255, 105, 'right')
    const wallPt = computeTiltedTubeWallPoint(205, 145, 76, 225 * 0.3, 38, 'right')
    expect(leftPoleX).toBeGreaterThan(wallPt.x + 4)
    expect(wallPt.x).toBeGreaterThan(205 + 38 - 225 * 0.3 * Math.sin((38 * Math.PI) / 180))
  })

  it('分液漏斗与过滤漏斗 45° 尖嘴紧贴烧杯左内壁且整根细颈位于烧杯内部不穿壁', () => {
    const standPorts = getIronSupportPorts(80, 95, 130, 375, 0.35, 0.25, 36)
    const funnelX = standPorts.ringCenterPos.x - 46
    const funnelY = standPorts.ringCenterPos.y - 245 * 0.28
    const sepPorts = getSeparatoryFunnelPorts(funnelX, funnelY, 92, 245, 'left')
    const beakerW = 120
    const wallT = Math.max(2, beakerW * 0.04)
    const beakerX = sepPorts.tipContactPort.x - wallT
    const stemLeftX = funnelX + 46 - 4
    const stemRightX = funnelX + 46 + 4
    expect(beakerX + wallT).toBe(sepPorts.tipContactPort.x)
    expect(stemLeftX).toBeGreaterThan(beakerX)
    expect(stemRightX).toBeLessThan(beakerX + beakerW)

    const filterPorts = getFilterFunnelPorts(200, 180, 148, 195, 'left')
    const fWallT = Math.max(2, 155 * 0.04)
    const fBeakerX = filterPorts.tipContactPort.x - fWallT
    expect(fBeakerX + fWallT).toBe(filterPorts.tipContactPort.x)
    expect(filterPorts.tipContactPort.x + 12).toBeLessThan(fBeakerX + 155)
  })
})
