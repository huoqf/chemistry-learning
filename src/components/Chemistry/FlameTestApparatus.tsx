import React from 'react'
import {
  SCENE_COLORS,
  CANVAS_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'

export interface FlameTestApparatusProps {
  /** 定位基准 x（默认 420，兼容旧场景调用） */
  x?: number
  /** 定位基准 y（默认 240，兼容旧场景调用） */
  y?: number
  /** 蘸取试样灼烧次数（0 = 无色基准焰，>0 = 特征焰色） */
  dropCount: number
  /** 特征焰色（如 Na⁺ 黄色、K⁺ 浅紫色） */
  flameColor: string
  /** 火焰自然摇曳竖直缩放因子 */
  flameFlicker: number
  /** 是否置于蓝色钴玻璃后观察（K⁺ 滤除黄光） */
  hasCobaltGlass?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * FlameTestApparatus — 焰色试验标准装置（本生灯 + 光洁铂丝 + 可选蓝色钴玻璃滤光片）
 *
 * 适用高中化学场景：
 * - Na⁺（黄色）、K⁺（透过蓝色钴玻璃呈浅紫色）、Ca²⁺/Cu²⁺/Li⁺ 等焰色试验
 */
export const FlameTestApparatus: React.FC<FlameTestApparatusProps> = ({
  x = 420,
  y = 240,
  dropCount,
  flameColor,
  flameFlicker,
  hasCobaltGlass = false,
  font = (n) => n,
}) => {
  const baseFlameOuter = withAlpha(SCENE_COLORS.measurement.gasBuretteWater, 0.48)
  const baseFlameInner = withAlpha(SCENE_COLORS.measurement.gasBuretteWater, 0.72)
  const cobaltFill = withAlpha(SCENE_COLORS.industrialEquipment.electrolyticCell, 0.78)
  const cobaltShadow = withAlpha(SCENE_COLORS.industrialEquipment.electrolyticCell, 0.4)

  return (
    <g id="flame-test-apparatus" className="chem-flame-test-scene" transform={`translate(${x}, ${y})`}>
      {/* 本生灯底座与灯管（使用金属材质语义色） */}
      <g transform="translate(0, 180)">
        <ellipse
          cx={0}
          cy={30}
          rx={50}
          ry={12}
          fill={SCENE_COLORS.heatingAndSupport.ironSupport}
          stroke={SCENE_COLORS.heatingAndSupport.ironRing}
          strokeWidth={1.5}
        />
        <rect
          x={-35}
          y={15}
          width={70}
          height={15}
          fill={SCENE_COLORS.materials.iron}
        />
        <path
          d="M -8 15 L -6 -60 L 6 -60 L 8 15 Z"
          fill={SCENE_COLORS.materials.metal}
          stroke={SCENE_COLORS.materials.metalBorder}
          strokeWidth={1.5}
        />
        <rect
          x={-10}
          y={-64}
          width={20}
          height={6}
          rx={2}
          fill={SCENE_COLORS.heatingAndSupport.alcoholBlowtorch}
        />
      </g>

      {/* 本生灯动态火焰 */}
      <g transform={`translate(0, 110) scale(1, ${flameFlicker})`}>
        <path
          d="M 0 -85 Q -32 -20 0 0 Q 32 -20 0 -85 Z"
          fill={dropCount > 0 ? flameColor : baseFlameOuter}
          filter={`drop-shadow(0 0 14px ${
            dropCount > 0 ? withAlpha(flameColor, 0.7) : baseFlameOuter
          })`}
          opacity={0.92}
        />
        <path
          d="M 0 -55 Q -18 -15 0 0 Q 18 -15 0 -55 Z"
          fill={dropCount > 0 ? withAlpha(flameColor, 0.8) : baseFlameInner}
        />
        <path d="M 0 -25 Q -8 -8 0 0 Q 8 -8 0 -25 Z" fill={CANVAS_COLORS.white} opacity={0.85} />
      </g>

      {/* 光洁铂丝 */}
      <g transform="translate(-60, 50)">
        <rect
          x={-110}
          y={-4}
          width={90}
          height={8}
          rx={3}
          fill={SCENE_COLORS.materials.asbestos}
          stroke={SCENE_COLORS.materials.metalBorder}
          strokeWidth={1.2}
        />
        <line
          x1={-20}
          y1={0}
          x2={55}
          y2={0}
          stroke={SCENE_COLORS.materials.metalSheen}
          strokeWidth={2}
        />
        <circle cx={58} cy={0} r={4} fill="none" stroke={CANVAS_COLORS.white} strokeWidth={2} />
        <text
          x={-65}
          y={-12}
          fontSize={font(FONT.annotation)}
          fill={CANVAS_COLORS.textMuted}
          textAnchor="middle"
        >
          光洁铂丝 (蘸取试样外焰灼烧)
        </text>
      </g>

      {/* 蓝色钴玻璃滤光片 (K⁺ 专属) */}
      {hasCobaltGlass && (
        <g transform="translate(55, 45)">
          <rect
            x={-15}
            y={-50}
            width={58}
            height={90}
            rx={4}
            fill={cobaltFill}
            stroke={CANVAS_COLORS.objectStroke}
            strokeWidth={2}
            filter={`drop-shadow(0 4px 12px ${cobaltShadow})`}
          />
          <text
            x={14}
            y={55}
            textAnchor="middle"
            fontSize={font(FONT.annotation)}
            fill={CANVAS_COLORS.objectStroke}
            fontWeight="bold"
          >
            蓝色钴玻璃
          </text>
        </g>
      )}
    </g>
  )
}
