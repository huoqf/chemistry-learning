import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS, REACTION_COLORS } from '../constants'
import type { EliminationSceneProps } from '../types'

export function EliminationScene({
  reactionStage,
  font,
  solventMode = 0,
}: EliminationSceneProps) {
  const isSubstitution = solventMode === 1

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
        {isSubstitution
          ? '2-溴丁烷水解取代反应 (NaOH 水溶液加热 → 2-丁醇 + NaBr)'
          : '2-溴丁烷消去反应与【信息题素材】扎伊采夫规则 (脱 HBr 生成 C=C)'}
      </text>

      {reactionStage < 2 && (
        <g transform="translate(105, 175)">
          {/* 1号碳 (β1-C, CH3) */}
          <circle cx={50} cy={60} r={24} fill={ATOM_COLORS.carbon} />
          <text x={50} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH₃
          </text>
          <text x={50} y={22} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.annotation)}>
            1号碳 (β₁-C, 3H)
          </text>

          <line x1={74} y1={60} x2={126} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />

          {/* 2号碳 (α-C, CH-Br) */}
          <circle cx={150} cy={60} r={26} fill={ATOM_COLORS.carbon} />
          <text x={150} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH
          </text>
          <text x={150} y={22} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.annotation)} fontWeight="bold">
            2号碳 (α-C)
          </text>

          {/* C-Br 键 */}
          <line
            x1={150}
            y1={86}
            x2={150}
            y2={130}
            stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
            className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
          />
          <circle cx={150} cy={152} r={22} fill={ATOM_COLORS.bromine} />
          <text x={150} y={157} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">
            Br
          </text>

          <line x1={176} y1={60} x2={234} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />

          {/* 3号碳 (β2-C) */}
          <circle cx={260} cy={60} r={26} fill={ATOM_COLORS.carbon} />
          <text x={260} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            {!isSubstitution ? 'CH' : 'CH₂'}
          </text>
          <text
            x={260}
            y={22}
            textAnchor="middle"
            fill={isSubstitution ? colors.neutral[500] : CHEMISTRY_COLORS.concentration}
            fontSize={font(FONT.annotation)}
            fontWeight="bold"
          >
            3号碳 (β₂-C, 2H)
          </text>

          {!isSubstitution && (
            <>
              <line
                x1={260}
                y1={86}
                x2={260}
                y2={130}
                stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : colors.neutral[400]}
                strokeWidth={3}
                strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
                className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
              />
              <circle
                cx={260}
                cy={152}
                r={18}
                fill={ATOM_COLORS.hydrogen}
                stroke={reactionStage >= 1 ? BOND_COLORS.cleaved : undefined}
                strokeWidth={2}
              />
              <text x={260} y={157} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.axis)} fontWeight="bold">
                H
              </text>
            </>
          )}

          {/* 4号碳 (CH3) */}
          <line x1={286} y1={60} x2={336} y2={60} stroke={colors.neutral[400]} strokeWidth={3} />
          <circle cx={360} cy={60} r={24} fill={ATOM_COLORS.carbon} />
          <text x={360} y={65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">
            CH₃
          </text>

          {/* 右侧补画 + NaOH 试剂胶囊，使画布左右视觉重心对称 */}
          <g transform="translate(425, 36)">
            <text x={0} y={32} fill={colors.neutral[700]} fontSize={font(FONT.title)} fontWeight="bold">+</text>
            <rect x={28} y={2} width={175} height={52} rx={10} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.09)} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={1.5} />
            <text x={115} y={24} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} fontWeight="bold">
              NaOH
            </text>
            <text x={115} y={44} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>
              {isSubstitution ? '水溶液, Δ (取代)' : '醇溶液, Δ (消去)'}
            </text>
          </g>

          {reactionStage === 1 && (
            <g transform="translate(185, 210)">
              <rect
                x={0}
                y={0}
                width={260}
                height={66}
                rx={10}
                fill={withAlpha(REACTION_COLORS.cleavage, 0.12)}
                stroke={REACTION_COLORS.cleavage}
                strokeWidth={2}
                strokeDasharray="4,3"
              />
              <text x={130} y={26} textAnchor="middle" fill={REACTION_COLORS.cleavage} fontSize={font(FONT.annotation)} fontWeight="bold">
                {isSubstitution ? '✂ 切断 C-Br 键 (亲核取代)' : '✂ 脱 HBr (脱含 H 少的 β-氢)'}
              </text>
              <text x={130} y={48} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)}>
                {isSubstitution ? 'NaOH 水溶液, Δ (水解成醇)' : 'NaOH 醇溶液, Δ (消去成烯)'}
              </text>
            </g>
          )}
        </g>
      )}

      {reactionStage === 2 && (
        <g transform="translate(130, 175)">
          {!isSubstitution ? (
            <g>
              <circle cx={70} cy={120} r={26} fill={ATOM_COLORS.carbon} />
              <text x={70} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

              <line x1={96} y1={120} x2={152} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

              <circle cx={180} cy={120} r={28} fill={ATOM_COLORS.carbon} />
              <text x={180} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <line x1={208} y1={114} x2={272} y2={114} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <line x1={208} y1={126} x2={272} y2={126} stroke={CHEMISTRY_COLORS.concentration} strokeWidth={4} />
              <text x={240} y={85} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
                新形成 C=C 双键
              </text>

              <circle cx={300} cy={120} r={28} fill={ATOM_COLORS.carbon} />
              <text x={300} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <line x1={328} y1={120} x2={384} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

              <circle cx={410} cy={120} r={26} fill={ATOM_COLORS.carbon} />
              <text x={410} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

              <g transform="translate(470, 95)">
                <rect x={0} y={0} width={110} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
                <text x={55} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>脱出副产物</text>
                <text x={55} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">NaBr + H₂O</text>
              </g>
            </g>
          ) : (
            <g>
              <circle cx={70} cy={120} r={26} fill={ATOM_COLORS.carbon} />
              <text x={70} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

              <line x1={96} y1={120} x2={152} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

              <circle cx={180} cy={120} r={28} fill={ATOM_COLORS.carbon} />
              <text x={180} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH</text>

              <line x1={180} y1={92} x2={180} y2={42} stroke={BOND_COLORS.formed} strokeWidth={4} />
              <circle cx={180} cy={20} r={22} fill={ATOM_COLORS.oxygen} />
              <text x={180} y={26} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.axis)} fontWeight="bold">OH</text>
              <text x={212} y={65} textAnchor="start" fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
                新羟基取代生成
              </text>

              <line x1={208} y1={120} x2={272} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

              <circle cx={300} cy={120} r={26} fill={ATOM_COLORS.carbon} />
              <text x={300} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₂</text>

              <line x1={326} y1={120} x2={384} y2={120} stroke={colors.neutral[400]} strokeWidth={4} />

              <circle cx={410} cy={120} r={26} fill={ATOM_COLORS.carbon} />
              <text x={410} y={126} textAnchor="middle" fill={colors.neutral.white} fontSize={font(FONT.label)} fontWeight="bold">CH₃</text>

              <g transform="translate(470, 95)">
                <rect x={0} y={0} width={100} height={48} rx={8} fill={withAlpha(colors.neutral[300], 0.35)} stroke={colors.neutral[400]} strokeWidth={1} />
                <text x={50} y={20} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.annotation)}>无机产物</text>
                <text x={50} y={38} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.small)} fontWeight="bold">NaBr</text>
              </g>
            </g>
          )}

          <g transform="translate(10, 235)">
            <rect
              x={0}
              y={0}
              width={560}
              height={76}
              rx={12}
              fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)}
              stroke={CHEMISTRY_COLORS.concentration}
              strokeWidth={1.5}
            />
            <text x={280} y={28} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
              {isSubstitution
                ? '主产物：2-丁醇 (CH₃-CH(OH)-CH₂-CH₃) + NaBr'
                : '主产物：2-丁烯 (CH₃-CH=CH-CH₃) + NaBr + H₂O'}
            </text>
            <text x={280} y={54} textAnchor="middle" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.axis)}>
              {isSubstitution
                ? '✓ 水解取代：—OH 取代 Br 形成醇 (醇出双键水出醇)'
                : '✓ 消去成烯：【信息题素材】扎伊采夫规则优先脱含氢较少的 3号 β-H'}
            </text>
          </g>
        </g>
      )}
    </g>
  )
}
