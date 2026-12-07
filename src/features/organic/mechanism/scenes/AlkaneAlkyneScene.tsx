import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 11：【教材主线】甲烷光照自由基取代 (0) 与乙炔分步加成 (1)
 */
export function AlkaneAlkyneScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isAlkyne = conditionMode === 1

  return (
    <g>
      <text x={420} y={52} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isAlkyne
          ? '乙炔与 HCl 分步加成反应（断 C≡C π 键制氯乙烯）'
          : '甲烷与 Cl₂ 光照取代反应（断 1 个 C—H 键与 Cl—Cl 键）'}
      </text>

      {!isAlkyne && (
        <g transform="translate(170, 200)">
          {reactionStage < 2 ? (
            <g transform="translate(50, 90)">
              {/* 甲烷四价碳 */}
              <circle cx={100} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={100} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>

              <line x1={100} y1={15} x2={100} y2={-30} stroke={colors.neutral[400]} strokeWidth={3} />
              <circle cx={100} cy={-48} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={100} y={-43} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>

              <line x1={100} y1={65} x2={100} y2={110} stroke={colors.neutral[400]} strokeWidth={3} />
              <circle cx={100} cy={128} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={100} y={133} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>

              <line x1={75} y1={40} x2={30} y2={40} stroke={colors.neutral[400]} strokeWidth={3} />
              <circle cx={12} cy={40} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={12} y={45} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>

              {/* 待取代 C-H */}
              <line
                x1={125}
                y1={40}
                x2={175}
                y2={40}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={195} cy={40} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={195} y={45} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>

              <text x={250} y={46} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

              {/* Cl2 */}
              <circle cx={300} cy={40} r={21} fill={ATOM_COLORS.chlorine} />
              <text x={300} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Cl</text>
              <line
                x1={321}
                y1={40}
                x2={361}
                y2={40}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={382} cy={40} r={21} fill={ATOM_COLORS.chlorine} />
              <text x={382} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Cl</text>

              {reactionStage === 1 && (
                <text x={240} y={-20} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 光照断 C—H 键与 Cl—Cl 键（自由基取代）
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(30, 80)">
              <circle cx={80} cy={40} r={28} fill={ATOM_COLORS.carbon} />
              <text x={80} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={108} y1={40} x2={178} y2={40} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={202} cy={40} r={24} fill={ATOM_COLORS.chlorine} />
              <text x={202} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">Cl</text>

              <text x={265} y={48} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
              <rect x={300} y={14} width={95} height={52} rx={10} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1.5} />
              <text x={347} y={46} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">HCl</text>

              <g transform="translate(-10, 120)">
                <rect x={0} y={0} width={460} height={68} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
                <text x={230} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  一氯取代：CH₄ + Cl₂ —(光照)→ CH₃Cl + HCl
                </text>
                <text x={230} y={52} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.annotation)}>
                  ✓ 连锁发生四步取代，产物为四种氯代甲烷与大量 HCl 的混合物
                </text>
              </g>
            </g>
          )}
        </g>
      )}

      {isAlkyne && (
        <g transform="translate(150, 210)">
          {reactionStage < 2 ? (
            <g transform="translate(30, 80)">
              <circle cx={50} cy={30} r={25} fill={ATOM_COLORS.carbon} />
              <text x={50} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>
              {/* C≡C 三键 */}
              <line x1={75} y1={21} x2={155} y2={21} stroke={BOND_COLORS.double} strokeWidth={3} />
              <line x1={75} y1={30} x2={155} y2={30} stroke={BOND_COLORS.double} strokeWidth={3} />
              <line
                x1={75}
                y1={39}
                x2={155}
                y2={39}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={180} cy={30} r={25} fill={ATOM_COLORS.carbon} />
              <text x={180} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <text x={245} y={38} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
              <circle cx={295} cy={30} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={295} y={36} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">H</text>
              <line
                x1={313}
                y1={30}
                x2={355}
                y2={30}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={378} cy={30} r={22} fill={ATOM_COLORS.chlorine} />
              <text x={378} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Cl</text>

              {reactionStage === 1 && (
                <text x={215} y={-20} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断 1 个 C≡C π 键与 H—Cl 键（1:1 加成）
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(80, 80)">
              <circle cx={70} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={70} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
              <line x1={96} y1={24} x2={174} y2={24} stroke={BOND_COLORS.double} strokeWidth={3.5} />
              <line x1={96} y1={36} x2={174} y2={36} stroke={BOND_COLORS.double} strokeWidth={3.5} />
              <circle cx={200} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={200} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>
              <line x1={226} y1={30} x2={296} y2={30} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={320} cy={30} r={24} fill={ATOM_COLORS.chlorine} />
              <text x={320} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">Cl</text>

              <g transform="translate(-30, 115)">
                <rect x={0} y={0} width={450} height={68} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={225} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  1:1 加成产物：CH₂=CHCl (氯乙烯，PVC 单体)
                </text>
                <text x={225} y={52} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.axis)}>
                  ✓ 若 HCl 足量可继续打开第 2 个 π 键，最终生成饱和氯代烷
                </text>
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  )
}
