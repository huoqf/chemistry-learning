import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationViewport } from '@/hooks'
import { CANVAS_PRESETS, CHEMISTRY_COLORS, FONT, colors, withAlpha } from '@/theme'
import { ScoringCardSection, GaokaoVariantQuiz } from '@/components/UI'
import type { ModelQuizData } from '@/data/quiz/types'
import type { StructurePropertyParams } from '../types'
import { useStructurePropertyChemistry } from '../hooks/useStructurePropertyChemistry'

interface StructurePropertyCenterViewProps {
  viewMode: number
  params: StructurePropertyParams
  chemistry: ReturnType<typeof useStructurePropertyChemistry>
  quizData?: ModelQuizData | null
}

export const StructurePropertyCenterView: React.FC<StructurePropertyCenterViewProps> = ({
  viewMode,
  params,
  chemistry,
  quizData,
}) => {
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  })
  const font = canvasSize.font

  if (viewMode === 1) {
    return (
      <div className="w-full h-full flex flex-col overflow-y-auto p-4 select-none">
        {quizData && quizData.scoringSteps.length > 0 ? (
          <ScoringCardSection steps={quizData.scoringSteps} />
        ) : (
          <div className="text-center text-slate-500 py-12 text-sm bg-white rounded-xl border border-slate-200">
            暂无规范踩分卡数据
          </div>
        )}
      </div>
    )
  }

  if (viewMode === 2) {
    return (
      <div className="w-full h-full flex flex-col overflow-y-auto p-4 select-none">
        {quizData && quizData.variantQuizzes.length > 0 ? (
          <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
        ) : (
          <div className="text-center text-slate-500 py-12 text-sm bg-white rounded-xl border border-slate-200">
            暂无考点变式数据
          </div>
        )}
      </div>
    )
  }

  const { activeCrystalGroup, activeHbondCase, activeCoord, activePi, activeAcidityGroup } = chemistry

  return (
    <div className="w-full h-full flex flex-col overflow-hidden p-2">
      <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
        {params.exploreMode === 'crystal-mp' && (
          <g>
            <text x={420} y={42} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
              {activeCrystalGroup.title}
            </text>
            <text x={420} y={66} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
              {activeCrystalGroup.coreRule}
            </text>

            {/* 阶梯条形图：严格用设计坐标 840x650 */}
            {activeCrystalGroup.items.map((item, idx) => {
              const vals = activeCrystalGroup.items.map((x) => x.meltingPointC)
              const minV = Math.min(...vals, 0)
              const maxV = Math.max(...vals, 1)
              const span = Math.max(maxV - minV, 1)
              const barW = 140 + ((item.meltingPointC - minV) / span) * 420
              const y = 105 + idx * 102
              const barColor =
                idx === 0
                  ? CHEMISTRY_COLORS.rateForward
                  : idx === activeCrystalGroup.items.length - 1
                  ? CHEMISTRY_COLORS.rateReverse
                  : CHEMISTRY_COLORS.reactionRate

              return (
                <g key={item.formula} transform={`translate(60, ${y})`}>
                  <rect x={0} y={0} width={720} height={86} rx={10} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
                  <text x={18} y={28} fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
                    {idx + 1}. {item.formula}
                  </text>
                  <text x={18} y={50} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.small)} fontWeight="bold">
                    {item.dominantForce}
                  </text>
                  <text x={18} y={70} fill={colors.neutral[500]} fontSize={font(FONT.small)}>
                    {item.reason}
                  </text>
                  <rect x={140} y={10} width={barW} height={22} rx={6} fill={withAlpha(barColor, 0.22)} stroke={barColor} strokeWidth={1.5} />
                  <text x={150 + barW} y={26} fill={barColor} fontSize={font(FONT.label)} fontWeight="bold">
                    {item.meltingPointC} ℃
                  </text>
                </g>
              )
            })}
          </g>
        )}

        {params.exploreMode === 'hydrogen-bond' && (
          <g>
            <text x={420} y={42} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
              {activeHbondCase.title}
            </text>

            {/* 左侧卡片 A：高熔沸点 / 分子间作用更强 */}
            <g transform="translate(45, 85)">
              <rect x={0} y={0} width={355} height={360} rx={14} fill={colors.neutral.white} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={2} />
              <rect x={0} y={0} width={355} height={46} rx={14} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.14)} />
              <text x={177} y={29} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
                {activeHbondCase.pairA.name} ({activeHbondCase.pairA.formula})
              </text>

              {/* 分子间氢键链示意图 */}
              <circle cx={90} cy={145} r={26} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.15)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} />
              <text x={90} y={150} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                X—H
              </text>
              <line x1={120} y1={145} x2={228} y2={145} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={3} strokeDasharray="6,5" />
              <text x={174} y={132} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.small)} fontWeight="bold">
                分子间氢键
              </text>
              <circle cx={260} cy={145} r={26} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.15)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} />
              <text x={260} y={150} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                Y—H
              </text>

              <rect x={28} y={210} width={299} height={42} rx={8} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.12)} />
              <text x={177} y={236} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
                {activeHbondCase.pairA.valueLabel} · {activeHbondCase.pairA.bondType}
              </text>
              <text x={177} y={292} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                {activeHbondCase.pairA.diagramCaption.slice(0, 22)}
              </text>
              <text x={177} y={316} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                {activeHbondCase.pairA.diagramCaption.slice(22)}
              </text>
            </g>

            {/* VS 标识 */}
            <circle cx={420} cy={265} r={22} fill={colors.neutral[800]} />
            <text x={420} y={271} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              VS
            </text>

            {/* 右侧卡片 B */}
            <g transform="translate(440, 85)">
              <rect x={0} y={0} width={355} height={360} rx={14} fill={colors.neutral.white} stroke={CHEMISTRY_COLORS.rateReverse} strokeWidth={2} />
              <rect x={0} y={0} width={355} height={46} rx={14} fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.14)} />
              <text x={177} y={29} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.label)} fontWeight="bold">
                {activeHbondCase.pairB.name} ({activeHbondCase.pairB.formula})
              </text>

              {/* 分子内/弱作用示意图 */}
              <ellipse cx={177} cy={145} rx={95} ry={44} fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.08)} stroke={colors.neutral[400]} strokeWidth={1.5} />
              <text x={130} y={149} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                X—H
              </text>
              <line x1={154} y1={145} x2={204} y2={145} stroke={CHEMISTRY_COLORS.rateReverse} strokeWidth={2.5} strokeDasharray="4,4" />
              <text x={224} y={149} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                Y
              </text>
              <text x={177} y={118} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.small)} fontWeight="bold">
                自身闭合 / 聚集度低
              </text>

              <rect x={28} y={210} width={299} height={42} rx={8} fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.12)} />
              <text x={177} y={236} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.label)} fontWeight="bold">
                {activeHbondCase.pairB.valueLabel} · {activeHbondCase.pairB.bondType}
              </text>
              <text x={177} y={292} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                {activeHbondCase.pairB.diagramCaption.slice(0, 22)}
              </text>
              <text x={177} y={316} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                {activeHbondCase.pairB.diagramCaption.slice(22)}
              </text>
            </g>

            {/* 底部机理汇总条 */}
            <rect x={45} y={475} width={750} height={110} rx={12} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
            <text x={65} y={505} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.label)} fontWeight="bold">
              因果核心规律：
            </text>
            <text x={65} y={534} fill={colors.neutral[700]} fontSize={font(FONT.small)}>
              {activeHbondCase.mechanismSummary.slice(0, 48)}
            </text>
            <text x={65} y={558} fill={colors.neutral[700]} fontSize={font(FONT.small)}>
              {activeHbondCase.mechanismSummary.slice(48)}
            </text>
          </g>
        )}

        {params.exploreMode === 'coordination' && (
          <g>
            <text x={420} y={42} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
              {activeCoord.name} — {activeCoord.formula}
            </text>
            <text x={420} y={68} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
              {activeCoord.centralIon} + {activeCoord.ligand} ➔ {activeCoord.geometry} ({activeCoord.coordNumber} 配位)
            </text>

            {/* 内界方框 */}
            <rect x={80} y={100} width={450} height={300} rx={16} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.08)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={2.5} />
            <text x={100} y={128} fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
              内界（配位键锁定 · 难电离）：{activeCoord.innerSphere}
            </text>

            {/* 中心离子 */}
            <circle cx={305} cy={250} r={42} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.2)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2.5} />
            <text x={305} y={248} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
              {activeCoord.centralIon.split(' ')[0]}
            </text>
            <text x={305} y={268} textAnchor="middle" fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.small)}>
              提供空轨道
            </text>

            {/* 配体与配位键箭头：按 2(直线) / 4(平面正方) / 6(正八面体) 精确渲染真实配体 */}
            {(activeCoord.coordNumber === 2
              ? [
                  { x: 145, y: 250, dx: 258, dy: 250 },
                  { x: 465, y: 250, dx: 352, dy: 250 },
                ]
              : activeCoord.coordNumber === 4
              ? [
                  { x: 145, y: 250, dx: 258, dy: 250 },
                  { x: 465, y: 250, dx: 352, dy: 250 },
                  { x: 305, y: 155, dx: 305, dy: 204 },
                  { x: 305, y: 345, dx: 305, dy: 296 },
                ]
              : [
                  { x: 140, y: 250, dx: 258, dy: 250 },
                  { x: 470, y: 250, dx: 352, dy: 250 },
                  { x: 305, y: 152, dx: 305, dy: 204 },
                  { x: 305, y: 348, dx: 305, dy: 296 },
                  { x: 205, y: 175, dx: 270, dy: 222 },
                  { x: 405, y: 325, dx: 340, dy: 278 },
                ]
            ).map((pos, idx) => {
              const ligandText = activeCoord.ligandsList[idx] || 'NH₃'
              const isAnion = ligandText.includes('⁻')
              const strokeCol = isAnion ? CHEMISTRY_COLORS.salt : CHEMISTRY_COLORS.rateForward
              return (
                <g key={`${ligandText}-${idx}`}>
                  <line x1={pos.x} y1={pos.y} x2={pos.dx} y2={pos.dy} stroke={strokeCol} strokeWidth={2.5} />
                  <circle cx={pos.x} cy={pos.y} r={22} fill={colors.neutral.white} stroke={strokeCol} strokeWidth={2} />
                  <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                    {ligandText}
                  </text>
                </g>
              )
            })}

            {/* 外界方框 */}
            <rect x={570} y={100} width={210} height={300} rx={16} fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.08)} stroke={CHEMISTRY_COLORS.rateReverse} strokeWidth={2.5} strokeDasharray="6,4" />
            <text x={675} y={135} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.label)} fontWeight="bold">
              外界（离子键 · 自由电离）
            </text>
            <circle cx={675} cy={240} r={44} fill={colors.neutral.white} stroke={CHEMISTRY_COLORS.rateReverse} strokeWidth={2} />
            <text x={675} y={245} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.label)} fontWeight="bold">
              {activeCoord.outerSphere.split(' ')[0]}
            </text>
            <text x={675} y={320} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
              AgCl↓ 比：{activeCoord.agclRatioPerMol} mol/mol
            </text>

            {/* 底部形成与电离框 */}
            <rect x={80} y={430} width={700} height={150} rx={12} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
            <text x={100} y={462} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
              空轨道配位：{activeCoord.emptyOrbitals}
            </text>
            <text x={100} y={495} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.small)} fontWeight="bold">
              电离：{activeCoord.ionizationEquation}
            </text>
            <text x={100} y={525} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
              现象：{activeCoord.phenomenon}
            </text>
          </g>
        )}

        {params.exploreMode === 'pi-acidity' && (
          <g>
            <text x={420} y={40} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
              大 π 键 ({activePi.formula} · {activePi.notation}) 与诱导效应酸性阶梯
            </text>

            {/* 上半区：大 π 键电子数推演 */}
            <rect x={45} y={68} width={750} height={185} rx={12} fill={colors.neutral.white} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} />
            <text x={70} y={102} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.title)} fontWeight="bold">
              {activePi.name} ({activePi.formula}) ➔ 离域大 π 键：{activePi.notation}
            </text>
            <text x={70} y={134} fill={colors.neutral[700]} fontSize={font(FONT.label)}>
              杂化与空间构型：{activePi.hybridization} ｜ {activePi.geometry}
            </text>

            <rect x={70} y={154} width={210} height={46} rx={8} fill={withAlpha(CHEMISTRY_COLORS.mass, 0.12)} />
            <text x={175} y={182} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
              总价电子 = {activePi.totalValenceElectrons}
            </text>

            <text x={298} y={183} fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
              −
            </text>

            <rect x={320} y={154} width={225} height={46} rx={8} fill={withAlpha(CHEMISTRY_COLORS.rateReverse, 0.12)} />
            <text x={432} y={182} textAnchor="middle" fill={CHEMISTRY_COLORS.rateReverse} fontSize={font(FONT.label)} fontWeight="bold">
              σ + 定域孤对 = {activePi.sigmaAndLonePairsElectrons}
            </text>

            <text x={562} y={183} fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
              =
            </text>

            <rect x={585} y={154} width={185} height={46} rx={8} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.15)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
            <text x={677} y={182} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
              {activePi.atomCountM} 中心 {activePi.electronCountN} 电子 ({activePi.notation})
            </text>

            <text x={70} y={232} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
              {activePi.calculationBreakdown}
            </text>

            {/* 下半区：酸性 pKa 诱导效应阶梯 */}
            <rect x={45} y={275} width={750} height={335} rx={12} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
            <text x={70} y={306} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
              {activeAcidityGroup.title}（自上而下酸性减弱）
            </text>

            {activeAcidityGroup.items.map((item, idx) => {
              const y = 330 + idx * 66
              return (
                <g key={item.formula} transform={`translate(70, ${y})`}>
                  <rect x={0} y={0} width={700} height={54} rx={8} fill={colors.neutral[50]} stroke={colors.neutral[200]} strokeWidth={1} />
                  <text x={16} y={24} fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
                    {idx + 1}. {item.formula} ({item.name})
                  </text>
                  <text x={16} y={44} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
                    {item.inductiveNote}
                  </text>
                  <rect x={525} y={11} width={155} height={32} rx={6} fill={withAlpha(idx === 0 ? CHEMISTRY_COLORS.rateReverse : CHEMISTRY_COLORS.reactionRate, 0.12)} />
                  <text x={602} y={32} textAnchor="middle" fill={idx === 0 ? CHEMISTRY_COLORS.rateReverse : CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.small)} fontWeight="bold">
                    {item.pKaDisplay}
                  </text>
                </g>
              )
            })}
          </g>
        )}
      </AnimationSvgCanvas>
    </div>
  )
}
