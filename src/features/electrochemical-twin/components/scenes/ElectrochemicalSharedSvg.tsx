/**
 * src/features/electrochemical-twin/components/scenes/ElectrochemicalSharedSvg.tsx
 * 电化学双池公共 SVG 绘图原语：
 * - 复用标准器材 ExternalLoadApparatus、DcPowerSupplyApparatus
 * - 全宽双行 ElectrodeEquationCard 彻底消除挤爆与重叠
 * - SolutionFooterLabel 统一将溶液名称置于容器底部安全区
 */

import React from 'react'
import {
  DcPowerSupplyApparatus,
  ExternalLoadApparatus,
  VectorArrow,
} from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import { makeApparatusFont, type FontScaler } from './svgFont'

export type { FontScaler }

interface PoolHeaderBadgeProps {
  x: number
  y?: number
  width: number
  title: string
  variant: 'galvanic' | 'electrolytic' | 'emerald' | 'amber'
  active?: boolean
  f: FontScaler
}

export const PoolHeaderBadge: React.FC<PoolHeaderBadgeProps> = ({
  x,
  y = -194,
  width,
  title,
  variant,
  active = false,
  f,
}) => {
  const palette = {
    galvanic: {
      bg: CANVAS_COLORS.objectFill,
      border: SCENE_COLORS.container.beakerBorder,
      text: CANVAS_COLORS.objectStroke,
    },
    electrolytic: {
      bg: withAlpha(CHEMISTRY_COLORS.cation, 0.12),
      border: withAlpha(CHEMISTRY_COLORS.cation, 0.45),
      text: CHEMISTRY_COLORS.cation,
    },
    emerald: {
      bg: withAlpha(CHEMISTRY_COLORS.current, 0.12),
      border: withAlpha(CHEMISTRY_COLORS.current, 0.5),
      text: CHEMISTRY_COLORS.current,
    },
    amber: {
      bg: CANVAS_COLORS.objectFillWarm,
      border: withAlpha(CHEMISTRY_COLORS.anion, 0.5),
      text: CHEMISTRY_COLORS.deltaHighlight,
    },
  }[variant]

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height="34"
        rx="7"
        fill={palette.bg}
        stroke={palette.border}
        strokeWidth={active ? '2' : '1.2'}
      />
      {active && <circle cx={x + 16} cy={y + 17} r="4.5" fill={palette.text} />}
      <text
        x={x + width / 2 + (active ? 6 : 0)}
        y={y + 22.5}
        textAnchor="middle"
        fill={palette.text}
        fontSize={f(15)}
        fontWeight="bold"
      >
        {title}
      </text>
    </g>
  )
}

interface ElectrodeEquationCardProps {
  x: number
  y: number
  width?: number
  formulaSize?: number
  leftPole: string
  leftFormula: string
  leftColor: string
  rightPole: string
  rightFormula: string
  rightColor: string
  f: FontScaler
}

/**
 * 全宽双行电极反应式卡片：每极占一整行，左对齐排版，彻底杜绝窄胶囊文字溢出
 */
export const ElectrodeEquationCard: React.FC<ElectrodeEquationCardProps> = ({
  x,
  y,
  width = 384,
  formulaSize = 13,
  leftPole,
  leftFormula,
  leftColor,
  rightPole,
  rightFormula,
  rightColor,
  f,
}) => {
  const leftEdge = x - width / 2 + 10
  return (
    <g transform={`translate(0, ${y})`}>
      <rect
        x={x - width / 2}
        y={0}
        width={width}
        height="76"
        rx="8"
        fill={withAlpha(CANVAS_COLORS.white, 0.96)}
        stroke={CANVAS_COLORS.axis}
        strokeWidth="1.4"
      />
      {/* 第一行 */}
      <rect x={leftEdge} y="10" width="44" height="24" rx="5" fill={withAlpha(leftColor, 0.14)} />
      <text
        x={leftEdge + 22}
        y="26.5"
        textAnchor="middle"
        fill={leftColor}
        fontSize={f(12.5)}
        fontWeight="bold"
      >
        {leftPole}
      </text>
      <text
        x={leftEdge + 52}
        y="26.5"
        textAnchor="start"
        fill={CANVAS_COLORS.labelText}
        fontSize={f(formulaSize)}
        fontWeight="bold"
      >
        {leftFormula}
      </text>

      {/* 第二行 */}
      <rect x={leftEdge} y="42" width="44" height="24" rx="5" fill={withAlpha(rightColor, 0.14)} />
      <text
        x={leftEdge + 22}
        y="58.5"
        textAnchor="middle"
        fill={rightColor}
        fontSize={f(12.5)}
        fontWeight="bold"
      >
        {rightPole}
      </text>
      <text
        x={leftEdge + 52}
        y="58.5"
        textAnchor="start"
        fill={CANVAS_COLORS.labelText}
        fontSize={f(formulaSize)}
        fontWeight="bold"
      >
        {rightFormula}
      </text>
    </g>
  )
}

interface SolutionFooterLabelProps {
  x: number
  y: number
  text: string
  color?: string
  f: FontScaler
}

export const SolutionFooterLabel: React.FC<SolutionFooterLabelProps> = ({
  x,
  y,
  text,
  color = CANVAS_COLORS.objectStroke,
  f,
}) => (
  <text
    x={x}
    y={y}
    textAnchor="middle"
    fill={color}
    fontSize={f(14)}
    fontWeight="bold"
  >
    {text}
  </text>
)

interface GasBubblesProps {
  x: number
  y: number
  label: string
  tick: number
  color: string
  f: FontScaler
  labelOffsetX?: number
  labelOffsetY?: number
}

export const GasBubbles: React.FC<GasBubblesProps> = ({
  x,
  y,
  label,
  tick,
  color,
  f,
  labelOffsetX = 0,
  labelOffsetY = -58,
}) => (
  <g data-testid="gas-bubbles" transform={`translate(${x}, ${y})`}>
    <circle cx="-6" cy={-((tick * 68) % 68)} r="4" fill={color} opacity={0.85} />
    <circle cx="6" cy={-(((tick + 0.45) * 68) % 68)} r="4.8" fill={color} opacity={0.9} />
    <circle cx="0" cy={-(((tick + 0.78) * 68) % 68)} r="3.2" fill={color} opacity={0.75} />
    <text
      x={labelOffsetX}
      y={labelOffsetY}
      textAnchor="middle"
      fill={color}
      fontSize={f(13.5)}
      fontWeight="bold"
    >
      {label}
    </text>
  </g>
)

interface ExternalCircuitProps {
  leftX: number
  rightX: number
  electrodeTopY?: number
  mode: 'galvanic' | 'dc-left-pos' | 'dc-right-pos'
  electronDirection: 'left-to-right' | 'right-to-left'
  showElectrons: boolean
  currentAmp?: number
  isWorking?: boolean
  tick: number
  sceneScale: SceneScale
  f: FontScaler
}

/**
 * 复用 ExternalLoadApparatus (电流表) 与 DcPowerSupplyApparatus (直流电源) 的标准外电路组件
 * - galvanic: wireY = -112，匹配电流表中心
 * - dc-left-pos / dc-right-pos: DcPowerSupplyApparatus 置于 y = -144，端子与水平导线精确对齐于 wireY = -99
 */
export const ExternalCircuit: React.FC<ExternalCircuitProps> = ({
  leftX,
  rightX,
  electrodeTopY = -14,
  mode,
  electronDirection,
  showElectrons,
  currentAmp = 5.0,
  isWorking = true,
  tick,
  sceneScale,
  f,
}) => {
  const midX = (leftX + rightX) / 2
  const isGalvanic = mode === 'galvanic'
  const wireY = isGalvanic ? -112 : -99
  const fApp = makeApparatusFont(f)

  const leftWireColor =
    mode === 'dc-left-pos'
      ? CHEMISTRY_COLORS.anode
      : mode === 'dc-right-pos'
        ? CHEMISTRY_COLORS.cathode
        : CANVAS_COLORS.strokeDark
  const rightWireColor =
    mode === 'dc-right-pos'
      ? CHEMISTRY_COLORS.anode
      : mode === 'dc-left-pos'
        ? CHEMISTRY_COLORS.cathode
        : CANVAS_COLORS.strokeDark

  const halfGap = isGalvanic ? 26 : 72
  const leftSpan = Math.max(14, midX - halfGap - leftX)
  const rightSpan = Math.max(14, rightX - (midX + halfGap))
  const e1X =
    electronDirection === 'left-to-right'
      ? leftX + tick * leftSpan
      : midX - halfGap - tick * leftSpan
  const e2X =
    electronDirection === 'left-to-right'
      ? midX + halfGap + tick * rightSpan
      : rightX - tick * rightSpan

  const arrowOriginX =
    electronDirection === 'left-to-right' ? leftX + 4 : rightX - 4
  const arrowVecX = electronDirection === 'left-to-right' ? 36 : -36

  return (
    <g>
      <path
        d={`M ${leftX} ${electrodeTopY} L ${leftX} ${wireY} L ${midX - (isGalvanic ? 16 : 45)} ${wireY}`}
        fill="none"
        stroke={leftWireColor}
        strokeWidth="3.2"
      />
      <path
        d={`M ${midX + (isGalvanic ? 16 : 45)} ${wireY} L ${rightX} ${wireY} L ${rightX} ${electrodeTopY}`}
        fill="none"
        stroke={rightWireColor}
        strokeWidth="3.2"
      />

      {isGalvanic ? (
        <ExternalLoadApparatus
          cx={midX}
          cy={wireY}
          loadType="ammeter"
          current={isWorking ? currentAmp : 0}
          font={fApp}
        />
      ) : mode === 'dc-left-pos' ? (
        <DcPowerSupplyApparatus
          x={midX - 70}
          y={-144}
          width={140}
          height={64}
          voltage={2.0}
          current={currentAmp}
          isWorking={isWorking}
          font={f}
        />
      ) : (
        <g transform={`translate(${midX - 70}, -144)`}>
          <rect
            x={0}
            y={0}
            width={140}
            height={64}
            rx={8}
            fill={SCENE_COLORS.materials.iron}
            stroke={SCENE_COLORS.materials.metalBorder}
            strokeWidth={2}
          />
          <rect x={6} y={6} width={128} height={22} rx={4} fill={CANVAS_COLORS.labelText} />
          <text x={70} y={20} textAnchor="middle" fontSize={f(11)} fill={CANVAS_COLORS.white} fontWeight="bold">
            直流充电电源
          </text>
          <circle cx={25} cy={45} r={11} fill={CHEMISTRY_COLORS.negativePole} />
          <text x={25} y={49} textAnchor="middle" fontSize={f(12)} fill={CANVAS_COLORS.white} fontWeight="bold">
            -
          </text>
          <text x={70} y={48} textAnchor="middle" fontSize={f(10.5)} fill={CHEMISTRY_COLORS.current} fontWeight="bold">
            {isWorking ? `${currentAmp.toFixed(1)}A` : '0.0A'}
          </text>
          <circle cx={115} cy={45} r={11} fill={CHEMISTRY_COLORS.positivePole} />
          <text x={115} y={49} textAnchor="middle" fontSize={f(12)} fill={CANVAS_COLORS.white} fontWeight="bold">
            +
          </text>
        </g>
      )}

      {showElectrons && isWorking && (
        <g transform={`translate(0, ${wireY})`}>
          <VectorArrow
            originDesign={{ x: arrowOriginX, y: 0 }}
            vector={{ x: arrowVecX, y: 0 }}
            type="electron"
            sceneScale={sceneScale}
            pixelLength={34}
            label="e⁻"
            color={CHEMISTRY_COLORS.electron}
            font={fApp}
          />
          <circle cx={e1X} cy={0} r="4.5" fill={CHEMISTRY_COLORS.electron} />
          <circle cx={e2X} cy={0} r="4.5" fill={CHEMISTRY_COLORS.electron} />
        </g>
      )}
    </g>
  )
}
