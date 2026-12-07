import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 6：醇的温度控向脱水（170℃ 分子内消去成烯 vs 140℃ 分子间取代成醚）
 */
export function AlcoholDehydrationScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isEther = conditionMode === 1

  return (
    <g>
      <text x={420} y={50} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isEther
          ? '乙醇分子间脱水成醚 (浓 H₂SO₄, 140℃ 取代机理)'
          : '乙醇分子内消去制乙烯 (浓 H₂SO₄, 170℃ 消去机理)'}
      </text>

      {!isEther && (
        <g transform="translate(150, 180)">
          {reactionStage < 2 ? (
            <g transform="translate(95, 160)">
              {/* β-C：圆圈写 CH₂，上方连待脱 β-H，合计 CH₃ 满四价 */}
              <circle cx={60} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={60} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <text x={60} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>
                β-C
              </text>
              <line
                x1={60}
                y1={4}
                x2={60}
                y2={-48}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={60} cy={-66} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={60} y={-61} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                H
              </text>
              {reactionStage === 1 && (
                <text x={118} y={-26} fill={BOND_COLORS.cleaved} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断 β-C—H
                </text>
              )}

              {/* C-C 单键 */}
              <line x1={86} y1={30} x2={224} y2={30} stroke={BOND_COLORS.single} strokeWidth={4} />

              {/* α-C：圆圈写 CH₂，上方连待脱 -OH，满四价 */}
              <circle cx={250} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={250} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <text x={250} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>
                α-C
              </text>

              <line
                x1={250}
                y1={4}
                x2={250}
                y2={-48}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={250} cy={-68} r={20} fill={ATOM_COLORS.oxygen} />
              <text x={250} y={-63} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                OH
              </text>
              {reactionStage === 1 && (
                <text x={308} y={-26} fill={BOND_COLORS.cleaved} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断 C—OH
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(80, 145)">
              <circle cx={80} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={80} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <line x1={106} y1={24} x2={214} y2={24} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <line x1={106} y1={36} x2={214} y2={36} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <circle cx={240} cy={30} r={26} fill={ATOM_COLORS.carbon} />
              <text x={240} y={36} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <text x={160} y={-6} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
                ✓ 形成乙烯 C=C 双键
              </text>
              <text x={320} y={36} fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.title)} fontWeight="bold">
                + H₂O
              </text>

              <g transform="translate(-40, 125)">
                <rect x={0} y={0} width={460} height={64} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={230} y={40} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  产物：CH₂=CH₂↑ + H₂O (170℃ 分子内消去)
                </text>
              </g>
            </g>
          )}
        </g>
      )}

      {isEther && (
        <g transform="translate(105, 190)">
          {reactionStage < 2 ? (
            <g transform="translate(55, 130)">
              {/* 左侧乙醇：乙基球 - OH */}
              <circle cx={40} cy={0} r={28} fill={ATOM_COLORS.carbon} />
              <text x={40} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                C₂H₅
              </text>
              <line
                x1={68}
                y1={0}
                x2={125}
                y2={0}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={147} cy={0} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={147} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                OH
              </text>
              {reactionStage === 1 && (
                <text x={96} y={-24} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断 C—O
                </text>
              )}

              <text x={205} y={8} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
                +
              </text>

              {/* 右侧乙醇：H - O - C2H5 */}
              <circle cx={260} cy={0} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={260} y={5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                H
              </text>
              <line
                x1={278}
                y1={0}
                x2={335}
                y2={0}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              {reactionStage === 1 && (
                <text x={306} y={-24} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断 O—H
                </text>
              )}
              <circle cx={357} cy={0} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={357} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
                O
              </text>
              <line x1={379} y1={0} x2={425} y2={0} stroke={colors.neutral[400]} strokeWidth={3.5} />
              <circle cx={453} cy={0} r={28} fill={ATOM_COLORS.carbon} />
              <text x={453} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                C₂H₅
              </text>
            </g>
          ) : (
            <g transform="translate(75, 130)">
              <circle cx={60} cy={0} r={28} fill={ATOM_COLORS.carbon} />
              <text x={60} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">C₂H₅</text>
              <line x1={88} y1={0} x2={166} y2={0} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={190} cy={0} r={24} fill={ATOM_COLORS.oxygen} />
              <text x={190} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>
              <line x1={214} y1={0} x2={292} y2={0} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={320} cy={0} r={28} fill={ATOM_COLORS.carbon} />
              <text x={320} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">C₂H₅</text>
              <text x={400} y={6} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">
                + H₂O
              </text>

              <g transform="translate(0, 110)">
                <rect x={0} y={0} width={480} height={64} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={240} y={40} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  产物：CH₃CH₂OCH₂CH₃ (乙醚) + H₂O (140℃ 分子间取代)
                </text>
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  )
}
