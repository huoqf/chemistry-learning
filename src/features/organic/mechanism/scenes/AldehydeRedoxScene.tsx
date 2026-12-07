import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 10：【教材主线】醛基氧化（银镜/新制 Cu(OH)2）与催化加氢还原
 */
export function AldehydeRedoxScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isReduction = conditionMode === 1

  return (
    <g>
      <text x={420} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isReduction
          ? '乙醛催化加氢还原（断 C=O π 键与 H—H 键生成乙醇）'
          : '乙醛银镜反应 / 新制 Cu(OH)₂ 氧化（断醛基 C—H 键成羧酸盐）'}
      </text>

      {!isReduction && (
        <g transform="translate(120, 215)">
          {reactionStage < 2 ? (
            <g transform="translate(40, 80)">
              <circle cx={60} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={60} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={85} y1={40} x2={155} y2={40} stroke={colors.neutral[400]} strokeWidth={3.5} />

              <circle cx={180} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={180} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>
              <line x1={175} y1={15} x2={175} y2={-35} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
              <line x1={185} y1={15} x2={185} y2={-35} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
              <circle cx={180} cy={-54} r={21} fill={ATOM_COLORS.oxygen} />
              <text x={180} y={-48} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

              <line
                x1={205}
                y1={40}
                x2={275}
                y2={40}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={295} cy={40} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={295} y={46} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">H</text>
              {reactionStage === 1 && (
                <text x={242} y={14} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 断醛基 C—H
                </text>
              )}

              <g transform="translate(360, 16)">
                <rect x={0} y={0} width={185} height={48} rx={10} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.14)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
                <text x={92} y={30} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">
                  + 2[Ag(NH₃)₂]OH
                </text>
              </g>
            </g>
          ) : (
            <g transform="translate(10, 60)">
              <circle cx={55} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={55} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={80} y1={40} x2={140} y2={40} stroke={colors.neutral[400]} strokeWidth={3.5} />
              <circle cx={165} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={165} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>
              <line x1={160} y1={15} x2={160} y2={-35} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
              <line x1={170} y1={15} x2={170} y2={-35} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
              <circle cx={165} cy={-54} r={21} fill={ATOM_COLORS.oxygen} />
              <text x={165} y={-48} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

              <line x1={190} y1={40} x2={252} y2={40} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              {/* 氧球内只写 O⁻，旁边独立胶囊写 NH₄⁺ 防溢出 */}
              <circle cx={276} cy={40} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={276} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O⁻</text>

              <rect x={306} y={22} width={58} height={36} rx={10} fill={withAlpha(ATOM_COLORS.nitrogen, 0.14)} stroke={ATOM_COLORS.nitrogen} strokeWidth={1.5} />
              <text x={335} y={45} textAnchor="middle" fill={ATOM_COLORS.nitrogen} fontSize={font(FONT.small)} fontWeight="bold">NH₄⁺</text>

              <g transform="translate(382, 16)">
                <rect x={0} y={0} width={205} height={48} rx={10} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1.5} />
                <text x={102} y={30} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.axis)} fontWeight="bold">
                  + 2Ag↓ + 3NH₃ + H₂O
                </text>
              </g>

              <g transform="translate(20, 150)">
                <rect x={0} y={0} width={540} height={72} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={270} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O
                </text>
                <text x={270} y={54} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.axis)}>
                  ✓ 1 mol —CHO 对应生成 2 mol Ag（或与新制 Cu(OH)₂ 共热得 1 mol Cu₂O↓）
                </text>
              </g>
            </g>
          )}
        </g>
      )}

      {isReduction && (
        <g transform="translate(150, 225)">
          {reactionStage < 2 ? (
            <g transform="translate(30, 75)">
              <circle cx={60} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={60} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={85} y1={40} x2={155} y2={40} stroke={colors.neutral[400]} strokeWidth={3.5} />
              <circle cx={180} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={180} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <line x1={205} y1={34} x2={275} y2={34} stroke={BOND_COLORS.double} strokeWidth={3.5} />
              <line
                x1={205}
                y1={46}
                x2={275}
                y2={46}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={298} cy={40} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={298} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

              <text x={355} y={48} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
              <circle cx={400} cy={40} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={400} y={46} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">H</text>
              <line
                x1={418}
                y1={40}
                x2={458}
                y2={40}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={476} cy={40} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={476} y={46} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">H</text>

              {reactionStage === 1 && (
                <text x={265} y={-4} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 打开 C=O π 键与 H—H 键
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(80, 60)">
              <circle cx={60} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={60} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={85} y1={40} x2={165} y2={40} stroke={colors.neutral[400]} strokeWidth={4} />
              <circle cx={190} cy={40} r={26} fill={ATOM_COLORS.carbon} />
              <text x={190} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
              <line x1={216} y1={40} x2={296} y2={40} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={320} cy={40} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={320} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">OH</text>

              <g transform="translate(-40, 145)">
                <rect x={0} y={0} width={460} height={72} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.1)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={230} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  生成物：乙醇 (CH₃CH₂OH)
                </text>
                <text x={230} y={54} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.axis)}>
                  ✓ 醛基加氢还原成伯醇（1 mol —CHO 消耗 1 mol H₂）
                </text>
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  )
}
