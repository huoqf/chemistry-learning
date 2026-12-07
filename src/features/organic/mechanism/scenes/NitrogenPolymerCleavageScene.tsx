import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 9：【信息题素材】含氮官能团转化 (-CN/-NO2) 与【教材主线】高聚物断键反推单体
 */
export function NitrogenPolymerCleavageScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isPolymer = conditionMode === 1

  return (
    <g>
      <text x={420} y={50} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isPolymer
          ? '【教材主线】高聚物“断键反推单体”（加聚见双键 vs 缩聚断酯/肽键）'
          : '【信息题素材】含氮官能团转化（—CN 水解/加氢 & —NO₂ 还原）'}
      </text>

      {!isPolymer && (
        <g transform="translate(135, 200)">
          <rect x={0} y={10} width={175} height={70} rx={10} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.12)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
          <text x={87} y={42} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
            R—C≡N
          </text>
          <text x={87} y={64} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>
            腈基（R-X + NaCN 引入）
          </text>

          <line
            x1={175}
            y1={30}
            x2={295}
            y2={-2}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={2.5}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <text x={235} y={-2} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            H⁺/H₂O, Δ
          </text>

          <line
            x1={175}
            y1={60}
            x2={295}
            y2={92}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={2.5}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <text x={235} y={94} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            H₂ / 催化剂
          </text>

          <rect x={300} y={-30} width={270} height={54} rx={10} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
          <text x={435} y={2} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ R—COOH + NH₄⁺ (碳数不变成酸)' : '断 C≡N 三键 → 羧基'}
          </text>

          <rect x={300} y={60} width={270} height={54} rx={10} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.12)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
          <text x={435} y={92} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ R—CH₂NH₂ (保留碳链变伯胺)' : '打开 2 个 π 键 → 氨基'}
          </text>

          <rect x={0} y={165} width={175} height={64} rx={10} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.16)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
          <text x={87} y={202} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
            Ar—NO₂
          </text>

          <line
            x1={175}
            y1={197}
            x2={295}
            y2={197}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.formed}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <text x={235} y={185} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            Fe / HCl
          </text>

          <rect x={300} y={165} width={270} height={64} rx={10} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
          <text x={435} y={202} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ Ar—NH₂ (后续用碱中和游离)' : '断 N—O 键还原成苯胺'}
          </text>
        </g>
      )}

      {isPolymer && (
        <g transform="translate(115, 170)">
          {/* 1. 加聚物反推：聚 1,3-丁二烯 */}
          <rect x={0} y={0} width={610} height={150} rx={12} fill={colors.neutral[50]} stroke={colors.neutral[200]} strokeWidth={1.5} />
          <text x={20} y={30} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.label)} fontWeight="bold">
            ① 加聚物（聚 1,3-丁二烯）：—[CH₂—CH=CH—CH₂]ₙ—
          </text>
          <g transform="translate(45, 72)">
            <text x={0} y={0} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold" fontFamily="monospace">
              CH₂
            </text>
            <line
              x1={42}
              y1={-6}
              x2={98}
              y2={-6}
              stroke={reactionStage === 2 ? BOND_COLORS.formed : colors.neutral[500]}
              strokeWidth={3.5}
            />
            {reactionStage === 2 && (
              <line x1={42} y1={4} x2={98} y2={4} stroke={BOND_COLORS.formed} strokeWidth={3.5} />
            )}
            <text x={108} y={0} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold" fontFamily="monospace">
              CH
            </text>
            <line
              x1={140}
              y1={-6}
              x2={196}
              y2={-6}
              stroke={reactionStage === 1 ? REACTION_COLORS.cleavage : colors.neutral[500]}
              strokeWidth={3.5}
              strokeDasharray={reactionStage === 1 ? '4,3' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            {reactionStage < 2 && (
              <line
                x1={140}
                y1={4}
                x2={196}
                y2={4}
                stroke={reactionStage === 1 ? REACTION_COLORS.cleavage : colors.neutral[500]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '4,3' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
            )}
            <text x={206} y={0} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold" fontFamily="monospace">
              CH
            </text>
            <line
              x1={238}
              y1={-6}
              x2={294}
              y2={-6}
              stroke={reactionStage === 2 ? BOND_COLORS.formed : colors.neutral[500]}
              strokeWidth={3.5}
            />
            {reactionStage === 2 && (
              <line x1={238} y1={4} x2={294} y2={4} stroke={BOND_COLORS.formed} strokeWidth={3.5} />
            )}
            <text x={304} y={0} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold" fontFamily="monospace">
              CH₂
            </text>
            <text x={380} y={-2} fill={reactionStage === 1 ? REACTION_COLORS.cleavage : BOND_COLORS.formed} fontSize={font(FONT.annotation)} fontWeight="bold">
              {reactionStage === 0 ? '4 碳含双键链节' : reactionStage === 1 ? '✂ 单双互换' : '✓ 1,3-丁二烯'}
            </text>
          </g>

          {/* 2. 缩聚物反推：PET 涤纶 */}
          <rect x={0} y={175} width={610} height={155} rx={12} fill={colors.neutral[50]} stroke={colors.neutral[200]} strokeWidth={1.5} />
          <text x={20} y={205} fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
            ② 缩聚物（涤纶 PET）：H—[O—CH₂CH₂—O—CO—C₆H₄—CO]ₙ—OH
          </text>
          <g transform="translate(35, 255)">
            <text x={0} y={0} fill={colors.neutral[700]} fontSize={font(FONT.label)} fontWeight="bold" fontFamily="monospace">
              HO—CH₂CH₂—O
            </text>
            <line
              x1={155}
              y1={-5}
              x2={225}
              y2={-5}
              stroke={reactionStage === 1 ? REACTION_COLORS.cleavage : colors.neutral[500]}
              strokeWidth={4}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <text x={235} y={0} fill={colors.neutral[700]} fontSize={font(FONT.label)} fontWeight="bold" fontFamily="monospace">
              CO—C₆H₄—COOH
            </text>
            {reactionStage === 1 && (
              <text x={190} y={-20} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.small)} fontWeight="bold">
                ✂ 断 C—O 补 —H / —OH
              </text>
            )}
            {reactionStage === 2 && (
              <text x={0} y={38} fill={BOND_COLORS.formed} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✓ 单体：HOCH₂CH₂OH (乙二醇) + HOOC—C₆H₄—COOH (对苯二甲酸)
              </text>
            )}
          </g>
        </g>
      )}
    </g>
  )
}
