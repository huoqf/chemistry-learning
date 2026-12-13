import React from 'react'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  PHENOMENON_COLORS,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import { easeInOutQuad, easeOutCubic, stageProgress } from '../hooks/avogadroStages'
import type { AvogadroParams } from '../types'

interface AvogadroMoleculeIonSceneProps {
  structureItem: AvogadroParams['structureItem']
  animTime: number
  font: FontScaler
}

/**
 * 2B. 分子 σ/π 键、配合物、过氧根与核素/基团电子 SVG 场景（舞台中心 210, 252）
 */
export const AvogadroMoleculeIonScene: React.FC<AvogadroMoleculeIonSceneProps> = ({
  structureItem,
  animTime,
  font,
}) => {
  const p0 = easeOutCubic(stageProgress(animTime, 0, 2.5))
  const p1 = easeInOutQuad(stageProgress(animTime, 3.0, 5.8))
  const p2 = easeOutCubic(stageProgress(animTime, 6.0, 8.2))

  return (
    <g transform="translate(210, 252)">
      {structureItem === 'benzene' && (() => {
        const cPts = [
          [0, -58],
          [50, -29],
          [50, 29],
          [0, 58],
          [-50, 29],
          [-50, -29],
        ]
        const hPts = [
          [0, -90],
          [78, -45],
          [78, 45],
          [0, 90],
          [-78, 45],
          [-78, -45],
        ]
        // Stage 1 前半段：亮 6 条 C-C σ 键；后半段：亮 6 条 C-H σ 键 + 展开中心离域大 π 键
        const ccLit = p1 <= 0 ? 0 : Math.min(6, Math.ceil(stageProgress(animTime, 3.0, 4.4) * 6))
        const chLit = p1 <= 0.45 ? 0 : Math.min(6, Math.ceil(stageProgress(animTime, 4.4, 5.7) * 6))
        const piReveal = stageProgress(animTime, 5.0, 6.4)

        return (
          <g>
            <g transform="translate(0, -14)">
              {cPts.map(([x1, y1], idx) => {
                const [x2, y2] = cPts[(idx + 1) % 6]
                const isLit = idx < ccLit
                return (
                  <line
                    key={`cc-${idx}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isLit ? CHEMISTRY_COLORS.concentration : ATOM_COLORS.C}
                    strokeWidth={isLit ? 4 : 2.6}
                  />
                )
              })}

              {/* 中心离域大 π 键 Π₆⁶ */}
              <g opacity={0.25 + 0.75 * piReveal}>
                <circle
                  cx="0"
                  cy="0"
                  r={18 + 14 * piReveal}
                  fill={withAlpha(CHEMISTRY_COLORS.activation, 0.08)}
                  stroke={CHEMISTRY_COLORS.activation}
                  strokeWidth={2.8}
                  strokeDasharray="6 3"
                />
                <text x="0" y="5" fill={CHEMISTRY_COLORS.activation} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
                  Π₆⁶
                </text>
              </g>

              {cPts.map(([cx, cy], idx) => {
                const [hx, hy] = hPts[idx]
                const isChLit = idx < chLit
                return (
                  <g key={idx}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={hx}
                      y2={hy}
                      stroke={isChLit ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.textMuted}
                      strokeWidth={isChLit ? 3.2 : 2}
                    />
                    <circle cx={cx} cy={cy} r="10.5" fill={ATOM_COLORS.C} />
                    <text x={cx} y={cy + 3.5} fill={CANVAS_COLORS.white} fontSize={font(9)} textAnchor="middle" fontWeight="bold">C</text>
                    <circle cx={hx} cy={hy} r="8.5" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.2} />
                    <text x={hx} y={hy + 3} fill={CANVAS_COLORS.labelText} fontSize={font(8)} textAnchor="middle" fontWeight="bold">H</text>
                  </g>
                )
              })}
            </g>

            {/* Stage 2~3 红标：0 个 C=C 双键 */}
            <g transform="translate(0, -138)" opacity={0.3 + 0.7 * p2}>
              <rect x="-92" y="-12" width="184" height="24" rx="6" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1} />
              <text x="0" y="4" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                共轭离域：0 个 C=C 双键！
              </text>
            </g>

            <text x="0" y="106" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              苯 (C₆H₆)：{ccLit} C-C σ + {chLit} C-H σ = {ccLit + chLit} mol σ 键
            </text>
            <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
              含 1 mol 离域大 π 键 Π₆⁶ · 键长完全均等
            </text>
          </g>
        )
      })()}

      {structureItem === 'ethylene' && (() => {
        const sigmaLit = p1 > 0.1
        const piReveal = stageProgress(animTime, 4.2, 5.8)

        return (
          <g>
            {/* 4 条 C-H σ 键 + 1 条 C-C σ 键 */}
            {[
              [-40, 0, -86, -46],
              [-40, 0, -86, 46],
              [40, 0, 86, -46],
              [40, 0, 86, 46],
              [-40, 0, 40, 0],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={sigmaLit ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.axis}
                strokeWidth={idx === 4 ? 3.8 : 2.8}
              />
            ))}

            {/* C=C 中的 1 条 π 键电子云弧 */}
            <g opacity={0.15 + 0.85 * piReveal}>
              <path
                d={`M -34 -10 Q 0 ${-16 - 24 * piReveal} 34 -10`}
                fill="none"
                stroke={CHEMISTRY_COLORS.doubleBond}
                strokeWidth={3}
                strokeDasharray="4 2"
              />
              <text x="0" y="-34" fill={CHEMISTRY_COLORS.doubleBond} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                1 π 键 (肩并肩)
              </text>
            </g>

            <text x="0" y="20" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              {sigmaLit ? '共 5 条 σ 键 (头碰头)' : 'C=C 双键含 σ 与 π'}
            </text>

            <circle cx="-40" cy="0" r="19" fill={ATOM_COLORS.C} />
            <text x="-40" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">C</text>
            <circle cx="40" cy="0" r="19" fill={ATOM_COLORS.C} />
            <text x="40" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">C</text>

            {[
              [-86, -46],
              [-86, 46],
              [86, -46],
              [86, 46],
            ].map(([hx, hy], idx) => (
              <g key={idx}>
                <circle cx={hx} cy={hy} r="14" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
                <text x={hx} y={hy + 4} fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">H</text>
              </g>
            ))}

            <text x="0" y="106" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              乙烯 (C₂H₄)：5 mol σ 键 + 1 mol π 键
            </text>
            <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              (共 6 mol 共价键：双键 = 1 σ + 1 π，切勿漏算 C-H)
            </text>
          </g>
        )
      })()}

      {structureItem === 'Cu-NH3-4' && (() => {
        const ligands = [
          { x: 0, y: -72, ax: 0, ay: -28, bx: 48, by: -72 },
          { x: 72, y: 0, ax: 28, ay: 0, bx: 72, by: -36 },
          { x: 0, y: 72, ax: 0, ay: 28, bx: 48, by: 72 },
          { x: -72, y: 0, ax: -28, ay: 0, bx: -72, by: -36 },
        ]
        const coordLit = p1 <= 0 ? 0 : Math.min(4, Math.ceil(stageProgress(animTime, 3.0, 4.6) * 4))
        const nhBadgeReveal = stageProgress(animTime, 4.6, 5.8)

        return (
          <g>
            <path d="M -122 -98 L -134 -98 L -134 94 L -122 94" fill="none" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.2} />
            <path d="M 122 -98 L 134 -98 L 134 94 L 122 94" fill="none" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.2} />
            <text x="142" y="-92" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} fontWeight="bold">2+</text>

            {ligands.map((pt, idx) => {
              const isHi = idx < coordLit
              return (
                <g key={idx}>
                  <line
                    x1={pt.x * 0.72}
                    y1={pt.y * 0.72}
                    x2={pt.ax}
                    y2={pt.ay}
                    stroke={isHi ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.axis}
                    strokeWidth={isHi ? 3.8 : 2.2}
                  />
                  <circle cx={pt.ax} cy={pt.ay} r="3.8" fill={isHi ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.axis} />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="21"
                    fill={PHENOMENON_COLORS.cu2Plus}
                    stroke={isHi ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.objectStroke}
                    strokeWidth={isHi ? 2.4 : 1.5}
                  />
                  <text x={pt.x} y={pt.y + 4} fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                    NH₃
                  </text>
                  {nhBadgeReveal > 0.1 && (
                    <g transform={`translate(${pt.bx}, ${pt.by})`} opacity={nhBadgeReveal}>
                      <rect x="-24" y="-10" width="48" height="20" rx="5" fill={CANVAS_COLORS.objectFill} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1} />
                      <text x="0" y="3.5" fill={CHEMISTRY_COLORS.concentration} fontSize={font(9)} textAnchor="middle" fontWeight="bold">
                        +3 N-H
                      </text>
                    </g>
                  )}
                </g>
              )
            })}

            <circle cx="0" cy="0" r="24" fill={ATOM_COLORS.Cu} stroke={CANVAS_COLORS.strokeDark} strokeWidth={2} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">Cu²⁺</text>

            <text x="0" y="116" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              [Cu(NH₃)₄]²⁺：{coordLit} 配位 σ 键 + {nhBadgeReveal > 0.5 ? '12' : '0'} N-H σ 键
            </text>
            <text x="0" y="136" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              配位键也是 σ 键，1 mol 配离子合计 16 mol σ 键
            </text>
          </g>
        )
      })()}

      {structureItem === 'NH4Cl' && (() => {
        const covLit = p1 <= 0 ? 0 : Math.min(4, Math.ceil(p1 * 4))
        return (
          <g>
            <line x1="-10" y1="0" x2="72" y2="0" stroke={CANVAS_COLORS.textMuted} strokeWidth={2} strokeDasharray="4 3" />
            <text x="31" y="-12" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
              离子键 (不计条数)
            </text>

            <g transform="translate(-76, 0)">
              {[
                { x2: -44, y2: -30, isCoord: false },
                { x2: -44, y2: 30, isCoord: false },
                { x2: 0, y2: -52, isCoord: false },
                { x2: 36, y2: 26, isCoord: true },
              ].map((b, idx) => {
                const isLit = idx < covLit
                return (
                  <g key={idx}>
                    <line
                      x1="0"
                      y1="0"
                      x2={b.x2}
                      y2={b.y2}
                      stroke={b.isCoord ? CHEMISTRY_COLORS.equilibrium : isLit ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.strokeDark}
                      strokeWidth={isLit ? 3.5 : 2.2}
                    />
                    {b.isCoord && (
                      <polygon points="38,27 25,26 31,18" fill={CHEMISTRY_COLORS.equilibrium} />
                    )}
                  </g>
                )
              })}
              <text x="36" y="48" fill={CHEMISTRY_COLORS.equilibrium} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                配位键 (等效)
              </text>

              <circle cx="0" cy="0" r="19" fill={ATOM_COLORS.N} />
              <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">N</text>

              {[
                [-44, -30],
                [-44, 30],
                [0, -52],
                [44, 32],
              ].map(([hx, hy], idx) => (
                <g key={idx}>
                  <circle cx={hx} cy={hy} r="11.5" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
                  <text x={hx} y={hy + 4} fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">H</text>
                </g>
              ))}
              <text x="-4" y="72" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                [NH₄]⁺
              </text>
            </g>

            <circle cx="102" cy="0" r="27" fill={ATOM_COLORS.Cl} />
            <text x="102" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              Cl⁻
            </text>

            <text x="0" y="106" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              1 mol NH₄Cl 含 4 mol 共价键 (已点亮 {covLit}/4)
            </text>
            <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              离子键属于静电作用，没有方向性和饱和性，不计键数
            </text>
          </g>
        )
      })()}

      {structureItem === 'Na2O2' && (
        <g>
          <line x1="-90" y1="0" x2="-48" y2="0" stroke={CANVAS_COLORS.textMuted} strokeWidth={2} strokeDasharray="4 3" />
          <line x1="48" y1="0" x2="90" y2="0" stroke={CANVAS_COLORS.textMuted} strokeWidth={2} strokeDasharray="4 3" />

          {[-116, 116].map((nx, idx) => (
            <g key={idx} transform={`translate(${nx}, 0) scale(${0.85 + 0.15 * p0})`}>
              <circle cx="0" cy="0" r="25" fill={ATOM_COLORS.Na} />
              <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
                Na⁺
              </text>
              {p1 > 0.25 && (
                <text x="0" y="-34" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                  阳离子 #{idx + 1}
                </text>
              )}
            </g>
          ))}

          {/* 整体过氧根框 */}
          <rect
            x="-48"
            y="-34"
            width="96"
            height="68"
            rx="12"
            fill={withAlpha(ATOM_COLORS.O, 0.08 + 0.1 * p1)}
            stroke={ATOM_COLORS.O}
            strokeWidth={1.8 + p1}
            strokeDasharray="3 2"
          />
          <line
            x1="-21"
            y1="0"
            x2="21"
            y2="0"
            stroke={p1 > 0.5 ? CHEMISTRY_COLORS.activation : CANVAS_COLORS.strokeDark}
            strokeWidth={p1 > 0.5 ? 4.5 : 3.2}
          />
          <circle cx="-21" cy="0" r="15" fill={ATOM_COLORS.O} />
          <text x="-21" y="4" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">O</text>
          <circle cx="21" cy="0" r="15" fill={ATOM_COLORS.O} />
          <text x="21" y="4" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">O</text>
          <text x="52" y="-26" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} fontWeight="bold">2−</text>

          {p1 > 0.4 && (
            <text x="0" y="-44" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              1 个整体阴离子 [O-O]²⁻
            </text>
          )}

          <text x="0" y="74" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
            [O-O]²⁻ 内部含 1 mol O-O 非极性共价键
          </text>
          <text x="0" y="102" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p2}>
            Na₂O₂：阳:阴 = 2:1 (共 3 mol 离子，非 4 mol)
          </text>
        </g>
      )}

      {structureItem === 'OH-radical' && (() => {
        // 外来电子在 Stage 1 从右侧向 [O-H]- 框飞入
        const flyP = stageProgress(animTime, 3.2, 5.5)
        const ex = 158 - flyP * 38
        const ey = -48 + flyP * 26

        return (
          <g>
            {/* 左侧：-OH 羟基 (9e-) */}
            <g transform="translate(-90, -10)">
              <rect x="-74" y="-64" width="148" height="128" rx="10" fill={CANVAS_COLORS.objectFillNeutral} stroke={CANVAS_COLORS.axis} strokeWidth={1.5} />
              <line x1="-14" y1="0" x2="26" y2="0" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.8} />
              <circle cx="-16" cy="0" r="19" fill={ATOM_COLORS.O} />
              <text x="-16" y="4" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">O</text>
              <circle cx="28" cy="0" r="14" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
              <text x="28" y="4" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">H</text>
              {/* 未成对单电子 */}
              <circle cx="-44" cy="0" r={4.5 + p1 * 1.5} fill={CHEMISTRY_COLORS.temperature} />
              <text x="-44" y="18" fill={CHEMISTRY_COLORS.temperature} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">
                1·
              </text>
              <text x="0" y="-40" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                电中性 · 含单电子
              </text>
              <text x="0" y="48" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                -OH 羟基：8+1 = 9e⁻
              </text>
            </g>

            {/* 右侧：OH⁻ 氢氧根 (10e-) */}
            <g transform="translate(90, -10)">
              <rect x="-74" y="-64" width="148" height="128" rx="10" fill={CANVAS_COLORS.objectFill} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <path d="M -42 -26 L -48 -26 L -48 26 L -42 26" fill="none" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.8} />
              <path d="M 42 -26 L 48 -26 L 48 26 L 42 26" fill="none" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.8} />
              <text x="53" y="-20" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} fontWeight="bold" opacity={flyP}>
                −
              </text>
              <line x1="-14" y1="0" x2="22" y2="0" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.8} />
              <circle cx="-16" cy="0" r="19" fill={ATOM_COLORS.O} />
              <text x="-16" y="4" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">O</text>
              <circle cx="24" cy="0" r="14" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
              <text x="24" y="4" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">H</text>

              {/* 飞入的外来电子 */}
              {flyP > 0.02 && (
                <g transform={`translate(${ex - 90}, ${ey})`} opacity={flyP < 0.95 ? 1 : 0.4}>
                  <circle cx="0" cy="0" r="8" fill={CHEMISTRY_COLORS.equilibrium} />
                  <text x="0" y="3" fill={CANVAS_COLORS.white} fontSize={font(8)} textAnchor="middle" fontWeight="bold">e⁻</text>
                </g>
              )}

              <text x="0" y="-40" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                阴离子 · 得 1e⁻
              </text>
              <text x="0" y="48" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                OH⁻ 离子：9+1 = 10e⁻
              </text>
            </g>

            <text x="0" y="96" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              17 g -OH (1 mol) 含 9 mol e⁻
            </text>
            <text x="0" y="118" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              (对比：17 g OH⁻ 阴离子含 10 mol e⁻)
            </text>
          </g>
        )
      })()}

      {(structureItem === 'D2O' || structureItem === 'T2O') && (() => {
        const isD2O = structureItem === 'D2O'
        const hNeutrons = isD2O ? 1 : 2
        const stepCount = p1 <= 0 ? 0 : Math.min(3, Math.ceil(p1 * 3))
        const totalN = (stepCount >= 1 ? 8 : 0) + (stepCount >= 2 ? hNeutrons : 0) + (stepCount >= 3 ? hNeutrons : 0)

        return (
          <g>
            <line x1="-26" y1="2" x2="-52" y2="20" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.6} />
            <line x1="26" y1="2" x2="52" y2="20" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2.6} />

            <circle
              cx="0"
              cy="-16"
              r="34"
              fill={ATOM_COLORS.O}
              stroke={stepCount >= 1 ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.dangerText}
              strokeWidth={stepCount >= 1 ? 3.2 : 1.8}
            />
            <text x="0" y="-11" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              ¹⁶O (8n)
            </text>

            {[
              { cx: -68, cy: 28, active: stepCount >= 2 },
              { cx: 68, cy: 28, active: stepCount >= 3 },
            ].map((h, idx) => (
              <g key={idx}>
                <circle
                  cx={h.cx}
                  cy={h.cy}
                  r="24"
                  fill={CHEMISTRY_COLORS.activation}
                  stroke={h.active ? CHEMISTRY_COLORS.equilibrium : 'none'}
                  strokeWidth={h.active ? 3 : 0}
                />
                <text x={h.cx} y={h.cy + 4} fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                  {isD2O ? '²H (1n)' : '³H (2n)'}
                </text>
              </g>
            ))}

            <rect x="-112" y="-86" width="224" height="28" rx="8" fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.1)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.2} />
            <text x="0" y="-68" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              {stepCount === 0 ? '逐粒清点中子数...' : `当前累计中子：${totalN} mol / mol 分子`}
            </text>

            <text x="0" y="94" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {isD2O ? 'D₂O (M=20 g/mol)：每 mol 含 10 mol 中子' : 'T₂O (M=22 g/mol)：每 mol 含 12 mol 中子'}
            </text>
            <text x="0" y="116" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              不可误按普通水 M=18 g/mol、8 个中子计算
            </text>
          </g>
        )
      })()}
    </g>
  )
}
