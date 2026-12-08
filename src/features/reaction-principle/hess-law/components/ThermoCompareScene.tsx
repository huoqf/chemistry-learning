import React, { useState } from 'react'
import { VectorArrow } from '@/components/Chemistry'
import {
  CANVAS_COLORS,
  CHART_COLORS,
  CHEMISTRY_COLORS,
  SCENE_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import type { SceneScale } from '@/scene'
import type { FontScaler } from '@/theme'
import { NEUTRALIZATION_CASES, formatDeltaH } from '../data/hessLawData'
import type { UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'

interface ThermoCompareSceneProps {
  chemistry: UseHessLawChemistryReturn
  progress: number
  font: FontScaler
  sceneScale: SceneScale
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

export const ThermoCompareScene: React.FC<ThermoCompareSceneProps> = ({
  chemistry,
  progress,
  font,
  sceneScale,
}) => {
  const { currentThermoPreset, currentNeutralizationCase } = chemistry
  const [selectedCombustionIdx, setSelectedCombustionIdx] = useState<number | null>(null)

  // 1. 聚集态与燃烧程度（6s 两段递进）
  const phaseSeg1 = clamp01(progress / 0.45)
  const phaseSeg2 = clamp01((progress - 0.45) / 0.4)
  const phaseFinal = progress >= 0.85

  // 2. 同素异形体（6s 共终态倒推）
  const alloP1 = clamp01(progress / 0.45)
  const alloP2 = clamp01((progress - 0.35) / 0.4)
  const alloP3 = clamp01((progress - 0.78) / 0.22)

  // 3. 中和热测定（8s 加液 -> 搅拌升温 -> 偏差定标）
  const dropP = clamp01(progress / 0.2)
  const mixP = clamp01((progress - 0.2) / 0.65)
  const neutFinal = progress >= 0.85

  const highlightedBadgeIdx =
    selectedCombustionIdx === null
      ? null
      : selectedCombustionIdx === 3
        ? 0 // C -> CO2(g)
        : 1 // H -> H2O(l)

  return (
    <g transform="translate(20, 20)">
      <rect
        x={0}
        y={0}
        width={800}
        height={610}
        rx={16}
        fill={CANVAS_COLORS.white}
        stroke={colors.neutral[200]}
        strokeWidth={2}
      />

      <text x={24} y={36} fontSize={font(17)} fontWeight="bold" fill={CANVAS_COLORS.labelText}>
        {currentThermoPreset.title}
      </text>
      <text x={24} y={62} fontSize={font(13)} fontWeight="bold" fill={colors.primary[700]}>
        {currentThermoPreset.summaryFormula}
      </text>

      {/* 1. 聚集态与不完全燃烧 ΔH 比较 */}
      {currentThermoPreset.category === 'phase' && (
        <g transform="translate(24, 90)">
          {/* 左图：H2 燃烧产物水态差异 */}
          <g transform="translate(0, 0)">
            <rect
              x={0}
              y={0}
              width={364}
              height={488}
              rx={12}
              fill={CANVAS_COLORS.objectFillNeutral}
              stroke={colors.neutral[200]}
            />
            <text x={182} y={30} fontSize={font(14)} fontWeight="bold" fill={CANVAS_COLORS.labelText} textAnchor="middle">
              产物聚集态对比：H₂O(g) vs H₂O(l)
            </text>

            <line x1={30} y1={96} x2={334} y2={96} stroke={colors.primary[600]} strokeWidth={3} />
            <text x={182} y={84} fontSize={font(13)} fontWeight="bold" fill={colors.primary[700]} textAnchor="middle">
              始态：H₂(g) + ½O₂(g)
            </text>

            <line x1={40} y1={310} x2={170} y2={310} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={3} opacity={phaseSeg1 > 0.3 ? 1 : 0.35} />
            <text x={105} y={330} fontSize={font(13)} fontWeight="bold" fill={colors.accent[800]} textAnchor="middle">
              H₂O(g)
            </text>
            {phaseSeg1 > 0.03 && (
              <VectorArrow
                originDesign={{ x: 105, y: 104 }}
                vector={{ x: 0, y: -1 }}
                type="heatFlow"
                sceneScale={sceneScale}
                pixelLength={Math.max(12, 196 * phaseSeg1)}
                color={CHEMISTRY_COLORS.equilibrium}
                font={font}
              />
            )}
            <text x={105} y={354} fontSize={font(13)} fontWeight="bold" fill={colors.accent[700]} textAnchor="middle" opacity={phaseSeg1 >= 0.7 ? 1 : 0.25}>
              {phaseSeg1 >= 0.7 ? 'ΔH₁ = -241.8' : 'ΔH₁ = ?'}
            </text>

            <line x1={194} y1={386} x2={324} y2={386} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={3} opacity={phaseSeg2 > 0.3 ? 1 : 0.35} />
            <text x={259} y={410} fontSize={font(13)} fontWeight="bold" fill={colors.success[800]} textAnchor="middle">
              H₂O(l)
            </text>
            {phaseSeg2 > 0.03 && (
              <VectorArrow
                originDesign={{ x: 259, y: 104 }}
                vector={{ x: 0, y: -1 }}
                type="heatFlow"
                sceneScale={sceneScale}
                pixelLength={Math.max(12, 272 * phaseSeg2)}
                color={CHEMISTRY_COLORS.rateForward}
                font={font}
              />
            )}
            <text x={259} y={438} fontSize={font(13)} fontWeight="bold" fill={colors.success[700]} textAnchor="middle" opacity={phaseSeg2 >= 0.7 ? 1 : 0.25}>
              {phaseSeg2 >= 0.7 ? 'ΔH₂ = -285.8' : 'ΔH₂ = ?'}
            </text>

            {phaseSeg2 >= 0.5 && (
              <g>
                <line x1={170} y1={310} x2={186} y2={310} stroke={colors.primary[400]} strokeWidth={1.5} strokeDasharray="3 2" />
                <VectorArrow
                  originDesign={{ x: 182, y: 314 }}
                  vector={{ x: 0, y: -1 }}
                  type="heatFlow"
                  sceneScale={sceneScale}
                  pixelLength={64}
                  color={colors.primary[600]}
                  font={font}
                />
                <text x={192} y={342} fontSize={font(12.5)} fontWeight="bold" fill={colors.primary[700]} textAnchor="start">
                  液化续放
                </text>
                <text x={192} y={358} fontSize={font(12.5)} fontWeight="bold" fill={colors.primary[700]} textAnchor="start">
                  -44.0
                </text>
              </g>
            )}

            <text
              x={182}
              y={470}
              fontSize={font(13)}
              fontWeight="bold"
              fill={CHEMISTRY_COLORS.enthalpy}
              textAnchor="middle"
              opacity={phaseFinal ? 1 : 0.25}
            >
              带符号比较：ΔH₂ &lt; ΔH₁ &lt; 0
            </text>
          </g>

          {/* 右图：C 完全燃烧 vs 不完全燃烧 */}
          <g transform="translate(388, 0)">
            <rect
              x={0}
              y={0}
              width={364}
              height={488}
              rx={12}
              fill={CANVAS_COLORS.objectFillNeutral}
              stroke={colors.neutral[200]}
            />
            <text x={182} y={30} fontSize={font(14)} fontWeight="bold" fill={CANVAS_COLORS.labelText} textAnchor="middle">
              燃烧程度对比：CO(g) vs CO₂(g)
            </text>

            <line x1={30} y1={96} x2={334} y2={96} stroke={colors.primary[600]} strokeWidth={3} />
            <text x={182} y={84} fontSize={font(13)} fontWeight="bold" fill={colors.primary[700]} textAnchor="middle">
              始态：C(s) + O₂(g)
            </text>

            <line x1={40} y1={210} x2={170} y2={210} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={3} opacity={phaseSeg1 > 0.3 ? 1 : 0.35} />
            <text x={105} y={234} fontSize={font(13)} fontWeight="bold" fill={colors.accent[800]} textAnchor="middle">
              CO(g) + ½O₂(g)
            </text>
            {phaseSeg1 > 0.03 && (
              <VectorArrow
                originDesign={{ x: 105, y: 104 }}
                vector={{ x: 0, y: -1 }}
                type="heatFlow"
                sceneScale={sceneScale}
                pixelLength={Math.max(12, 96 * phaseSeg1)}
                color={CHEMISTRY_COLORS.equilibrium}
                font={font}
              />
            )}
            <text x={105} y={262} fontSize={font(13)} fontWeight="bold" fill={colors.accent[700]} textAnchor="middle" opacity={phaseSeg1 >= 0.7 ? 1 : 0.25}>
              {phaseSeg1 >= 0.7 ? 'ΔH₁ = -110.5' : 'ΔH₁ = ?'}
            </text>

            <line x1={194} y1={386} x2={324} y2={386} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={3} opacity={phaseSeg2 > 0.3 ? 1 : 0.35} />
            <text x={259} y={410} fontSize={font(13)} fontWeight="bold" fill={colors.success[800]} textAnchor="middle">
              CO₂(g)
            </text>
            {phaseSeg2 > 0.03 && (
              <VectorArrow
                originDesign={{ x: 259, y: 104 }}
                vector={{ x: 0, y: -1 }}
                type="heatFlow"
                sceneScale={sceneScale}
                pixelLength={Math.max(12, 272 * phaseSeg2)}
                color={CHEMISTRY_COLORS.rateForward}
                font={font}
              />
            )}
            <text x={259} y={438} fontSize={font(13)} fontWeight="bold" fill={colors.success[700]} textAnchor="middle" opacity={phaseSeg2 >= 0.7 ? 1 : 0.25}>
              {phaseSeg2 >= 0.7 ? 'ΔH₂ = -393.5' : 'ΔH₂ = ?'}
            </text>

            {phaseSeg2 >= 0.5 && (
              <g>
                <line x1={170} y1={210} x2={186} y2={210} stroke={colors.primary[400]} strokeWidth={1.5} strokeDasharray="3 2" />
                <VectorArrow
                  originDesign={{ x: 182, y: 214 }}
                  vector={{ x: 0, y: -1 }}
                  type="heatFlow"
                  sceneScale={sceneScale}
                  pixelLength={164}
                  color={colors.primary[600]}
                  font={font}
                />
                <text x={192} y={292} fontSize={font(12.5)} fontWeight="bold" fill={colors.primary[700]} textAnchor="start">
                  续燃放热
                </text>
                <text x={192} y={308} fontSize={font(12.5)} fontWeight="bold" fill={colors.primary[700]} textAnchor="start">
                  -283.0
                </text>
              </g>
            )}

            <text
              x={182}
              y={470}
              fontSize={font(13)}
              fontWeight="bold"
              fill={CHEMISTRY_COLORS.enthalpy}
              textAnchor="middle"
              opacity={phaseFinal ? 1 : 0.25}
            >
              带符号比较：ΔH₂ &lt; ΔH₁ &lt; 0
            </text>
          </g>
        </g>
      )}

      {/* 2. 同素异形体能量与稳定性 */}
      {currentThermoPreset.category === 'allotrope' && (
        <g transform="translate(24, 90)">
          <rect
            x={0}
            y={0}
            width={752}
            height={488}
            rx={12}
            fill={CANVAS_COLORS.objectFillNeutral}
            stroke={colors.neutral[200]}
          />

          <line x1={120} y1={108} x2={350} y2={108} stroke={CHEMISTRY_COLORS.enthalpy} strokeWidth={4} />
          <text x={235} y={92} fontSize={font(14)} fontWeight="bold" fill={colors.danger[700]} textAnchor="middle">
            C(s, 金刚石) + O₂(g)
          </text>

          <line x1={390} y1={172} x2={620} y2={172} stroke={colors.primary[600]} strokeWidth={4} />
          <text x={505} y={156} fontSize={font(14)} fontWeight="bold" fill={colors.primary[700]} textAnchor="middle">
            C(s, 石墨) + O₂(g){alloP3 > 0.5 ? '（更稳定）' : ''}
          </text>

          <line x1={120} y1={418} x2={620} y2={418} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={4} />
          <text x={370} y={448} fontSize={font(14)} fontWeight="bold" fill={colors.success[800]} textAnchor="middle">
            共同终态：CO₂(g)
          </text>

          {alloP1 > 0.03 && (
            <VectorArrow
              originDesign={{ x: 235, y: 116 }}
              vector={{ x: 0, y: -1 }}
              type="heatFlow"
              sceneScale={sceneScale}
              pixelLength={Math.max(14, 294 * alloP1)}
              color={CHEMISTRY_COLORS.enthalpy}
              font={font}
            />
          )}
          <text x={250} y={272} fontSize={font(13.5)} fontWeight="bold" fill={colors.danger[700]} opacity={alloP1 >= 0.7 ? 1 : 0.25}>
            {alloP1 >= 0.7 ? 'ΔH金刚石 = -395.4 kJ/mol' : 'ΔH金刚石 = ?'}
          </text>

          {alloP2 > 0.03 && (
            <VectorArrow
              originDesign={{ x: 505, y: 180 }}
              vector={{ x: 0, y: -1 }}
              type="heatFlow"
              sceneScale={sceneScale}
              pixelLength={Math.max(14, 230 * alloP2)}
              color={colors.primary[600]}
              font={font}
            />
          )}
          <text x={520} y={304} fontSize={font(13.5)} fontWeight="bold" fill={colors.primary[700]} opacity={alloP2 >= 0.7 ? 1 : 0.25}>
            {alloP2 >= 0.7 ? 'ΔH石墨 = -393.5 kJ/mol' : 'ΔH石墨 = ?'}
          </text>

          <line x1={350} y1={108} x2={440} y2={108} stroke={colors.neutral[300]} strokeDasharray="4 4" />
          {alloP3 > 0.05 && (
            <VectorArrow
              originDesign={{ x: 420, y: 168 }}
              vector={{ x: 0, y: 1 }}
              type="heatFlow"
              sceneScale={sceneScale}
              pixelLength={Math.max(12, 54 * alloP3)}
              color={CHEMISTRY_COLORS.equilibrium}
              font={font}
            />
          )}
          <text x={448} y={136} fontSize={font(13)} fontWeight="bold" fill={colors.accent[800]} opacity={alloP3 > 0.4 ? 1 : 0.2}>
            {alloP3 > 0.4 ? 'ΔH = +1.9 kJ/mol（吸热）' : '能量差推演中...'}
          </text>
        </g>
      )}

      {/* 3. 燃烧热标准写法判别（交互式点击核验，无空跑进度条） */}
      {currentThermoPreset.category === 'combustion' && (
        <g transform="translate(24, 90)">
          {[
            { label: 'C → CO₂(g)', x: 0 },
            { label: 'H → H₂O(l)', x: 192 },
            { label: 'S → SO₂(g)', x: 384 },
            { label: 'N → N₂(g)', x: 576 },
          ].map((b, bIdx) => {
            const isMatchedBadge = highlightedBadgeIdx === bIdx
            return (
              <g key={b.label} transform={`translate(${b.x}, 0)`}>
                <rect
                  x={0}
                  y={0}
                  width={176}
                  height={46}
                  rx={10}
                  fill={
                    isMatchedBadge
                      ? withAlpha(colors.primary[600], 0.2)
                      : withAlpha(colors.primary[500], 0.1)
                  }
                  stroke={isMatchedBadge ? colors.primary[600] : colors.primary[300]}
                  strokeWidth={isMatchedBadge ? 2.5 : 1}
                />
                <text
                  x={88}
                  y={29}
                  fontSize={font(13.5)}
                  fontWeight="bold"
                  fill={colors.primary[800]}
                  textAnchor="middle"
                >
                  {b.label}
                </text>
              </g>
            )
          })}

          {currentThermoPreset.items.map((item, idx) => {
            const y = 68 + idx * 106
            const ok = item.isStandard === true
            const isFocused = selectedCombustionIdx === idx
            return (
              <g
                key={item.label}
                transform={`translate(0, ${y})`}
                onClick={() => setSelectedCombustionIdx(isFocused ? null : idx)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={0}
                  y={0}
                  width={752}
                  height={90}
                  rx={12}
                  fill={
                    ok
                      ? withAlpha(CHEMISTRY_COLORS.rateForward, isFocused ? 0.14 : 0.08)
                      : withAlpha(CHEMISTRY_COLORS.enthalpy, isFocused ? 0.12 : 0.06)
                  }
                  stroke={
                    isFocused
                      ? colors.primary[600]
                      : ok
                        ? CHEMISTRY_COLORS.rateForward
                        : colors.danger[300]
                  }
                  strokeWidth={isFocused ? 2.5 : 1.5}
                />
                <rect
                  x={16}
                  y={22}
                  width={78}
                  height={46}
                  rx={8}
                  fill={ok ? CHEMISTRY_COLORS.rateForward : CHEMISTRY_COLORS.enthalpy}
                />
                <text
                  x={55}
                  y={51}
                  fontSize={font(14)}
                  fontWeight="bold"
                  fill={CANVAS_COLORS.white}
                  textAnchor="middle"
                >
                  {ok ? '符合' : '不符合'}
                </text>
                <text x={112} y={36} fontSize={font(14)} fontWeight="bold" fill={CANVAS_COLORS.labelText}>
                  {item.label}：{item.equation}
                </text>
                <text x={112} y={66} fontSize={font(13)} fill={CANVAS_COLORS.labelTextLight}>
                  ΔH = {formatDeltaH(item.deltaH)} kJ/mol　|　{item.stateNote}
                </text>
                {item.errorReason && (
                  <rect x={580} y={24} width={156} height={42} rx={8} fill={colors.danger[100]} />
                )}
                {item.errorReason && (
                  <text
                    x={658}
                    y={50}
                    fontSize={font(13)}
                    fontWeight="bold"
                    fill={colors.danger[800]}
                    textAnchor="middle"
                  >
                    {item.errorReason}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      )}

      {/* 4. 中和热测定装置与 4 情境误差比较（8s 实验演播） */}
      {currentThermoPreset.category === 'neutralization' && (
        <g transform="translate(24, 90)">
          {/* 左侧：简易量热计实验过程 */}
          <g transform="translate(0, 0)">
            <rect
              x={0}
              y={0}
              width={256}
              height={488}
              rx={12}
              fill={CANVAS_COLORS.objectFillNeutral}
              stroke={colors.neutral[200]}
            />
            <text x={128} y={30} fontSize={font(14)} fontWeight="bold" fill={CANVAS_COLORS.labelText} textAnchor="middle">
              简易中和热量热计
            </text>

            {/* 加碱液流动画（0~20%） */}
            {dropP > 0.05 && dropP < 0.98 && (
              <line
                x1={88}
                y1={64}
                x2={88}
                y2={64 + 196 * dropP}
                stroke={CHEMISTRY_COLORS.base}
                strokeWidth={3}
                strokeDasharray="6 4"
              />
            )}

            {/* 外烧杯 */}
            <rect
              x={44}
              y={166}
              width={168}
              height={216}
              rx={8}
              fill={withAlpha(SCENE_COLORS.container.beaker, 0.7)}
              stroke={SCENE_COLORS.container.beakerBorder}
              strokeWidth={2.5}
            />
            {/* 隔热泡沫层 */}
            <rect
              x={52}
              y={192}
              width={152}
              height={180}
              rx={4}
              fill={withAlpha(colors.neutral[300], 0.45)}
            />
            {/* 内筒小烧杯 */}
            <rect
              x={72}
              y={184}
              width={112}
              height={176}
              rx={6}
              fill={CANVAS_COLORS.white}
              stroke={SCENE_COLORS.container.beakerBorder}
              strokeWidth={2}
            />
            {/* 反应液面随加液小幅升高 */}
            <rect
              x={74}
              y={278 - 20 * dropP}
              width={108}
              height={80 + 20 * dropP}
              rx={4}
              fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.22)}
            />
            {/* 硬纸板盖（加液阶段预留注液孔，加完自动闭合） */}
            {dropP > 0.05 && dropP < 0.98 ? (
              <>
                <rect x={36} y={156} width={44} height={14} rx={3} fill={colors.accent[300]} stroke={colors.accent[600]} />
                <rect x={96} y={156} width={124} height={14} rx={3} fill={colors.accent[300]} stroke={colors.accent[600]} />
              </>
            ) : (
              <rect x={36} y={156} width={184} height={14} rx={4} fill={colors.accent[300]} stroke={colors.accent[600]} />
            )}

            {/* 温度计：水银柱随搅拌升温从 0 攀升 */}
            <rect x={102} y={76} width={10} height={240} rx={5} fill={CANVAS_COLORS.white} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
            <rect
              x={105}
              y={200 - Math.min(75, currentNeutralizationCase.tempRiseIndicative * 15 * mixP)}
              width={4}
              height={110 + Math.min(75, currentNeutralizationCase.tempRiseIndicative * 15 * mixP)}
              fill={CHEMISTRY_COLORS.temperature}
            />
            <circle cx={107} cy={318} r={8} fill={CHEMISTRY_COLORS.temperature} />

            {/* 环形玻璃搅拌器（搅拌区间上下搅动） */}
            <g transform={`translate(0, ${mixP > 0 && mixP < 1 ? Math.sin(mixP * Math.PI * 6) * 10 : 0})`}>
              <line x1={152} y1={86} x2={152} y2={326} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={2.5} />
              <ellipse cx={152} cy={328} rx={16} ry={5} fill="none" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth={2.5} />
            </g>

            <text x={128} y={416} fontSize={font(13)} fontWeight="bold" fill={CANVAS_COLORS.labelText} textAnchor="middle">
              {dropP < 1 ? '加入碱液混合' : mixP < 1 ? '匀速搅拌测最高温' : '读取 ΔT 计算 ΔH'}
            </text>
            <text x={128} y={442} fontSize={font(13)} fontWeight="bold" fill={CHEMISTRY_COLORS.temperature} textAnchor="middle">
              ΔT = +{(currentNeutralizationCase.tempRiseIndicative * mixP).toFixed(1)} ℃
              {currentNeutralizationCase.isIndicative ? '（示意）' : ''}
            </text>
            <text x={128} y={468} fontSize={font(12.5)} fill={CANVAS_COLORS.textMuted} textAnchor="middle">
              忌用金属搅拌器（防导热）
            </text>
          </g>

          {/* 右侧：实时 T-t 曲线 + 4 情境放热对比柱状图 */}
          <g transform="translate(274, 0)">
            <rect
              x={0}
              y={0}
              width={478}
              height={488}
              rx={12}
              fill={CANVAS_COLORS.objectFillNeutral}
              stroke={colors.neutral[200]}
            />
            <text x={239} y={28} fontSize={font(14)} fontWeight="bold" fill={CANVAS_COLORS.labelText} textAnchor="middle">
              实时温升曲线与 1 mol H₂O(l) 放热对比
            </text>

            {/* 迷你 T-t 温度上升曲线（y: 44..116） */}
            <g transform="translate(36, 44)">
              <rect x={0} y={0} width={410} height={68} rx={8} fill={CANVAS_COLORS.white} stroke={colors.neutral[200]} />
              <text x={10} y={18} fontSize={font(12.5)} fontWeight="bold" fill={CANVAS_COLORS.textMuted}>
                温度 T(t) 监测
              </text>
              <line x1={16} y1={54} x2={394} y2={54} stroke={colors.neutral[300]} strokeDasharray="3 3" />
              <line
                x1={16}
                y1={54 - (3.4 / 4.5) * 34}
                x2={394}
                y2={54 - (3.4 / 4.5) * 34}
                stroke={withAlpha(colors.primary[500], 0.35)}
                strokeWidth={1}
                strokeDasharray="4 3"
              />
              {mixP > 0.02 && (() => {
                const riseP = Math.min(1, mixP / 0.55)
                const plateauP = mixP > 0.55 ? (mixP - 0.55) / 0.45 : 0
                const peakH = Math.min(34, (currentNeutralizationCase.tempRiseIndicative / 4.5) * 34)
                const riseEndX = 16 + 150 * riseP
                const riseEndY = 54 - peakH * riseP
                const plateauEndX = 166 + 220 * plateauP
                const curveD =
                  mixP <= 0.55
                    ? `M 16,54 Q ${16 + 75 * riseP},${54 - peakH * riseP * 0.25} ${riseEndX},${riseEndY}`
                    : `M 16,54 Q 91,${54 - peakH * 0.25} 166,${54 - peakH} L ${plateauEndX},${54 - peakH}`
                return (
                  <path
                    d={curveD}
                    fill="none"
                    stroke={CHEMISTRY_COLORS.temperature}
                    strokeWidth={2.5}
                  />
                )
              })()}
              <text x={396} y={22} fontSize={font(12.5)} fontWeight="bold" fill={CHEMISTRY_COLORS.temperature} textAnchor="end">
                ΔT = +{(currentNeutralizationCase.tempRiseIndicative * mixP).toFixed(1)} ℃
              </text>
            </g>

            {/* 基准线与 4 根轮廓/实心对比柱 */}
            {(() => {
              const baseY = 408
              const pxPerKj = 2.8
              const refY = baseY - 57.3 * pxPerKj
              return (
                <g>
                  {/* 顶部独立基准图例行，避免与高柱子及柱顶数值碰撞 */}
                  <line x1={36} y1={138} x2={62} y2={138} stroke={CHEMISTRY_COLORS.enthalpy} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={68} y={142} fontSize={font(12.5)} fontWeight="bold" fill={CHEMISTRY_COLORS.enthalpy} textAnchor="start">
                    标准中和热基准：-57.3 kJ/mol
                  </text>

                  <line x1={36} y1={baseY} x2={446} y2={baseY} stroke={CHART_COLORS.axisLine} strokeWidth={2} />
                  <line x1={36} y1={refY} x2={446} y2={refY} stroke={CHEMISTRY_COLORS.enthalpy} strokeWidth={2} strokeDasharray="6 4" />

                  {NEUTRALIZATION_CASES.map((nc, idx) => {
                    const barX = 56 + idx * 98
                    const barW = 58
                    const targetH = Math.abs(nc.deltaH) * pxPerKj
                    const curH = targetH * mixP
                    const isActive = nc.id === currentNeutralizationCase.id
                    const barColor = nc.isBenchmark
                      ? colors.primary[500]
                      : Math.abs(nc.deltaH) < 57.3
                        ? CHEMISTRY_COLORS.equilibrium
                        : CHEMISTRY_COLORS.enthalpy
                    const shortTitle =
                      idx === 0 ? '强酸+强碱' : idx === 1 ? '醋酸+NaOH' : idx === 2 ? '浓硫酸' : 'H₂SO₄+Ba'

                    return (
                      <g key={nc.id}>
                        {/* 始终存在的虚线轮廓框，保证 t=0 不空屏 */}
                        <rect
                          x={barX}
                          y={baseY - targetH}
                          width={barW}
                          height={targetH}
                          rx={6}
                          fill="none"
                          stroke={withAlpha(barColor, 0.35)}
                          strokeWidth={1.5}
                          strokeDasharray="4 3"
                        />
                        {curH > 1 && (
                          <rect
                            x={barX}
                            y={baseY - curH}
                            width={barW}
                            height={curH}
                            rx={6}
                            fill={withAlpha(barColor, isActive ? 0.88 : 0.38)}
                            stroke={barColor}
                            strokeWidth={isActive ? 2.5 : 1}
                          />
                        )}
                        <text
                          x={barX + barW / 2}
                          y={baseY - targetH - 8}
                          fontSize={font(12.5)}
                          fontWeight="bold"
                          fill={isActive ? CANVAS_COLORS.labelText : CANVAS_COLORS.textMuted}
                          textAnchor="middle"
                          opacity={mixP > 0.5 ? 1 : 0.35}
                        >
                          {formatDeltaH(nc.deltaH)}
                        </text>
                        <text
                          x={barX + barW / 2}
                          y={baseY + 22}
                          fontSize={font(12.5)}
                          fontWeight={isActive ? 'bold' : 'normal'}
                          fill={isActive ? colors.primary[700] : CANVAS_COLORS.labelText}
                          textAnchor="middle"
                        >
                          {shortTitle}
                        </text>
                      </g>
                    )
                  })}

                  <text
                    x={239}
                    y={462}
                    fontSize={font(12.5)}
                    fontWeight="bold"
                    fill={neutFinal ? colors.primary[700] : CANVAS_COLORS.labelTextLight}
                    textAnchor="middle"
                  >
                    {neutFinal && !currentNeutralizationCase.isBenchmark
                      ? Math.abs(currentNeutralizationCase.deltaH) < 57.3
                        ? '实际放热偏小 → ΔH > -57.3 kJ/mol（示意量级）'
                        : '实际放热偏大 → ΔH < -57.3 kJ/mol（示意量级）'
                      : '非基准情境数值仅作定性偏离对比（示意量级）'}
                  </text>
                </g>
              )
            })()}
          </g>
        </g>
      )}
    </g>
  )
}
