import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

export function PhenolFormaldehydeScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isPoly = conditionMode === 1

  if (isPoly) {
    return (
      <g>
        <text x={420} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
          苯酚与甲醛缩聚反应（酸催化线型酚醛树脂，—CH₂— 亚甲基桥连）
        </text>

        {reactionStage < 2 && (
          <g transform="translate(0, 50)">
            {/* 左苯酚 */}
            <g transform="translate(65, 195)">
              <polygon points="90,30 135,56 135,108 90,134 45,108 45,56" fill={withAlpha(colors.neutral[300], 0.25)} stroke={colors.neutral[700]} strokeWidth={2.5} />
              <circle cx={90} cy={82} r={22} fill="none" stroke={colors.neutral[500]} strokeWidth={1.8} strokeDasharray="4,4" />
              <line x1={90} y1={30} x2={90} y2={2} stroke={colors.neutral[600]} strokeWidth={2.5} />
              <circle cx={90} cy={-14} r={18} fill={ATOM_COLORS.oxygen} />
              <text x={90} y={-9} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">OH</text>
              <line
                x1={135}
                y1={56}
                x2={175}
                y2={56}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={193} cy={56} r={16} fill={ATOM_COLORS.hydrogen} stroke={reactionStage === 1 ? BOND_COLORS.cleaved : undefined} strokeWidth={2} />
              <text x={193} y={61} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>
            </g>

            {/* 左侧加号（净空 >= 24px） */}
            <text x={295} y={258} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

            {/* 中间甲醛 HCHO */}
            <g transform="translate(335, 237)">
              <circle cx={32} cy={14} r={22} fill={ATOM_COLORS.carbon} />
              <text x={32} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">CH₂</text>
              <line
                x1={54}
                y1={8}
                x2={100}
                y2={8}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <line
                x1={54}
                y1={20}
                x2={100}
                y2={20}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.double}
                strokeWidth={3.5}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={122} cy={14} r={20} fill={ATOM_COLORS.oxygen} />
              <text x={122} y={20} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>
            </g>

            {/* 右侧加号（净空 >= 26px） */}
            <text x={505} y={258} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

            {/* 右苯酚 */}
            <g transform="translate(565, 195)">
              <line
                x1={45}
                y1={56}
                x2={5}
                y2={56}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={-13} cy={56} r={16} fill={ATOM_COLORS.hydrogen} stroke={reactionStage === 1 ? BOND_COLORS.cleaved : undefined} strokeWidth={2} />
              <text x={-13} y={61} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">H</text>
              <polygon points="90,30 135,56 135,108 90,134 45,108 45,56" fill={withAlpha(colors.neutral[300], 0.25)} stroke={colors.neutral[700]} strokeWidth={2.5} />
              <circle cx={90} cy={82} r={22} fill="none" stroke={colors.neutral[500]} strokeWidth={1.8} strokeDasharray="4,4" />
              <line x1={90} y1={30} x2={90} y2={2} stroke={colors.neutral[600]} strokeWidth={2.5} />
              <circle cx={90} cy={-14} r={18} fill={ATOM_COLORS.oxygen} />
              <text x={90} y={-9} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">OH</text>
            </g>

            {reactionStage === 1 && (
              <g transform="translate(180, 365)">
                <rect x={0} y={0} width={480} height={54} rx={10} fill={withAlpha(REACTION_COLORS.cleavage, 0.1)} stroke={REACTION_COLORS.cleavage} strokeWidth={1.5} strokeDasharray="4,3" />
                <text x={240} y={33} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 苯酚邻位断 2 个 C—H 键与甲醛 C=O 键脱水缩合
                </text>
              </g>
            )}
          </g>
        )}

        {reactionStage === 2 && (
          <g transform="translate(115, 190)">
            <polygon points="90,30 135,56 135,108 90,134 45,108 45,56" fill={withAlpha(colors.neutral[300], 0.25)} stroke={colors.neutral[700]} strokeWidth={2.5} />
            <circle cx={90} cy={82} r={22} fill="none" stroke={colors.neutral[500]} strokeWidth={1.8} strokeDasharray="4,4" />
            <line x1={90} y1={30} x2={90} y2={2} stroke={colors.neutral[600]} strokeWidth={2.5} />
            <circle cx={90} cy={-14} r={18} fill={ATOM_COLORS.oxygen} />
            <text x={90} y={-9} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">OH</text>

            <line x1={135} y1={56} x2={225} y2={56} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
            <circle cx={250} cy={56} r={24} fill={ATOM_COLORS.carbon} stroke={BOND_COLORS.formed} strokeWidth={2.5} />
            <text x={250} y={62} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <line x1={274} y1={56} x2={365} y2={56} stroke={BOND_COLORS.formed} strokeWidth={4.5} />

            <g transform="translate(320, 0)">
              <polygon points="90,30 135,56 135,108 90,134 45,108 45,56" fill={withAlpha(colors.neutral[300], 0.25)} stroke={colors.neutral[700]} strokeWidth={2.5} />
              <circle cx={90} cy={82} r={22} fill="none" stroke={colors.neutral[500]} strokeWidth={1.8} strokeDasharray="4,4" />
              <line x1={90} y1={30} x2={90} y2={2} stroke={colors.neutral[600]} strokeWidth={2.5} />
              <circle cx={90} cy={-14} r={18} fill={ATOM_COLORS.oxygen} />
              <text x={90} y={-9} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">OH</text>
            </g>

            <g transform="translate(495, 56)">
              <rect x={0} y={0} width={95} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
              <text x={47} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>缩聚脱出</text>
              <text x={47} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">+ H₂O</text>
            </g>

            <g transform="translate(20, 220)">
              <rect x={0} y={0} width={560} height={74} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <text x={280} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                线型酚醛树脂片段：H—[C₆H₃(OH)—CH₂]ₙ—OH + (n-1)H₂O
              </text>
              <text x={280} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
                ✓ 酸催化苯酚过量得线型树脂；碱催化甲醛过量邻对位全反应得体型网状树脂
              </text>
            </g>
          </g>
        )}
      </g>
    )
  }

  return (
    <g>
      <text
        x={420}
        y={65}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(FONT.title)}
        fontWeight="bold"
      >
        苯酚邻对位 C-H 键极化活化 (2,4,6-三溴苯酚三取代反应与酚醛缩聚机理)
      </text>

      {reactionStage < 2 && (
        <g transform="translate(200, 195)">
          <polygon
            points="150,40 200,70 200,130 150,160 100,130 100,70"
            fill={withAlpha(colors.neutral[300], 0.3)}
            stroke={colors.neutral[700]}
            strokeWidth={3}
          />
          <circle cx={150} cy={100} r={30} fill="none" stroke={colors.neutral[400]} strokeWidth={2} strokeDasharray="4,4" />

          <line x1={150} y1={40} x2={150} y2={5} stroke={colors.neutral[600]} strokeWidth={3} />
          <circle cx={150} cy={-15} r={22} fill={ATOM_COLORS.oxygen} />
          <text x={150} y={-10} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
            OH
          </text>

          {/* 2号邻位 C-H */}
          <line
            x1={100}
            y1={70}
            x2={70}
            y2={52}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <circle cx={56} cy={44} r={16} fill={reactionStage >= 1 ? REACTION_COLORS.cleavage : CHEMISTRY_COLORS.concentration} />
          <text x={56} y={48} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.annotation)} fontWeight="bold">
            2-H
          </text>

          {/* 6号邻位 C-H */}
          <line
            x1={200}
            y1={70}
            x2={230}
            y2={52}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <circle cx={244} cy={44} r={16} fill={reactionStage >= 1 ? REACTION_COLORS.cleavage : CHEMISTRY_COLORS.concentration} />
          <text x={244} y={48} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.annotation)} fontWeight="bold">
            6-H
          </text>

          {/* 4号对位 C-H */}
          <line
            x1={150}
            y1={160}
            x2={150}
            y2={190}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <circle cx={150} cy={206} r={16} fill={reactionStage >= 1 ? REACTION_COLORS.cleavage : CHEMISTRY_COLORS.concentration} />
          <text x={150} y={210} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.annotation)} fontWeight="bold">
            4-H
          </text>

          <g transform="translate(325, 78)">
            <text x={-16} y={24} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
            <text x={55} y={-8} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">3 Br₂ (浓溴水)</text>
            <circle cx={34} cy={20} r={18} fill={ATOM_COLORS.bromine} />
            <text x={34} y={25} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>
            <line
              x1={52}
              y1={20}
              x2={68}
              y2={20}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <circle cx={86} cy={20} r={18} fill={ATOM_COLORS.bromine} />
            <text x={86} y={25} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>
          </g>

          <text x={150} y={105} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.annotation)} fontWeight="bold">
            羟基活化邻对位
          </text>

          {reactionStage === 1 && (
            <g>
              <text x={-16} y={48} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 邻位断 C-H
              </text>
              <text x={295} y={22} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 邻位断 C-H
              </text>
              <text x={150} y={244} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 对位断 C-H
              </text>
            </g>
          )}
        </g>
      )}

      {reactionStage === 2 && (
        <g transform="translate(250, 150)">
          <polygon
            points="150,50 200,80 200,140 150,170 100,140 100,80"
            fill={withAlpha(colors.neutral[300], 0.3)}
            stroke={colors.neutral[700]}
            strokeWidth={3}
          />
          <circle cx={150} cy={110} r={32} fill="none" stroke={colors.neutral[400]} strokeWidth={2} strokeDasharray="4,4" />

          <line x1={150} y1={50} x2={150} y2={16} stroke={colors.neutral[600]} strokeWidth={3} />
          <circle cx={150} cy={-2} r={20} fill={ATOM_COLORS.oxygen} />
          <text x={150} y={4} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">OH</text>

          <line x1={100} y1={80} x2={58} y2={56} stroke={BOND_COLORS.formed} strokeWidth={4} />
          <circle cx={42} cy={46} r={20} fill={ATOM_COLORS.bromine} />
          <text x={42} y={52} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>

          <line x1={200} y1={80} x2={242} y2={56} stroke={BOND_COLORS.formed} strokeWidth={4} />
          <circle cx={258} cy={46} r={20} fill={ATOM_COLORS.bromine} />
          <text x={258} y={52} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>

          <line x1={150} y1={170} x2={150} y2={212} stroke={BOND_COLORS.formed} strokeWidth={4} />
          <circle cx={150} cy={228} r={20} fill={ATOM_COLORS.bromine} />
          <text x={150} y={234} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>

          <g transform="translate(285, 120)">
            <rect x={0} y={0} width={90} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
            <text x={45} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>副产物</text>
            <text x={45} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">+ 3 HBr</text>
          </g>

          <g transform="translate(-70, 275)">
            <rect
              x={0}
              y={0}
              width={480}
              height={76}
              rx={12}
              fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)}
              stroke={CHEMISTRY_COLORS.concentration}
              strokeWidth={1.5}
            />
            <text x={240} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
              生成物：2,4,6-三溴苯酚白色沉淀 ↓ + 3 HBr
            </text>
            <text x={240} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
              ✓ 邻对位 2,4,6 位 C—H 键全取代，形成不溶性白色沉淀
            </text>
          </g>
        </g>
      )}
    </g>
  )
}
