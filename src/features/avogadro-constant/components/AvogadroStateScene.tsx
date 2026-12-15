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
import type { SceneScale } from '@/scene/SceneScale'
import { VectorArrow } from '@/components/Chemistry'
import { easeInOutQuad, easeOutCubic, stageProgress } from '../hooks/avogadroStages'
import { SvgUnitText } from './AvogadroSvgHelpers'
import type { AvogadroParams, AvogadroResult } from '../types'

interface AvogadroStateSceneProps {
  params: AvogadroParams
  chemistry: AvogadroResult
  animTime: number
  font: FontScaler
  sceneScale: SceneScale
  gasMolecules: {
    base: number[]
    seed: number
    rot0: number
  }[]
}

const CONDENSED_SPEC: Record<string, { mvMl: number; mvText: string; ratioText: string; labelText: string; thresholdText: string }> = {
  H2O: { mvMl: 18, mvText: '~18 mL', ratioText: '1244×', labelText: '实际液/固态体积', thresholdText: 'H₂O 熔点 0℃ · 沸点 100℃' },
  SO3: { mvMl: 42, mvText: '~42 mL', ratioText: '537×', labelText: '实际固态体积', thresholdText: 'SO₃ 熔点 16.8℃ (标况固态)' },
  HF: { mvMl: 20, mvText: '~20 mL', ratioText: '1120×', labelText: '实际液态体积', thresholdText: 'HF 沸点 19.5℃ (标况液态)' },
  CCl4: { mvMl: 97, mvText: '~97 mL', ratioText: '231×', labelText: '实际液态体积', thresholdText: 'CCl₄ 沸点 76.8℃ (常液)' },
  CH3OH: { mvMl: 41, mvText: '~41 mL', ratioText: '553×', labelText: '实际液态体积', thresholdText: 'CH₃OH 沸点 64.7℃ (常液)' },
  neopentane: { mvMl: 117, mvText: '~117 mL', ratioText: '191×', labelText: '实际液态体积', thresholdText: '新戊烷 沸点 9.5℃ (0℃ 液 / 25℃ 气)' },
}

const GAS_THRESHOLD_TEXT: Record<string, string> = {
  Cl2: 'Cl₂ 沸点 -34.0℃ (气态)',
  O2: 'O₂ 沸点 -183℃ (气态)',
  He: 'He 沸点 -268.9℃ (单原子稀有气体)',
  HF: 'HF 沸点 19.5℃ (25℃ 气态缔合)',
  neopentane: '新戊烷 沸点 9.5℃ (25℃ 气态)',
}

/**
 * 1. 标况状态、体积压缩落差与混合气体最简式守恒 SVG 场景（三段式过程驱动，舞台 y: 60..480）
 */
export const AvogadroStateScene: React.FC<AvogadroStateSceneProps> = ({
  params,
  chemistry,
  animTime,
  font,
  sceneScale,
  gasMolecules,
}) => {
  const isMix = params.stateItem === 'O2-O3-mix' || params.stateItem === 'CO-N2-mix'
  const isSolidCrystal =
    (params.stateItem === 'SO3' && params.temperatureCondition === 'standard') ||
    (params.stateItem === 'H2O' && params.temperatureCondition === 'standard')

  const p0 = easeOutCubic(stageProgress(animTime, 0, 2.6))
  const p1 = easeInOutQuad(stageProgress(animTime, 3.0, 5.8))
  const p2 = easeOutCubic(stageProgress(animTime, 6.0, 8.2))

  // ── 分支 A：最简式 / 等摩尔质量混合气三段式拆解 ──
  if (isMix) {
    const isO2O3 = params.stateItem === 'O2-O3-mix'
    const mixRatio = 0.25 + 0.55 * stageProgress(animTime, 0.3, 2.9)
    const firstCount = Math.round(mixRatio * 6)

    return (
      <g transform="translate(20, 66)">
        <rect
          x="0"
          y="0"
          width="380"
          height="406"
          rx="14"
          fill={withAlpha(SCENE_COLORS.reagent.solution, 0.3)}
          stroke={CHEMISTRY_COLORS.concentration}
          strokeWidth={1.8}
        />
        <text x="190" y="28" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          {isO2O3 ? 'O₂ + O₃ 混合气体（最简式同为 O）' : 'CO + N₂ 混合气体（M 均为 28 g/mol）'}
        </text>
        <text x="190" y="50" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
          {p1 < 0.2
            ? `阶段 1：比例任意变化 (${Math.round(mixRatio * 100)}% ${isO2O3 ? 'O₂' : 'CO'})`
            : isO2O3
            ? '阶段 2–3：拆解为单一 O 原子单元 · 总氧原子恒为 m / 16'
            : '阶段 2–3：归并为 M = 28 等效双原子单元 · 分子数恒为 m / 28'}
        </text>

        {/* 左栏：任意变比例混合气 */}
        <g transform="translate(18, 72)">
          <rect x="0" y="0" width="150" height="250" rx="10" fill={CANVAS_COLORS.white} stroke={CANVAS_COLORS.axis} strokeWidth={1.2} />
          <text x="75" y="22" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            混合比例未知 ({Math.round(mixRatio * 100)}%)
          </text>
          {gasMolecules.slice(0, 6).map((m, i) => {
            const cx = (m.base[0] - 24) * 0.8 + Math.sin(p0 * Math.PI + m.seed) * 4
            const cy = 38 + (m.base[1] - 42) * 1.15
            const isFirstType = i < firstCount

            if (isO2O3) {
              return isFirstType ? (
                <g key={i} transform={`translate(${cx}, ${cy})`}>
                  <circle cx="-6" cy="0" r="6.5" fill={ATOM_COLORS.O} />
                  <circle cx="6" cy="0" r="6.5" fill={ATOM_COLORS.O} />
                </g>
              ) : (
                <g key={i} transform={`translate(${cx}, ${cy})`}>
                  <circle cx="0" cy="-6" r="6" fill={PHENOMENON_COLORS.o3Gas} stroke={ATOM_COLORS.O} strokeWidth={1.2} />
                  <circle cx="-6" cy="4.5" r="6" fill={PHENOMENON_COLORS.o3Gas} stroke={ATOM_COLORS.O} strokeWidth={1.2} />
                  <circle cx="6" cy="4.5" r="6" fill={PHENOMENON_COLORS.o3Gas} stroke={ATOM_COLORS.O} strokeWidth={1.2} />
                </g>
              )
            }

            return isFirstType ? (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle cx="-6" cy="0" r="6.5" fill={ATOM_COLORS.C} />
                <circle cx="6" cy="0" r="6.5" fill={ATOM_COLORS.O} />
              </g>
            ) : (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle cx="-6" cy="0" r="6.5" fill={ATOM_COLORS.N} />
                <circle cx="6" cy="0" r="6.5" fill={ATOM_COLORS.N} />
              </g>
            )
          })}
          <text x="75" y="232" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
            总质量 m 一定
          </text>
        </g>

        {/* 中间守恒拆解箭头 */}
        <g opacity={0.3 + 0.7 * p1}>
          <VectorArrow
            originDesign={{ x: 174, y: 196 }}
            vector={{ x: 34, y: 0 }}
            type="reactionRate"
            sceneScale={sceneScale}
            pixelLength={34}
            color={CHEMISTRY_COLORS.amount}
            strokeWidth={2.2}
            font={font}
          />
          <text x="191" y="182" fill={CHEMISTRY_COLORS.amount} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            拆解
          </text>
        </g>

        {/* 右栏：定质量守恒单元阵列 */}
        <g transform="translate(214, 72)">
          <rect
            x="0"
            y="0"
            width="148"
            height="250"
            rx="10"
            fill={withAlpha(CHEMISTRY_COLORS.amount, 0.06 + 0.06 * p1)}
            stroke={CHEMISTRY_COLORS.amount}
            strokeWidth={1.6}
          />
          <text x="74" y="22" fill={CHEMISTRY_COLORS.amount} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            守恒基准单元
          </text>

          {isO2O3 ? (
            <g opacity={0.25 + 0.75 * p1}>
              {[0, 1, 2].map((row) =>
                [0, 1, 2].map((col) => (
                  <g key={`${row}-${col}`} transform={`translate(${38 + col * 36}, ${64 + row * 40}) scale(${0.7 + 0.3 * p1})`}>
                    <circle cx="0" cy="0" r="13" fill={ATOM_COLORS.O} />
                    <text x="0" y="4" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                      O
                    </text>
                  </g>
                )),
              )}
              <text x="74" y="206" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                n(O) = m / 16 恒定
              </text>
              <text x="74" y="228" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
                总电子 = 8·n(O) 恒定
              </text>
            </g>
          ) : (
            <g opacity={0.25 + 0.75 * p1}>
              {[0, 1, 2].map((row) => (
                <g key={row} transform={`translate(74, ${66 + row * 40}) scale(${0.75 + 0.25 * p1})`}>
                  <rect x="-42" y="-13" width="84" height="26" rx="13" fill={withAlpha(ATOM_COLORS.N, 0.16)} stroke={ATOM_COLORS.N} strokeWidth={1.4} />
                  <circle cx="-18" cy="0" r="9" fill={ATOM_COLORS.N} />
                  <circle cx="18" cy="0" r="9" fill={ATOM_COLORS.N} />
                  <text x="0" y="4" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                    28
                  </text>
                </g>
              ))}
              <text x="74" y="206" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                M = 28 g/mol 恒定
              </text>
              <text x="74" y="228" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
                2 原子 · 14e⁻ 恒定
              </text>
            </g>
          )}
        </g>

        {/* 底部阶段 3 守恒印章 */}
        <g transform="translate(18, 342)" opacity={0.35 + 0.65 * p2}>
          <rect
            x="0"
            y="0"
            width="344"
            height="46"
            rx="10"
            fill={withAlpha(CHEMISTRY_COLORS.amount, 0.1)}
            stroke={CHEMISTRY_COLORS.amount}
            strokeWidth={1.4}
          />
          <text x="172" y="20" fill={CHEMISTRY_COLORS.amount} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            {isO2O3 ? '最简式同为 O：定质量原子数与比例、温压均无关' : '等摩尔质量双原子：分子数、原子数、电子数全恒定'}
          </text>
          <text x="172" y="38" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
            {isO2O3 ? '注：分子总数因 O₂/O₃ 比例未知而无法定值' : '仅给定质量 m 时直接按 M = 28 g/mol 换算'}
          </text>
        </g>
      </g>
    )
  }

  // ── 分支 B：气态 vs 标况/常温非气态体积压缩对比 ──
  const spec = CONDENSED_SPEC[params.stateItem] ?? {
    mvMl: 40,
    mvText: '~40 mL',
    ratioText: '500+×',
    labelText: '实际凝聚体积',
    thresholdText: '非气态物质禁用 Vₘ',
  }
  const thresholdBanner = chemistry.isStateGas
    ? GAS_THRESHOLD_TEXT[params.stateItem] ?? '气态物质适用 Vₘ'
    : spec.thresholdText

  // 凝聚态：Stage 1 液柱从满格 (y=58, h=278) 平滑压缩至真实液位 (h=22..72)
  const targetLiquidHeight = Math.max(24, Math.min(82, (spec.mvMl / 120) * 82))
  const currentBarHeight = chemistry.isStateGas
    ? 40 + 238 * p0
    : 278 - (278 - targetLiquidHeight) * p1
  const currentBarY = 336 - currentBarHeight

  const gasColor =
    params.stateItem === 'Cl2'
      ? PHENOMENON_COLORS.cl2Gas
      : params.stateItem === 'HF'
      ? ATOM_COLORS.F
      : params.stateItem === 'He'
      ? ATOM_COLORS.Xe
      : CHEMISTRY_COLORS.concentration

  return (
    <g transform="translate(20, 62)">
      {/* 熔沸点判定条 */}
      <rect
        x="0"
        y="0"
        width="380"
        height="30"
        rx="8"
        fill={chemistry.isStateGas ? withAlpha(CHEMISTRY_COLORS.concentration, 0.08) : CANVAS_COLORS.dangerBg}
        stroke={chemistry.isStateGas ? withAlpha(CHEMISTRY_COLORS.concentration, 0.4) : CANVAS_COLORS.dangerBorder}
        strokeWidth={1}
      />
      <text
        x="190"
        y="19.5"
        fill={chemistry.isStateGas ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.dangerDark}
        fontSize={font(FONT.small)}
        textAnchor="middle"
        fontWeight="bold"
      >
        {thresholdBanner} · 当前 {params.temperatureCondition === 'standard' ? '0℃ 标况' : '25℃ 常温'}
      </text>

      {/* 左室：Vm 空间容器 (195 × 356) */}
      <g transform="translate(0, 40)">
        <rect
          x="0"
          y="0"
          width="195"
          height="356"
          rx="12"
          fill={withAlpha(SCENE_COLORS.reagent.solution, 0.24)}
          stroke={chemistry.isStateGas ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.trackHistory}
          strokeWidth={2}
          strokeDasharray={chemistry.isStateGas ? 'none' : '5 4'}
        />
        <text x="97" y="24" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          {chemistry.vmValue.toFixed(1)} L 容器 ({params.temperatureCondition === 'standard' ? '0℃' : '25℃'})
        </text>

        {chemistry.isStateGas ? (
          <g>
            {params.stateItem === 'HF' ? (
              /* 常温 HF 气态：Stage 0 独立单体 → Stage 1 两两靠近形成氢键缔合 (HF)n */
              <>
                {[0, 1, 2].map((pairIdx) => {
                  const baseY = 92 + pairIdx * 76
                  const gap = 36 - 24 * p1
                  const lx = 68 - gap * 0.5
                  const rx = 126 + gap * 0.5
                  return (
                    <g key={pairIdx}>
                      {/* 虚线氢键在 Stage 1 生长连接 */}
                      <line
                        x1={lx + 16}
                        y1={baseY}
                        x2={rx - 18}
                        y2={baseY}
                        stroke={CHEMISTRY_COLORS.temperature}
                        strokeWidth={2.2}
                        strokeDasharray="3 2"
                        opacity={p1}
                      />
                      <g transform={`translate(${lx}, ${baseY})`}>
                        <circle cx="-6" cy="0" r="7" fill={ATOM_COLORS.F} />
                        <circle cx="7" cy="0" r="5" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1} />
                      </g>
                      <g transform={`translate(${rx}, ${baseY})`}>
                        <circle cx="-7" cy="0" r="7" fill={ATOM_COLORS.F} />
                        <circle cx="6" cy="0" r="5" fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1} />
                      </g>
                    </g>
                  )
                })}
                <text x="97" y="302" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                  {p1 < 0.4 ? '6 个 HF 单体分子' : '氢键缔合为 (HF)ₙ'}
                </text>
                <text x="97" y="328" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
                  {params.amountUnit === 'L' ? (
                    <>
                      24.5 L 含 HF 单元 &gt; 1<SvgUnitText unit="$N_{\\text{A}}$" />
                    </>
                  ) : (
                    <>
                      定量 HF 独立分子 &lt; n·<SvgUnitText unit="$N_{\\text{A}}$" />
                    </>
                  )}
                </text>
              </>
            ) : (
              <>
                {gasMolecules.map((m, i) => {
                  const startX = 97
                  const startY = 270
                  const targetX = m.base[0] - 5
                  const targetY = m.base[1] * 1.25 + 16
                  const mx = startX + (targetX - startX) * p0 + Math.sin(p1 * Math.PI * 2 + m.seed) * 4
                  const my = startY + (targetY - startY) * p0 + Math.cos(p1 * Math.PI * 2 + m.seed) * 4
                  const rot = m.rot0 + p1 * 50
                  return params.stateItem === 'He' ? (
                    <g key={i} transform={`translate(${mx}, ${my})`}>
                      <circle cx="0" cy="0" r="8" fill={gasColor} stroke={CANVAS_COLORS.strokeDark} strokeWidth={0.9} />
                      <text x="0" y="3" fill={CANVAS_COLORS.white} fontSize={font(7.5)} textAnchor="middle" fontWeight="bold">
                        He
                      </text>
                    </g>
                  ) : (
                    <g key={i} transform={`translate(${mx}, ${my}) rotate(${rot})`}>
                      <circle cx="-5.5" cy="0" r="6" fill={gasColor} stroke={CANVAS_COLORS.strokeDark} strokeWidth={0.8} />
                      <circle cx="5.5" cy="0" r="6" fill={gasColor} stroke={CANVAS_COLORS.strokeDark} strokeWidth={0.8} />
                      <line x1="-3" y1="0" x2="3" y2="0" stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.6} />
                    </g>
                  )
                })}
                {p1 > 0.3 && (
                  <g opacity={p1}>
                    <line x1="56" y1="158" x2="132" y2="158" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.2} strokeDasharray="3 2" />
                    <text x="94" y="152" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                      {params.stateItem === 'He' ? '单原子分子 (0 共价键)' : '间距 ≫ 分子直径'}
                    </text>
                  </g>
                )}
                <text x="97" y="328" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
                  {params.stateItem === 'He'
                    ? '1 分子 = 1 原子 (0 共价键)'
                    : `1 mol 气体充满 ${chemistry.vmValue.toFixed(1)} L`}
                </text>
              </>
            )}
          </g>
        ) : isSolidCrystal ? (
          /* 标况固态晶体：微粒从气态假想分布沉降并排布为底部规则晶格 */
          <g>
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1].map((row) => {
                const startX = 24 + col * 33
                const startY = 82 + row * 72
                const endX = 26 + col * 30
                const endY = 294 + row * 22
                const cx = startX + (endX - startX) * p1
                const cy = startY + (endY - startY) * p1
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={cx}
                    y={cy}
                    width="22"
                    height="15"
                    rx="3"
                    fill={withAlpha(CHEMISTRY_COLORS.temperature, 0.25 + 0.3 * p1)}
                    stroke={CANVAS_COLORS.dangerDark}
                    strokeWidth={1.4}
                  />
                )
              }),
            )}
            <g opacity={0.35 + 0.65 * p2}>
              <rect x="18" y="114" width="159" height="48" rx="8" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1.2} />
              <text x="97" y="135" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
                {params.stateItem === 'SO3' ? '固态晶体！禁用 Vₘ' : '冰水态！禁用 Vₘ'}
              </text>
              <text x="97" y="154" fill={CANVAS_COLORS.dangerText} fontSize={font(FONT.small)} textAnchor="middle">
                同体积粒子数远超气体
              </text>
            </g>
          </g>
        ) : (
          /* 液态非气体：微粒从气态分布向底部聚成清晰液层 */
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const startX = 32 + (i % 3) * 62
              const startY = 84 + Math.floor(i / 3) * 76
              const endX = 28 + i * 26
              const endY = 320
              const cx = startX + (endX - startX) * p1
              const cy = startY + (endY - startY) * p1
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="6"
                  fill={CANVAS_COLORS.alertRed}
                  opacity={1 - 0.75 * p1}
                />
              )
            })}
            <path
              d={`M 12 ${344 - 36 * p1} Q 55 ${339 - 36 * p1} 97 ${344 - 36 * p1} T 183 ${344 - 36 * p1} L 183 346 L 12 346 Z`}
              fill={withAlpha(CANVAS_COLORS.alertRed, 0.2 + 0.3 * p1)}
              stroke={CANVAS_COLORS.alertRed}
              strokeWidth={1.6}
            />
            <g opacity={0.35 + 0.65 * p2}>
              <rect x="18" y="114" width="159" height="48" rx="8" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1.2} />
              <text x="97" y="135" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
                非气态液体！禁用 Vₘ
              </text>
              <text x="97" y="154" fill={CANVAS_COLORS.dangerText} fontSize={font(FONT.small)} textAnchor="middle">
                同体积液体粒子数远超气体
              </text>
            </g>
          </g>
        )}
      </g>

      {/* 中间体积落差指示 */}
      {!chemistry.isStateGas ? (
        <g transform="translate(204, 185)" opacity={0.25 + 0.75 * p1}>
          <VectorArrow
            originDesign={{ x: 4, y: 18 }}
            vector={{ x: 64, y: 0 }}
            type="equilibriumShift"
            sceneScale={sceneScale}
            pixelLength={60}
            color={CANVAS_COLORS.alertRed}
            strokeWidth={2.2}
            font={font}
          />
          <rect x="12" y="-8" width="54" height="20" rx="5" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1} />
          <text x="39" y="6" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            {spec.ratioText}
          </text>
          <text x="39" y="42" fill={CANVAS_COLORS.dangerText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            体积压缩
          </text>
        </g>
      ) : (
        <g transform="translate(204, 198)">
          <line x1="8" y1="10" x2="66" y2="10" stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x="37" y="2" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            气态基准
          </text>
        </g>
      )}

      {/* 右室：1 mol 真实体积量筒 (96 × 356) */}
      <g transform="translate(284, 40)">
        <rect
          x="0"
          y="0"
          width="96"
          height="356"
          rx="10"
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.textMuted}
          strokeWidth={1.5}
        />
        <text x="48" y="24" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
          1 mol 真实体积
        </text>

        {!chemistry.isStateGas &&
          [74, 134, 194, 254].map((ly, idx) => (
            <g key={idx}>
              <line x1="76" y1={ly} x2="88" y2={ly} stroke={CANVAS_COLORS.trackHistory} strokeWidth={1} />
              <text x="72" y={ly + 3.5} fill={CANVAS_COLORS.textMuted} fontSize={font(9)} textAnchor="end">
                {(4 - idx) * 30}mL
              </text>
            </g>
          ))}

        {/* 动态压缩/充盈柱 */}
        <rect
          x="8"
          y={currentBarY}
          width="80"
          height={currentBarHeight}
          rx="5"
          fill={chemistry.isStateGas ? gasColor : CANVAS_COLORS.alertRed}
          opacity={chemistry.isStateGas ? 0.25 : 0.62}
        />

        <text
          x="48"
          y={chemistry.isStateGas ? 190 : 306}
          fill={chemistry.isStateGas ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.dangerText}
          fontSize={font(FONT.label)}
          textAnchor="middle"
          fontWeight="bold"
        >
          {chemistry.isStateGas ? `${chemistry.vmValue.toFixed(1)} L` : spec.mvText}
        </text>
        <text x="48" y={chemistry.isStateGas ? 212 : 326} fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
          {chemistry.isStateGas ? '气体摩尔体积' : spec.labelText}
        </text>
      </g>
    </g>
  )
}
