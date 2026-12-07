import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

export function PeptideBondScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isHydrolysis = conditionMode === 1

  if (isHydrolysis) {
    return (
      <g>
        <text x={420} y={55} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
          二肽酸/碱催化水解（切断肽键 —CO—NH— 中的 C—N 单键）
        </text>

        {reactionStage < 2 && (
          <g transform="translate(95, 225)">
            <circle cx={40} cy={100} r={24} fill={ATOM_COLORS.nitrogen} />
            <text x={40} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">H₂N</text>
            <line x1={64} y1={100} x2={116} y2={100} stroke={colors.neutral[400]} strokeWidth={3.5} />
            <circle cx={140} cy={100} r={24} fill={ATOM_COLORS.carbon} />
            <text x={140} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <line x1={164} y1={100} x2={216} y2={100} stroke={colors.neutral[400]} strokeWidth={3.5} />
            <circle cx={240} cy={100} r={26} fill={ATOM_COLORS.carbon} />
            <text x={240} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>
            <line x1={235} y1={74} x2={235} y2={24} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <line x1={245} y1={74} x2={245} y2={24} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <circle cx={240} cy={4} r={20} fill={ATOM_COLORS.oxygen} />
            <text x={240} y={10} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

            {/* 肽键 C-N 单键断裂 */}
            <line
              x1={266}
              y1={100}
              x2={334}
              y2={100}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
              strokeWidth={4.5}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            {reactionStage === 1 && (
              <text x={300} y={70} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 断 C—N 肽键
              </text>
            )}

            <circle cx={360} cy={100} r={26} fill={ATOM_COLORS.nitrogen} />
            <text x={360} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">NH</text>
            <line x1={386} y1={100} x2={434} y2={100} stroke={colors.neutral[400]} strokeWidth={3.5} />
            <circle cx={460} cy={100} r={24} fill={ATOM_COLORS.carbon} />
            <text x={460} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">CH</text>
            <line x1={460} y1={76} x2={460} y2={34} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={460} cy={14} r={20} fill={ATOM_COLORS.carbon} />
            <text x={460} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.annotation)} fontWeight="bold">CH₃</text>
            <line x1={484} y1={100} x2={536} y2={100} stroke={colors.neutral[400]} strokeWidth={3.5} />
            <circle cx={560} cy={100} r={24} fill={ATOM_COLORS.carbon} />
            <text x={560} y={106} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">COOH</text>

            {/* + H2O */}
            <g transform="translate(230, 175)">
              <rect x={0} y={0} width={140} height={42} rx={8} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.1)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <text x={70} y={26} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} fontWeight="bold">
                + H—OH (水解)
              </text>
            </g>
          </g>
        )}

        {reactionStage === 2 && (
          <g transform="translate(95, 190)">
            <rect x={0} y={20} width={285} height={82} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={2} />
            <text x={142} y={52} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">
              H₂N—CH₂—COOH
            </text>
            <text x={142} y={80} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>
              甘氨酸（羰基端补 —OH）
            </text>

            <text x={320} y={66} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

            <rect x={355} y={20} width={295} height={82} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.1)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={2} />
            <text x={502} y={52} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.title)} fontWeight="bold">
              H₂N—CH(CH₃)—COOH
            </text>
            <text x={502} y={80} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>
              丙氨酸（氮原子补 —H）
            </text>

            <g transform="translate(30, 165)">
              <rect x={0} y={0} width={590} height={74} rx={12} fill={withAlpha(CHEMISTRY_COLORS.pH, 0.08)} stroke={CHEMISTRY_COLORS.pH} strokeWidth={1.5} />
              <text x={295} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                酸性水解氨基成盐 (—NH₃⁺)；碱性水解羧基成钠盐 (—COO⁻)
              </text>
              <text x={295} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.pH} fontSize={font(FONT.axis)}>
                ✓ 切断 1 个肽键消耗 1 mol H₂O；n 肽链含 (n−1) 个肽键
              </text>
            </g>
          </g>
        )}
      </g>
    )
  }

  return (
    <g>
      <text x={420} y={55} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        氨基酸脱水缩合形成肽键 (-CO-NH-) 与水解断键
      </text>

      {reactionStage < 2 && (
        <>
          <g transform="translate(120, 225)">
            <text x={120} y={20} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.axis)} fontWeight="bold">
              甘氨酸 (H₂N-CH₂-COOH)
            </text>
            <circle cx={40} cy={60} r={24} fill={ATOM_COLORS.nitrogen} />
            <text x={40} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              H₂N
            </text>

            <line x1={64} y1={60} x2={106} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={130} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={130} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              CH₂
            </text>

            <line x1={154} y1={60} x2={196} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={220} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={220} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              C
            </text>

            <line x1={216} y1={36} x2={216} y2={10} stroke={ATOM_COLORS.oxygen} strokeWidth={3} />
            <line x1={224} y1={36} x2={224} y2={10} stroke={ATOM_COLORS.oxygen} strokeWidth={3} />
            <circle cx={220} cy={-2} r={18} fill={ATOM_COLORS.oxygen} />
            <text x={220} y={3} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
              O
            </text>

            <line
              x1={244}
              y1={60}
              x2={286}
              y2={60}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <circle cx={310} cy={60} r={22} fill={ATOM_COLORS.oxygen} />
            <text x={310} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
              OH
            </text>

            {reactionStage === 1 && (
              <text x={265} y={35} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 羧基脱 -OH
              </text>
            )}
          </g>

          <g transform="translate(500, 225)">
            <text x={140} y={20} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.axis)} fontWeight="bold">
              丙氨酸 (H₂N-CH(CH₃)-COOH)
            </text>

            <circle cx={10} cy={60} r={18} fill={ATOM_COLORS.hydrogen} />
            <text x={10} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">
              H
            </text>
            <line
              x1={28}
              y1={60}
              x2={56}
              y2={60}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />

            <circle cx={80} cy={60} r={24} fill={ATOM_COLORS.nitrogen} />
            <text x={80} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              HN
            </text>

            <line x1={104} y1={60} x2={146} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={170} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={170} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
              CH
            </text>

            <line x1={170} y1={84} x2={170} y2={112} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={170} cy={134} r={22} fill={ATOM_COLORS.carbon} />
            <text x={170} y={140} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
              CH₃
            </text>

            <line x1={194} y1={60} x2={236} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={260} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={260} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
              COOH
            </text>

            {reactionStage === 1 && (
              <text x={42} y={35} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 氨基脱 -H
              </text>
            )}
          </g>
        </>
      )}

      {reactionStage === 2 && (
        <g transform="translate(100, 175)">
          <circle cx={40} cy={120} r={24} fill={ATOM_COLORS.nitrogen} />
          <text x={40} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">H₂N</text>

          <line x1={64} y1={120} x2={116} y2={120} stroke={colors.neutral[400]} strokeWidth={3.5} />

          <circle cx={140} cy={120} r={24} fill={ATOM_COLORS.carbon} />
          <text x={140} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>

          <line x1={164} y1={120} x2={216} y2={120} stroke={colors.neutral[400]} strokeWidth={3.5} />

          <circle cx={240} cy={120} r={26} fill={ATOM_COLORS.carbon} />
          <text x={240} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>

          <line x1={235} y1={94} x2={235} y2={38} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
          <line x1={245} y1={94} x2={245} y2={38} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
          <circle cx={240} cy={16} r={22} fill={ATOM_COLORS.oxygen} />
          <text x={240} y={22} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

          <line x1={266} y1={120} x2={324} y2={120} stroke={REACTION_COLORS.cleavage} strokeWidth={5} />
          <text x={295} y={80} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.small)} fontWeight="bold">
            新形成肽键 (-CO-NH-)
          </text>

          <circle cx={350} cy={120} r={26} fill={ATOM_COLORS.nitrogen} />
          <text x={350} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">NH</text>

          <line x1={376} y1={120} x2={424} y2={120} stroke={colors.neutral[400]} strokeWidth={3.5} />

          <circle cx={450} cy={120} r={24} fill={ATOM_COLORS.carbon} />
          <text x={450} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">CH</text>

          <line x1={450} y1={96} x2={450} y2={50} stroke={colors.neutral[400]} strokeWidth={3} />
          <circle cx={450} cy={28} r={22} fill={ATOM_COLORS.carbon} />
          <text x={450} y={34} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.annotation)} fontWeight="bold">CH₃</text>

          <line x1={474} y1={120} x2={526} y2={120} stroke={colors.neutral[400]} strokeWidth={3.5} />

          <circle cx={550} cy={120} r={24} fill={ATOM_COLORS.carbon} />
          <text x={550} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">COOH</text>

          <g transform="translate(595, 95)">
            <rect x={0} y={0} width={85} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
            <text x={42} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>缩合脱水</text>
            <text x={42} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">+ H₂O</text>
          </g>

          <g transform="translate(10, 225)">
            <rect
              x={0}
              y={0}
              width={620}
              height={76}
              rx={12}
              fill={withAlpha(CHEMISTRY_COLORS.pH, 0.08)}
              stroke={CHEMISTRY_COLORS.pH}
              strokeWidth={1.5}
            />
            <text x={310} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
              生成甘丙二肽：H₂N-CH₂-<tspan fill={REACTION_COLORS.cleavage} fontWeight="bold">CO-NH</tspan>-CH(CH₃)-COOH + H₂O
            </text>
            <text x={310} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.pH} fontSize={font(FONT.axis)}>
              ✓ 羧基脱 —OH、氨基脱 —H 形成 —CO—NH— (肽键)；水解时断裂 C—N 单键
            </text>
          </g>
        </g>
      )}
    </g>
  )
}
