import { useId } from 'react'
import { SCENE_COLORS, withAlpha, STROKE } from '@/theme'
import type { FontScaler } from '@/theme'

export interface BuchnerFunnelApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材宽度（设计单位，默认 100） */
  width?: number
  /** 器材高度（设计单位，默认 160） */
  height?: number
  /** 抽滤瓶内部滤液高度比例 0~1 */
  fillLevel?: number
  /** 是否在漏斗内留有晶体滤饼 */
  hasFilterCake?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * BuchnerFunnelApparatus — 布氏漏斗与抽滤瓶组件
 *
 * 适用高中化学场景：
 * - 减压抽滤（阿司匹林制备、重结晶提纯，高考工业流程压轴常考）
 *
 * 颜色：`SCENE_COLORS.separationAndPurification.buchnerFunnel` / `suctionFlask`
 */
export function BuchnerFunnelApparatus({
  x,
  y,
  width = 100,
  height = 160,
  fillLevel = 0.35,
  hasFilterCake = true,
}: BuchnerFunnelApparatusProps) {
  const clipId = `buchner-flask-clip-${useId().replace(/:/g, '')}`
  const w = width
  const h = height
  const isTiny = w < 40

  const funnelH = h * 0.35
  const flaskH = h * 0.65
  const neckW = w * 0.3
  const neckLeft = (w - neckW) / 2
  const neckRight = w - neckLeft
  const stemLeft = neckLeft + neckW * 0.34
  const stemRight = neckRight - neckW * 0.34
  const stemTipBottomY = funnelH + 28
  const flaskPath = `
    M ${neckLeft} ${funnelH}
    L ${neckRight} ${funnelH}
    L ${neckRight} ${funnelH + 15}
    L ${w} ${h - 10}
    Q ${w} ${h} ${w - 10} ${h}
    L 10 ${h}
    Q 0 ${h} 0 ${h - 10}
    L ${neckLeft} ${funnelH + 15}
    Z
  `

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={flaskPath} />
        </clipPath>
      </defs>

      {/* 1. 抽滤瓶主体 (具支抽滤瓶) */}
      <path
        d={flaskPath}
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.4)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
      />

      {/* 抽滤瓶侧抽气口 (连接安全瓶/抽气泵) */}
      <rect
        x={neckRight - 2}
        y={funnelH + 8}
        width={16}
        height={6}
        fill={SCENE_COLORS.materials.glass}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.reference}
      />

      {/* 滤液（使用 clipPath 严格裁剪在斜壁抽滤瓶内） */}
      {fillLevel > 0 && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            x={0}
            y={h - (flaskH - 20) * Math.min(1, Math.max(0, fillLevel))}
            width={w}
            height={flaskH}
            fill={SCENE_COLORS.reagent.solution}
            opacity={0.8}
          />
        </g>
      )}

      {/* 2. 漏斗下端细管（45° 斜切开口背向右侧抽气支管口，即斜口朝左、长边朝右） */}
      <path
        d={`
          M ${stemLeft} ${funnelH * 0.78}
          L ${stemRight} ${funnelH * 0.78}
          L ${stemRight} ${stemTipBottomY}
          L ${stemLeft} ${stemTipBottomY - 8}
          Z
        `}
        fill={SCENE_COLORS.separationAndPurification.buchnerFunnel}
        stroke={SCENE_COLORS.materials.wood}
        strokeWidth={STROKE.objectThin}
      />

      {/* 3. 单孔橡胶塞密封圈（绘制于漏斗颈上方以完成密封遮挡） */}
      <polygon
        points={`${neckLeft - 1},${funnelH - 6} ${neckRight + 1},${funnelH - 6} ${neckRight - 1},${funnelH + 8} ${neckLeft + 1},${funnelH + 8}`}
        fill={SCENE_COLORS.stopper.rubberStopper}
        stroke={SCENE_COLORS.stopper.rubberStopperBorder}
        strokeWidth={STROKE.reference}
      />

      {/* 4. 瓷质布氏漏斗上部主体 */}
      <polygon
        points={`
          ${w * 0.1}, 0
          ${w * 0.9}, 0
          ${w * 0.9}, ${funnelH * 0.5}
          ${stemRight}, ${funnelH * 0.78}
          ${stemLeft}, ${funnelH * 0.78}
          ${w * 0.1}, ${funnelH * 0.5}
        `}
        fill={SCENE_COLORS.separationAndPurification.buchnerFunnel}
        stroke={SCENE_COLORS.materials.wood}
        strokeWidth={STROKE.objectLine}
        strokeLinejoin="round"
      />

      {/* 多孔瓷滤板 */}
      <line
        x1={w * 0.12}
        y1={funnelH * 0.5}
        x2={w * 0.88}
        y2={funnelH * 0.5}
        stroke={SCENE_COLORS.materials.wood}
        strokeWidth={STROKE.objectThin}
        strokeDasharray="3 3"
      />

      {/* 漏斗内滤纸与晶体滤饼 */}
      {hasFilterCake && !isTiny && (
        <g>
          {/* 滤纸 */}
          <line
            x1={w * 0.15}
            y1={funnelH * 0.46}
            x2={w * 0.85}
            y2={funnelH * 0.46}
            stroke={SCENE_COLORS.materials.glassHighlight}
            strokeWidth={STROKE.objectThin}
          />
          {/* 晶体滤饼 */}
          <rect
            x={w * 0.2}
            y={funnelH * 0.28}
            width={w * 0.6}
            height={funnelH * 0.18}
            fill={SCENE_COLORS.reagent.precipitate}
            opacity={0.92}
            rx={1}
          />
        </g>
      )}
    </g>
  )
}
