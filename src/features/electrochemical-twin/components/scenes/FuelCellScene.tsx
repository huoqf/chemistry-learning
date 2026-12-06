/**
 * src/features/electrochemical-twin/components/scenes/FuelCellScene.tsx
 * 模式 4：燃料电池四介质对比模型（840×650 满幅布局，originY=212，壳宽 540 居中）
 */

import React from 'react'
import { ElectrodePlateApparatus } from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { ElectrochemicalParams, QuantResult } from '../../types'
import {
  ElectrodeEquationCard,
  ExternalCircuit,
  PoolHeaderBadge,
} from './ElectrochemicalSharedSvg'
import { makeApparatusFont, type FontScaler } from './svgFont'

interface Props {
  params: ElectrochemicalParams
  quantResult: QuantResult
  tick: number
  isPlaying?: boolean
  sceneScale: SceneScale
  f: FontScaler
}

export const FuelCellScene: React.FC<Props> = ({
  params,
  quantResult,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const isCH4 = (params.fuelType ?? 0) === 1
  const medium = params.fuelMedium ?? 0
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)

  const mediumMeta = [
    { name: '酸性电解质 (H⁺ 传导)', ion: 'H⁺', toRight: true, bg: SCENE_COLORS.reagent.acid },
    { name: '碱性电解质 (OH⁻ 传导)', ion: 'OH⁻', toRight: false, bg: SCENE_COLORS.reagent.base },
    { name: '熔融碳酸盐 (CO₃²⁻ 传导)', ion: 'CO₃²⁻', toRight: false, bg: SCENE_COLORS.reagent.salt },
    { name: '固体氧化物 (O²⁻ 传导)', ion: 'O²⁻', toRight: false, bg: SCENE_COLORS.reagent.indicator },
  ][medium] ?? { name: '酸性电解质 (H⁺ 传导)', ion: 'H⁺', toRight: true, bg: SCENE_COLORS.reagent.acid }

  const negFormulas: Record<string, string> = {
    '0-0': 'H₂ - 2e⁻ = 2H⁺',
    '0-1': 'H₂ + 2OH⁻ - 2e⁻ = 2H₂O',
    '0-2': 'H₂ + CO₃²⁻ - 2e⁻ = H₂O + CO₂',
    '0-3': 'H₂ + O²⁻ - 2e⁻ = H₂O',
    '1-0': 'CH₄ + 2H₂O - 8e⁻ = CO₂ + 8H⁺',
    '1-1': 'CH₄ + 10OH⁻ - 8e⁻ = CO₃²⁻ + 7H₂O',
    '1-2': 'CH₄ + 4CO₃²⁻ - 8e⁻ = 5CO₂ + 2H₂O',
    '1-3': 'CH₄ + 4O²⁻ - 8e⁻ = CO₂ + 2H₂O',
  }
  const posFormulas: Record<number, string> = {
    0: 'O₂ + 4H⁺ + 4e⁻ = 2H₂O',
    1: 'O₂ + 2H₂O + 4e⁻ = 4OH⁻',
    2: 'O₂ + 2CO₂ + 4e⁻ = 2CO₃²⁻',
    3: 'O₂ + 4e⁻ = 2O²⁻',
  }

  const fuelLabel = isCH4 ? 'CH₄' : 'H₂'
  const negFormula = negFormulas[`${isCH4 ? 1 : 0}-${medium}`] ?? negFormulas['0-0']
  const posFormula = posFormulas[medium] ?? posFormulas[0]

  return (
    <g transform="translate(150, 212)">
      <PoolHeaderBadge
        x={50}
        width={440}
        title={`${fuelLabel}-O₂ 燃料电池 · ${mediumMeta.ion} 迁移`}
        variant="galvanic"
        f={f}
      />

      {/* 左右进出气管（留足画布两侧 150px 标注安全区） */}
      <rect x="-44" y="80" width="46" height="24" rx="4" fill={withAlpha(CHEMISTRY_COLORS.reductant, 0.2)} stroke={CHEMISTRY_COLORS.reductant} strokeWidth="1.8" />
      <rect x="-44" y="218" width="46" height="24" rx="4" fill={withAlpha(CANVAS_COLORS.trackHistory, 0.2)} stroke={CANVAS_COLORS.strokeDark} strokeWidth="1.6" />
      <rect x="538" y="80" width="46" height="24" rx="4" fill={withAlpha(CHEMISTRY_COLORS.oxidant, 0.2)} stroke={CHEMISTRY_COLORS.oxidant} strokeWidth="1.8" />
      <rect x="538" y="218" width="46" height="24" rx="4" fill={withAlpha(CANVAS_COLORS.trackHistory, 0.2)} stroke={CANVAS_COLORS.strokeDark} strokeWidth="1.6" />

      <text x="-50" y="95" textAnchor="end" fill={CHEMISTRY_COLORS.reductant} fontSize={f(13.5)} fontWeight="bold">
        {fuelLabel} →
      </text>
      <text x="-50" y="115" textAnchor="end" fill={CANVAS_COLORS.labelTextLight} fontSize={f(12.5)} fontWeight="bold">
        耗 {quantResult.fuelVolume ?? 0} L
      </text>
      <text x="-50" y="234" textAnchor="end" fill={CANVAS_COLORS.labelTextLight} fontSize={f(12.5)} fontWeight="bold">
        ← 尾气
      </text>

      <text x="590" y="95" textAnchor="start" fill={CHEMISTRY_COLORS.oxidant} fontSize={f(13.5)} fontWeight="bold">
        {medium === 2 ? '← O₂ + CO₂' : '← O₂'}
      </text>
      <text x="590" y="115" textAnchor="start" fill={CANVAS_COLORS.labelTextLight} fontSize={f(12.5)} fontWeight="bold">
        耗 {quantResult.oxygenVolume ?? 0} L
      </text>
      <text x="590" y="234" textAnchor="start" fill={CANVAS_COLORS.labelTextLight} fontSize={f(12.5)} fontWeight="bold">
        水/余气 →
      </text>

      {/* 密闭燃料电池外壳 */}
      <rect
        x="0"
        y="26"
        width="540"
        height="290"
        rx="12"
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.14)}
        stroke={CANVAS_COLORS.strokeDark}
        strokeWidth="2.5"
      />

      <rect x="6" y="32" width="114" height="278" rx="8" fill={withAlpha(CHEMISTRY_COLORS.reductant, 0.12)} />
      <rect x="126" y="32" width="288" height="278" rx="4" fill={withAlpha(mediumMeta.bg, 0.72)} />
      <rect x="420" y="32" width="114" height="278" rx="8" fill={withAlpha(CHEMISTRY_COLORS.oxidant, 0.12)} />

      <ElectrodePlateApparatus x={126} y={6} width={22} height={225} material="Carbon" label="多孔极" polarity="negative" font={fApp} />
      <ElectrodePlateApparatus x={414} y={6} width={22} height={225} material="Carbon" label="多孔极" polarity="positive" font={fApp} />

      <text x="270" y="296" textAnchor="middle" fill={CANVAS_COLORS.labelText} fontSize={f(14)} fontWeight="bold">
        {mediumMeta.name}
      </text>

      <ExternalCircuit
        leftX={126}
        rightX={414}
        mode="galvanic"
        electronDirection="left-to-right"
        showElectrons={showE}
        currentAmp={params.currentAmp}
        isWorking={isWorking}
        tick={tick}
        sceneScale={sceneScale}
        f={f}
      />

      {showI && isWorking && (
        <g>
          {mediumMeta.toRight ? (
            <>
              <circle cx={175 + tick * 190} cy={160} r="5.5" fill={CHEMISTRY_COLORS.cation} />
              <text x={175 + tick * 190} y={144} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13.5)} fontWeight="bold">
                {mediumMeta.ion} → (向正极)
              </text>
            </>
          ) : (
            <>
              <circle cx={365 - tick * 190} cy={160} r="5.5" fill={CHEMISTRY_COLORS.anion} />
              <text x={365 - tick * 190} y={144} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13.5)} fontWeight="bold">
                ← {mediumMeta.ion} (向负极)
              </text>
            </>
          )}
        </g>
      )}

      <ElectrodeEquationCard
        x={270}
        y={334}
        width={620}
        formulaSize={14.5}
        leftPole="负极"
        leftFormula={negFormula}
        leftColor={CHEMISTRY_COLORS.negativePole}
        rightPole="正极"
        rightFormula={posFormula}
        rightColor={CHEMISTRY_COLORS.positivePole}
        f={f}
      />
    </g>
  )
}
