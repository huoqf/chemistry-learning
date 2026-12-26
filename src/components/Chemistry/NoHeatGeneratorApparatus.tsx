import React from 'react'
import { SCENE_COLORS, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'
import { ErlenmeyerFlaskApparatus } from './ErlenmeyerFlaskApparatus'
import { SeparatoryFunnelApparatus } from './SeparatoryFunnelApparatus'
import { computeNoHeatGeneratorGeometry } from './geometry/apparatusGeometry'

export interface NoHeatGeneratorApparatusProps {
  /** 发生装置水平中心 x (Design Space) */
  x: number
  /** 发生装置桌面基准线 y（baseY，锥形瓶底部落此处） */
  y: number
  /** 气体名称标识 */
  targetGas?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * NoHeatGeneratorApparatus — 固-液不加热锥形瓶发生装置 (高保真复合器材组)
 *
 * 高考标准规范：
 * - 锥形瓶底部精准落在桌面（y = baseY），不悬空
 * - 双孔橡皮塞密封，与锥形瓶瓶颈严密咬合
 * - 分液漏斗插入左孔（管口露在橡皮塞底面下方 6px 处悬空，不插入液面）
 * - 右孔出气口位于橡皮塞顶面，由全局路由引擎一笔画连贯贯通全链导管，零补丁
 *
 * 坐标约定：x = 装置中心，y = 桌面基准线
 */
export const NoHeatGeneratorApparatus: React.FC<NoHeatGeneratorApparatusProps> = ({
  x,
  y,
}) => {
  const geo = computeNoHeatGeneratorGeometry(x, y)

  return (
    <g id="no-heat-generator-group">
      {/* 1. 锥形瓶（底部 = baseY，稳立桌面；关闭自带橡皮塞以便三层穿塞遮挡） */}
      <ErlenmeyerFlaskApparatus
        x={geo.flaskLeft}
        y={geo.flaskTopY}
        width={geo.flaskW}
        height={geo.flaskH}
        fillLevel={0.4}
        fillColor={withAlpha(CHEMISTRY_COLORS.concentration, 0.3)}
        hasStopper={false}
      />

      {/* 2. 塞内层：分液漏斗 + 塞内出气管段 */}
      <SeparatoryFunnelApparatus
        x={geo.funnelLeft}
        y={geo.funnelTopY}
        width={geo.funnelW}
        height={geo.funnelTotalH}
        stemLength={geo.stemTotalLength}
        bottomFillLevel={0.8}
        bottomFillColor={withAlpha(SCENE_COLORS.reagent.acid, 0.4)}
      />
      <line
        x1={geo.rightHoleX}
        y1={geo.stopperBottomY + 10}
        x2={geo.rightHoleX}
        y2={geo.stopperTopY}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={6}
        strokeLinecap="square"
      />
      <line
        x1={geo.rightHoleX}
        y1={geo.stopperBottomY + 10}
        x2={geo.rightHoleX}
        y2={geo.stopperTopY}
        stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)}
        strokeWidth={3}
        strokeLinecap="square"
      />

      {/* 3. 中间层：双孔橡皮塞遮挡穿孔对接 */}
      <polygon
        points={`
          ${geo.neckLeft - 1},${geo.stopperTopY}
          ${geo.neckRight + 1},${geo.stopperTopY}
          ${geo.neckRight},${geo.stopperBottomY}
          ${geo.neckLeft},${geo.stopperBottomY}
        `}
        fill={SCENE_COLORS.stopper.rubberStopper}
        stroke={SCENE_COLORS.stopper.rubberStopperBorder}
        strokeWidth={1}
      />

      {/* 4. 塞外层：右孔短出气导管露口 */}
      <line
        x1={geo.rightHoleX}
        y1={geo.stopperTopY}
        x2={geo.rightHoleX}
        y2={geo.stopperTopY - 2}
        stroke={SCENE_COLORS.materials.glassBorder}
        strokeWidth={6}
        strokeLinecap="square"
      />
      <line
        x1={geo.rightHoleX}
        y1={geo.stopperTopY}
        x2={geo.rightHoleX}
        y2={geo.stopperTopY - 2}
        stroke={withAlpha(SCENE_COLORS.tube.glass, 0.85)}
        strokeWidth={3}
        strokeLinecap="square"
      />
    </g>
  )
}
