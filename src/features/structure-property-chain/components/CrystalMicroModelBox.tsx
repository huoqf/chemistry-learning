import React from 'react'
import { CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import type { CrystalSubstancePoint } from '../types'
import { PhaseStateBadge } from './SvgChemHelpers'
import { hexagonPoints } from './svgChemUtils'

interface CrystalMicroModelBoxProps {
  x: number
  y: number
  groupId: string
  side: 'high' | 'low'
  item: CrystalSubstancePoint
  scanTempC: number
  tick: number
  accent: string
  font: (base: number) => number
}

/**
 * CrystalMicroModelBox — 针对不同晶体类型渲染化学准确的微观结构升温动画窗
 *
 * - covalent-crystals: 小半径 C—C 短粗网 (154 pm) vs 大半径 Si—Si 长细网 (235 pm)
 * - ionic-crystals: ±2 价高电荷小半径交替点阵 vs ±1 价大半径松散点阵
 * - metallic-crystals: 阳离子点阵 + 自由电子气模型（严禁画球棍连线）
 * - cross-crystal-special: 石墨层状六元环 (142 pm) vs 离子液体大体积离子室温液态
 * - pentane-isomers: 直链锯齿紧密贴合 vs 球形支链点接触（液态→汽化）
 */
export const CrystalMicroModelBox: React.FC<CrystalMicroModelBoxProps> = ({
  x,
  y,
  groupId,
  side,
  item,
  scanTempC,
  tick,
  accent,
  font,
}) => {
  const melted = scanTempC >= item.meltingPointC
  const phase = tick * Math.PI * 2
  const isHigh = side === 'high'
  const strokeCol = melted ? CHEMISTRY_COLORS.rateReverse : accent
  const cBlue = CHEMISTRY_COLORS.reactionRate
  const cElec = CHEMISTRY_COLORS.electron
  const cSalt = CHEMISTRY_COLORS.salt

  const renderContent = (): { caption: string; node: React.ReactNode } => {
    // 1. 共价晶体：键长与原子半径对比
    if (groupId === 'covalent-crystals') {
      const r = isHigh ? 10 : 14.5
      const gapX = isHigh ? 56 : 74
      const startX = isHigh ? 100 : 73
      const bondLenText = isHigh ? 'C—C 154 pm（短粗强键）' : 'Si—Si 235 pm（长细弱键）'
      const atomLabel = isHigh ? 'C' : 'Si'
      const coords = [0, 1, 2, 3].flatMap((gx) =>
        [0, 1].map((gy) => ({
          gx,
          gy,
          bx: startX + gx * gapX,
          by: 56 + gy * 40,
        })),
      )
      return {
        caption: melted
          ? `${atomLabel}—${atomLabel} 共价键断裂，网状结构破坏`
          : isHigh
          ? `r(C) 小 → ${bondLenText}`
          : `r(Si) 大 → ${bondLenText}`,
        node: (
          <g>
            {coords.map((c, idx) => {
              const amp = melted ? 12 : isHigh ? 2 : 4.2
              const px = c.bx + Math.sin(phase + idx * 1.6) * amp
              const py = c.by + Math.cos(phase * 1.2 + idx * 1.9) * amp * 0.7
              const nextRight = coords.find((n) => n.gx === c.gx + 1 && n.gy === c.gy)
              const nextDown = coords.find((n) => n.gx === c.gx && n.gy === c.gy + 1)
              return (
                <g key={idx}>
                  {!melted && nextRight && (
                    <line
                      x1={px}
                      y1={py}
                      x2={nextRight.bx}
                      y2={nextRight.by}
                      stroke={withAlpha(accent, 0.75)}
                      strokeWidth={isHigh ? 4.2 : 2.2}
                    />
                  )}
                  {!melted && nextDown && (
                    <line
                      x1={px}
                      y1={py}
                      x2={nextDown.bx}
                      y2={nextDown.by}
                      stroke={withAlpha(accent, 0.75)}
                      strokeWidth={isHigh ? 4.2 : 2.2}
                    />
                  )}
                  <circle cx={px} cy={py} r={r} fill={withAlpha(strokeCol, 0.22)} stroke={strokeCol} strokeWidth={1.8} />
                  <text x={px} y={py + 4} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                    {atomLabel}
                  </text>
                </g>
              )
            })}
          </g>
        ),
      }
    }

    // 2. 离子晶体：高电荷小半径 vs 低电荷大半径交替点阵
    if (groupId === 'ionic-crystals') {
      const catLabel = isHigh ? 'Mg²⁺' : 'Cs⁺'
      const anLabel = isHigh ? 'O²⁻' : 'Cl⁻'
      const rCat = isHigh ? 13 : 16
      const rAn = isHigh ? 14 : 15
      const gapX = isHigh ? 58 : 74
      const startX = isHigh ? 97 : 73
      return {
        caption: melted
          ? '离子键被热能克服，阴阳离子自由移动'
          : isHigh
          ? '±2 价高电荷 · 半径小 → 强离子键'
          : '±1 价低电荷 · 半径大 → 较弱离子键',
        node: (
          <g>
            {[0, 1].map((gy) =>
              [0, 1, 2, 3].map((gx) => {
                const idx = gy * 4 + gx
                const isCat = (gx + gy) % 2 === 0
                const amp = melted ? 11 : isHigh ? 2 : 3.8
                const px = startX + gx * gapX + Math.sin(phase + idx * 1.5) * amp
                const py = 56 + gy * 42 + Math.cos(phase + idx * 2.1) * amp * 0.65
                const col = isCat ? cBlue : CHEMISTRY_COLORS.rateReverse
                return (
                  <g key={idx}>
                    {!melted && gx < 3 && (
                      <line
                        x1={px}
                        y1={py}
                        x2={startX + (gx + 1) * gapX}
                        y2={56 + gy * 42}
                        stroke={withAlpha(isHigh ? cBlue : colors.neutral[400], 0.55)}
                        strokeWidth={isHigh ? 2.4 : 1.5}
                        strokeDasharray="4,3"
                      />
                    )}
                    <circle
                      cx={px}
                      cy={py}
                      r={isCat ? rCat : rAn}
                      fill={withAlpha(col, 0.2)}
                      stroke={col}
                      strokeWidth={1.8}
                    />
                    <text x={px} y={py + 4} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                      {isCat ? catLabel : anLabel}
                    </text>
                  </g>
                )
              }),
            )}
          </g>
        ),
      }
    }

    // 3. 金属晶体：电子气模型（严禁画球棍连线）
    if (groupId === 'metallic-crystals') {
      const catLabel = isHigh ? 'Al³⁺' : 'K⁺'
      const r = isHigh ? 13 : 16
      const electrons = isHigh ? 12 : 4
      const gapX = isHigh ? 68 : 78
      const startX = isHigh ? 82 : 68
      return {
        caption: melted
          ? '阳离子滑移重排，金属熔化但仍导电'
          : isHigh
          ? '半径小 + 3 个自由价电子 → 强金属键'
          : '半径大 + 1 个自由价电子 → 较弱金属键',
        node: (
          <g>
            {/* 背景穿梭自由电子气 */}
            {Array.from({ length: electrons }).map((_, i) => {
              const ex = 44 + ((i * 53 + tick * 220 * (isHigh ? 1.2 : 0.8)) % 280)
              const ey = 46 + ((i * 29) % 62) + Math.sin(phase + i) * 5
              return (
                <circle key={`e-${i}`} cx={ex} cy={ey} r={4} fill={cElec} opacity={0.85} />
              )
            })}
            {[0, 1].map((gy) =>
              [0, 1, 2, 3].map((gx) => {
                const idx = gy * 4 + gx
                const amp = melted ? 10 : isHigh ? 2 : 3.5
                const px = startX + gx * gapX + Math.sin(phase + idx * 1.3) * amp
                const py = 58 + gy * 38 + Math.cos(phase + idx * 1.8) * amp * 0.65
                return (
                  <g key={`m-${idx}`}>
                    <circle cx={px} cy={py} r={r} fill={withAlpha(strokeCol, 0.22)} stroke={strokeCol} strokeWidth={1.8} />
                    <text x={px} y={py + 4} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                      {catLabel}
                    </text>
                  </g>
                )
              }),
            )}
          </g>
        ),
      }
    }

    // 4. 跨晶体特例：石墨层状六元环 vs 离子液体大体积离子
    if (groupId === 'cross-crystal-special') {
      if (isHigh) {
        return {
          caption: melted ? '层内共价键被破坏（极高温 >3650 ℃）' : '层内强共价键(142 pm)+大π键，层间弱范德华力',
          node: (
            <g transform="translate(0, 6)">
              {/* 上层碳六元环 */}
              {[96, 152, 208, 264].map((cx, i) => (
                <polygon
                  key={`t-${i}`}
                  points={hexagonPoints(cx + Math.sin(phase) * (melted ? 8 : 1.5), 54, 18)}
                  fill={withAlpha(accent, 0.14)}
                  stroke={strokeCol}
                  strokeWidth={2.2}
                />
              ))}
              {/* 层间弱范德华力虚线 */}
              {[96, 152, 208, 264].map((cx, i) => (
                <line key={`v-${i}`} x1={cx} y1={72} x2={cx} y2={84} stroke={colors.neutral[400]} strokeWidth={1.5} strokeDasharray="3,3" />
              ))}
              {/* 下层碳六元环 */}
              {[124, 180, 236].map((cx, i) => (
                <polygon
                  key={`b-${i}`}
                  points={hexagonPoints(cx - Math.sin(phase) * (melted ? 8 : 1.5), 94, 18)}
                  fill={withAlpha(accent, 0.14)}
                  stroke={strokeCol}
                  strokeWidth={2.2}
                />
              ))}
            </g>
          ),
        }
      }
      return {
        caption: '阴阳离子体积庞大、堆积松散 → 室温呈液态',
        node: (
          <g>
            {[
              { x: 96, y: 60, t: 'EMIm⁺', isCat: true },
              { x: 244, y: 58, t: 'EMIm⁺', isCat: true },
              { x: 170, y: 92, t: 'BF₄⁻', isCat: false },
              { x: 306, y: 90, t: 'BF₄⁻', isCat: false },
            ].map((ion, i) => {
              const px = ion.x + Math.sin(phase + i * 1.9) * (melted ? 11 : 4)
              const py = ion.y + Math.cos(phase + i * 1.4) * (melted ? 7 : 3)
              const col = ion.isCat ? cBlue : CHEMISTRY_COLORS.rateReverse
              return (
                <g key={i} transform={`translate(${px}, ${py})`}>
                  <ellipse rx={ion.isCat ? 36 : 26} ry={16} fill={withAlpha(col, 0.18)} stroke={col} strokeWidth={1.8} />
                  <text y={4} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                    {ion.t}
                  </text>
                </g>
              )
            })}
          </g>
        ),
      }
    }

    // 5. 支链与沸点：正戊烷直链紧密贴合 vs 新戊烷球形点接触
    if (groupId === 'pentane-isomers') {
      if (isHigh) {
        return {
          caption: melted ? '范德华力被克服，正戊烷分子汽化逸出' : '直链伸展接触面积大 → 范德华力较强',
          node: (
            <g>
              {[50, 76, 100].map((ry, i) => {
                const dx = Math.sin(phase + i * 1.4) * (melted ? 22 : 6)
                const dy = melted ? (i - 1) * 8 + Math.cos(phase + i) * 7 : 0
                return (
                  <g key={i} transform={`translate(${dx}, ${dy})`}>
                    <path
                      d={`M 92 ${ry} L 136 ${ry - 8} L 180 ${ry} L 224 ${ry - 8} L 268 ${ry}`}
                      fill="none"
                      stroke={strokeCol}
                      strokeWidth={4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {!melted && i < 2 && (
                      <>
                        <line x1={136} y1={ry - 2} x2={136} y2={ry + 18} stroke={cSalt} strokeWidth={1.5} strokeDasharray="3,3" />
                        <line x1={180} y1={ry + 4} x2={180} y2={ry + 22} stroke={cSalt} strokeWidth={1.5} strokeDasharray="3,3" />
                        <line x1={224} y1={ry - 2} x2={224} y2={ry + 18} stroke={cSalt} strokeWidth={1.5} strokeDasharray="3,3" />
                      </>
                    )}
                  </g>
                )
              })}
            </g>
          ),
        }
      }
      return {
        caption: melted ? '范德华力最弱，新戊烷率先汽化飞散' : '支链多近似球形、接触面积小 → 范德华力弱',
        node: (
          <g>
            {[
              { x: 96, y: 74 },
              { x: 184, y: 66 },
              { x: 272, y: 78 },
            ].map((p, i) => {
              const px = p.x + Math.sin(phase + i * 2) * (melted ? 20 : 5)
              const py = p.y + Math.cos(phase + i * 1.5) * (melted ? 16 : 4)
              return (
                <g key={i} transform={`translate(${px}, ${py})`}>
                  <circle r={24} fill={withAlpha(strokeCol, 0.12)} stroke={strokeCol} strokeWidth={1.8} strokeDasharray="4,3" />
                  <path d="M -12 0 L 12 0 M 0 -12 L 0 12" stroke={strokeCol} strokeWidth={3} strokeLinecap="round" />
                  {!melted && i < 2 && (
                    <line x1={26} y1={0} x2={58} y2={0} stroke={cSalt} strokeWidth={1.5} strokeDasharray="2,4" />
                  )}
                </g>
              )
            })}
          </g>
        ),
      }
    }

    return { caption: item.reason, node: null }
  }

  const { caption, node } = renderContent()

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={368}
        height={134}
        rx={12}
        fill={colors.neutral.white}
        stroke={strokeCol}
        strokeWidth={1.8}
      />
      <text
        x={16}
        y={24}
        fill={colors.neutral[800]}
        fontSize={font(SVG_TEXT_ROLE.label)}
        fontWeight="bold"
      >
        {item.name} ({item.displayValue})
      </text>
      <PhaseStateBadge x={286} y={20} melted={melted} phaseLabel={item.phaseLabel} font={font} />

      {node}

      <text
        x={184}
        y={122}
        textAnchor="middle"
        fill={colors.neutral[600]}
        fontSize={font(SVG_TEXT_ROLE.caption)}
      >
        {caption}
      </text>
    </g>
  )
}
