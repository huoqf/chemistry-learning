import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { EsterificationSceneProps } from '../types'

export function EsterificationScene({
  reactionStage,
  font,
  show18OTracing,
  conditionMode = 0,
}: EsterificationSceneProps) {
  const isPhenolicEster = conditionMode === 1

  if (isPhenolicEster) {
    return (
      <g>
        <text x={420} y={52} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
          酚酯（乙酸苯酯）碱性彻底水解（1 mol 酚酯消耗 2 mol NaOH）
        </text>

        {reactionStage < 2 && (
          <g transform="translate(115, 225)">
            {/* CH3 */}
            <circle cx={40} cy={70} r={24} fill={ATOM_COLORS.carbon} />
            <text x={40} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>
            <line x1={64} y1={70} x2={116} y2={70} stroke={colors.neutral[400]} strokeWidth={3} />

            {/* 羰基 C=O */}
            <circle cx={140} cy={70} r={24} fill={ATOM_COLORS.carbon} />
            <text x={140} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>
            <line x1={135} y1={46} x2={135} y2={14} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <line x1={145} y1={46} x2={145} y2={14} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <circle cx={140} cy={-4} r={20} fill={ATOM_COLORS.oxygen} />
            <text x={140} y={2} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

            {/* 酯基 C-O 单键 (第 1 步断裂) */}
            <line
              x1={164}
              y1={70}
              x2={236}
              y2={70}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3.5}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            {reactionStage === 1 && (
              <text x={200} y={46} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                ✂ 断酯基 C—O (耗 1 NaOH)
              </text>
            )}

            <circle cx={260} cy={70} r={22} fill={ATOM_COLORS.oxygen} />
            <text x={260} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>
            <line x1={282} y1={70} x2={330} y2={70} stroke={colors.neutral[600]} strokeWidth={3} />

            {/* 苯环 */}
            <g transform="translate(385, 70)">
              <polygon
                points="-55,0 -28,-48 28,-48 55,0 28,48 -28,48"
                fill={withAlpha(colors.neutral[300], 0.25)}
                stroke={colors.neutral[700]}
                strokeWidth={3}
              />
              <circle cx={0} cy={0} r={26} fill="none" stroke={colors.neutral[500]} strokeWidth={2} strokeDasharray="4,4" />
              <text x={0} y={5} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">C₆H₅</text>
            </g>

            {/* + 2 NaOH */}
            <g transform="translate(475, 45)">
              <text x={0} y={32} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
              <rect x={28} y={4} width={115} height={46} rx={10} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.1)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <text x={85} y={33} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} fontWeight="bold">
                2 NaOH
              </text>
            </g>

            {reactionStage === 1 && (
              <text x={290} y={175} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.small)} fontWeight="bold">
                生成的苯酚显弱酸性，继续与第 2 mol NaOH 中和生成 C₆H₅ONa + H₂O
              </text>
            )}
          </g>
        )}

        {reactionStage === 2 && (
          <g transform="translate(100, 185)">
            <rect x={0} y={40} width={220} height={64} rx={12} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={2} />
            <text x={110} y={70} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.title)} fontWeight="bold">CH₃COONa</text>
            <text x={110} y={92} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>乙酸钠 (耗第 1 mol NaOH)</text>

            <text x={248} y={78} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

            <rect x={275} y={40} width={220} height={64} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.12)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={2} />
            <text x={385} y={70} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.title)} fontWeight="bold">C₆H₅ONa</text>
            <text x={385} y={92} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>苯酚钠 (耗第 2 mol NaOH)</text>

            <text x={522} y={78} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>

            <rect x={550} y={46} width={90} height={52} rx={10} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1.5} />
            <text x={595} y={78} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">H₂O</text>

            <g transform="translate(40, 165)">
              <rect x={0} y={0} width={560} height={74} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <text x={280} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                CH₃COOC₆H₅ + 2NaOH → CH₃COONa + C₆H₅ONa + H₂O
              </text>
              <text x={280} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
                ✓ 酚酯定量极值规律：1 mol 酚酯碱性水解彻底消耗 2 mol NaOH
              </text>
            </g>
          </g>
        )}
      </g>
    )
  }

  return (
    <g>
      {reactionStage < 2 && (
        <>
          <text x={220} y={55} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
            乙酸 (CH₃COOH)
          </text>
          <text x={620} y={55} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
            ¹⁸O-乙醇 (CH₃CH₂¹⁸OH)
          </text>

          <g transform="translate(110, 215)">
            <circle cx={40} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={40} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              CH₃
            </text>
            <line x1={64} y1={60} x2={106} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={130} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={130} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              C
            </text>
            <text x={108} y={40} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} fontWeight="bold">
              δ⁺
            </text>
            <line x1={125} y1={36} x2={125} y2={8} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <line x1={135} y1={36} x2={135} y2={8} stroke={ATOM_COLORS.oxygen} strokeWidth={3.5} />
            <circle cx={130} cy={-8} r={20} fill={ATOM_COLORS.oxygen} />
            <text x={130} y={-3} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
              O
            </text>
            <text x={130} y={-32} textAnchor="middle" fill={CHEMISTRY_COLORS.temperature} fontSize={font(FONT.small)} fontWeight="bold">
              δ⁻
            </text>
            <line
              x1={154}
              y1={60}
              x2={196}
              y2={60}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <circle cx={220} cy={60} r={22} fill={ATOM_COLORS.oxygen} />
            <text x={220} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              OH
            </text>

            {reactionStage === 1 && (
              <g>
                <rect
                  x={170}
                  y={28}
                  width={75}
                  height={64}
                  rx={8}
                  fill={withAlpha(REACTION_COLORS.cleavage, 0.15)}
                  stroke={REACTION_COLORS.cleavage}
                  strokeWidth={2}
                  strokeDasharray="4,3"
                />
                <text x={207} y={20} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 酸脱 -OH
                </text>
              </g>
            )}
          </g>

          <g transform="translate(500, 215)">
            <circle cx={20} cy={60} r={18} fill={ATOM_COLORS.hydrogen} />
            <text x={20} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">
              H
            </text>

            <line
              x1={38}
              y1={60}
              x2={68}
              y2={60}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />

            <circle
              cx={92}
              cy={60}
              r={24}
              fill={show18OTracing ? colors.accent[500] : ATOM_COLORS.oxygen}
              stroke={show18OTracing ? colors.accent[700] : undefined}
              strokeWidth={show18OTracing ? 2.5 : 0}
            />
            <text x={92} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
              {show18OTracing ? '¹⁸O' : 'O'}
            </text>
            <text x={92} y={25} textAnchor="middle" fill={CHEMISTRY_COLORS.temperature} fontSize={font(FONT.small)} fontWeight="bold">
              δ⁻
            </text>

            <line x1={116} y1={60} x2={148} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
            <circle cx={172} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={172} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.small)} fontWeight="bold">
              CH₂CH₃
            </text>

            {reactionStage === 1 && (
              <g>
                <rect
                  x={8}
                  y={28}
                  width={50}
                  height={64}
                  rx={8}
                  fill={withAlpha(REACTION_COLORS.cleavage, 0.15)}
                  stroke={REACTION_COLORS.cleavage}
                  strokeWidth={2}
                  strokeDasharray="4,3"
                />
                <text x={33} y={20} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 醇脱 -H
                </text>
              </g>
            )}
          </g>

          {/* 标准可逆双半箭头 ⇌ */}
          <g transform="translate(420, 385)">
            <line x1={-46} y1={-4} x2={46} y2={-4} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={2.5} />
            <polygon points="36,-9 48,-4 36,-4" fill={CHEMISTRY_COLORS.concentration} />
            <line x1={-46} y1={4} x2={46} y2={4} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={2.5} />
            <polygon points="-36,9 -48,4 -36,4" fill={CHEMISTRY_COLORS.concentration} />
            <text x={0} y={-18} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>
              浓 H₂SO₄, Δ (可逆反应)
            </text>
          </g>
        </>
      )}

      {reactionStage === 2 && (
        <g transform="translate(130, 175)">
          <circle cx={60} cy={120} r={26} fill={ATOM_COLORS.carbon} />
          <text x={60} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

          <line x1={86} y1={120} x2={154} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

          <circle cx={180} cy={120} r={28} fill={ATOM_COLORS.carbon} />
          <text x={180} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">C</text>

          <line x1={174} y1={92} x2={174} y2={34} stroke={ATOM_COLORS.oxygen} strokeWidth={4} />
          <line x1={186} y1={92} x2={186} y2={34} stroke={ATOM_COLORS.oxygen} strokeWidth={4} />
          <circle cx={180} cy={12} r={24} fill={ATOM_COLORS.oxygen} />
          <text x={180} y={18} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">O</text>

          <line x1={208} y1={120} x2={268} y2={120} stroke={BOND_COLORS.formed} strokeWidth={5} />
          <circle
            cx={292}
            cy={120}
            r={26}
            fill={show18OTracing ? colors.accent[700] : ATOM_COLORS.oxygen}
          />
          <text x={292} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
            {show18OTracing ? '¹⁸O' : 'O'}
          </text>
          <text x={292} y={75} textAnchor="middle" fill={show18OTracing ? colors.accent[700] : BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
            新酯键 (来自醇)
          </text>

          <line x1={318} y1={120} x2={372} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

          <circle cx={398} cy={120} r={26} fill={ATOM_COLORS.carbon} />
          <text x={398} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>

          <line x1={424} y1={120} x2={474} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

          <circle cx={500} cy={120} r={26} fill={ATOM_COLORS.carbon} />
          <text x={500} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

          <g transform="translate(560, 95)">
            <rect x={0} y={0} width={90} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
            <text x={45} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>副产物水</text>
            <text x={45} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">+ H₂O</text>
          </g>

          <g transform="translate(10, 225)">
            <rect
              x={0}
              y={0}
              width={560}
              height={76}
              rx={12}
              fill={withAlpha(CHEMISTRY_COLORS.pH, 0.08)}
              stroke={CHEMISTRY_COLORS.pH}
              strokeWidth={1.5}
            />
            <text x={280} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
              生成物：CH₃CO
              <tspan fill={show18OTracing ? colors.accent[700] : undefined}>
                {show18OTracing ? '¹⁸O' : 'O'}
              </tspan>
              CH₂CH₃ + H₂O
            </text>
            <text x={280} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.pH} fontSize={font(FONT.axis)}>
              ✓ 成功形成乙酸乙酯 (含 ¹⁸O) 与水分子 (酸脱 -OH + 醇脱 -H，水不含 ¹⁸O)
            </text>
          </g>
        </g>
      )}
    </g>
  )
}
