import React from 'react'
import {
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  CHART_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import { stageProgress, easeOutCubic } from '../hooks/avogadroStages'
import type { AvogadroResult } from '../types'

/**
 * SVG 内规范渲染带有单位修饰的数字与 N_A（避免裸写 "NA" 或 "1.00 NA"）
 */
export const SvgUnitText: React.FC<{ unit: string }> = ({ unit }) => {
  if (!unit || !unit.includes('N_{\\text{A}}')) {
    return <tspan> {unit}</tspan>
  }
  return (
    <>
      <tspan> </tspan>
      <tspan fontStyle="italic">N</tspan>
      <tspan dy="2.5" fontSize="0.72em">A</tspan>
      <tspan dy="-2.5" />
    </>
  )
}

function formatStatNumber(val: number): string {
  if (val >= 100) return `${val.toFixed(0)}+`
  if (val > 0 && val < 0.001) return val.toExponential(1)
  return val.toFixed(2)
}

interface AvogadroDiagnosisCardProps {
  chemistry: AvogadroResult
  animTime: number
  stageIndex: number
  font: FontScaler
}

/**
 * 底层基座：紧凑高信息密度定量对比底座（384 × 138，为上方过程舞台释放 87px 垂直空间）
 */
export const AvogadroDiagnosisCard: React.FC<AvogadroDiagnosisCardProps> = ({
  chemistry,
  animTime,
  stageIndex,
  font,
}) => {
  const primary =
    chemistry.particleStats.find((s) => s.isTrap && !s.isIndeterminate) ??
    chemistry.particleStats[0]
  const secondary = chemistry.particleStats.find((s) => s !== primary)

  if (!primary) return null

  const reveal = easeOutCubic(stageProgress(animTime, 2.5, 6.5))
  const barScale = 0.25 + 0.75 * reveal
  const maxVal = Math.max(primary.actualMoles, primary.theoreticalMoles, 1)
  const actRatio = primary.isIndeterminate ? 0 : Math.min(1, primary.actualMoles / maxVal)
  const theoRatio = Math.min(1, primary.theoreticalMoles / maxVal)
  const barWidth = 176
  const isNaUnit = primary.unit.includes('N_{\\text{A}}')

  const isLocked = stageIndex >= 2
  const diffHint = primary.isIndeterminate
    ? '缺条件不定'
    : !primary.isTrap
    ? '真实 = 基准'
    : primary.actualMoles < primary.theoreticalMoles
    ? primary.actualMoles === 0
      ? '实际 = 0'
      : '实际 < 错解'
    : '实际 > 错解'

  return (
    <g transform="translate(18, 496)">
      <rect
        x="0"
        y="0"
        width="384"
        height="138"
        rx="12"
        fill={withAlpha(CANVAS_COLORS.objectFillNeutral, 0.96)}
        stroke={isLocked && primary.isTrap ? withAlpha(CANVAS_COLORS.dangerBorder, 0.9) : withAlpha(CANVAS_COLORS.axis, 0.9)}
        strokeWidth={isLocked ? 1.4 : 1}
      />

      {/* 顶部细标题栏（左对齐标题 + 右对齐单列状态，避免任何重叠） */}
      <text x="14" y="21" fill={CANVAS_COLORS.strokeDark} fontSize={font(FONT.label)} fontWeight="bold">
        {primary.label}
      </text>
      <text
        x="370"
        y="21"
        fill={isLocked ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.textMuted}
        fontSize={font(FONT.small)}
        textAnchor="end"
        fontWeight="bold"
      >
        {isLocked ? `${diffHint}` : '过程推演中'}
      </text>
      <line x1="14" y1="30" x2="370" y2="30" stroke={CANVAS_COLORS.grid} strokeWidth={1} />

      {/* 第一行：真实值 / 示意值 / 无法定值 */}
      <g transform="translate(14, 42)">
        <text x="0" y="12" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} fontWeight="bold">
          {primary.isIndeterminate ? '实际值:' : primary.isIndicative ? '示意值:' : '真实值:'}
        </text>
        {primary.isIndeterminate ? (
          <g transform="translate(50, 0)">
            <rect
              x="0"
              y="0"
              width="148"
              height="16"
              rx="4"
              fill={CANVAS_COLORS.dangerBgFill}
              stroke={CANVAS_COLORS.dangerBorder}
              strokeWidth={0.8}
            />
            <text x="74" y="12" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              缺少关键条件 · 无法定值
            </text>
          </g>
        ) : (
          <>
            <rect x="50" y="2" width={barWidth} height="13" rx="3" fill={CANVAS_COLORS.objectFill} />
            {actRatio > 0 && (
              <rect
                x="50"
                y="2"
                width={Math.max(10, barWidth * actRatio * barScale)}
                height="13"
                rx="3"
                fill={CHART_COLORS.primary}
              />
            )}
            <text
              x={56 + (actRatio > 0 ? Math.max(10, barWidth * actRatio * barScale) : 0)}
              y="12"
              fill={CHEMISTRY_COLORS.concentration}
              fontSize={font(FONT.small)}
              fontWeight="bold"
            >
              {primary.isIndicative ? '≈' : ''}
              {formatStatNumber(primary.actualMoles)}
              <SvgUnitText unit={primary.unit} />
            </text>
          </>
        )}
      </g>

      {/* 第二行：误判值 / 基准值 */}
      <g transform="translate(14, 66)">
        <text
          x="0"
          y="12"
          fill={primary.isTrap ? CANVAS_COLORS.dangerDark : CANVAS_COLORS.textMuted}
          fontSize={font(FONT.small)}
          fontWeight="bold"
        >
          {primary.isTrap ? '误判值:' : '基准值:'}
        </text>
        <rect x="50" y="2" width={barWidth} height="13" rx="3" fill={CANVAS_COLORS.gridSubtle} />
        <rect
          x="50"
          y="2"
          width={Math.max(10, barWidth * theoRatio * barScale)}
          height="13"
          rx="3"
          fill={primary.isTrap ? CANVAS_COLORS.alertRed : CANVAS_COLORS.trackHistory}
          stroke={primary.isTrap ? CANVAS_COLORS.dangerText : 'none'}
          strokeDasharray={primary.isTrap ? '2 2' : 'none'}
        />
        <text
          x={56 + Math.max(10, barWidth * theoRatio * barScale)}
          y="12"
          fill={primary.isTrap ? CANVAS_COLORS.dangerDark : CANVAS_COLORS.textMuted}
          fontSize={font(FONT.small)}
          fontWeight="bold"
        >
          {formatStatNumber(primary.theoreticalMoles)}
          {isNaUnit ? <SvgUnitText unit={primary.unit} /> : ` ${primary.unit}`}
        </text>
      </g>

      {/* 底部副项单行定量参考 */}
      <line x1="14" y1="96" x2="370" y2="96" stroke={CANVAS_COLORS.gridSubtle} strokeWidth={1} />
      {secondary ? (
        <g transform="translate(14, 118)">
          <text x="0" y="0" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} fontWeight="bold">
            关联量 · {secondary.label}:
          </text>
          <text x="356" y="0" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="end" fontWeight="bold">
            {secondary.isIndeterminate
              ? '无法定值'
              : `${secondary.isIndicative ? '≈' : ''}${formatStatNumber(secondary.actualMoles)}`}
            {!secondary.isIndeterminate && (
              secondary.unit.includes('N_{\\text{A}}')
                ? <SvgUnitText unit={secondary.unit} />
                : ` ${secondary.unit}`
            )}
          </text>
        </g>
      ) : (
        <text x="14" y="118" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)}>
          定量关系：{primary.isTrap ? '严防套错公式或遗漏限度条件' : '满足直接换算条件'}
        </text>
      )}
    </g>
  )
}
