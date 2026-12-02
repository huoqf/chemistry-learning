import { colors, FONT, CHEMISTRY_COLORS, withAlpha } from '@/theme'
import { BOND_COLORS } from '../constants'
import type { ConditionVariantSceneProps } from '../types'

/**
 * 机制 9：含氮官能团转化 (-CN/-NO2) 与高聚物断键反推单体
 */
export function NitrogenPolymerCleavageScene({
  reactionStage,
  font,
  conditionMode = 0,
}: ConditionVariantSceneProps) {
  const isPolymer = conditionMode === 1

  return (
    <g>
      <text x={420} y={48} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(FONT.title)} fontWeight="bold">
        {isPolymer
          ? '高聚物“断键反推单体”规律（加聚见双键 vs 缩聚断酯/肽键）'
          : '含氮官能团转化（—CN 水解/加氢 & —NO₂ 还原）'}
      </text>
      <text x={420} y={76} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(FONT.small)}>
        {isPolymer
          ? '加聚物链节“单双互换、见双键断两头”；缩聚物切断 C—O / C—N 单键并补回 —OH 与 —H'
          : '—CN 酸性水解断 C≡N 变 —COOH；催化加氢变 —CH₂NH₂；—NO₂ 经 Fe/HCl 还原变 —NH₂'}
      </text>

      <rect x={95} y={115} width={650} height={335} rx={14} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />

      {!isPolymer && (
        <g transform="translate(135, 165)">
          {/* 上行：—CN 双路转化 */}
          <rect x={0} y={0} width={175} height={70} rx={10} fill={withAlpha(CHEMISTRY_COLORS.reactionRate, 0.12)} stroke={CHEMISTRY_COLORS.reactionRate} strokeWidth={1.5} />
          <text x={87} y={32} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
            R—C≡N
          </text>
          <text x={87} y={54} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(FONT.small)}>
            腈基（可由 RX+NaCN 引入）
          </text>

          <line
            x1={175}
            y1={20}
            x2={295}
            y2={-12}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={2.5}
            strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
          />
          <text x={235} y={-12} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            H⁺/H₂O, Δ
          </text>

          <line
            x1={175}
            y1={50}
            x2={295}
            y2={82}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[500]}
            strokeWidth={2.5}
            strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
          />
          <text x={235} y={84} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            H₂ / 催化剂
          </text>

          <rect x={300} y={-40} width={270} height={54} rx={10} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
          <text x={435} y={-8} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ R—COOH + NH₄⁺ (碳数不变成酸)' : '断 C≡N 三键 → 羧基'}
          </text>

          <rect x={300} y={50} width={270} height={54} rx={10} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.12)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
          <text x={435} y={82} textAnchor="middle" fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ R—CH₂NH₂ (保留碳链变伯胺)' : '打开 2 个 π 键 → 氨基'}
          </text>

          {/* 下行：—NO₂ 还原 */}
          <rect x={0} y={145} width={175} height={64} rx={10} fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.16)} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.5} />
          <text x={87} y={182} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(FONT.title)} fontWeight="bold">
            Ar—NO₂
          </text>

          <line
            x1={175}
            y1={177}
            x2={295}
            y2={177}
            stroke={reactionStage === 1 ? BOND_COLORS.cleaved : BOND_COLORS.formed}
            strokeWidth={3}
            strokeDasharray={reactionStage === 1 ? '4,4' : undefined}
          />
          <text x={235} y={165} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(FONT.small)} fontWeight="bold">
            Fe / HCl
          </text>

          <rect x={300} y={145} width={270} height={64} rx={10} fill={withAlpha(BOND_COLORS.formed, 0.12)} stroke={BOND_COLORS.formed} strokeWidth={1.5} />
          <text x={435} y={182} textAnchor="middle" fill={BOND_COLORS.formed} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 2 ? '✓ Ar—NH₂ (后续再用碱游离)' : '断 N—O 键加 H 还原成苯胺'}
          </text>
        </g>
      )}

      {isPolymer && (
        <g transform="translate(135, 160)">
          {/* 1. 加聚物反推：聚异戊二烯 */}
          <rect x={0} y={0} width={570} height={105} rx={10} fill={colors.neutral[50]} stroke={colors.neutral[200]} strokeWidth={1.5} />
          <text x={18} y={28} fill={CHEMISTRY_COLORS.reactionRate} fontSize={font(FONT.label)} fontWeight="bold">
            ① 加聚物（聚 1,3-丁二烯）：—[CH₂—CH=CH—CH₂]ₙ—
          </text>
          <text x={18} y={58} fill={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[700]} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 0
              ? '链节主链含 4 个碳与 1 个 C=C 双键'
              : reactionStage === 1
              ? '✂ 见双键断成单键，两侧单键闭合变双键'
              : '✓ 单体：CH₂=CH—CH=CH₂ (1,3-丁二烯)'}
          </text>
          <text x={18} y={84} fill={colors.neutral[500]} fontSize={font(FONT.small)}>
            规律：主链 2 碳 1 单体（单烯）；主链 4 碳含双键 1 单体（共轭二烯）。
          </text>

          {/* 2. 缩聚物反推：PET 涤纶 */}
          <rect x={0} y={130} width={570} height={115} rx={10} fill={colors.neutral[50]} stroke={colors.neutral[200]} strokeWidth={1.5} />
          <text x={18} y={158} fill={CHEMISTRY_COLORS.rateForward} fontSize={font(FONT.label)} fontWeight="bold">
            ② 缩聚物（涤纶 PET）：H—[O—CH₂CH₂—O—CO—C₆H₄—CO]ₙ—OH
          </text>
          <text x={18} y={188} fill={reactionStage === 1 ? BOND_COLORS.cleaved : colors.neutral[700]} fontSize={font(FONT.label)} fontWeight="bold">
            {reactionStage === 0
              ? '链节内部含酯基 —CO—O—（含杂原子氧）'
              : reactionStage === 1
              ? '✂ 切断酯基 C—O 单键：羰基补 —OH，氧原子补 —H'
              : '✓ 单体：HOCH₂CH₂OH (乙二醇) + HOOC—C₆H₄—COOH (对苯二甲酸)'}
          </text>
          <text x={18} y={216} fill={colors.neutral[500]} fontSize={font(FONT.small)}>
            端基提示：缩聚物常带端基 H— 与 —OH，生成 n mol 链节共脱去 (2n−1) mol H₂O。
          </text>
        </g>
      )}

      <rect x={95} y={475} width={650} height={80} rx={10} fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.1)} stroke={CHEMISTRY_COLORS.rateForward} strokeWidth={1.5} />
      <text x={120} y={507} fill={colors.neutral[800]} fontSize={font(FONT.label)} fontWeight="bold">
        {isPolymer
          ? '高聚物判别铁律：“主链全碳为加聚，主链含 O/N (酯键/酰胺键) 为缩聚”'
          : '注意：Fe/HCl 还原硝基在强酸性下先生成苯铵盐 Ar-NH₃⁺Cl⁻，需加碱中和游离出苯胺！'}
      </text>
      <text x={120} y={534} fill={colors.neutral[600]} fontSize={font(FONT.small)}>
        {isPolymer
          ? '聚酰胺 (如锦纶-66) 反推单体同理：切断酰胺键 C—N 单键，羰基补 —OH，氨基补 —H。'
          : '—CN 是有机合成“碳链 +1 兼变羧基/伯胺”的双面万能桥梁基团。'}
      </text>
    </g>
  )
}
