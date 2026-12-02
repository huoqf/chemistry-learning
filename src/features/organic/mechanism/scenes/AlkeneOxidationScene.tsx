import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 8：不饱和键 KMnO₄ 氧化断键 (0) 与 醛酮 HCN 亲核加成增碳 (1)
 */
export function AlkeneOxidationScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isHcnAddition = conditionMode === 1

  return (
    <g>
      <text x={420} y={48} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isHcnAddition
          ? '乙醛与 HCN 亲核加成增长碳链 (生成 α-羟基腈)'
          : '烯烃被酸性 KMnO₄ 彻底切断 C=C 双键机理'}
      </text>
      <text x={420} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
        {isHcnAddition
          ? '断开 C=O 的 π 键与 H—CN 键，—CN 连羰基碳实现碳骨架增长 +1 碳'
          : '=CH₂ 氧化为 CO₂；=CHR 氧化为 —COOH；=CR₂ 氧化为酮羰基 >C=O'}
      </text>

      <rect x={95} y={115} width={650} height={335} rx={14} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />

      {!isHcnAddition && (
        <g transform="translate(150, 230)">
          {reactionStage < 2 ? (
            <g>
              <rect x={0} y={-28} width={175} height={56} rx={10} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.1)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
              <text x={88} y={6} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃—CH
              </text>

              <line
                x1={175}
                y1={-7}
                x2={295}
                y2={-7}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={4}
                strokeDasharray={reactionStage === 1 ? '6,5' : undefined}
              />
              <line
                x1={175}
                y1={7}
                x2={295}
                y2={7}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={4}
                strokeDasharray={reactionStage === 1 ? '6,5' : undefined}
              />
              {reactionStage === 1 && (
                <text x={235} y={-24} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.label)} fontWeight="bold">
                  ✂ C=C 双键全断 (σ + π)
                </text>
              )}

              <rect x={295} y={-28} width={190} height={56} rx={10} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.14)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
              <text x={390} y={6} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                C(CH₃)₂
              </text>
            </g>
          ) : (
            <g>
              <rect x={0} y={-32} width={220} height={64} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={2} />
              <text x={110} y={-2} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃COOH
              </text>
              <text x={110} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>
                =CH—R 氧化为羧酸
              </text>

              <text x={252} y={8} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
                +
              </text>

              <rect x={285} y={-32} width={230} height={64} rx={12} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.12)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} />
              <text x={400} y={-2} textAnchor="middle" fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.title)} fontWeight="bold">
                (CH₃)₂C=O
              </text>
              <text x={400} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>
                =CR₂ 氧化为丙酮
              </text>
            </g>
          )}
        </g>
      )}

      {isHcnAddition && (
        <g transform="translate(155, 225)">
          {reactionStage < 2 ? (
            <g>
              <circle cx={110} cy={15} r={28} fill={ATOM_COLORS.carbon} />
              <text x={110} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₃CH
              </text>
              <line x1={138} y1={8} x2={220} y2={8} stroke={BOND_COLORS.double} strokeWidth={3.5} />
              <line
                x1={138}
                y1={22}
                x2={220}
                y2={22}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              <circle cx={244} cy={15} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={244} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                O
              </text>

              <text x={300} y={22} fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
                +
              </text>

              <circle cx={346} cy={15} r={18} fill={ATOM_COLORS.hydrogen} />
              <text x={346} y={20} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">
                H
              </text>
              <line
                x1={364}
                y1={15}
                x2={412}
                y2={15}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
              />
              <rect x={412} y={-8} width={76} height={46} rx={8} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.16)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
              <text x={450} y={20} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
                —CN
              </text>
              {reactionStage === 1 && (
                <text x={265} y={-28} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                  ✂ 打开 C=O π 键，—CN 亲核进攻 δ+ 羰基碳
                </text>
              )}
            </g>
          ) : (
            <g>
              <rect x={60} y={-35} width={410} height={74} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={2} />
              <text x={265} y={-2} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃—CH(OH)—CN (2-羟基丙腈)
              </text>
              <text x={265} y={24} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                ✓ 后续酸性水解即可得 α-羟基酸 (乳酸)，实现碳链 +1 增长！
              </text>
            </g>
          )}
        </g>
      )}

      <rect x={95} y={475} width={650} height={80} rx={10} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
      <text x={120} y={507} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
        {isHcnAddition
          ? '增碳串联母题：RCHO + HCN → RCH(OH)CN ➔ (H₃O⁺) RCH(OH)COOH'
          : '逆推还原碳骨架法：将酸/酮产物中的 C=O 氧原子“去掉”，两个羰基碳直接双键拼接！'}
      </text>
      <text x={120} y={534} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
        {isHcnAddition
          ? '注意反应条件：碱催化（NaOH / KCN）促进生成亲核 CN⁻，反应后用酸酸化得羟基腈。'
          : '若产物中有 CO₂↑ 生成，则原烯烃必含末端 =CH₂ 结构片段。'}
      </text>
    </g>
  )
}
