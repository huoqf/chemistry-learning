import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { VectorArrow } from '@/components/Chemistry'
import { useSceneScale } from '@/hooks'
import type { ViewportInfo } from '@/utils/useViewport'
import { CANVAS_PRESETS, CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import type { AcidityLadderGroup, DelocalizedPiPreset } from '../types'
import { PiNotationSvg } from './SvgChemHelpers'
import { hexagonPoints, wrapShortSvgText } from './svgChemUtils'

interface PiAciditySceneProps {
  activePi: DelocalizedPiPreset
  activeAcidityGroup: AcidityLadderGroup
  progress: number
  tick: number
  containerRef: React.RefObject<HTMLDivElement | null>
  vp: ViewportInfo
  font: (base: number) => number
}

const PiOrbitalSketch: React.FC<{
  preset: DelocalizedPiPreset
  cloudOpacity: number
  tick: number
  font: (base: number) => number
}> = ({ preset, cloudOpacity, tick, font }) => {
  const cBlue = CHEMISTRY_COLORS.reactionRate
  const cFwd = CHEMISTRY_COLORS.rateForward
  const cRev = CHEMISTRY_COLORS.rateReverse
  const pulse = Math.sin(tick * Math.PI * 2) * 3
  const dashOff = -tick * 36

  const renderPOrbital = (x: number, y: number, col = cBlue, highlightLone = false) => (
    <g key={`${x}-${y}`} transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={-24} rx={7} ry={16} fill={withAlpha(col, highlightLone ? 0.35 : 0.16)} stroke={col} strokeWidth={1.4} />
      <ellipse cx={0} cy={24} rx={7} ry={16} fill={withAlpha(col, highlightLone ? 0.25 : 0.12)} stroke={col} strokeWidth={1.4} />
      <circle cx={0} cy={0} r={6} fill={highlightLone ? cRev : colors.neutral[800]} />
    </g>
  )

  switch (preset.geometryKind) {
    case 'bent-3': {
      const atoms = [
        { x: 96, y: 186, el: preset.formula === 'O₃' ? 'O' : 'O' },
        { x: 184, y: 156, el: preset.formula === 'SO₂' ? 'S' : preset.formula === 'NO₂⁻' ? 'N' : 'O' },
        { x: 272, y: 186, el: 'O' },
      ]
      return (
        <g>
          <path
            d={`M 96 158 Q 184 ${124 + pulse} 272 158`}
            fill="none"
            stroke={cFwd}
            strokeWidth={5}
            strokeDasharray="10,6"
            strokeDashoffset={dashOff}
            opacity={cloudOpacity}
          />
          <line x1={96} y1={186} x2={184} y2={156} stroke={colors.neutral[700]} strokeWidth={2.6} />
          <line x1={184} y1={156} x2={272} y2={186} stroke={colors.neutral[700]} strokeWidth={2.6} />
          {atoms.map((a, i) => (
            <g key={i}>
              {renderPOrbital(a.x, a.y)}
              <text x={a.x} y={a.y + 56} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                {a.el}
              </text>
            </g>
          ))}
        </g>
      )
    }
    case 'trigonal-4': {
      const center = { x: 184, y: 182 }
      const outers = [
        { x: 184, y: 118 },
        { x: 114, y: 214 },
        { x: 254, y: 214 },
      ]
      const cAtom = preset.formula.startsWith('C') ? 'C' : 'N'
      return (
        <g>
          <circle
            cx={center.x}
            cy={center.y}
            r={62 + pulse * 0.6}
            fill={withAlpha(cFwd, 0.08 * cloudOpacity)}
            stroke={cFwd}
            strokeWidth={3.5}
            strokeDasharray="9,6"
            strokeDashoffset={dashOff}
            opacity={cloudOpacity}
          />
          {outers.map((o, i) => (
            <g key={i}>
              <line x1={center.x} y1={center.y} x2={o.x} y2={o.y} stroke={colors.neutral[700]} strokeWidth={2.4} />
              <circle cx={o.x} cy={o.y} r={14} fill={colors.neutral.white} stroke={cBlue} strokeWidth={2} />
              <text x={o.x} y={o.y + 4} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                O
              </text>
            </g>
          ))}
          <circle cx={center.x} cy={center.y} r={16} fill={withAlpha(cFwd, 0.2)} stroke={cFwd} strokeWidth={2} />
          <text x={center.x} y={center.y + 5} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            {cAtom}
          </text>
        </g>
      )
    }
    case 'ring-6':
    case 'pyridine-6': {
      const isPyridine = preset.geometryKind === 'pyridine-6'
      return (
        <g transform="translate(184, 182)">
          <polygon points={hexagonPoints(0, 0, 62)} fill={withAlpha(cBlue, 0.07)} stroke={colors.neutral[700]} strokeWidth={2.5} />
          <circle
            cx={0}
            cy={0}
            r={38 + pulse * 0.5}
            fill="none"
            stroke={cFwd}
            strokeWidth={4}
            strokeDasharray="8,5"
            strokeDashoffset={dashOff}
            opacity={cloudOpacity}
          />
          {isPyridine && (
            <g>
              <circle cx={0} cy={-62} r={14} fill={colors.neutral.white} stroke={cRev} strokeWidth={2.2} />
              <text x={0} y={-58} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                N
              </text>
              {/* 环平面外 sp² 孤对可结合 H⁺（微调左移防贴右栏边界） */}
              <text x={16} y={-78} fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                孤对(sp²)→显碱性
              </text>
            </g>
          )}
          <text y={86} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            {isPyridine ? '6 中心共轭，N 孤对未参与' : '6 个 C 各供 1e 形成芳香环'}
          </text>
        </g>
      )
    }
    case 'pyrrole-5': {
      const r = 56
      const pts: Array<{ x: number; y: number }> = []
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
        pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r })
      }
      return (
        <g transform="translate(184, 186)">
          <polygon
            points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            fill={withAlpha(cRev, 0.08)}
            stroke={colors.neutral[700]}
            strokeWidth={2.5}
          />
          <circle
            cx={0}
            cy={0}
            r={30 + pulse * 0.5}
            fill="none"
            stroke={cRev}
            strokeWidth={4}
            strokeDasharray="8,5"
            strokeDashoffset={dashOff}
            opacity={cloudOpacity}
          />
          <circle cx={pts[0].x} cy={pts[0].y} r={14} fill={withAlpha(cRev, 0.2)} stroke={cRev} strokeWidth={2.2} />
          <text x={pts[0].x} y={pts[0].y + 4} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            N
          </text>
          <text x={0} y={-78} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            N 孤对(2e)并入大 π 键→无碱性
          </text>
          <text y={82} textAnchor="middle" fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            4×1e + 2e = 6e (五元环)
          </text>
        </g>
      )
    }
    case 'linear-double-3':
      return (
        <g transform="translate(184, 182)">
          {/* 两组正交 Π₃⁴ */}
          <ellipse cx={0} cy={0} rx={94} ry={28 + pulse * 0.4} fill={withAlpha(cFwd, 0.1 * cloudOpacity)} stroke={cFwd} strokeWidth={2.5} strokeDasharray="8,5" strokeDashoffset={dashOff} opacity={cloudOpacity} />
          <ellipse cx={0} cy={0} rx={94} ry={14} fill="none" stroke={cBlue} strokeWidth={2} strokeDasharray="6,4" strokeDashoffset={-dashOff} transform="rotate(14)" opacity={cloudOpacity} />
          <line x1={-76} y1={0} x2={76} y2={0} stroke={colors.neutral[800]} strokeWidth={3} />
          {[
            { x: -76, t: 'O' },
            { x: 0, t: 'C' },
            { x: 76, t: 'O' },
          ].map((a) => (
            <g key={a.x}>
              <circle cx={a.x} cy={0} r={16} fill={colors.neutral.white} stroke={a.t === 'C' ? cFwd : cBlue} strokeWidth={2.2} />
              <text x={a.x} y={5} textAnchor="middle" fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
                {a.t}
              </text>
            </g>
          ))}
          <text y={68} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            两组相互垂直的正交大 π 键 (2×Π₃⁴)
          </text>
        </g>
      )
  }
}

export const PiAcidityScene: React.FC<PiAciditySceneProps> = ({
  activePi,
  activeAcidityGroup,
  progress,
  tick,
  containerRef,
  vp,
  font,
}) => {
  const sceneScale = useSceneScale({
    vp,
    preset: CANVAS_PRESETS.full,
    anchor: 'center',
    scaleDesign: 1,
  })
  const stage = progress < 0.34 ? 1 : progress < 0.67 ? 2 : 3
  const stage2T = stage === 1 ? 0 : stage === 2 ? Math.min(1, (progress - 0.34) / 0.33) : 1
  const stage3T = stage < 3 ? 0 : Math.min(1, (progress - 0.67) / 0.33)
  const cloudOpacity = 0.2 + stage2T * 0.8

  const cFwd = CHEMISTRY_COLORS.rateForward
  const cRev = CHEMISTRY_COLORS.rateReverse
  const cBlue = CHEMISTRY_COLORS.reactionRate
  const totalPiE = activePi.piSystemCount * activePi.electronCountN
  const breakLines = wrapShortSvgText(activePi.calculationBreakdown, 44).slice(0, 2)

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      <text
        x={420}
        y={34}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(SVG_TEXT_ROLE.title)}
        fontWeight="bold"
      >
        离域大 π 键{activePi.syllabusTier} 与诱导效应酸性阶梯
      </text>

      {/* 上半区：左微观轨道 + 右电子计数 */}
      <rect
        x={40}
        y={52}
        width={760}
        height={244}
        rx={12}
        fill={colors.neutral.white}
        stroke={stage <= 2 ? cBlue : colors.neutral[200]}
        strokeWidth={stage <= 2 ? 2.2 : 1.5}
      />
      <PiOrbitalSketch preset={activePi} cloudOpacity={cloudOpacity} tick={tick} font={font} />

      {/* 右侧计数面板 */}
      <g transform="translate(342, 72)">
        <text x={0} y={24} fill={cBlue} fontSize={font(SVG_TEXT_ROLE.subtitle)} fontWeight="bold">
          {activePi.name} ({activePi.formula})
        </text>
        <g opacity={0.45 + stage2T * 0.55}>
          <PiNotationSvg
            x={250}
            y={28}
            m={activePi.atomCountM}
            n={activePi.electronCountN}
            count={activePi.piSystemCount}
            color={cFwd}
            font={font}
            size={22}
          />
        </g>
        <text x={0} y={54} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
          {activePi.hybridization} ｜ {activePi.geometry}
        </text>

        <rect
          x={0}
          y={70}
          width={126}
          height={42}
          rx={8}
          fill={withAlpha(CHEMISTRY_COLORS.mass, stage === 1 ? 0.2 : 0.12)}
          stroke={stage === 1 ? CHEMISTRY_COLORS.mass : 'none'}
          strokeWidth={1.4}
        />
        <text x={63} y={96} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
          总价电子 {activePi.totalValenceElectrons}
        </text>
        <text x={138} y={97} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
          −
        </text>
        <rect
          x={156}
          y={70}
          width={136}
          height={42}
          rx={8}
          fill={withAlpha(cRev, stage === 1 ? 0.2 : 0.12)}
          stroke={stage === 1 ? cRev : 'none'}
          strokeWidth={1.4}
        />
        <text x={224} y={96} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
          σ+孤对 {activePi.sigmaAndLonePairsElectrons}
        </text>
        <text x={304} y={97} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
          =
        </text>
        <rect
          x={322}
          y={70}
          width={114}
          height={42}
          rx={8}
          fill={withAlpha(cFwd, stage >= 2 ? 0.22 : 0.1)}
          stroke={cFwd}
          strokeWidth={stage >= 2 ? 1.8 : 1.1}
        />
        <text x={379} y={96} textAnchor="middle" fill={cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
          π 电子 {totalPiE}
        </text>

        {breakLines.map((line, i) => (
          <text key={i} x={0} y={142 + i * 20} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
            {line}
          </text>
        ))}

        {activePi.basicityNote && (
          <rect x={0} y={176} width={436} height={32} rx={6} fill={withAlpha(cRev, 0.08)} />
        )}
        {activePi.basicityNote && (
          <text x={12} y={196} fill={cRev} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            {activePi.basicityNote}
          </text>
        )}
      </g>

      {/* 下半区：酸性阶梯 */}
      <rect
        x={40}
        y={312}
        width={760}
        height={314}
        rx={12}
        fill={colors.neutral.white}
        stroke={stage === 3 ? cRev : colors.neutral[200]}
        strokeWidth={stage === 3 ? 2.2 : 1.5}
      />
      <text x={62} y={342} fill={colors.neutral[800]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
        {activeAcidityGroup.title}（自上而下酸性减弱）
      </text>
      <text x={778} y={342} textAnchor="end" fill={colors.neutral[500]} fontSize={font(SVG_TEXT_ROLE.caption)}>
        {activeAcidityGroup.metricHint}
      </text>

      {activeAcidityGroup.items.map((item, idx) => {
        const y = 358 + idx * 64
        const accent = idx === 0 ? cRev : cBlue
        const isWithdraw = item.electronDirection !== 'donate'
        const isRowActive = stage === 3 && stage3T >= idx * 0.22
        const arrowLen = stage === 3 ? 24 + stage3T * 32 : 28
        return (
          <g key={item.formula} transform={`translate(62, ${y})`}>
            <rect
              x={0}
              y={0}
              width={716}
              height={54}
              rx={8}
              fill={isRowActive && idx === 0 ? withAlpha(cRev, 0.06) : colors.neutral[50]}
              stroke={isRowActive && idx === 0 ? cRev : colors.neutral[200]}
              strokeWidth={isRowActive && idx === 0 ? 1.6 : 1}
            />
            <text x={14} y={24} fill={colors.neutral[900]} fontSize={font(SVG_TEXT_ROLE.label)} fontWeight="bold">
              {idx + 1}. {item.formula} ({item.name})
            </text>
            <text x={14} y={44} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
              {item.inductiveNote}
            </text>

            {/* 诱导效应/电子拉扯方向箭 */}
            <VectorArrow
              originDesign={{ x: isWithdraw ? 520 : 458, y: 27 }}
              vector={{ x: isWithdraw ? -1 : 1, y: 0 }}
              type="reactionRate"
              sceneScale={sceneScale}
              color={isWithdraw ? cRev : cFwd}
              strokeWidth={2.2}
              pixelLength={arrowLen}
              font={font}
            />
            <text x={489} y={18} textAnchor="middle" fill={isWithdraw ? cRev : cFwd} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {item.electronDirection === 'withdraw' ? '吸电子' : item.electronDirection === 'donate' ? '推电子' : '氧吸电子'}
            </text>

            <rect x={542} y={11} width={160} height={32} rx={6} fill={withAlpha(accent, isRowActive ? 0.18 : 0.1)} />
            <text x={622} y={32} textAnchor="middle" fill={accent} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
              {item.pKaDisplay}
            </text>
          </g>
        )
      })}
    </AnimationSvgCanvas>
  )
}
