import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

export function AlkeneAdditionScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isDiene14 = conditionMode === 1

  if (isDiene14) {
    return (
      <g>
        <text
          x={420}
          y={55}
          textAnchor="middle"
          fill={colors.neutral[800]}
          fontSize={font(FONT.title)}
          fontWeight="bold"
        >
          1,3-丁二烯与 Br₂ 的 1,4-加成反应（断 2 个 π 键，2,3 位重组新双键）
        </text>

        {reactionStage < 2 && (
          <g transform="translate(115, 235)">
            {/* 1号碳 CH2 */}
            <circle cx={60} cy={70} r={25} fill={ATOM_COLORS.carbon} />
            <text x={60} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <text x={60} y={32} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.annotation)} fontWeight="bold">1号碳</text>

            {/* 1-2 双键 */}
            <line x1={85} y1={64} x2={155} y2={64} stroke={colors.neutral[500]} strokeWidth={3} />
            <line
              x1={85}
              y1={76}
              x2={155}
              y2={76}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />

            {/* 2号碳 CH */}
            <circle cx={180} cy={70} r={25} fill={ATOM_COLORS.carbon} />
            <text x={180} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>
            <text x={180} y={32} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>2号碳</text>

            {/* 2-3 单键（过渡态提示将重组为双键） */}
            <line
              x1={205}
              y1={70}
              x2={275}
              y2={70}
              stroke={reactionStage === 1 ? BOND_COLORS.formed : colors.neutral[400]}
              strokeWidth={reactionStage === 1 ? 4 : 3}
              strokeDasharray={reactionStage === 1 ? '4,3' : undefined}
            />

            {/* 3号碳 CH */}
            <circle cx={300} cy={70} r={25} fill={ATOM_COLORS.carbon} />
            <text x={300} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>
            <text x={300} y={32} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>3号碳</text>

            {/* 3-4 双键 */}
            <line x1={325} y1={64} x2={395} y2={64} stroke={colors.neutral[500]} strokeWidth={3} />
            <line
              x1={325}
              y1={76}
              x2={395}
              y2={76}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />

            {/* 4号碳 CH2 */}
            <circle cx={420} cy={70} r={25} fill={ATOM_COLORS.carbon} />
            <text x={420} y={76} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <text x={420} y={32} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.annotation)} fontWeight="bold">4号碳</text>

            {/* Br2 分子 */}
            <g transform="translate(490, 45)">
              <text x={-22} y={30} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
              <circle cx={20} cy={25} r={20} fill={ATOM_COLORS.bromine} />
              <text x={20} y={31} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>
              <line
                x1={40}
                y1={25}
                x2={74}
                y2={25}
                stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle cx={94} cy={25} r={20} fill={ATOM_COLORS.bromine} />
              <text x={94} y={31} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>
            </g>

            {reactionStage === 1 && (
              <g>
                <text x={240} y={135} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ 打开 1,2-位与 3,4-位两个 π 键，同时断开 Br—Br 键
                </text>
                <text x={240} y={160} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
                  ➔ 2,3-位重组为新 C=C 双键，Br 分别加在 1 号与 4 号碳上
                </text>
              </g>
            )}
          </g>
        )}

        {reactionStage === 2 && (
          <g transform="translate(120, 190)">
            {/* 1号碳 CH2-Br */}
            <circle cx={70} cy={120} r={26} fill={ATOM_COLORS.carbon} />
            <text x={70} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <line x1={70} y1={94} x2={70} y2={42} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
            <circle cx={70} cy={20} r={22} fill={ATOM_COLORS.bromine} />
            <text x={70} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>

            <line x1={96} y1={120} x2={164} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

            {/* 2号碳 CH */}
            <circle cx={190} cy={120} r={26} fill={ATOM_COLORS.carbon} />
            <text x={190} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

            {/* 新形成 2,3 位 C=C 双键 */}
            <line x1={216} y1={114} x2={294} y2={114} stroke={BOND_COLORS.formed} strokeWidth={4} />
            <line x1={216} y1={126} x2={294} y2={126} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={4} />
            <text x={255} y={88} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
              新生成 C=C 双键
            </text>

            {/* 3号碳 CH */}
            <circle cx={320} cy={120} r={26} fill={ATOM_COLORS.carbon} />
            <text x={320} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

            <line x1={346} y1={120} x2={414} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

            {/* 4号碳 CH2-Br */}
            <circle cx={440} cy={120} r={26} fill={ATOM_COLORS.carbon} />
            <text x={440} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>
            <line x1={440} y1={94} x2={440} y2={42} stroke={BOND_COLORS.formed} strokeWidth={4.5} />
            <circle cx={440} cy={20} r={22} fill={ATOM_COLORS.bromine} />
            <text x={440} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">Br</text>

            <g transform="translate(20, 200)">
              <rect x={0} y={0} width={560} height={74} rx={12} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
              <text x={280} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
                1,4-加成产物：CH₂Br—CH=CH—CH₂Br (1,4-二溴-2-丁烯)
              </text>
              <text x={280} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
                ✓ 共轭重组稳态：原双键转为单键，2,3 号碳之间形成新的碳碳双键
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
        y={55}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(FONT.title)}
        fontWeight="bold"
      >
        丙烯 (CH₃-CH=CH₂) + HCl 亲电加成 (马氏规则)
      </text>

      {reactionStage < 2 && (
        <>
          <g transform="translate(170, 235)">
            <circle cx={40} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={40} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              CH₃
            </text>
            <line x1={64} y1={60} x2={106} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />

            <circle cx={130} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={130} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              CH
            </text>
            <text x={130} y={25} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>
              2号碳 (H少)
            </text>

            <line x1={154} y1={54} x2={216} y2={54} stroke={colors.neutral[500]} strokeWidth={3} />
            <line
              x1={154}
              y1={66}
              x2={216}
              y2={66}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />

            <circle cx={240} cy={60} r={24} fill={ATOM_COLORS.carbon} />
            <text x={240} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              CH₂
            </text>
            <text x={240} y={25} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.annotation)} fontWeight="bold">
              1号碳 (H多)
            </text>

            {reactionStage === 1 && (
              <g>
                <line
                  x1={185}
                  y1={72}
                  x2={185}
                  y2={115}
                  stroke={REACTION_COLORS.cleavage}
                  strokeWidth={2}
                  strokeDasharray="3,3"
                  className="organic-cleavage-dash"
                />
                <text x={185} y={132} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                  ✂ π 键打开
                </text>
                <text x={185} y={152} textAnchor="middle" fill={CHEMISTRY_COLORS.activationEnergy} fontSize={font(FONT.small)}>
                  生成更稳定的仲碳正离子 [CH₃-C⁺H-CH₃]
                </text>
              </g>
            )}
          </g>

          <g transform="translate(550, 235)">
            <circle cx={40} cy={60} r={20} fill={ATOM_COLORS.hydrogen} />
            <text x={40} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">
              H
            </text>
            <text x={40} y={25} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} fontWeight="bold">
              δ⁺
            </text>
            <line
              x1={60}
              y1={60}
              x2={88}
              y2={60}
              stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <circle cx={112} cy={60} r={24} fill={ATOM_COLORS.chlorine} />
            <text x={112} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
              Cl
            </text>
            <text x={112} y={25} textAnchor="middle" fill={CHEMISTRY_COLORS.temperature} fontSize={font(FONT.small)} fontWeight="bold">
              δ⁻
            </text>
          </g>
        </>
      )}

      {reactionStage === 2 && (
        <g transform="translate(170, 175)">
          <circle cx={80} cy={140} r={26} fill={ATOM_COLORS.carbon} />
          <text x={80} y={146} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH₃
          </text>

          <line x1={106} y1={140} x2={224} y2={140} stroke={colors.neutral[400]} strokeWidth={4} />

          <circle cx={250} cy={140} r={28} fill={ATOM_COLORS.carbon} />
          <text x={250} y={146} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH
          </text>
          <text x={250} y={185} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>
            2号碳 (仲碳连 Cl)
          </text>

          <line x1={278} y1={140} x2={394} y2={140} stroke={colors.neutral[400]} strokeWidth={4} />

          <circle cx={420} cy={140} r={28} fill={ATOM_COLORS.carbon} />
          <text x={420} y={146} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH₃
          </text>
          <text x={420} y={185} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.annotation)} fontWeight="bold">
            1号碳 (已加成 H)
          </text>

          <line x1={250} y1={112} x2={250} y2={48} stroke={BOND_COLORS.formed} strokeWidth={5} />
          <circle cx={250} cy={22} r={26} fill={ATOM_COLORS.chlorine} />
          <text x={250} y={28} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            Cl
          </text>
          <text x={305} y={80} textAnchor="start" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
            ← 新生成 C-Cl σ键
          </text>

          <g transform="translate(10, 225)">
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
            <text x={240} y={30} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
              主产物：2-氯丙烷 (CH₃-CHCl-CH₃)
            </text>
            <text x={240} y={56} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
              ✓ 马氏定向稳态：π 键完全打开，形成饱和稳定仲碳氯代烷
            </text>
          </g>
        </g>
      )}
    </g>
  )
}
