/**
 * src/features/electrochemical-twin/components/scenes/QuantitativeSeriesScene.tsx
 * 模式 3：串联电解池与电子转移守恒定量模型（840×650 满幅布局，originY=212）
 */

import React from 'react'
import {
  BeakerApparatus,
  DcPowerSupplyApparatus,
  ElectrodePlateApparatus,
  VectorArrow,
} from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, PHENOMENON_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { ElectrochemicalParams, QuantResult } from '../../types'
import {
  ElectrodeEquationCard,
  GasBubbles,
  PoolHeaderBadge,
  SolutionFooterLabel,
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

export const QuantitativeSeriesScene: React.FC<Props> = ({
  params,
  quantResult,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)
  const cuDepleted = quantResult.gasVolumeRight > 0
  const cuThickness = Math.min(10, quantResult.molesProductRight * 28)

  return (
    <g transform="translate(16, 212)">
      <PoolHeaderBadge
        x={174}
        y={-194}
        width={460}
        title={`串联电路电子守恒 · n(e⁻) = ${quantResult.molesElectron} mol`}
        variant="galvanic"
        f={f}
      />

      {/* 外电路接线：A 阳极(72) → DC(+)(359) ... DC(-)(449) → B 阴极(736)；中段 B 阳极(488) → A 阴极(320) */}
      <path d="M 72 -14 L 72 -99 L 359 -99" fill="none" stroke={CHEMISTRY_COLORS.anode} strokeWidth="3.2" />
      <path d="M 449 -99 L 736 -99 L 736 -14" fill="none" stroke={CHEMISTRY_COLORS.cathode} strokeWidth="3.2" />
      <path d="M 320 -14 L 320 -56 L 488 -56 L 488 -14" fill="none" stroke={CANVAS_COLORS.strokeDark} strokeWidth="3.2" />

      <DcPowerSupplyApparatus
        x={334}
        y={-144}
        width={140}
        height={64}
        voltage={2.0}
        current={params.currentAmp}
        isWorking={isWorking}
        font={f}
      />

      {showE && isWorking && (
        <g>
          <g transform="translate(0, -99)">
            <VectorArrow
              originDesign={{ x: 96, y: 0 }}
              vector={{ x: 42, y: 0 }}
              type="electron"
              sceneScale={sceneScale}
              pixelLength={34}
              label="e⁻"
              color={CHEMISTRY_COLORS.electron}
              font={fApp}
            />
            <circle cx={88 + tick * 238} cy={0} r="4.5" fill={CHEMISTRY_COLORS.electron} />
            <circle cx={476 + tick * 238} cy={0} r="4.5" fill={CHEMISTRY_COLORS.electron} />
          </g>
          {/* 中段串联导线：B 阳极(488) 失电子 → 向左流入 A 阴极(320) */}
          <g transform="translate(0, -56)">
            <VectorArrow
              originDesign={{ x: 452, y: 0 }}
              vector={{ x: -42, y: 0 }}
              type="electron"
              sceneScale={sceneScale}
              pixelLength={34}
              label="e⁻"
              color={CHEMISTRY_COLORS.electron}
              font={fApp}
            />
            <circle cx={478 - tick * 148} cy={0} r="4.5" fill={CHEMISTRY_COLORS.electron} />
          </g>
          <text x="404" y="-34" textAnchor="middle" fill={CHEMISTRY_COLORS.electron} fontSize={f(12.5)} fontWeight="bold">
            B 阳极流向 A 阴极
          </text>
        </g>
      )}

      {/* A 池：电解 CuSO₄ (1 L, c₀) */}
      <g transform="translate(0, 0)">
        <BeakerApparatus
          x={12}
          y={26}
          width={368}
          height={290}
          fillLevel={0.72}
          fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, cuDepleted ? 0.08 : 0.24)}
          font={fApp}
        />
        <SolutionFooterLabel
          x={196}
          y={298}
          text={`A 池 CuSO₄ (c₀=${params.electrolyteConc} mol/L)`}
          color={CANVAS_COLORS.objectStroke}
          f={f}
        />

        <ElectrodePlateApparatus x={72} y={6} width={26} height={205} material="Pt" label="Pt" polarity="anode" font={fApp} />
        <ElectrodePlateApparatus
          x={320}
          y={6}
          width={26}
          height={205}
          material="Cu"
          label={`Cu (+${quantResult.massChangeRight}g)`}
          polarity="cathode"
          depositThickness={cuThickness}
          font={fApp}
        />

        {isWorking && (
          <GasBubbles
            x={72}
            y={148}
            label={`O₂ ${quantResult.gasVolumeLeft ?? 0}L`}
            tick={tick}
            color={CHEMISTRY_COLORS.amount}
            f={f}
            labelOffsetX={34}
            labelOffsetY={-58}
          />
        )}

        {isWorking && cuDepleted && (
          <GasBubbles
            x={320}
            y={148}
            label={`H₂ ${quantResult.gasVolumeRight}L`}
            tick={tick}
            color={CHEMISTRY_COLORS.cathode}
            f={f}
            labelOffsetX={-34}
            labelOffsetY={-58}
          />
        )}

        {showI && isWorking && (
          <g>
            <circle cx={132 + tick * 124} cy={148} r="5" fill={PHENOMENON_COLORS.cu2Plus} />
            <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(13)} fontWeight="bold">
              {cuDepleted ? 'H⁺→' : 'Cu²⁺→'}
            </text>
            <circle cx={260 - tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
            <text x={260 - tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
              ←SO₄²⁻
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={330}
          width={384}
          formulaSize={12.5}
          leftPole="阳极"
          leftFormula="2H₂O - 4e⁻ = O₂↑ + 4H⁺"
          leftColor={CHEMISTRY_COLORS.anode}
          rightPole="阴极"
          rightFormula={cuDepleted ? '2H⁺ + 2e⁻ = H₂↑ (Cu²⁺耗尽·酸性)' : 'Cu²⁺ + 2e⁻ = Cu'}
          rightColor={CHEMISTRY_COLORS.cathode}
          f={f}
        />
        <text x="196" y="426" textAnchor="middle" fill={SCENE_COLORS.materials.wood} fontSize={f(13)} fontWeight="bold">
          A 池复原加剂：{quantResult.restorationReagent ?? 'CuO 或 CuCO₃'}
        </text>
      </g>

      {/* B 池：串联电解饱和 NaCl 溶液 */}
      <g transform="translate(416, 0)">
        <BeakerApparatus
          x={12}
          y={26}
          width={368}
          height={290}
          fillLevel={0.72}
          fillColor={withAlpha(CHEMISTRY_COLORS.amount, 0.16)}
          font={fApp}
        />
        <SolutionFooterLabel x={196} y={298} text="B 池 饱和 NaCl 溶液" color={CHEMISTRY_COLORS.amount} f={f} />

        <ElectrodePlateApparatus x={72} y={6} width={26} height={205} material="Carbon" label="石墨 C" polarity="anode" font={fApp} />
        <ElectrodePlateApparatus x={320} y={6} width={26} height={205} material="Pt" label="Fe / C" polarity="cathode" font={fApp} />

        {isWorking && (
          <>
            <GasBubbles
              x={72}
              y={148}
              label={`Cl₂ ${quantResult.seriesCl2Volume ?? 0}L`}
              tick={tick}
              color={PHENOMENON_COLORS.cl2Gas}
              f={f}
              labelOffsetX={34}
              labelOffsetY={-58}
            />
            <GasBubbles
              x={320}
              y={148}
              label={`H₂ ${quantResult.seriesH2Volume ?? 0}L`}
              tick={tick}
              color={CHEMISTRY_COLORS.cathode}
              f={f}
              labelOffsetX={-34}
              labelOffsetY={-58}
            />
          </>
        )}

        {showI && isWorking && (
          <g>
            <circle cx={132 + tick * 124} cy={148} r="5" fill={CHEMISTRY_COLORS.cation} />
            <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              Na⁺→
            </text>
            <circle cx={260 - tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
            <text x={260 - tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
              ←Cl⁻
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={330}
          width={384}
          formulaSize={12.5}
          leftPole="阳极"
          leftFormula="2Cl⁻ - 2e⁻ = Cl₂↑"
          leftColor={CHEMISTRY_COLORS.anode}
          rightPole="阴极"
          rightFormula="2H₂O + 2e⁻ = H₂↑ + 2OH⁻"
          rightColor={CHEMISTRY_COLORS.cathode}
          f={f}
        />
        <text x="196" y="426" textAnchor="middle" fill={CANVAS_COLORS.labelTextLight} fontSize={f(13)} fontWeight="bold">
          B 池复原通入：HCl 气体
        </text>
      </g>
    </g>
  )
}
