import React from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { VectorArrow } from '@/components/Chemistry'
import { useSceneScale } from '@/hooks'
import type { ViewportInfo } from '@/utils/useViewport'
import { CANVAS_PRESETS, CHEMISTRY_COLORS, SVG_TEXT_ROLE, colors, withAlpha } from '@/theme'
import type { CoordinationComplexPreset } from '../types'
import { SceneFooterNote } from './SvgChemHelpers'

interface CoordinationSceneProps {
  activeCoord: CoordinationComplexPreset
  progress: number
  tick: number
  containerRef: React.RefObject<HTMLDivElement | null>
  vp: ViewportInfo
  font: (base: number) => number
}

interface LigandNode {
  x: number
  y: number
  label: string
  isAnion: boolean
}

function getLigandNodes(preset: CoordinationComplexPreset, cx: number, cy: number): LigandNode[] {
  const mk = (x: number, y: number, idx: number): LigandNode => {
    const label = preset.ligandsList[idx] ?? preset.ligandsList[0]
    return { x, y, label, isAnion: label.includes('⁻') }
  }
  switch (preset.geometryKind) {
    case 'linear-2':
      return [mk(cx - 148, cy, 0), mk(cx + 148, cy, 1)]
    case 'square-4':
    case 'chelate-4':
    case 'hydrate-hbond-4':
      return [mk(cx - 138, cy, 0), mk(cx + 138, cy, 1), mk(cx, cy - 102, 2), mk(cx, cy + 102, 3)]
    case 'octahedral-6':
      return [
        mk(cx - 142, cy, 0),
        mk(cx + 142, cy, 1),
        mk(cx, cy - 112, 2),
        mk(cx, cy + 112, 3),
        mk(cx - 98, cy - 68, 4),
        mk(cx + 98, cy + 68, 5),
      ]
  }
}

export const CoordinationScene: React.FC<CoordinationSceneProps> = ({
  activeCoord,
  progress,
  tick,
  containerRef,
  vp,
  font,
}) => {
  // VectorArrow 仅使用 originDesign 与方向 vector（scaleDesign=1，无缩放失真告警）
  const sceneScale = useSceneScale({
    vp,
    preset: CANVAS_PRESETS.full,
    anchor: 'center',
    scaleDesign: 1,
  })

  const cx = 290
  const cy = 282
  const ligands = getLigandNodes(activeCoord, cx, cy)
  const stage = progress < 0.34 ? 1 : progress < 0.67 ? 2 : 3
  const stage1T = Math.min(1, progress / 0.34)
  const stage2T = stage >= 2 ? Math.min(1, (progress - 0.34) / 0.33) : 0
  const stage3T = stage >= 3 ? Math.min(1, (progress - 0.67) / 0.33) : 0
  const bob = Math.sin(tick * Math.PI * 2) * 5

  const cFwd = CHEMISTRY_COLORS.rateForward
  const cRev = CHEMISTRY_COLORS.rateReverse
  const cBlue = CHEMISTRY_COLORS.reactionRate
  const cSalt = CHEMISTRY_COLORS.salt
  const cElec = CHEMISTRY_COLORS.electron

  const outerX = 678 + stage2T * 12
  const outerY = 266 + bob + (activeCoord.hasOuterChloride ? stage3T * 42 : 0)

  return (
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      <text
        x={420}
        y={36}
        textAnchor="middle"
        fill={colors.neutral[800]}
        fontSize={font(SVG_TEXT_ROLE.title)}
        fontWeight="bold"
      >
        {activeCoord.name} — {activeCoord.formula}
      </text>
      <text
        x={420}
        y={62}
        textAnchor="middle"
        fill={colors.neutral[500]}
        fontSize={font(SVG_TEXT_ROLE.caption)}
      >
        {activeCoord.geometry} · {activeCoord.coordNumber} 配位 · 配位原子：{activeCoord.donorAtom}
      </text>

      {/* 内界方框（精简短标题防越界） */}
      <rect
        x={46}
        y={88}
        width={488}
        height={388}
        rx={16}
        fill={withAlpha(cFwd, 0.06)}
        stroke={cFwd}
        strokeWidth={2.4}
      />
      <text
        x={68}
        y={118}
        fill={cFwd}
        fontSize={font(SVG_TEXT_ROLE.label)}
        fontWeight="bold"
      >
        内界：{activeCoord.innerFormula}（配位键锁定 · 难电离）
      </text>

      {/* 正八面体赤道面透视四边形 */}
      {activeCoord.geometryKind === 'octahedral-6' && (
        <polygon
          points={`${cx - 142},${cy} ${cx - 98},${cy - 68} ${cx + 142},${cy} ${cx + 98},${cy + 68}`}
          fill={withAlpha(cBlue, 0.06)}
          stroke={withAlpha(cBlue, 0.45)}
          strokeWidth={1.5}
          strokeDasharray="5,4"
        />
      )}

      {/* 双齿乙二胺五元螯合环骨架弧线 */}
      {activeCoord.geometryKind === 'chelate-4' && (
        <g>
          <path
            d={`M ${cx - 138} ${cy} Q ${cx - 120} ${cy - 90} ${cx} ${cy - 102}`}
            fill="none"
            stroke={cSalt}
            strokeWidth={3.5}
            strokeDasharray="6,3"
          />
          <text x={cx - 118} y={cy - 66} fill={cSalt} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            —CH₂—CH₂—
          </text>
          <path
            d={`M ${cx + 138} ${cy} Q ${cx + 120} ${cy + 90} ${cx} ${cy + 102}`}
            fill="none"
            stroke={cSalt}
            strokeWidth={3.5}
            strokeDasharray="6,3"
          />
          <text x={cx + 58} y={cy + 78} fill={cSalt} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            —CH₂—CH₂—
          </text>
        </g>
      )}

      {/* 胆矾第 5 个氢键水与内界配位水的虚线连接示意 */}
      {activeCoord.geometryKind === 'hydrate-hbond-4' && (
        <g>
          <line
            x1={cx + 166}
            y1={cy}
            x2={outerX - 42}
            y2={outerY - 38}
            stroke={cBlue}
            strokeWidth={2.5}
            strokeDasharray="5,4"
          />
          <text x={556} y={248} textAnchor="middle" fill={cBlue} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            氢键水
          </text>
        </g>
      )}

      {/* 配体 → 中心离子 标准配位键箭头（使用 VectorArrow 杜绝手写 marker） */}
      {ligands.map((node, idx) => {
        const dx = cx - node.x
        const dy = cy - node.y
        const dist = Math.hypot(dx, dy)
        const ux = dx / dist
        const uy = dy / dist
        const startX = node.x + ux * 28
        const startY = node.y + uy * 28
        const arrowLen = Math.max(24, dist - 74)
        const strokeCol = node.isAnion ? cSalt : cFwd

        // 阶段 1 孤电子对沿配位键迁移动画
        const eX = startX + ux * arrowLen * stage1T
        const eY = startY + uy * arrowLen * stage1T

        return (
          <g key={`${node.label}-${idx}`}>
            <VectorArrow
              originDesign={{ x: startX, y: startY }}
              vector={{ x: ux, y: -uy }}
              type="reactionRate"
              sceneScale={sceneScale}
              color={strokeCol}
              strokeWidth={2.6}
              pixelLength={arrowLen}
              font={font}
            />
            {stage === 1 && (
              <circle cx={eX} cy={eY} r={5} fill={cElec} stroke={colors.neutral.white} strokeWidth={1.5} />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={26}
              fill={colors.neutral.white}
              stroke={strokeCol}
              strokeWidth={2.2}
            />
            <text
              x={node.x}
              y={node.y + 5}
              textAnchor="middle"
              fill={colors.neutral[800]}
              fontSize={font(SVG_TEXT_ROLE.caption)}
              fontWeight="bold"
            >
              {node.label}
            </text>
          </g>
        )
      })}

      {/* 中心金属离子 */}
      <circle cx={cx} cy={cy} r={42} fill={withAlpha(cBlue, 0.18)} stroke={cBlue} strokeWidth={2.6} />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        fill={colors.neutral[900]}
        fontSize={font(SVG_TEXT_ROLE.label)}
        fontWeight="bold"
      >
        {activeCoord.centralIon.split(' ')[0]}
      </text>
      <text
        x={cx}
        y={cy + 18}
        textAnchor="middle"
        fill={cBlue}
        fontSize={font(SVG_TEXT_ROLE.caption)}
      >
        空轨道
      </text>

      {/* 外界虚线框（外界符号独立字段，永不截断） */}
      <rect
        x={566}
        y={88}
        width={228}
        height={388}
        rx={16}
        fill={withAlpha(cRev, 0.06)}
        stroke={cRev}
        strokeWidth={2.2}
        strokeDasharray="6,4"
      />
      <text
        x={680}
        y={118}
        textAnchor="middle"
        fill={cRev}
        fontSize={font(SVG_TEXT_ROLE.label)}
        fontWeight="bold"
      >
        外界（离子键 · 自由电离）
      </text>

      <g transform={`translate(${outerX}, ${outerY})`}>
        <circle r={46} fill={colors.neutral.white} stroke={cRev} strokeWidth={2.2} />
        <text
          y={5}
          textAnchor="middle"
          fill={cRev}
          fontSize={font(SVG_TEXT_ROLE.label)}
          fontWeight="bold"
        >
          {activeCoord.outerSphereSymbol}
        </text>
      </g>

      {/* 阶段 3 检验试剂离子响应（仅当存在沉淀/检验时展示对应试剂） */}
      {stage >= 3 && activeCoord.hasOuterChloride && (
        <g transform={`translate(680, ${178 + stage3T * 96})`}>
          <circle r={24} fill={withAlpha(cBlue, 0.2)} stroke={cBlue} strokeWidth={2} />
          <text y={5} textAnchor="middle" fill={cBlue} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
            Ag⁺
          </text>
        </g>
      )}
      {stage >= 3 && activeCoord.hasOuterChloride && stage3T > 0.55 && (
        <text x={680} y={396} textAnchor="middle" fill={cRev} fontSize={font(SVG_TEXT_ROLE.formula)} fontWeight="bold">
          生成 {activeCoord.agclRatioPerMol} mol AgCl↓
        </text>
      )}

      <rect x={590} y={418} width={180} height={38} rx={8} fill={withAlpha(cRev, 0.1)} />
      <text x={680} y={442} textAnchor="middle" fill={colors.neutral[700]} fontSize={font(SVG_TEXT_ROLE.caption)} fontWeight="bold">
        {activeCoord.testResultSummary}
      </text>

      {/* 底部核心方程式汇总（单行短文本，完整详情见右屏） */}
      <rect x={46} y={492} width={748} height={58} rx={10} fill={colors.neutral.white} stroke={colors.neutral[200]} strokeWidth={1.5} />
      <text x={66} y={518} fill={cBlue} fontSize={font(SVG_TEXT_ROLE.formula)} fontWeight="bold">
        电离：{activeCoord.ionizationEquation}
      </text>
      <text x={66} y={540} fill={colors.neutral[600]} fontSize={font(SVG_TEXT_ROLE.caption)}>
        σ 键计数：1 mol {activeCoord.innerFormula} 含 {activeCoord.sigmaBondCount ?? activeCoord.coordNumber} mol σ 键（含配位键）
      </text>

      <SceneFooterNote
        text={
          stage === 1
            ? '阶段 1：配体孤电子对指向中心金属离子空轨道，形成配位键 (L → M)。'
            : stage === 2
            ? '阶段 2：配位内界 [ ] 结构稳定难电离，外界离子在水中自由解离。'
            : `阶段 3：${activeCoord.testReagentLabel} → ${activeCoord.testResultSummary}。`
        }
        accentColor={stage === 1 ? cElec : stage === 2 ? cFwd : cRev}
        font={font}
      />
    </AnimationSvgCanvas>
  )
}
