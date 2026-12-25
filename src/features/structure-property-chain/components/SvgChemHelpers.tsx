import React from 'react'
import { CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import { wrapShortSvgText } from './svgChemUtils'

/**
 * 标准上下堆叠大 π 键符号渲染组件（避免 Windows 字体下 Unicode ₘ/ⁿ/₃⁴ 错位）
 */
export const PiNotationSvg: React.FC<{
  x: number
  y: number
  m: number
  n: number
  count?: number
  color?: string
  font: (base: number) => number
  size?: number
  textAnchor?: 'start' | 'middle' | 'end'
}> = ({
  x,
  y,
  m,
  n,
  count = 1,
  color = CHEMISTRY_COLORS.rateForward,
  font,
  size = 18,
  textAnchor = 'start',
}) => {
  const prefixWidth = count > 1 ? size * 1.45 : 0
  const baseX = textAnchor === 'middle' ? x - size * 0.45 - prefixWidth / 2 : x
  return (
    <g>
      {count > 1 && (
        <text
          x={baseX}
          y={y}
          fill={color}
          fontSize={font(Math.max(12, size * 0.9))}
          fontWeight="bold"
        >
          {count}×
        </text>
      )}
      <text
        x={baseX + prefixWidth}
        y={y}
        fill={color}
        fontSize={font(Math.max(13, size))}
        fontWeight="bold"
      >
        Π
      </text>
      <text
        x={baseX + prefixWidth + size * 0.72}
        y={y - size * 0.42}
        fill={color}
        fontSize={font(Math.max(11.5, size * 0.68))}
        fontWeight="bold"
      >
        {n}
      </text>
      <text
        x={baseX + prefixWidth + size * 0.72}
        y={y + size * 0.24}
        fill={color}
        fontSize={font(Math.max(11.5, size * 0.68))}
        fontWeight="bold"
      >
        {m}
      </text>
    </g>
  )
}

/**
 * 相态指示胶囊（用于晶体熔沸点升温动画）
 */
export const PhaseStateBadge: React.FC<{
  x: number
  y: number
  melted: boolean
  phaseLabel: '熔点' | '沸点' | '升华点'
  font: (base: number) => number
}> = ({ x, y, melted, phaseLabel, font }) => {
  const label = !melted
    ? phaseLabel === '沸点'
      ? '液态分子'
      : '固态振动'
    : phaseLabel === '升华点'
    ? '已升华'
    : phaseLabel === '沸点'
    ? '已汽化'
    : '已熔化'
  const col = melted ? CHEMISTRY_COLORS.rateReverse : CHEMISTRY_COLORS.reactionRate
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={-12}
        width={68}
        height={22}
        rx={11}
        fill={withAlpha(col, 0.14)}
        stroke={col}
        strokeWidth={1.2}
      />
      <text
        x={34}
        y={3}
        textAnchor="middle"
        fill={col}
        fontSize={font(SVG_TEXT_ROLE.caption)}
        fontWeight="bold"
      >
        {label}
      </text>
    </g>
  )
}

/**
 * 极简状态说明条底板
 */
export const SceneFooterNote: React.FC<{
  text: string
  x?: number
  y?: number
  width?: number
  height?: number
  accentColor?: string
  font: (base: number) => number
}> = ({
  text,
  x = 40,
  y = 562,
  width = 760,
  height = 58,
  accentColor = CHEMISTRY_COLORS.reactionRate,
  font,
}) => {
  const lines = wrapShortSvgText(text, 76).slice(0, 2)
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={10}
        fill={withAlpha(accentColor, 0.08)}
        stroke={withAlpha(accentColor, 0.45)}
        strokeWidth={1.4}
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={width / 2}
          y={lines.length === 1 ? height / 2 + 5 : 22 + i * 22}
          textAnchor="middle"
          fill={colors.neutral[700]}
          fontSize={font(SVG_TEXT_ROLE.formula)}
        >
          {line}
        </text>
      ))}
    </g>
  )
}
