import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 8：不饱和键 KMnO₄ 氧化断键 (0) 与【信息题素材】醛酮 HCN 增碳 (1)
 */
export function AlkeneOxidationScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isHcnAddition = conditionMode === 1

  return (
    <g>
      <text x={420} y={50} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isHcnAddition
          ? '【信息题素材】乙醛与 HCN 加成增长碳链 (生成 α-羟基腈)'
          : '【信息题素材】烯烃被酸性 KMnO₄ 彻底切断 C=C 双键规律'}
      </text>

      {!isHcnAddition && (
        <g transform="translate(130, 240)">
          {reactionStage < 2 ? (
            <g transform="translate(20, 60)">
              <circle cx={40} cy={20} r={24} fill={ATOM_COLORS.carbon} />
              <text x={40} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={64} y1={20} x2={126} y2={20} stroke={colors.neutral[400]} strokeWidth={3.5} />

              <circle cx={150} cy={20} r={24} fill={ATOM_COLORS.carbon} />
              <text x={150} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <line
                x1={174}
                y1={13}
                x2={296}
                y2={13}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={4}
                strokeDasharray={reactionStage === 1 ? '6,5' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <line
                x1={174}
                y1={27}
                x2={296}
                y2={27}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={4}
                strokeDasharray={reactionStage === 1 ? '6,5' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              {reactionStage === 1 && (
                <text x={235} y={-14} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.label)} fontWeight="bold">
                  ✂ C=C 双键全断 (σ + π)
                </text>
              )}

              <circle cx={320} cy={20} r={24} fill={ATOM_COLORS.carbon} />
              <text x={320} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>

              <line x1={344} y1={8} x2={400} y2={-22} stroke={colors.neutral[400]} strokeWidth={3} />
              <circle cx={422} cy={-34} r={22} fill={ATOM_COLORS.carbon} />
              <text x={422} y={-28} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">CH₃</text>

              <line x1={344} y1={32} x2={400} y2={62} stroke={colors.neutral[400]} strokeWidth={3} />
              <circle cx={422} cy={74} r={22} fill={ATOM_COLORS.carbon} />
              <text x={422} y={80} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">CH₃</text>
            </g>
          ) : (
            <g transform="translate(20, 40)">
              <rect x={0} y={0} width={235} height={74} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={2} />
              <text x={117} y={32} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃COOH
              </text>
              <text x={117} y={56} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>
                =CH—R 氧化为羧酸
              </text>

              <text x={270} y={44} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.title)} fontWeight="bold">
                +
              </text>

              <rect x={305} y={0} width={245} height={74} rx={12} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.12)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={2} />
              <text x={427} y={32} textAnchor="middle" fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.title)} fontWeight="bold">
                (CH₃)₂C=O
              </text>
              <text x={427} y={56} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>
                =CR₂ 氧化为丙酮
              </text>

              <g transform="translate(25, 130)">
                <rect x={0} y={0} width={500} height={64} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
                <text x={250} y={40} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.axis)} fontWeight="bold">
                  ✓ 断键规律：=CH₂→CO₂，=CHR→—COOH，=CR₂→&gt;C=O
                </text>
              </g>
            </g>
          )}
        </g>
      )}

      {isHcnAddition && (
        <g transform="translate(155, 255)">
          {reactionStage < 2 ? (
            <g transform="translate(0, 40)">
              <circle cx={110} cy={15} r={28} fill={ATOM_COLORS.carbon} />
              <text x={110} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CH₃CH
              </text>
              <text x={110} y={-24} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} fontWeight="bold">
                δ⁺
              </text>
              <line x1={138} y1={8} x2={220} y2={8} stroke={BOND_COLORS.double} strokeWidth={3.5} />
              <line
                x1={138}
                y1={22}
                x2={220}
                y2={22}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={244} cy={15} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={244} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                O
              </text>
              <text x={244} y={-20} textAnchor="middle" fill={CHEMISTRY_COLORS.temperature} fontSize={font(FONT.small)} fontWeight="bold">
                δ⁻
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
                x2={416}
                y2={15}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={444} cy={15} r={26} fill={ATOM_COLORS.nitrogen} />
              <text x={444} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
                CN
              </text>
              {reactionStage === 1 && (
                <text x={265} y={-52} textAnchor="middle" fill={BOND_COLORS.cleaved} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 打开 C=O π 键，—CN 连 δ⁺ 羰基碳
                </text>
              )}
            </g>
          ) : (
            <g transform="translate(20, 20)">
              <circle cx={70} cy={40} r={25} fill={ATOM_COLORS.carbon} />
              <text x={70} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
              <line x1={95} y1={40} x2={155} y2={40} stroke={colors.neutral[400]} strokeWidth={4} />
              <circle cx={180} cy={40} r={26} fill={ATOM_COLORS.carbon} />
              <text x={180} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              {/* 上方新形成 O-H */}
              <line x1={180} y1={14} x2={180} y2={-34} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <circle cx={180} cy={-54} r={20} fill={ATOM_COLORS.oxygen} />
              <text x={180} y={-48} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">OH</text>

              {/* 右侧新形成 C-CN */}
              <line x1={206} y1={40} x2={276} y2={40} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
              <circle cx={304} cy={40} r={26} fill={ATOM_COLORS.nitrogen} />
              <text x={304} y={46} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CN</text>
              <text x={241} y={24} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">碳链 +1</text>

              <g transform="translate(0, 120)">
                <rect x={0} y={0} width={450} height={64} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
                <text x={225} y={40} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                  CH₃—CH(OH)—CN (2-羟基丙腈)
                </text>
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  )
}
