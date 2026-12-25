import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import type { ViewportInfo } from '@/utils/useViewport'
import { CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import type { HydrogenBondCase } from '../types'
import { SceneFooterNote } from './SvgChemHelpers'
import { hexagonPoints, wrapShortSvgText } from './svgChemUtils'

interface HydrogenBondSceneProps {
  activeCase: HydrogenBondCase
  progress: number
  tick: number
  containerRef: React.RefObject<HTMLDivElement | null>
  vp: ViewportInfo
  font: (base: number) => number
}

const CardShell: React.FC<{
  x: number
  y: number
  title: string
  valueLabel: string
  bondType: string
  caption: string
  accent: string
  highlightResult: boolean
  font: (base: number) => number
  children: React.ReactNode
}> = ({ x, y, title, valueLabel, bondType, caption, accent, highlightResult, font, children }) => {
  const capLines = wrapShortSvgText(caption, 34).slice(0, 2)
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={362}
        height={458}
        rx={14}
        fill={colors.neutral.white}
        stroke={accent}
        strokeWidth={highlightResult ? 2.4 : 1.8}
      />
      <rect x={0} y={0} width={362} height={44} rx={14} fill={withAlpha(accent, 0.14)} />
      <text
        x={181}
        y={28}
        textAnchor="middle"
        fill={accent}
        fontSize={font(SVG_TEXT_ROLE.label)}
        fontWeight="bold"
      >
        {title}
      </text>

      {children}

      <rect
        x={22}
        y={330}
        width={318}
        height={42}
        rx={8}
        fill={withAlpha(accent, highlightResult ? 0.2 : 0.1)}
        stroke={highlightResult ? accent : 'none'}
        strokeWidth={highlightResult ? 1.2 : 0}
      />
      <text
        x={181}
        y={356}
        textAnchor="middle"
        fill={accent}
        fontSize={font(SVG_TEXT_ROLE.formula)}
        fontWeight="bold"
      >
        {valueLabel} · {bondType}
      </text>
      {capLines.map((line, i) => (
        <text
          key={i}
          x={181}
          y={400 + i * 22}
          textAnchor="middle"
          fill={colors.neutral[700]}
          fontSize={font(SVG_TEXT_ROLE.caption)}
        >
          {line}
        </text>
      ))}
    </g>
  )
}

export const HydrogenBondScene: React.FC<HydrogenBondSceneProps> = ({
  activeCase,
  progress,
  tick,
  containerRef,
  vp,
  font,
}) => {
  const stage = progress < 0.34 ? 1 : progress < 0.67 ? 2 : 3
  const stage2T = stage === 1 ? 0 : stage === 2 ? Math.min(1, (progress - 0.34) / 0.33) : 1
  const stage3T = stage < 3 ? 0 : Math.min(1, (progress - 0.67) / 0.33)
  const bondOpacity = 0.2 + stage2T * 0.8

  const phase = tick * Math.PI * 2
  const vib = Math.sin(phase) * (2.5 + stage3T * 2.5)
  const vibAlt = Math.cos(phase) * (2.5 + stage3T * 2.5)
  const cFwd = CHEMISTRY_COLORS.rateForward
  const cRev = CHEMISTRY_COLORS.rateReverse
  const cBlue = CHEMISTRY_COLORS.reactionRate
  const cSalt = CHEMISTRY_COLORS.salt

  const renderLeftDiagram = () => {
    switch (activeCase.diagramKind) {
      case 'inter-vs-intra':
        return (
          <g>
            {/* 分子 1：对羟基苯甲醛 p-HOC₆H₄CHO（左 OHC—，右 —OH，杜绝双酚错误） */}
            <g transform={`translate(${90 + vib * 0.35}, 182)`}>
              <polygon points={hexagonPoints(0, 0, 34)} fill={withAlpha(cBlue, 0.08)} stroke={cBlue} strokeWidth={2} />
              <circle cx={0} cy={0} r={17} fill="none" stroke={cBlue} strokeWidth={1.4} strokeDasharray="4,3" />
              <text x={-38} y={5} textAnchor="end" fill={colors.neutral[700]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                OHC—
              </text>
              <text x={38} y={5} textAnchor="start" fill={colors.neutral[700]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                —OH
              </text>
            </g>
            {/* 分子间氢键虚线（连接分子1右 —OH 与分子2左 O=CH） */}
            <line
              x1={164 + vib * 0.35}
              y1={182}
              x2={204 - vib * 0.35}
              y2={182}
              stroke={cFwd}
              strokeWidth={3}
              strokeDasharray="6,4"
              opacity={bondOpacity}
            />
            <text
              x={184}
              y={166}
              textAnchor="middle"
              fill={cFwd}
              fontSize={font(SVG_TEXT_ROLE.caption)}
              fontWeight="bold"
              opacity={0.45 + stage2T * 0.55}
            >
              分子间氢键
            </text>
            {/* 分子 2：对羟基苯甲醛（左 O=CH，右 —OH） */}
            <g transform={`translate(${278 - vib * 0.35}, 182)`}>
              <polygon points={hexagonPoints(0, 0, 34)} fill={withAlpha(cBlue, 0.08)} stroke={cBlue} strokeWidth={2} />
              <circle cx={0} cy={0} r={17} fill="none" stroke={cBlue} strokeWidth={1.4} strokeDasharray="4,3" />
              <text x={-38} y={5} textAnchor="end" fill={colors.neutral[700]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                O=CH
              </text>
              <text x={38} y={5} textAnchor="start" fill={colors.neutral[700]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                —OH
              </text>
            </g>
            <text x={181} y={292} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '分子间氢键锁紧，熔点高 (116 ℃)' : '对位跨分子成链，聚集力强'}
            </text>
          </g>
        )
      case 'h2o-vs-hf':
        return (
          <g transform="translate(181, 185)">
            {[
              { x: 0, y: 0 },
              { x: -84, y: -56 },
              { x: 84, y: -56 },
              { x: -84, y: 56 },
              { x: 84, y: 56 },
            ].map((p, i) => (
              <g key={i}>
                {i > 0 && (
                  <line
                    x1={0}
                    y1={0}
                    x2={p.x + (i % 2 === 0 ? vib * 0.25 : -vib * 0.25)}
                    y2={p.y + vibAlt * 0.2}
                    stroke={cFwd}
                    strokeWidth={2.6}
                    strokeDasharray="5,4"
                    opacity={bondOpacity}
                  />
                )}
              </g>
            ))}
            {[
              { x: 0, y: 0 },
              { x: -84, y: -56 },
              { x: 84, y: -56 },
              { x: -84, y: 56 },
              { x: 84, y: 56 },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x + (i === 0 ? 0 : vib * 0.25)}, ${p.y})`}>
                <circle r={20} fill={colors.neutral.white} stroke={cFwd} strokeWidth={2} />
                <text y={5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                  H₂O
                </text>
              </g>
            ))}
            <text y={110} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '双倍氢键网络束缚，沸点高达 100 ℃' : '1 个 H₂O 参与 4 条、平均 2 条氢键'}
            </text>
          </g>
        )
      case 'ice-vs-water':
        return (
          <g transform="translate(181, 185)">
            {[
              { x: -64, y: -38 },
              { x: 8, y: -48 },
              { x: 68, y: -22 },
              { x: -42, y: 18 },
              { x: 24, y: 8 },
              { x: -6, y: 58 },
              { x: 62, y: 46 },
              { x: -88, y: 38 },
            ].map((p, i) => {
              const shrink = 1 - stage3T * 0.14
              const px = p.x * shrink + Math.sin(phase + i * 1.4) * 4
              const py = p.y * shrink + Math.cos(phase + i * 1.9) * 3.5
              return (
                <g key={i}>
                  {i % 2 === 0 && i < 6 && (
                    <line
                      x1={px}
                      y1={py}
                      x2={p.x * shrink + 24}
                      y2={p.y * shrink + 6}
                      stroke={withAlpha(cFwd, 0.55)}
                      strokeWidth={1.8}
                      strokeDasharray="3,3"
                      opacity={bondOpacity * 0.7}
                    />
                  )}
                  <circle cx={px} cy={py} r={16} fill={withAlpha(cBlue, 0.2)} stroke={cBlue} strokeWidth={1.8} />
                  <text x={px} y={py + 4} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                    H₂O
                  </text>
                </g>
              )
            })}
            <text y={110} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '分子收缩填入空隙，密度升至 1.00 g/cm³' : '部分氢键断裂，分子堆积更紧密'}
            </text>
          </g>
        )
      case 'ethanol-vs-ethane': {
        const slideX = (1 - stage2T) * 26
        return (
          <g transform="translate(181, 185)">
            <circle cx={-66} cy={0} r={24} fill={withAlpha(cBlue, 0.16)} stroke={cBlue} strokeWidth={2} />
            <text x={-66} y={5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H₂O
            </text>
            <line x1={-40} y1={0} x2={-4 + slideX} y2={0} stroke={cFwd} strokeWidth={2.8} strokeDasharray="5,4" opacity={bondOpacity} />
            <rect x={-2 + slideX} y={-22} width={104} height={44} rx={22} fill={withAlpha(cFwd, 0.18)} stroke={cFwd} strokeWidth={2} />
            <text x={50 + slideX} y={5} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              HO—C₂H₅
            </text>
            <line x1={-66} y1={-26} x2={-66} y2={-62} stroke={cBlue} strokeWidth={2} strokeDasharray="4,4" opacity={bondOpacity} />
            <circle cx={-66 + vib * 0.35} cy={-82} r={19} fill={colors.neutral.white} stroke={cBlue} strokeWidth={1.8} />
            <text x={-66 + vib * 0.35} y={-77} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H₂O
            </text>
            <line x1={38 + slideX} y1={24} x2={38} y2={62} stroke={cFwd} strokeWidth={2.4} strokeDasharray="5,4" opacity={bondOpacity} />
            <circle cx={38 - vib * 0.35} cy={82} r={19} fill={colors.neutral.white} stroke={cBlue} strokeWidth={1.8} />
            <text x={38 - vib * 0.35} y={87} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H₂O
            </text>
            <text y={118} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '氢键稳定互溶，与水任意比混溶' : '极性 -OH 嵌入水分子氢键网络'}
            </text>
          </g>
        )
      }
      case 'bp-vs-stability':
        return (
          <g transform="translate(181, 185)">
            <circle cx={-38 + vib * 0.35} cy={-26} r={22} fill={withAlpha(cFwd, 0.2)} stroke={cFwd} strokeWidth={2} />
            <text x={-38 + vib * 0.35} y={-21} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
              H
            </text>
            <line x1={-16 + vib * 0.35} y1={-26} x2={16 - vib * 0.35} y2={-26} stroke={cFwd} strokeWidth={5} />
            <circle cx={38 - vib * 0.35} cy={-26} r={22} fill={withAlpha(cFwd, 0.2)} stroke={cFwd} strokeWidth={2} />
            <text x={38 - vib * 0.35} y={-21} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
              F
            </text>
            <text y={26} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.formula)} fontWeight="bold">
              H—F 键能 565 kJ/mol（更难断）
            </text>
            <text y={62} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              热稳定性：HF &gt; H₂O（看分子内共价键）
            </text>
            <text y={92} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              常压沸点：H₂O &gt; HF（看分子间氢键）
            </text>
          </g>
        )
      case 'supramolecule-crown': {
        const kY = (1 - stage2T) * -96 + vib * 0.25
        return (
          <g transform="translate(181, 185)">
            <circle cx={0} cy={0} r={68} fill={withAlpha(cBlue, 0.08)} stroke={cBlue} strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (Math.PI / 3) * i
              const ox = Math.cos(a) * 68
              const oy = Math.sin(a) * 68
              return (
                <g key={i}>
                  <line
                    x1={ox}
                    y1={oy}
                    x2={Math.cos(a) * 28}
                    y2={Math.sin(a) * 28}
                    stroke={cFwd}
                    strokeWidth={1.8}
                    strokeDasharray="3,3"
                    opacity={bondOpacity}
                  />
                  <circle cx={ox} cy={oy} r={12} fill={colors.neutral.white} stroke={cRev} strokeWidth={2} />
                  <text x={ox} y={oy + 4} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                    O
                  </text>
                </g>
              )
            })}
            <circle cx={0} cy={kY} r={26} fill={withAlpha(cFwd, 0.25)} stroke={cFwd} strokeWidth={2.5} />
            <text x={0} y={5 + kY} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
              K⁺
            </text>
            <text y={108} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 1 ? 'K⁺ 靠近 18-冠-6 识别空腔' : 'K⁺ (276 pm) 恰好契合 6 氧空腔'}
            </text>
          </g>
        )
      }
    }
  }

  const renderRightDiagram = () => {
    switch (activeCase.diagramKind) {
      case 'inter-vs-intra':
        return (
          <g transform={`translate(${181 + stage3T * 8}, 188)`}>
            <polygon points={hexagonPoints(-28, 0, 44)} fill={withAlpha(cRev, 0.08)} stroke={cRev} strokeWidth={2} />
            <circle cx={-28} cy={0} r={22} fill="none" stroke={cRev} strokeWidth={1.4} strokeDasharray="4,3" />
            <text x={-2} y={-50} fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              O—H
            </text>
            <text x={28} y={-4} fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              O=CH
            </text>
            <path
              d={`M 26 ${-46 + vib * 0.35} Q 58 -40 44 -16`}
              fill="none"
              stroke={cRev}
              strokeWidth={3}
              strokeDasharray="5,4"
              opacity={bondOpacity}
            />
            <text x={78} y={-32} fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              分子内
            </text>
            <text x={78} y={-14} fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              六元环
            </text>
            <text y={96} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '分子间作用弱，熔点骤降 (-7 ℃)' : '自身闭合，削弱分子间聚集力'}
            </text>
          </g>
        )
      case 'h2o-vs-hf':
        return (
          <g transform="translate(181, 185)">
            {[
              { x: -110, y: -24 },
              { x: -36, y: 24 },
              { x: 38, y: -24 },
              { x: 112, y: 24 },
            ].map((p, i, arr) => (
              <g key={i}>
                {i < arr.length - 1 && (
                  <line
                    x1={p.x + 14}
                    y1={p.y + (i % 2 === 0 ? 10 : -10)}
                    x2={arr[i + 1].x - 14}
                    y2={arr[i + 1].y + (i % 2 === 0 ? -10 : 10)}
                    stroke={cRev}
                    strokeWidth={2.8}
                    strokeDasharray="5,4"
                    opacity={bondOpacity}
                  />
                )}
              </g>
            ))}
            {[
              { x: -110, y: -24 },
              { x: -36, y: 24 },
              { x: 38, y: -24 },
              { x: 112, y: 24 },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x}, ${p.y + (i % 2 === 0 ? vib * 0.65 : -vib * 0.65)})`}>
                <rect x={-24} y={-16} width={48} height={32} rx={16} fill={colors.neutral.white} stroke={cRev} strokeWidth={2} />
                <text y={5} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                  H—F
                </text>
              </g>
            ))}
            <text y={92} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '平均仅 1 条氢键，沸点 19.5 ℃' : '一维锯齿状分子间链状氢键'}
            </text>
            <text y={114} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              (HF 不能形成分子内氢键)
            </text>
          </g>
        )
      case 'ice-vs-water':
        return (
          <g transform="translate(181, 185)">
            <polygon
              points={hexagonPoints(0, -4, 68 + stage3T * 4)}
              fill={withAlpha(cBlue, 0.05 + stage3T * 0.06)}
              stroke={cRev}
              strokeWidth={2.6}
              strokeDasharray="6,5"
              opacity={bondOpacity}
            />
            <text x={0} y={-2} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              定向空隙大
            </text>
            <text x={0} y={16} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              密度变小
            </text>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (Math.PI / 3) * i - Math.PI / 2
              const rad = 68 + stage3T * 4
              const px = Math.cos(a) * rad
              const py = -4 + Math.sin(a) * rad
              return (
                <g key={i}>
                  <circle cx={px} cy={py} r={17} fill={colors.neutral.white} stroke={cRev} strokeWidth={2} />
                  <text x={px} y={py + 4} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                    H₂O
                  </text>
                </g>
              )
            })}
            <text y={108} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {stage === 3 ? '四面体空旷网络，密度降至 0.92 g/cm³' : '分子间氢键更多，定向网格排列'}
            </text>
          </g>
        )
      case 'ethanol-vs-ethane':
        return (
          <g transform="translate(181, 185)">
            <line x1={-6} y1={-90} x2={-6} y2={76} stroke={colors.neutral[400]} strokeWidth={2} strokeDasharray="6,4" />
            <text x={-6} y={-98} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              相界面（不相溶）
            </text>
            <circle cx={-82} cy={-30} r={19} fill={withAlpha(cBlue, 0.16)} stroke={cBlue} strokeWidth={1.8} />
            <text x={-82} y={-25} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H₂O
            </text>
            <line x1={-82} y1={-10} x2={-82} y2={24} stroke={cBlue} strokeWidth={2} strokeDasharray="4,4" opacity={bondOpacity} />
            <circle cx={-82} cy={44} r={19} fill={withAlpha(cBlue, 0.16)} stroke={cBlue} strokeWidth={1.8} />
            <text x={-82} y={49} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H₂O
            </text>
            <rect x={24 + stage3T * 14 + vib * 0.4} y={-20} width={110} height={42} rx={21} fill={withAlpha(cRev, 0.12)} stroke={cRev} strokeWidth={2} />
            <text x={79 + stage3T * 14 + vib * 0.4} y={5} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              CH₃—CH₃
            </text>
            <text x={79} y={54} textAnchor="middle" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              非极性 · 无氢键
            </text>
            <text y={110} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              无法与水形成氢键而被排斥
            </text>
          </g>
        )
      case 'bp-vs-stability': {
        const stretch = stage2T * 6 + stage3T * 12
        return (
          <g transform="translate(181, 185)">
            <circle cx={-54 - stretch} cy={-26} r={18} fill={withAlpha(cRev, 0.18)} stroke={cRev} strokeWidth={2} />
            <text x={-54 - stretch} y={-21} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H
            </text>
            <line x1={-34 - stretch} y1={-26} x2={-18} y2={-26} stroke={cRev} strokeWidth={3} strokeDasharray="4,3" />
            <circle cx={0} cy={-26} r={22} fill={withAlpha(cRev, 0.22)} stroke={cRev} strokeWidth={2} />
            <text x={0} y={-21} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
              O
            </text>
            <line x1={18} y1={-26} x2={34 + stretch} y2={-26} stroke={cRev} strokeWidth={3} strokeDasharray="4,3" />
            <circle cx={54 + stretch} cy={-26} r={18} fill={withAlpha(cRev, 0.18)} stroke={cRev} strokeWidth={2} />
            <text x={54 + stretch} y={-21} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              H
            </text>
            <text y={26} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.formula)} fontWeight="bold">
              O—H 键能 463 kJ/mol（相对更易断）
            </text>
            <text y={68} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              切勿用“氢键”解释热稳定性差异
            </text>
          </g>
        )
      }
      case 'supramolecule-crown':
        return (
          <g transform="translate(181, 185)">
            <circle cx={0} cy={0} r={68} fill={withAlpha(cSalt, 0.06)} stroke={cSalt} strokeWidth={2.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (Math.PI / 3) * i
              const ox = Math.cos(a) * 68
              const oy = Math.sin(a) * 68
              return (
                <circle key={i} cx={ox} cy={oy} r={11} fill={colors.neutral.white} stroke={cRev} strokeWidth={1.8} />
              )
            })}
            <circle cx={vib * 1.6} cy={-vibAlt * 1.2} r={13} fill={withAlpha(cRev, 0.2)} stroke={cRev} strokeWidth={2} />
            <text x={vib * 1.6} y={4 - vibAlt * 1.2} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              Li⁺
            </text>
            <circle cx={110 + stage3T * 12} cy={-26} r={24} fill={withAlpha(colors.neutral[400], 0.25)} stroke={colors.neutral[600]} strokeWidth={2} />
            <text x={110 + stage3T * 12} y={-21} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              Cs⁺
            </text>
            <text y={108} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              Li⁺ 过小难配位，Cs⁺ 过大进不去
            </text>
          </g>
        )
    }
  }

  const footerText =
    stage === 1
      ? `阶段 1/3 · 微观结构识别：观察两侧分子的功能基团、极性或空腔尺寸差异。`
      : stage === 2
      ? `阶段 2/3 · 作用力形成：比较虚线所示分子间/内氢键、共价键或静电识别强度。`
      : `${activeCase.isIndicative ? '【教学示意模型】' : ''}${activeCase.mechanismSummary}`

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      <text
        x={420}
        y={38}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(SVG_TEXT_ROLE.title)}
        fontWeight="bold"
      >
        {activeCase.title}
      </text>

      <CardShell
        x={40}
        y={74}
        title={activeCase.pairA.name}
        valueLabel={activeCase.pairA.valueLabel}
        bondType={activeCase.pairA.bondType}
        caption={activeCase.pairA.diagramCaption}
        accent={cFwd}
        highlightResult={stage === 3}
        font={font}
      >
        {renderLeftDiagram()}
      </CardShell>

      <circle cx={420} cy={292} r={20} fill={colors.neutral[800]} />
      <text
        x={420}
        y={298}
        textAnchor="middle"
        fill={colors.neutral.white}
        fontSize={font(SVG_TEXT_ROLE.caption)}
        fontWeight="bold"
      >
        VS
      </text>

      <CardShell
        x={438}
        y={74}
        title={activeCase.pairB.name}
        valueLabel={activeCase.pairB.valueLabel}
        bondType={activeCase.pairB.bondType}
        caption={activeCase.pairB.diagramCaption}
        accent={cRev}
        highlightResult={stage === 3}
        font={font}
      >
        {renderRightDiagram()}
      </CardShell>

      <SceneFooterNote
        text={footerText}
        accentColor={stage === 1 ? cBlue : stage === 2 ? cFwd : cRev}
        font={font}
      />
    </AnimationSvgCanvas>
  )
}
