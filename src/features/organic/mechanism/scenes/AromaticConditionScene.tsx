import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { ATOM_COLORS, BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 7：芳香烃条件控向（0=FeBr3 苯环取代 | 1=光照 侧链取代 | 2=KMnO4/H+ 侧链氧化断键 | 3=苯的硝化）
 */
export function AromaticConditionScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const titles = [
    '甲苯苯环邻对位催化取代 (液溴 / FeBr₃)',
    '甲苯甲基侧链自由基取代 (Cl₂ / 光照 → 苯基氯甲烷/氯化苄)',
    '甲苯侧链被酸性 KMnO₄ 氧化断键生成苯甲酸',
    '苯的硝化反应 (浓 HNO₃ / 浓 H₂SO₄, 50~60℃ 水浴)',
  ]

  const isNitration = conditionMode === 3
  const topLabel = isNitration
    ? reactionStage === 2
      ? 'NO₂'
      : 'H'
    : reactionStage === 2 && conditionMode === 1
      ? 'CH₂Cl'
      : reactionStage === 2 && conditionMode === 2
        ? 'COOH'
        : 'CH₃'

  return (
    <g>
      <text x={420} y={65} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {titles[conditionMode] || titles[0]}
      </text>

      {/* 纯净无白底外框，与其他 11 个场景保持完全一致视觉风格 */}
      <g transform="translate(260, 320)">
        <polygon
          points="0,-58 50,-29 50,29 0,58 -50,29 -50,-29"
          fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)}
          stroke={colors.neutral[700]}
          strokeWidth={3}
        />
        <circle cx={0} cy={0} r={32} fill="none" stroke={colors.neutral[600]} strokeWidth={2} strokeDasharray="5,4" />

        <line
          x1={0}
          y1={-58}
          x2={0}
          y2={-102}
          stroke={
            isNitration && reactionStage === 1
              ? BOND_COLORS.cleaved
              : isNitration && reactionStage === 2
                ? BOND_COLORS.formed
                : colors.neutral[700]
          }
          strokeWidth={3}
          strokeDasharray={isNitration && reactionStage === 1 ? '5,4' : undefined}
          className={isNitration && reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
        />
        <rect
          x={-38}
          y={-136}
          width={76}
          height={34}
          rx={8}
          fill={
            reactionStage === 2 && conditionMode !== 0
              ? withAlpha(BOND_COLORS.formed, 0.16)
              : withAlpha(CHEMISTRY_COLORS.equilibrium, 0.16)
          }
          stroke={reactionStage === 2 && conditionMode !== 0 ? BOND_COLORS.formed : CHEMISTRY_COLORS.equilibrium}
          strokeWidth={1.5}
        />
        <text x={0} y={-114} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
          {topLabel}
        </text>

        {conditionMode === 0 && (
          <g>
            <line
              x1={0}
              y1={58}
              x2={0}
              y2={102}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : reactionStage === 2 ? BOND_COLORS.formed : colors.neutral[500]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '5,4' : undefined}
              className={reactionStage === 1 ? 'organic-cleavage-dash' : undefined}
            />
            <circle cx={0} cy={122} r={20} fill={reactionStage === 2 ? ATOM_COLORS.bromine : colors.neutral[200]} />
            <text
              x={0}
              y={127}
              textAnchor="middle"
              fill={reactionStage === 2 ? colors.neutral.white : colors.neutral[800]}
              fontSize={font(FONT.small)}
              fontWeight="bold"
            >
              {reactionStage === 2 ? 'Br' : 'H'}
            </text>
            {reactionStage === 1 && (
              <text x={32} y={88} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
                ✂ 断苯环邻/对位 C—H
              </text>
            )}
          </g>
        )}

        {conditionMode === 1 && reactionStage === 1 && (
          <text x={48} y={-114} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
            ✂ 光照断侧链 α-C—H
          </text>
        )}

        {conditionMode === 2 && reactionStage === 1 && (
          <text x={48} y={-114} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
            ✂ 酸性 KMnO₄ 氧化侧链 C—H
          </text>
        )}

        {isNitration && reactionStage === 1 && (
          <text x={48} y={-114} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
            ✂ 断苯环 C—H 与 HO—NO₂
          </text>
        )}
      </g>

      <g transform="translate(465, 235)">
        <rect x={0} y={0} width={265} height={170} rx={12} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
        <text x={18} y={34} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.label)} fontWeight="bold">
          {reactionStage === 0
            ? '反应阶段：起始底物'
            : reactionStage === 1
              ? '反应阶段：条件定向断键'
              : '反应阶段：定向主产物'}
        </text>
        <text x={18} y={70} fill={colors.neutral[700]} fontSize={font(FONT.axis)}>
          {conditionMode === 0
            ? '试剂：液溴 (Br₂) + FeBr₃'
            : conditionMode === 1
              ? '试剂：Cl₂ + 光照 (hν)'
              : conditionMode === 2
                ? '试剂：酸性 KMnO₄ 溶液'
                : '试剂：浓 HNO₃ + 浓 H₂SO₄'}
        </text>
        <text x={18} y={102} fill={colors.neutral[700]} fontSize={font(FONT.axis)}>
          {conditionMode === 0
            ? '产物：邻溴甲苯 + 对溴甲苯'
            : conditionMode === 1
              ? '产物：苯基氯甲烷 / 氯化苄'
              : conditionMode === 2
                ? '产物：苯甲酸 (C₆H₅COOH)'
                : '产物：硝基苯 (C₆H₅NO₂) + H₂O'}
        </text>
        <text x={18} y={136} fill={BOND_COLORS.formed} fontSize={font(FONT.axis)} fontWeight="bold">
          {conditionMode === 2
            ? '前提：α-C 有 H (叔丁基苯不褪色)'
            : conditionMode === 3
              ? '控温：50~60℃ 水浴加热'
              : '规律：催化进苯环，光照进侧链'}
        </text>
      </g>
    </g>
  )
}
