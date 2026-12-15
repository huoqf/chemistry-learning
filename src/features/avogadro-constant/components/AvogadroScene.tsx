import React from 'react'
import {
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import type { SceneScale } from '@/scene/SceneScale'
import type { AvogadroParams, AvogadroResult } from '../types'
import { AvogadroStateScene } from './AvogadroStateScene'
import { AvogadroStructureScene } from './AvogadroStructureScene'
import { AvogadroSolutionScene } from './AvogadroSolutionScene'
import { AvogadroRedoxScene } from './AvogadroRedoxScene'
import { AvogadroDiagnosisCard } from './AvogadroSvgHelpers'

interface AvogadroSceneProps {
  params: AvogadroParams
  chemistry: AvogadroResult
  animTime: number
  currentStageIndex: number
  currentStageLabel: string
  canvasSize: { font: FontScaler }
  sceneScale: SceneScale
  gasMolecules: {
    base: number[]
    seed: number
    rot0: number
  }[]
}

const MATRIX_FLOW_STEPS = [
  { name: '审环境条件', sub: '0℃/25℃ · 缺体积 V · 溶剂水' },
  { name: '审聚集状态', sub: 'SO₃/HF/CCl₄/新戊烷 · He 单原子 · 混合气' },
  { name: '审结构键数', sub: 'SiO₂/P₄/NaCl(无分子)/苯 12σ/烷烃 3n+1' },
  { name: '审反应限度', sub: '弱酸/NH₄⁺·ClO⁻水解/合成氨·酯化/钝化/变稀' },
  { name: '审电子转移', sub: '歧化 1e⁻/Cu+S/Na+O₂/粗铜电解精炼' },
]

export const AvogadroScene: React.FC<AvogadroSceneProps> = ({
  params,
  chemistry,
  animTime,
  currentStageIndex,
  currentStageLabel,
  canvasSize,
  sceneScale,
  gasMolecules,
}) => {
  const font = canvasSize.font
  const isMatrix = params.trapCategory === '5-step-matrix'

  return (
    <>
      <defs>
        <pattern id="avogadro-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={CANVAS_COLORS.grid} strokeWidth="0.5" />
        </pattern>
        {/* 丁达尔光束渐变 */}
        <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={CHEMISTRY_COLORS.temperature} stopOpacity="0.72" />
          <stop offset="60%" stopColor={CHEMISTRY_COLORS.equilibrium} stopOpacity="0.48" />
          <stop offset="100%" stopColor={CHEMISTRY_COLORS.temperature} stopOpacity="0.06" />
        </linearGradient>
        {/* 电子发光渐变 */}
        <radialGradient id="electron-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={CANVAS_COLORS.white} stopOpacity="1" />
          <stop offset="60%" stopColor={CHEMISTRY_COLORS.equilibrium} stopOpacity="0.85" />
          <stop offset="100%" stopColor={CHEMISTRY_COLORS.equilibrium} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="420" height="650" fill="url(#avogadro-grid)" opacity={0.28} />

      {/* 顶层：状态微标与阶段指示胶囊 */}
      <g transform="translate(18, 12)">
        <rect
          x="0"
          y="0"
          width="384"
          height="36"
          rx="18"
          fill={withAlpha(CANVAS_COLORS.objectFillNeutral, 0.96)}
          stroke={withAlpha(CANVAS_COLORS.axis, 0.9)}
          strokeWidth={1}
        />
        <circle
          cx="18"
          cy="18"
          r="5.5"
          fill={chemistry.isStateGas ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.alertRed}
        />
        <text x="31" y="22" fill={CANVAS_COLORS.labelText} fontSize={font(12.5)} fontWeight="bold">
          {chemistry.physicalState} ·{' '}
          {chemistry.isStateGas
            ? `Vₘ = ${chemistry.vmValue}`
            : '非气态'}
        </text>

        {!isMatrix && (
          <g transform="translate(370, 18)">
            {[0, 1, 2].map((idx) => {
              const reached = idx <= currentStageIndex
              return (
                <circle
                  key={idx}
                  cx={-124 + idx * 10}
                  cy="0"
                  r={idx === currentStageIndex ? 3.8 : 2.8}
                  fill={reached ? CHEMISTRY_COLORS.concentration : CANVAS_COLORS.grid}
                />
              )
            })}
            <text
              x="0"
              y="4"
              fill={CHEMISTRY_COLORS.concentration}
              fontSize={font(FONT.small)}
              textAnchor="end"
              fontWeight="bold"
            >
              {currentStageIndex + 1}/3 {currentStageLabel}
            </text>
          </g>
        )}

        {isMatrix && (
          <text
            x="368"
            y="22"
            fill={CHEMISTRY_COLORS.amount}
            fontSize={font(FONT.small)}
            textAnchor="end"
            fontWeight="bold"
          >
            {chemistry.trapBadge}
          </text>
        )}
      </g>

      {/* ──────────────── 中层舞台：四大核心考域与五步排查舞台 (y: 56..486) ──────────────── */}
      {params.trapCategory === 'state-volume' && (
        <AvogadroStateScene
          params={params}
          chemistry={chemistry}
          animTime={animTime}
          font={font}
          sceneScale={sceneScale}
          gasMolecules={gasMolecules}
        />
      )}

      {params.trapCategory === 'structure-bonds' && (
        <AvogadroStructureScene
          structureItem={params.structureItem}
          animTime={animTime}
          font={font}
        />
      )}

      {params.trapCategory === 'electrolyte-hydrolysis' && (
        <AvogadroSolutionScene
          params={params}
          animTime={animTime}
          font={font}
        />
      )}

      {params.trapCategory === 'redox-electron' && (
        <AvogadroRedoxScene
          params={params}
          animTime={animTime}
          font={font}
        />
      )}

      {/* 五步秒杀思维决策流程图（铺满左屏视口，不显示无关定量对比条） */}
      {isMatrix && (
        <g transform="translate(26, 66)">
          {MATRIX_FLOW_STEPS.map((step, idx) => {
            const y = idx * 112
            const isAct = params.matrixStepIndex === idx
            return (
              <g key={idx} transform={`translate(0, ${y})`}>
                {idx < MATRIX_FLOW_STEPS.length - 1 && (
                  <line
                    x1="32"
                    y1="88"
                    x2="32"
                    y2="112"
                    stroke={isAct ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.axis}
                    strokeWidth={2.5}
                  />
                )}
                <rect
                  x="0"
                  y="0"
                  width="368"
                  height="88"
                  rx="12"
                  fill={isAct ? withAlpha(CHEMISTRY_COLORS.amount, 0.12) : CANVAS_COLORS.objectFillNeutral}
                  stroke={isAct ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.axis}
                  strokeWidth={isAct ? 2.2 : 1.2}
                />
                <circle
                  cx="32"
                  cy="44"
                  r="16"
                  fill={isAct ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.grid}
                />
                <text
                  x="32"
                  y="49"
                  fill={isAct ? CANVAS_COLORS.white : CANVAS_COLORS.labelTextLight}
                  fontSize={font(FONT.label)}
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {idx + 1}
                </text>
                <text
                  x="62"
                  y="36"
                  fill={isAct ? CHEMISTRY_COLORS.amount : CANVAS_COLORS.labelText}
                  fontSize={font(FONT.label)}
                  fontWeight="bold"
                >
                  {step.name}
                </text>
                <text x="62" y="61" fill={CANVAS_COLORS.textMuted} fontSize={font(12.5)}>
                  {step.sub}
                </text>
              </g>
            )
          })}
        </g>
      )}

      {/* 底层基座：紧凑定量诊断对比台（五步秒杀模式隐藏） */}
      {!isMatrix && (
        <AvogadroDiagnosisCard
          chemistry={chemistry}
          animTime={animTime}
          stageIndex={currentStageIndex}
          font={font}
        />
      )}
    </>
  )
}
