import React from 'react'
import {
  SCENE_COLORS,
  CANVAS_COLORS,
  FONT,
  withAlpha,
} from '@/theme'

interface FlameTestApparatusProps {
  dropCount: number
  flameColor: string
  flameFlicker: number
  hasCobaltGlass?: boolean
  font: (size: number) => number
}

/** 焰色试验专属物理场景（本生灯 + 光洁铂丝 + 可选蓝色钴玻璃滤光片） */
export const FlameTestApparatus: React.FC<FlameTestApparatusProps> = ({
  dropCount,
  flameColor,
  flameFlicker,
  hasCobaltGlass = false,
  font,
}) => {
  return (
    <g className="chem-flame-test-scene" transform="translate(420, 240)">
      {/* 本生灯底座与灯管 */}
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
          fill={SCENE_COLORS.heatingAndSupport.waterBath}
        />
        <path
          d="M -8 15 L -6 -60 L 6 -60 L 8 15 Z"
          fill={SCENE_COLORS.heatingAndSupport.testTubeRack}
          stroke={SCENE_COLORS.materials.wood}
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

      {/* 本生灯动态火焰（随 animTime 轻微摇曳，光晕匹配特征焰色） */}
      <g transform={`translate(0, 110) scale(${1}, ${flameFlicker})`}>
        <path
          d="M 0 -85 Q -32 -20 0 0 Q 32 -20 0 -85 Z"
          fill={dropCount > 0 ? flameColor : 'rgba(147, 197, 253, 0.45)'}
          filter={`drop-shadow(0 0 14px ${
            dropCount > 0 ? withAlpha(flameColor, 0.7) : 'rgba(147, 197, 253, 0.4)'
          })`}
          opacity={0.92}
        />
        <path
          d="M 0 -55 Q -18 -15 0 0 Q 18 -15 0 -55 Z"
          fill={dropCount > 0 ? withAlpha(flameColor, 0.8) : 'rgba(96, 165, 250, 0.7)'}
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
          stroke={SCENE_COLORS.titrationAndMeasurement.balance}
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

      {/* 蓝色钴玻璃滤光片 (K+ 专属) */}
      {hasCobaltGlass && (
        <g transform="translate(55, 45)">
          <rect
            x={-15}
            y={-50}
            width={58}
            height={90}
            rx={4}
            fill="rgba(30, 58, 138, 0.78)"
            stroke={CANVAS_COLORS.objectStroke}
            strokeWidth={2}
            filter="drop-shadow(0 4px 12px rgba(30, 58, 138, 0.4))"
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
