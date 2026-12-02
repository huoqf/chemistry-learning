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
      <text x={420} y={48} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isEther
          ? '乙醇分子间脱水成醚 (浓 H₂SO₄, 140℃ 取代机理)'
          : '乙醇分子内消去制乙烯 (浓 H₂SO₄, 170℃ 消去机理)'}
      </text>
      <text x={420} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
        {isEther
          ? '一分子断 C—O 键，另一分子断 O—H 键，脱去 1 分子 H₂O 拼接为乙醚'
          : '同时断裂 α-C—O 键与 β-C—H 键，生成 C=C 双键与 H₂O'}
      </text>

      {!isEther && (
        <g transform="translate(150, 140)">
          <rect x={0} y={0} width={540} height={300} rx={14} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
          {reactionStage < 2 ? (
            <g transform="translate(95, 130)">
              {/* β-CH3 与 α-CH2-OH */}
              <circle cx={60} cy={30} r={24} fill={ATOM_COLORS.carbon} />
              <text x={60} y={35} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                β-C
              </text>
              <line
                x1={60}
                y1={6}
                x2={60}
                y2={-38}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              <circle cx={60} cy={-56} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={60} y={-51} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                H
              </text>
              {reactionStage === 1 && (
                <text x={115} y={-22} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                  ✂ 断 β-C-H
                </text>
              )}

              <line x1={84} y1={30} x2={226} y2={30} stroke={BOND_COLORS.single} strokeWidth={4} />
              <circle cx={250} cy={30} r={24} fill={ATOM_COLORS.carbon} />
              <text x={250} y={35} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                α-C
              </text>

              <line
                x1={250}
                y1={6}
                x2={250}
                y2={-38}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              <circle cx={250} cy={-56} r={20} fill={ATOM_COLORS.oxygen} />
              <text x={250} y={-51} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                OH
              </text>
              {reactionStage === 1 && (
                <text x={305} y={-22} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                  ✂ 断 C-OH
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(115, 145)">
              <circle cx={60} cy={15} r={24} fill={ATOM_COLORS.carbon} />
              <text x={60} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <line x1={84} y1={9} x2={196} y2={9} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <line x1={84} y1={21} x2={196} y2={21} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <circle cx={220} cy={15} r={24} fill={ATOM_COLORS.carbon} />
              <text x={220} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₂
              </text>
              <text x={140} y={-12} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
                ✓ 形成乙烯 C=C 双键
              </text>
              <text x={310} y={20} fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.title)} fontWeight="bold">
                + H₂O
              </text>
            </g>
          )}
        </g>
      )}

      {isEther && (
        <g transform="translate(110, 140)">
          <rect x={0} y={0} width={620} height={300} rx={14} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
          {reactionStage < 2 ? (
            <g transform="translate(80, 150)">
              <rect x={0} y={-26} width={120} height={52} rx={10} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.12)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
              <text x={60} y={6} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
                CH₃CH₂—
              </text>
              <line
                x1={120}
                y1={0}
                x2={175}
                y2={0}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              <circle cx={196} cy={0} r={20} fill={ATOM_COLORS.oxygen} />
              <text x={196} y={5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
                OH
              </text>
              {reactionStage === 1 && (
                <text x={150} y={-20} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                  ✂ 断 C-O
                </text>
              )}

              <text x={240} y={6} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.title)} fontWeight="bold">
                +
              </text>

              <circle cx={280} cy={0} r={17} fill={ATOM_COLORS.hydrogen} />
              <text x={280} y={5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                H
              </text>
              <line
                x1={297}
                y1={0}
                x2={352}
                y2={0}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              {reactionStage === 1 && (
                <text x={324} y={-20} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                  ✂ 断 O-H
                </text>
              )}
              <rect x={352} y={-26} width={130} height={52} rx={10} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.12)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
              <text x={417} y={6} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
                —OCH₂CH₃
              </text>
            </g>
          ) : (
            <g transform="translate(80, 145)">
              <rect x={15} y={-26} width={350} height={56} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={2} />
              <text x={190} y={8} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃CH₂—O—CH₂CH₃ (乙醚)
              </text>
              <text x={425} y={8} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">
                + H₂O
              </text>
            </g>
          )}
        </g>
      )}

      <rect x={110} y={470} width={620} height={85} rx={10} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.12)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
      <text x={135} y={502} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
        温度控制口诀：“170℃ 消去出乙烯，140℃ 分子间脱水成乙醚”
      </text>
      <text x={135} y={530} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
        实验要点：温度计水银球必须插入反应液液面以下，且投入碎瓷片防暴沸；NaOH 除 SO₂/CO₂ 杂质。
      </text>
    </g>
  )
}
