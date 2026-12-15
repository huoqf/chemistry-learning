import React from 'react'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  PHENOMENON_COLORS,
  SCENE_COLORS,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import { BeakerApparatus } from '@/components/Chemistry'
import { easeInOutQuad, easeOutCubic, stageProgress } from '../hooks/avogadroStages'
import { SvgUnitText } from './AvogadroSvgHelpers'
import type { AvogadroParams } from '../types'

interface AvogadroSolutionSceneProps {
  params: AvogadroParams
  animTime: number
  font: FontScaler
}

/**
 * 3. 弱电解质电离、胶体聚集、熔融态、缺体积与溶剂含氧 SVG 场景（三段式过程驱动）
 */
export const AvogadroSolutionScene: React.FC<AvogadroSolutionSceneProps> = ({
  params,
  animTime,
  font,
}) => {
  const { electrolyteItem } = params
  const p0 = easeOutCubic(stageProgress(animTime, 0, 2.5))
  const p1 = easeInOutQuad(stageProgress(animTime, 3.0, 5.8))
  const p2 = easeOutCubic(stageProgress(animTime, 6.0, 8.2))

  return (
    <g transform="translate(100, 74)">
      {electrolyteItem === 'FeCl3' ? (() => {
        // 9 个小 Fe(OH)3 单元：Stage 0 分散 → Stage 1 沿径向汇聚成 1 主胶粒 + 1 副胶粒
        const dispersePts = [
          [42, 92], [95, 86], [156, 98],
          [54, 134], [112, 128], [166, 140],
          [46, 178], [104, 184], [158, 180],
        ]
        const beamReveal = stageProgress(animTime, 4.8, 6.2)

        return (
          <g>
            <BeakerApparatus
              x={0}
              y={0}
              width={220}
              height={250}
              fillLevel={0.72}
              fillColor={withAlpha(PHENOMENON_COLORS.fe3Plus, 0.24)}
              label="FeCl₃ 滴入沸水"
              font={font}
            />

            {/* 丁达尔光束在胶粒聚集成型后切入 */}
            {beamReveal > 0.02 && (
              <polygon
                points="-14,132 234,116 234,162 -14,144"
                fill="url(#beam-grad)"
                opacity={0.7 * beamReveal}
              />
            )}

            {/* 汇聚形成的主胶粒与副胶粒外壳 */}
            {p1 > 0.3 && (
              <g opacity={(p1 - 0.3) / 0.7}>
                <circle
                  cx="96"
                  cy="142"
                  r={18 + 18 * p1}
                  fill={withAlpha(PHENOMENON_COLORS.feOh3Precipitate, 0.85)}
                  stroke={PHENOMENON_COLORS.feOh3Precipitate}
                  strokeWidth={1.6}
                  strokeDasharray="3 3"
                />
                <circle
                  cx="166"
                  cy="132"
                  r={12 + 12 * p1}
                  fill={withAlpha(PHENOMENON_COLORS.feOh3Precipitate, 0.8)}
                  stroke={PHENOMENON_COLORS.feOh3Precipitate}
                  strokeWidth={1.4}
                  strokeDasharray="3 3"
                />
              </g>
            )}

            {/* 9 个 Fe(OH)3 单元向各自胶粒中心汇聚 */}
            {dispersePts.map(([sx, sy], idx) => {
              const targetX = idx % 3 === 2 ? 166 + (idx - 5) * 2 : 96 + ((idx % 3) - 0.5) * 10
              const targetY = idx % 3 === 2 ? 132 + (idx - 5) * 3 : 142 + (Math.floor(idx / 3) - 1) * 9
              const cx = sx + (targetX - sx) * p1
              const cy = sy + (targetY - sy) * p1
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={5.5 - 1.2 * p1}
                  fill={PHENOMENON_COLORS.fe3Plus}
                  stroke={CANVAS_COLORS.white}
                  strokeWidth={0.8}
                />
              )
            })}

            {p1 > 0.75 && (
              <text x="96" y="146" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                胶粒聚集体
              </text>
            )}

            <text x="110" y="294" fill={PHENOMENON_COLORS.feOh3Precipitate} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {p1 < 0.3 ? '9 个 Fe(OH)₃ 独立分散' : '聚集成胶粒 + 丁达尔效应'}
            </text>
            <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              胶粒数 ≪ 投料 Fe³⁺ 离子数（多分子聚为一粒）
            </text>
          </g>
        )
      })() : electrolyteItem === 'NaHSO4-molten' ? (
        <g transform="translate(0, 36)">
          <rect
            x="0"
            y="0"
            width="220"
            height="196"
            rx="14"
            fill={CANVAS_COLORS.objectFillWarm}
            stroke={CHEMISTRY_COLORS.heatRelease}
            strokeWidth={2}
          />
          <text x="110" y="28" fill={CHEMISTRY_COLORS.heatRelease} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            熔融态电离 (无水加热)
          </text>

          {/* Stage 0 紧密结合 → Stage 1 离子键断开分离，但 HSO4- 内部共价键锁定不断 */}
          <g transform={`translate(${82 - 30 * p1}, 98)`}>
            <circle cx="0" cy="0" r="24" fill={ATOM_COLORS.Na} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              Na⁺
            </text>
          </g>

          {p1 < 0.35 && (
            <line x1="106" y1="98" x2="114" y2="98" stroke={CANVAS_COLORS.dangerDark} strokeWidth={2.5} strokeDasharray="2 2" opacity={1 - p1 * 2.8} />
          )}

          <g transform={`translate(${136 + 26 * p1}, 98)`}>
            <circle cx="0" cy="0" r="30" fill={CHEMISTRY_COLORS.heatRelease} />
            <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              HSO₄⁻
            </text>
            {p1 > 0.4 && (
              <g transform="translate(0, 42)" opacity={p1}>
                <rect x="-38" y="-10" width="76" height="18" rx="4" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={0.8} />
                <text x="0" y="3" fill={CANVAS_COLORS.dangerDark} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">
                  O-H 不断 (无 H⁺)
                </text>
              </g>
            )}
          </g>

          {/* 底部加热波纹 */}
          <path d="M 54 176 Q 72 168 90 176 T 126 176 T 162 176" fill="none" stroke={CHEMISTRY_COLORS.heatRelease} strokeWidth={2} />

          <text x="110" y="242" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            NaHSO₄(熔融) = Na⁺ + HSO₄⁻
          </text>
          <text x="110" y="266" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
            仅拆出 2 mol 离子（水溶液才拆为 3 mol 离子）
          </text>
        </g>
      ) : electrolyteItem === 'pureH2O' ? (
        <g>
          <BeakerApparatus
            x={0}
            y={0}
            width={220}
            height={250}
            fillLevel={0.72}
            fillColor={SCENE_COLORS.reagent.solution}
            label="25℃ 纯水体系"
            font={font}
          />
          {[
            [52, 92], [110, 86], [168, 96],
            [64, 144], [156, 146], [56, 202], [164, 204],
          ].map(([wx, wy], i) => (
            <g key={i} transform={`translate(${wx}, ${wy}) scale(${0.9 + 0.1 * p0})`}>
              <circle cx="0" cy="0" r="12" fill={CHEMISTRY_COLORS.concentration} opacity={0.88} />
              <text x="0" y="3.5" fill={CANVAS_COLORS.white} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">H₂O</text>
            </g>
          ))}

          {/* 仅 1 对在 Stage 1 微弱离解 */}
          <g transform="translate(110, 186)">
            <circle cx={-26 * p1} cy="0" r="12" fill={CHEMISTRY_COLORS.acid} opacity={0.3 + 0.7 * p1} />
            <text x={-26 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(10)} textAnchor="middle" fontWeight="bold">H⁺</text>
            <circle cx={26 * p1} cy="0" r="13.5" fill={CHEMISTRY_COLORS.base} opacity={0.3 + 0.7 * p1} />
            <text x={26 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(10)} textAnchor="middle" fontWeight="bold">OH⁻</text>
          </g>

          <text x="110" y="294" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            c(H⁺) = c(OH⁻) = 10⁻⁷ mol/L
          </text>
          <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
            约 5.56×10⁸ 个水分子仅有 1 个发生电离
          </text>
        </g>
      ) : electrolyteItem === 'missing-volume' ? (() => {
        // Stage 0 0.5 L → Stage 1 平滑抬升至 2.0 L，直观证明 V 未知则 N 发散
        const currentVol = 0.5 + 1.5 * p1
        const fillLv = 0.32 + 0.46 * p1
        return (
          <g>
            <BeakerApparatus
              x={0}
              y={0}
              width={220}
              height={250}
              fillLevel={fillLv}
              fillColor={withAlpha(CHEMISTRY_COLORS.acid, 0.28)}
              label={`若 V = ${currentVol.toFixed(1)} L`}
              font={font}
            />
            <text x="110" y="122" fill={CANVAS_COLORS.dangerDark} fontSize={font(26)} textAnchor="middle" fontWeight="bold">
              V = ? L
            </text>
            <text x="110" y="154" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              c 恒定 · V 改变 ➔ N 随之发散
            </text>
            <rect x="34" y="170" width="152" height="24" rx="6" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1} />
            <text x="110" y="186" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              此时 N = {(params.solutionConcentration * currentVol).toFixed(2)}<SvgUnitText unit="$N_{\\text{A}}$" /> (不定)
            </text>

            <text x="110" y="294" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              缺少体积 V ➔ N = c·V·<SvgUnitText unit="$N_{\\text{A}}$" /> 无法定值
            </text>
            <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              审题第一步先查溶液体积 V 是否已知
            </text>
          </g>
        )
      })() : electrolyteItem === 'solvent-oxygen' ? (() => {
        const waterLit = p1 <= 0 ? 0 : Math.min(3, Math.ceil(p1 * 3))
        const massG = params.amountUnit === 'g' ? params.amountValue : 100
        const scale = massG / 100
        const soluteO = 1 * scale
        const revealedWaterO = waterLit * scale
        const totalRevealedO = soluteO + revealedWaterO
        return (
          <g>
            <BeakerApparatus
              x={0}
              y={0}
              width={220}
              height={250}
              fillLevel={0.72}
              fillColor={SCENE_COLORS.reagent.solution}
              label="46% 乙醇水溶液"
              font={font}
            />

            {/* 左侧溶质乙醇 (1 mol O) */}
            <g transform="translate(64, 134)">
              <rect
                x="-28"
                y="-15"
                width="56"
                height="30"
                rx="7"
                fill={CHEMISTRY_COLORS.heatRelease}
                stroke={p0 > 0.3 ? CHEMISTRY_COLORS.concentration : 'none'}
                strokeWidth={2}
              />
              <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                C₂H₅OH
              </text>
              <text x="0" y="30" fill={CHEMISTRY_COLORS.heatRelease} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                溶质: 1 O
              </text>
            </g>

            {/* 右侧 3 份溶剂水依次点亮红色 O 环 */}
            {[94, 138, 182].map((wy, i) => {
              const isLit = i < waterLit
              return (
                <g key={i} transform={`translate(154, ${wy})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="15"
                    fill={ATOM_COLORS.O}
                    stroke={isLit ? CHEMISTRY_COLORS.equilibrium : CANVAS_COLORS.axis}
                    strokeWidth={isLit ? 3 : 1}
                    opacity={isLit ? 1 : 0.45}
                  />
                  <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                    H₂O
                  </text>
                  {isLit && (
                    <text x="26" y="4" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} fontWeight="bold">
                      +1
                    </text>
                  )}
                </g>
              )
            })}

            <text x="110" y="294" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
              {massG} g：O = {soluteO.toFixed(1)}(溶质) + {revealedWaterO.toFixed(1)}(水) = {totalRevealedO.toFixed(1)} mol
            </text>
            <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
              切勿遗漏占 54% 质量的溶剂水分子含氧
            </text>
          </g>
        )
      })() : electrolyteItem === 'Na2CO3' ? (
        <g>
          <BeakerApparatus
            x={0}
            y={0}
            width={220}
            height={250}
            fillLevel={0.72}
            fillColor={SCENE_COLORS.reagent.solution}
            label="Na₂CO₃ 水解体系"
            font={font}
          />
          <circle cx="54" cy="134" r="22" fill={CHEMISTRY_COLORS.concentration} />
          <text x="54" y="138" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            CO₃²⁻
          </text>

          <g opacity={p1}>
            <text x="102" y="138" fill={CHEMISTRY_COLORS.concentration} fontSize={font(18)} textAnchor="middle" fontWeight="bold">
              ⇌
            </text>
            <rect x="82" y="152" width="40" height="18" rx="4" fill={CANVAS_COLORS.objectFill} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1} />
            <text x="102" y="164" fill={CHEMISTRY_COLORS.concentration} fontSize={font(9)} textAnchor="middle" fontWeight="bold">
              1变2
            </text>
          </g>

          <g opacity={0.2 + 0.8 * p1}>
            <circle cx="154" cy={134 - 36 * p1} r="19" fill={CHEMISTRY_COLORS.base} />
            <text x="154" y={138 - 36 * p1} fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
              HCO₃⁻
            </text>
            <circle cx="154" cy={134 + 36 * p1} r="17" fill={CHEMISTRY_COLORS.acid} />
            <text x="154" y={138 + 36 * p1} fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
              OH⁻
            </text>
          </g>

          <text x="110" y="294" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            1 个 CO₃²⁻ 水解生成 HCO₃⁻ + OH⁻ (2 个)
          </text>
          <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
            阴离子总数 &gt; c·V · 单纯 N(CO₃²⁻) &lt; c·V
          </text>
        </g>
      ) : electrolyteItem === 'NH4Cl' ? (
        <g>
          <BeakerApparatus
            x={0}
            y={0}
            width={220}
            height={250}
            fillLevel={0.72}
            fillColor={SCENE_COLORS.reagent.solution}
            label="NH₄Cl 水解体系"
            font={font}
          />
          {/* 未水解的 Cl-（数目恒定） */}
          {[
            [44, 96],
            [176, 96],
            [46, 198],
            [174, 198],
          ].map(([cx, cy], i) => (
            <g key={i} transform={`translate(${cx}, ${cy}) scale(${0.92 + 0.08 * p0})`}>
              <circle cx="0" cy="0" r="13" fill={ATOM_COLORS.Cl} opacity={0.85} />
              <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                Cl⁻
              </text>
            </g>
          ))}

          {/* 尚未水解的 NH4+ */}
          <g transform="translate(110, 194)" opacity={0.95}>
            <circle cx="0" cy="0" r="17" fill={ATOM_COLORS.N} />
            <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
              NH₄⁺
            </text>
          </g>

          {/* Stage 1: 部分 NH4+ 水解为 NH3·H2O + H+ */}
          <g transform="translate(110, 128)">
            {p1 < 0.2 ? (
              <g>
                <circle cx="0" cy="0" r="19" fill={ATOM_COLORS.N} />
                <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(10)} textAnchor="middle" fontWeight="bold">
                  NH₄⁺
                </text>
              </g>
            ) : (
              <g>
                <rect x={-32 - 36 * p1} y="-13" width="64" height="26" rx="13" fill={CHEMISTRY_COLORS.concentration} />
                <text x={-36 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                  NH₃·H₂O
                </text>
                <text x="14" y="4" fill={CHEMISTRY_COLORS.concentration} fontSize={font(13)} textAnchor="middle" fontWeight="bold">
                  ⇌
                </text>
                <circle cx={30 + 18 * p1} cy="0" r="11" fill={CHEMISTRY_COLORS.acid} />
                <text x={30 + 18 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(10)} textAnchor="middle" fontWeight="bold">
                  H⁺
                </text>
              </g>
            )}
          </g>

          <text x="110" y="294" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺
          </text>
          <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
            NH₄⁺ &lt; c·V（同理 ClO⁻ &lt; c·V）· 物料守恒成立
          </text>
        </g>
      ) : (
        /* CH3COOH 弱酸微弱电离：6 个分子中仅 1 个拆分 */
        <g>
          <BeakerApparatus
            x={0}
            y={0}
            width={220}
            height={250}
            fillLevel={0.72}
            fillColor={SCENE_COLORS.reagent.solution}
            label="弱酸溶液体系"
            font={font}
          />
          {[
            [56, 94], [164, 94],
            [56, 198], [164, 198],
            [110, 152],
          ].map(([mx, my], i) => (
            <g key={i} transform={`translate(${mx}, ${my}) scale(${0.92 + 0.08 * p0})`}>
              <rect x="-25" y="-11" width="50" height="22" rx="5" fill={CANVAS_COLORS.gridSubtle} stroke={CANVAS_COLORS.trackHistory} strokeWidth={1} />
              <text x="0" y="4" fill={CANVAS_COLORS.labelTextLight} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">
                CH₃COOH
              </text>
            </g>
          ))}

          {/* 仅 1 个分子在 Stage 1 平滑电离为 CH3COO- + H+ */}
          <g transform="translate(110, 118)">
            {p1 < 0.2 ? (
              <g>
                <rect x="-28" y="-12" width="56" height="24" rx="5" fill={CHEMISTRY_COLORS.concentration} />
                <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(9)} textAnchor="middle" fontWeight="bold">
                  CH₃COOH
                </text>
              </g>
            ) : (
              <g>
                <rect x={-30 - 34 * p1} y="-12" width="60" height="24" rx="12" fill={CHEMISTRY_COLORS.concentration} />
                <text x={-34 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
                  CH₃COO⁻
                </text>
                <text x="12" y="4" fill={CHEMISTRY_COLORS.concentration} fontSize={font(13)} textAnchor="middle" fontWeight="bold">
                  ⇌
                </text>
                <circle cx={28 + 18 * p1} cy="0" r="11" fill={CHEMISTRY_COLORS.acid} />
                <text x={28 + 18 * p1} y="4" fill={CANVAS_COLORS.white} fontSize={font(10)} textAnchor="middle" fontWeight="bold">
                  H⁺
                </text>
              </g>
            )}
          </g>

          <text x="110" y="294" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            微弱电离 · c(H⁺) ≪ c(CH₃COOH)
          </text>
          <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
            物料守恒：n(CH₃COOH) + n(CH₃COO⁻) = c·V 恒成立
          </text>
        </g>
      )}
    </g>
  )
}
