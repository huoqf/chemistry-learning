import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 7：芳香烃条件控向（0=FeBr3 苯环取代 | 1=光照 侧链取代 | 2=KMnO4/H+ 侧链氧化断键）
 */
export function AromaticConditionScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const titles = [
    '甲苯苯环邻对位催化取代 (液溴 / FeBr₃)',
    '甲苯甲基侧链自由基取代 (Cl₂ / 光照)',
    '甲苯侧链被酸性 KMnO₄ 氧化断键生成苯甲酸',
  ]
  const subtitles = [
    '催化剂 FeBr₃ 作用下切断苯环邻/对位 C—H 键，甲基发挥邻对位定位活化作用',
    '光照自由基条件下切断甲基 α-C—H 键，苯环骨架完全保留，生成一氯苄等',
    '侧链与苯环直接相连的 α-C 上只要有 H，即被强氧化剂切断侧链转化为 —COOH',
  ]

  return (
    <g>
      <text x={420} y={48} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {titles[conditionMode] || titles[0]}
      </text>
      <text x={420} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
        {subtitles[conditionMode] || subtitles[0]}
      </text>

      <rect x={100} y={115} width={640} height={335} rx={14} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />

      {/* 左侧苯环 + 侧链核心骨架 */}
      <g transform="translate(260, 285)">
        <polygon
          points="0,-58 50,-29 50,29 0,58 -50,29 -50,-29"
          fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)}
          stroke={colors.neutral[700]}
          strokeWidth={3}
        />
        <circle cx={0} cy={0} r={32} fill="none" stroke={colors.neutral[600]} strokeWidth={2} strokeDasharray="5,4" />

        {/* 顶部甲基侧链 */}
        <line x1={0} y1={-58} x2={0} y2={-105} stroke={colors.neutral[700]} strokeWidth={3} />
        <rect x={-36} y={-136} width={72} height={32} rx={8} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.16)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
        <text x={0} y={-115} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.label)} fontWeight="bold">
          {reactionStage === 2 && conditionMode === 1
            ? '—CH₂Cl'
            : reactionStage === 2 && conditionMode === 2
            ? '—COOH'
            : '—CH₃'}
        </text>

        {/* 对位取代基 */}
        {conditionMode === 0 && (
          <g>
            <line
              x1={0}
              y1={58}
              x2={0}
              y2={102}
              stroke={reactionStage === 1 ? BOND_COLORS.cleaved : reactionStage === 2 ? BOND_COLORS.formed : colors.neutral[500]}
              strokeWidth={3}
              strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
            />
            <circle
              cx={0}
              cy={122}
              r={20}
              fill={reactionStage === 2 ? BOND_COLORS.formed : colors.neutral[200]}
            />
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
                ✂ 断苯环邻/对位 C-H
              </text>
            )}
          </g>
        )}

        {conditionMode === 1 && reactionStage === 1 && (
          <text x={52} y={-114} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
            ✂ 光照断侧链 α-C-H
          </text>
        )}

        {conditionMode === 2 && reactionStage === 1 && (
          <text x={52} y={-114} fill={BOND_COLORS.cleaved} fontSize={font(FONT.small)} fontWeight="bold">
            ✂ 酸性 KMnO₄ 氧化侧链 C-H
          </text>
        )}
      </g>

      {/* 右侧反应箭头与产物说明 */}
      <g transform="translate(460, 210)">
        <rect x={0} y={0} width={245} height={150} rx={12} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.08)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
        <text x={18} y={34} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.label)} fontWeight="bold">
          {reactionStage === 0
            ? '反应阶段：起始底物'
            : reactionStage === 1
            ? '反应阶段：条件定向断键'
            : '反应阶段：定向主产物'}
        </text>
        <text x={18} y={68} fill={colors.neutral[700]} fontSize={font(FONT.small)}>
          {conditionMode === 0
            ? '试剂：液溴 (Br₂) + FeBr₃'
            : conditionMode === 1
            ? '试剂：Cl₂ + 光照 (hν)'
            : '试剂：酸性 KMnO₄ 溶液'}
        </text>
        <text x={18} y={98} fill={colors.neutral[700]} fontSize={font(FONT.small)}>
          {conditionMode === 0
            ? '定位：邻溴甲苯 + 对溴甲苯'
            : conditionMode === 1
            ? '定位：氯甲苯 / 苄氯 (C₆H₅CH₂Cl)'
            : '定位：苯甲酸 (C₆H₅COOH)'}
        </text>
        <text x={18} y={128} fill={BOND_COLORS.formed} fontSize={font(FONT.small)} fontWeight="bold">
          {conditionMode === 2
            ? '前提：α-C 必须有 H（叔丁基苯不褪色）'
            : '口诀：催化剂进苯环，光照进侧链'}
        </text>
      </g>

      <rect x={100} y={475} width={640} height={80} rx={10} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.1)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
      <text x={124} y={507} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
        高考核心对比：液溴/FeBr₃ (环取代) vs Cl₂/光照 (侧链取代) vs 酸性 KMnO₄ (侧链氧化)
      </text>
      <text x={124} y={534} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
        苯与溴水仅发生萃取不反应；苯酚不需催化剂即可与浓溴水发生邻对位三取代。
      </text>
    </g>
  )
}
