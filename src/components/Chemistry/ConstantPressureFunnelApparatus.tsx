import { useId } from 'react'
import { SCENE_COLORS, STROKE, withAlpha } from '@/theme'
import type { FontScaler } from '@/theme'

export interface ConstantPressureFunnelApparatusProps {
  /** 器材左上角 x（设计坐标） */
  x: number
  /** 器材左上角 y（设计坐标） */
  y: number
  /** 器材总宽度（含右侧恒压支管，默认 110） */
  width?: number
  /** 器材总高度（默认 210） */
  height?: number
  /** 液体填充比例 0~1 */
  fillLevel?: number
  /** 液体颜色 */
  fillColor?: string
  /** 旋塞是否打开 */
  isOpen?: boolean
  /** 顶部是否加磨砂玻璃塞 */
  hasStopper?: boolean
  /** 恒压侧支管朝向：'right'（默认，向后兼容）| 'left'（用于三颈烧瓶左口避让冷凝管） */
  sideTubeSide?: 'right' | 'left'
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * ConstantPressureFunnelApparatus — 高考标准一体化恒压滴液漏斗组件
 *
 * 规范与高考考点：
 * - 侧支管上端连通漏斗上颈气相、下端直接焊在**旋塞下方的单颈下管**上
 * - 只需穿过**单孔橡皮塞**即可实现上下气压平衡，无需额外打孔
 */
export function ConstantPressureFunnelApparatus({
  x,
  y,
  width = 110,
  height = 210,
  fillLevel = 0.55,
  fillColor = withAlpha(SCENE_COLORS.reagent.solution, 0.45),
  isOpen = false,
  hasStopper = true,
  sideTubeSide = 'right',
}: ConstantPressureFunnelApparatusProps) {
  const w = width
  const h = height
  // 主体漏斗根据支管朝向偏左或偏右，为恒压支管留出空间
  const isLeftTube = sideTubeSide === 'left'
  const bodyCenterX = Math.round(w * (isLeftTube ? 0.6 : 0.4))
  const neckW = Math.round(w * 0.2)
  const neckH = 22
  const neckLeft = bodyCenterX - neckW / 2
  const neckRight = bodyCenterX + neckW / 2

  const bulbTopY = neckH
  const bulbH = Math.round(h * 0.42)
  const bulbBottomY = bulbTopY + bulbH
  const valveY = bulbBottomY + 12
  const stemW = 8
  const stemLeft = bodyCenterX - stemW / 2
  const stemRight = bodyCenterX + stemW / 2
  const tipCutY = h - 10

  // 恒压侧支管坐标：从上颈侧焊出，绕过球腹与旋塞，在旋塞下方汇入单颈
  const sideJoinTopY = Math.round(neckH * 0.55)
  const sideTubeX = isLeftTube ? 12 : w - 12
  const sideJoinBotY = valveY + 20

  const funnelPath = `
    M ${neckLeft} ${neckH}
    L ${neckRight} ${neckH}
    C ${bodyCenterX + w * 0.36} ${bulbTopY + bulbH * 0.28}, ${bodyCenterX + w * 0.32} ${bulbTopY + bulbH * 0.72}, ${stemRight} ${bulbBottomY}
    L ${stemRight} ${h}
    L ${stemLeft} ${tipCutY}
    L ${stemLeft} ${bulbBottomY}
    C ${bodyCenterX - w * 0.32} ${bulbTopY + bulbH * 0.72}, ${bodyCenterX - w * 0.36} ${bulbTopY + bulbH * 0.28}, ${neckLeft} ${neckH}
    Z
  `

  const sideTubePath = isLeftTube
    ? `M ${neckLeft + 1} ${sideJoinTopY} L ${sideTubeX} ${sideJoinTopY} L ${sideTubeX} ${sideJoinBotY} L ${stemLeft + 1} ${sideJoinBotY}`
    : `M ${neckRight - 1} ${sideJoinTopY} L ${sideTubeX} ${sideJoinTopY} L ${sideTubeX} ${sideJoinBotY} L ${stemRight - 1} ${sideJoinBotY}`
  const clipId = `cp-funnel-clip-${useId().replace(/:/g, '')}`
  const effFill = Math.max(0, Math.min(1, fillLevel))

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={funnelPath} />
        </clipPath>
      </defs>

      {/* 1. 一体化恒压侧支管（双壁玻璃质感） */}
      <path
        d={sideTubePath}
        fill="none"
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={7}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={sideTubePath}
        fill="none"
        stroke={withAlpha(SCENE_COLORS.materials.glass, 0.85)}
        strokeWidth={3.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* 2. 上口颈部与磨砂塞 */}
      <rect
        x={neckLeft - 1}
        y={0}
        width={neckW + 2}
        height={neckH}
        fill={withAlpha(SCENE_COLORS.separationAndPurification.separatoryFunnel, 0.35)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.reference}
      />

      {/* 3. 滴液漏斗主腔与单颈下管 */}
      <path
        d={funnelPath}
        fill={withAlpha(SCENE_COLORS.separationAndPurification.separatoryFunnel, 0.35)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth={STROKE.objectLine}
      />

      {/* 4. 内部液体（关塞时止于旋塞处，开塞时充满下管） */}
      {effFill > 0 && (() => {
        const liquidTopY = bulbTopY + bulbH * (1 - effFill)
        const liquidBottomY = isOpen ? h : valveY
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect
              x={0}
              y={liquidTopY}
              width={w}
              height={Math.max(0, liquidBottomY - liquidTopY)}
              fill={fillColor}
            />
          </g>
        )
      })()}

      {/* 5. 玻璃旋塞（开启竖直、关闭水平） */}
      <g transform={`translate(${bodyCenterX}, ${valveY})`}>
        <rect
          x={-neckW * 0.85}
          y={-5}
          width={neckW * 1.7}
          height={10}
          rx={2}
          fill={SCENE_COLORS.materials.glass}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth={STROKE.reference}
        />
        <line
          x1={isOpen ? 0 : -8}
          y1={isOpen ? -8 : 0}
          x2={isOpen ? 0 : 8}
          y2={isOpen ? 8 : 0}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth={STROKE.objectThin}
          strokeLinecap="round"
        />
      </g>

      {/* 6. 顶部磨砂玻璃塞 */}
      {hasStopper && (
        <polygon
          points={`${neckLeft - 2},-8 ${neckRight + 2},-8 ${neckRight},2 ${neckLeft},2`}
          fill={SCENE_COLORS.materials.glass}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth={STROKE.reference}
        />
      )}
    </g>
  )
}
