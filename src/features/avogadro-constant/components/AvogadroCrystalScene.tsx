import React from 'react'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import { easeInOutQuad, easeOutCubic, stageProgress } from '../hooks/avogadroStages'
import type { AvogadroParams } from '../types'

interface AvogadroCrystalSceneProps {
  structureItem: AvogadroParams['structureItem']
  animTime: number
  font: FontScaler
}

/**
 * 在共价键或氢键中点绘制红色均摊切割线与 `×1/2` 徽标
 */
const BondShareMarker: React.FC<{
  x1: number
  y1: number
  x2: number
  y2: number
  visibleProgress: number
  font: FontScaler
}> = ({ x1, y1, x2, y2, visibleProgress, font }) => {
  if (visibleProgress <= 0.05) return null
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  // 垂直单位向量
  const nx = (-dy / len) * 11
  const ny = (dx / len) * 11

  return (
    <g opacity={visibleProgress}>
      <line
        x1={mx - nx}
        y1={my - ny}
        x2={mx + nx}
        y2={my + ny}
        stroke={CANVAS_COLORS.alertRed}
        strokeWidth={2}
        strokeDasharray="3 2"
      />
      <rect
        x={mx - 14}
        y={my - 8}
        width="28"
        height="16"
        rx="4"
        fill={CANVAS_COLORS.dangerBgFill}
        stroke={CANVAS_COLORS.dangerBorder}
        strokeWidth={0.8}
      />
      <text x={mx} y={my + 3.5} fill={CANVAS_COLORS.dangerDark} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
        ×1/2
      </text>
    </g>
  )
}

/**
 * 2A. 晶体、多面体与环状结构逐键计数与均摊法 SVG 场景（舞台中心 210, 255）
 */
export const AvogadroCrystalScene: React.FC<AvogadroCrystalSceneProps> = ({
  structureItem,
  animTime,
  font,
}) => {
  const p0 = easeOutCubic(stageProgress(animTime, 0, 2.5))
  const p1 = easeInOutQuad(stageProgress(animTime, 3.0, 5.8))
  const p2 = easeOutCubic(stageProgress(animTime, 6.0, 8.2))

  return (
    <g transform="translate(210, 252)">
      {structureItem === 'P4' && (() => {
        const p1x = 0
        const p1y = -112
        const p2x = -96
        const p2y = 58
        const p3x = 96
        const p3y = 58
        const p4x = 8
        const p4y = -6
        const edges = [
          { x1: p1x, y1: p1y, x2: p2x, y2: p2y, num: 1, isBack: false },
          { x1: p1x, y1: p1y, x2: p3x, y2: p3y, num: 2, isBack: false },
          { x1: p2x, y1: p2y, x2: p3x, y2: p3y, num: 3, isBack: false },
          { x1: p1x, y1: p1y, x2: p4x, y2: p4y, num: 4, isBack: false },
          { x1: p2x, y1: p2y, x2: p4x, y2: p4y, num: 5, isBack: true },
          { x1: p3x, y1: p3y, x2: p4x, y2: p4y, num: 6, isBack: true },
        ]
        const litCount = p1 <= 0 ? 0 : Math.min(6, Math.ceil(p1 * 6))

        return (
          <g>
            <polygon
              points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`}
              fill={withAlpha(CHEMISTRY_COLORS.activation, 0.08 + 0.06 * p0)}
              stroke="none"
            />
            {edges.map((e, idx) => {
              const isLit = idx < litCount
              const mx = (e.x1 + e.x2) / 2
              const my = (e.y1 + e.y2) / 2
              return (
                <g key={e.num}>
                  <line
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={isLit ? CHEMISTRY_COLORS.activation : CANVAS_COLORS.axis}
                    strokeWidth={isLit ? 3.5 : 2}
                    strokeDasharray={e.isBack ? '4 3' : 'none'}
                  />
                  {isLit && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <circle cx="0" cy="0" r="9.5" fill={CHEMISTRY_COLORS.activation} />
                      <text x="0" y="3.5" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                        {e.num}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}

            {[
              [p1x, p1y],
              [p2x, p2y],
              [p3x, p3y],
              [p4x, p4y],
            ].map(([px, py], idx) => (
              <g key={idx}>
                <circle cx={px} cy={py} r="18" fill={withAlpha(ATOM_COLORS.P, 0.25)} stroke={ATOM_COLORS.P} strokeWidth={2.5} />
                <text x={px} y={py + 5} fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
                  P
                </text>
              </g>
            ))}

            <text x="0" y="106" fill={CHEMISTRY_COLORS.activation} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {p1 <= 0.05 ? '正四面体构型：4 个顶点 P' : `逐键计数：${litCount} / 6 条 P-P 棱键 (键角 60°)`}
            </text>
            <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              1 mol P₄ = 6 mol P-P 共价键（切勿误算为 4 mol）
            </text>
          </g>
        )
      })()}

      {structureItem === 'SiO2' && (() => {
        const oNodes = [
          { x: 0, y: -74, ox: 42, oy: -108, isBack: false },
          { x: -72, y: 44, ox: -110, oy: 66, isBack: false },
          { x: 72, y: 44, ox: 110, oy: 66, isBack: false },
          { x: 18, y: 68, ox: 62, oy: 84, isBack: true },
        ]
        const litCount = p1 <= 0 ? 0 : Math.min(4, Math.ceil(p1 * 4))

        return (
          <g>
            {/* 围绕中心 Si 的归属范围虚线环（表示 4 条键全归该 Si，不乘 1/2） */}
            <circle
              cx="0"
              cy="0"
              r={46}
              fill="none"
              stroke={CHEMISTRY_COLORS.concentration}
              strokeWidth={1.6}
              strokeDasharray="4 3"
              opacity={p1 * 0.75}
            />

            {oNodes.map((n, idx) => {
              const isLit = idx < litCount
              return (
                <g key={idx}>
                  <line x1={n.x} y1={n.y} x2={n.ox} y2={n.oy} stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />
                  <line
                    x1="0"
                    y1="0"
                    x2={n.x}
                    y2={n.y}
                    stroke={isLit ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.axis}
                    strokeWidth={isLit ? 4 : 2.5}
                    strokeDasharray={n.isBack ? '4 3' : 'none'}
                  />
                  {isLit && (
                    <g transform={`translate(${n.x * 0.52}, ${n.y * 0.52})`}>
                      <circle cx="0" cy="0" r="9.5" fill={CHEMISTRY_COLORS.concentration} />
                      <text x="0" y="3.5" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                        {idx + 1}
                      </text>
                    </g>
                  )}
                  <circle cx={n.x} cy={n.y} r="15" fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.dangerText} strokeWidth={1.8} />
                  <text x={n.x} y={n.y + 4} fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">O</text>
                </g>
              )
            })}

            <circle cx="0" cy="0" r="23" fill={ATOM_COLORS.Si} stroke={CANVAS_COLORS.strokeDark} strokeWidth={2} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">Si</text>

            <text x="0" y="108" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {p1 <= 0.05 ? '共价晶体四面体单元' : `每 1 个 Si 独占 ${litCount} / 4 条 Si-O 键 (不均摊)`}
            </text>
            <text x="0" y="130" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              1 mol SiO₂ (60 g) 含 4 mol Si-O 键（非 2 mol）
            </text>
          </g>
        )
      })()}

      {structureItem === 'diamond' && (() => {
        const neighbors = [
          [0, -68],
          [-64, 34],
          [64, 34],
          [16, 58],
        ]
        const cutCount = p1 <= 0 ? 0 : Math.min(4, Math.ceil(p1 * 4))

        return (
          <g>
            {neighbors.map(([cx, cy], idx) => (
              <g key={idx}>
                <line
                  x1="0"
                  y1="0"
                  x2={cx}
                  y2={cy}
                  stroke={idx < cutCount ? CHEMISTRY_COLORS.concentration : ATOM_COLORS.C}
                  strokeWidth={idx === 3 ? 3.2 : 4}
                  strokeDasharray={idx === 3 ? '4 2' : 'none'}
                  strokeLinecap="round"
                />
                <BondShareMarker
                  x1={0}
                  y1={0}
                  x2={cx}
                  y2={cy}
                  visibleProgress={idx < cutCount ? 1 : 0}
                  font={font}
                />
                <circle cx={cx} cy={cy} r="15" fill={ATOM_COLORS.C} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
                <text x={cx} y={cy + 4} fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">C</text>
              </g>
            ))}

            <circle cx="0" cy="0" r="20" fill={CANVAS_COLORS.labelText} stroke={CANVAS_COLORS.textMuted} strokeWidth={2} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">C</text>

            <text x="0" y="106" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              金刚石 (sp³)：1 mol C 含 2 mol C-C 键
            </text>
            <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              每个 C 连 4 个共价键，均摊 4 × 1/2 = 2 (12 g 金刚石)
            </text>
          </g>
        )
      })()}

      {structureItem === 'graphite' && (() => {
        const ring = [
          [0, -64],
          [56, -32],
          [56, 32],
          [0, 64],
          [-56, 32],
          [-56, -32],
        ]
        // 聚焦顶部 C (0, -64) 的 3 条共价键均摊切割
        const focusC = [0, -64]
        const focusBonds = [
          [56, -32],
          [-56, -32],
          [0, -104],
        ]
        const cutCount = p1 <= 0 ? 0 : Math.min(3, Math.ceil(p1 * 3))

        return (
          <g>
            <polygon
              points={ring.map(([x, y]) => `${x},${y}`).join(' ')}
              fill={withAlpha(ATOM_COLORS.C, 0.08)}
              stroke={ATOM_COLORS.C}
              strokeWidth={3}
            />
            <line x1="0" y1="-64" x2="0" y2="-104" stroke={ATOM_COLORS.C} strokeWidth={3} />
            <line x1="56" y1="-32" x2="92" y2="-52" stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />
            <line x1="56" y1="32" x2="92" y2="52" stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />
            <line x1="-56" y1="-32" x2="-92" y2="-52" stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />
            <line x1="-56" y1="32" x2="-92" y2="52" stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />
            <line x1="0" y1="64" x2="0" y2="96" stroke={CANVAS_COLORS.trackHistory} strokeWidth={2} strokeDasharray="3 3" />

            {focusBonds.map(([bx, by], idx) => (
              <BondShareMarker
                key={idx}
                x1={focusC[0]}
                y1={focusC[1]}
                x2={bx}
                y2={by}
                visibleProgress={idx < cutCount ? 1 : 0}
                font={font}
              />
            ))}

            {ring.map(([x, y], idx) => (
              <g key={idx}>
                <circle
                  cx={x}
                  cy={y}
                  r={idx === 0 ? 15 : 13}
                  fill={idx === 0 ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.labelText}
                  stroke={ATOM_COLORS.C}
                  strokeWidth={1.5}
                />
                <text x={x} y={y + 4} fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">C</text>
              </g>
            ))}

            <text x="0" y="114" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              石墨均摊：3 键 × 1/2 = 1.5 mol C-C 键
            </text>
            <text x="0" y="134" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              每个六元环均摊 6 × 1/3 = 2 个 C、6 × 1/2 = 3 条键
            </text>
          </g>
        )
      })()}

      {structureItem === 'ice' && (() => {
        const neighbors = [
          { x: 0, y: -78, isFront: true },
          { x: -76, y: 38, isFront: true },
          { x: 76, y: 38, isFront: true },
          { x: 18, y: 62, isFront: false },
        ]
        const cutCount = p1 <= 0 ? 0 : Math.min(4, Math.ceil(p1 * 4))

        return (
          <g>
            {neighbors.map((nb, idx) => {
              const hx = nb.x * 0.36
              const hy = nb.y * 0.36
              return (
                <g key={idx}>
                  <line
                    x1="0"
                    y1="0"
                    x2={nb.x}
                    y2={nb.y}
                    stroke={idx < cutCount ? CHEMISTRY_COLORS.equilibrium : CHEMISTRY_COLORS.concentration}
                    strokeWidth={nb.isFront ? 2.8 : 2}
                    strokeDasharray="4 3"
                    opacity={nb.isFront ? 0.95 : 0.7}
                  />
                  <circle cx={hx} cy={hy} r="4.5" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1} />
                  <BondShareMarker
                    x1={0}
                    y1={0}
                    x2={nb.x}
                    y2={nb.y}
                    visibleProgress={idx < cutCount ? 1 : 0}
                    font={font}
                  />
                  <circle cx={nb.x} cy={nb.y} r="17" fill={CANVAS_COLORS.objectFill} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
                  <text x={nb.x} y={nb.y + 4} fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                    H₂O
                  </text>
                </g>
              )
            })}
            <circle cx="0" cy="0" r="24" fill={CHEMISTRY_COLORS.concentration} stroke={CANVAS_COLORS.objectStroke} strokeWidth={2} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              H₂O
            </text>

            <text x="0" y="108" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              冰氢键均摊：4 个 O—H···O × 1/2 = 2 mol 氢键
            </text>
            <text x="0" y="130" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              1 mol 冰 (18 g) 最多形成 2 mol 氢键（非 4 mol）
            </text>
          </g>
        )
      })()}

      {structureItem === 'S8' && (() => {
        const pts = [
          [0, -76],
          [54, -44],
          [76, 0],
          [54, 44],
          [0, 76],
          [-54, 44],
          [-76, 0],
          [-54, -44],
        ]
        const litCount = p1 <= 0 ? 0 : Math.min(8, Math.ceil(p1 * 8))

        return (
          <g>
            <polygon
              points={pts.map(([x, y]) => `${x},${y}`).join(' ')}
              fill={withAlpha(ATOM_COLORS.S, 0.14)}
              stroke="none"
            />
            {pts.map(([x1, y1], idx) => {
              const [x2, y2] = pts[(idx + 1) % pts.length]
              const isLit = idx < litCount
              const mx = (x1 + x2) / 2
              const my = (y1 + y2) / 2
              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isLit ? CHEMISTRY_COLORS.heatRelease : ATOM_COLORS.S}
                    strokeWidth={isLit ? 3.6 : 2.4}
                  />
                  {isLit && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <circle cx="0" cy="0" r="8.5" fill={CHEMISTRY_COLORS.heatRelease} />
                      <text x="0" y="3" fill={CANVAS_COLORS.white} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">
                        {idx + 1}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}
            {pts.map(([sx, sy], idx) => (
              <g key={idx}>
                <circle cx={sx} cy={sy} r="13" fill={ATOM_COLORS.S} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.2} />
                <text x={sx} y={sy + 4} fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">S</text>
              </g>
            ))}
            <text x="0" y="108" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {p1 <= 0.05 ? 'S₈ 皇冠八元环' : `逐键计数：${litCount} / 8 条 S-S 键`}
            </text>
            <text x="0" y="130" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              1 mol S₈ (256 g) 含 8 mol 键 ➔ 32 g 单质硫含 1 mol S-S 键
            </text>
          </g>
        )
      })()}
    </g>
  )
}
