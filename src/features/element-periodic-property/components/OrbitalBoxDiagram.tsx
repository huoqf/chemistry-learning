import React from 'react'
import { CANVAS_COLORS, CHART_COLORS, CHEMISTRY_COLORS, identityFontScaler } from '@/theme'
import type { OrbitalSubshellGroup } from '../types'

interface OrbitalBoxDiagramProps {
  orbitalGroups: OrbitalSubshellGroup[]
  highlightedSubshell?: string | null
  font?: (size: number) => number
}

const BOX_W = 42
const BOX_H = 42
const GROUP_GAP = 16
const ROW_HEIGHT = 76
const MAX_ROW_WIDTH = 400

interface PositionedGroup {
  group: OrbitalSubshellGroup
  x: number
  y: number
  width: number
}

export const OrbitalBoxDiagram: React.FC<OrbitalBoxDiagramProps> = ({
  orbitalGroups,
  highlightedSubshell = null,
  font = identityFontScaler,
}) => {
  if (orbitalGroups.length === 0) {
    return (
      <div className="flex-1 min-h-[210px] p-4 border border-slate-200 rounded-lg flex items-center justify-center text-center text-xs text-slate-500">
        等待电子按构造原理逐级填入轨道（或该微粒无核外电子）。
      </div>
    )
  }

  // 流式排版：同能级（s=1框, p=3连框, d=5连框）整体作为一个原子块，绝不跨行拆断简并轨道
  const positioned: PositionedGroup[] = []
  let curX = 12
  let curY = 16
  let maxRow = 1

  orbitalGroups.forEach((group) => {
    const groupW = group.boxes.length * BOX_W
    if (curX > 12 && curX + groupW > MAX_ROW_WIDTH) {
      curX = 12
      curY += ROW_HEIGHT
      maxRow += 1
    }
    positioned.push({ group, x: curX, y: curY, width: groupW })
    curX += groupW + GROUP_GAP
  })

  const svgHeight = Math.max(130, maxRow * ROW_HEIGHT + 24)

  return (
    <div className="flex-1 min-h-[210px] p-3 border border-slate-200 rounded-lg flex items-center justify-center">
      <svg viewBox={`0 0 420 ${svgHeight}`} className="w-full h-auto max-h-full">
        {positioned.map(({ group, x, y, width }) => {
          const allFull = group.boxes.every((b) => b.isFull)
          const hasUnpaired = group.boxes.some((b) => b.isHalf)
          const isHighlighted = highlightedSubshell === group.subshellLabel
          const borderColor = isHighlighted
            ? CHEMISTRY_COLORS.temperature
            : group.isValence
            ? hasUnpaired
              ? CHEMISTRY_COLORS.equilibrium
              : CANVAS_COLORS.objectStroke
            : CANVAS_COLORS.axis

          const fillColor = isHighlighted
            ? CANVAS_COLORS.objectFillWarm
            : group.isValence
            ? allFull
              ? CANVAS_COLORS.objectFill
              : CANVAS_COLORS.objectFillWarm
            : CANVAS_COLORS.white

          return (
            <g key={group.subshellLabel} transform={`translate(${x}, ${y})`}>
              {/* 外框底板 */}
              <rect
                x={0}
                y={0}
                width={width}
                height={BOX_H}
                rx={4}
                fill={fillColor}
                stroke={borderColor}
                strokeWidth={isHighlighted ? 2.4 : group.isValence ? 2 : 1.4}
              />

              {/* 简并轨道内部紧挨分隔线 */}
              {group.boxes.slice(1).map((_, sepIdx) => {
                const sx = (sepIdx + 1) * BOX_W
                return (
                  <line
                    key={sepIdx}
                    x1={sx}
                    y1={0}
                    x2={sx}
                    y2={BOX_H}
                    stroke={borderColor}
                    strokeWidth={1.2}
                  />
                )
              })}

              {/* 每个轨道内的电子自旋箭头 */}
              {group.boxes.map((box, bIdx) => {
                const cx = bIdx * BOX_W
                return (
                  <g key={box.label} transform={`translate(${cx}, 0)`}>
                    {box.electrons.includes('up') && (
                      <g transform="translate(14, 7)">
                        <line
                          x1={0}
                          y1={28}
                          x2={0}
                          y2={5}
                          stroke={CHART_COLORS.primary}
                          strokeWidth={2.6}
                          strokeLinecap="round"
                        />
                        <polygon points="0,0 -4,7 4,7" fill={CHART_COLORS.primary} />
                      </g>
                    )}
                    {box.electrons.includes('down') && (
                      <g transform="translate(28, 7)">
                        <line
                          x1={0}
                          y1={2}
                          x2={0}
                          y2={25}
                          stroke={CHEMISTRY_COLORS.temperature}
                          strokeWidth={2.6}
                          strokeLinecap="round"
                        />
                        <polygon points="0,29 -4,22 4,22" fill={CHEMISTRY_COLORS.temperature} />
                      </g>
                    )}
                  </g>
                )
              })}

              {/* 规范能级标签（如 2p、3d、4s） */}
              <text
                x={width / 2}
                y={BOX_H + 18}
                textAnchor="middle"
                fill={
                  isHighlighted
                    ? CANVAS_COLORS.dangerDark
                    : group.isValence
                    ? CANVAS_COLORS.objectStroke
                    : CANVAS_COLORS.labelTextLight
                }
                fontSize={font(13.5)}
                fontWeight="bold"
              >
                {group.subshellLabel}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
