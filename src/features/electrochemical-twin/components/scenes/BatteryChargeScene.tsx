/**
 * src/features/electrochemical-twin/components/scenes/BatteryChargeScene.tsx
 * 模式 1：二次蓄电池放/充双态同屏反转对比（840×650 满幅布局，originY=212，大字号全宽双行反应卡）
 */

import React from 'react'
import {
  BeakerApparatus,
  ElectrodePlateApparatus,
  IonMembraneApparatus,
} from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, PHENOMENON_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { ElectrochemicalParams, QuantResult } from '../../types'
import {
  ElectrodeEquationCard,
  ExternalCircuit,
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

export const BatteryChargeScene: React.FC<Props> = ({
  params,
  quantResult: _quantResult,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const isDischarge = params.batteryState === 0
  const isLeadAcid = (params.batteryType ?? 0) === 1
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const showMem = params.showMembraneFlow === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)

  if (isLeadAcid) {
    return (
      <>
        {/* 左池：铅蓄电池放电态 (原电池) */}
        <g transform="translate(16, 212)" opacity={isDischarge ? 1 : 0.45}>
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(SCENE_COLORS.reagent.acid, 0.6)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="稀 H₂SO₄ (浓度降低)" color={CHEMISTRY_COLORS.acid} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="Pb"
            label="Pb"
            polarity="negative"
            attachmentType={isWorking ? 'PbSO4' : 'none'}
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={26}
            height={205}
            material="PbO2"
            label="PbO₂"
            polarity="positive"
            attachmentType={isWorking ? 'PbSO4' : 'none'}
            font={fApp}
          />

          <PoolHeaderBadge
            x={22}
            width={348}
            title="放电 · 原电池 (两极均增重)"
            variant="emerald"
            active={isDischarge}
            f={f}
          />
          <ExternalCircuit
            leftX={72}
            rightX={320}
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
              <circle cx={132 + tick * 124} cy={148} r="5" fill={CHEMISTRY_COLORS.cation} />
              <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
                H⁺→
              </text>
              <circle cx={260 - tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
              <text x={260 - tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
                ←SO₄²⁻
              </text>
            </g>
          )}

          <ElectrodeEquationCard
            x={196}
            y={334}
            width={384}
            formulaSize={12}
            leftPole="负极"
            leftFormula="Pb + SO₄²⁻ - 2e⁻ = PbSO₄↓"
            leftColor={CHEMISTRY_COLORS.negativePole}
            rightPole="正极"
            rightFormula="PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ = PbSO₄↓ + 2H₂O"
            rightColor={CHEMISTRY_COLORS.positivePole}
            f={f}
          />
        </g>

        {/* 右池：铅蓄电池充电态 (电解池) */}
        <g transform="translate(432, 212)" opacity={!isDischarge ? 1 : 0.45}>
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(SCENE_COLORS.reagent.acid, 0.78)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="稀 H₂SO₄ (浓度恢复)" color={CHEMISTRY_COLORS.acid} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="Pb"
            label="Pb"
            polarity="cathode"
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={26}
            height={205}
            material="PbO2"
            label="PbO₂"
            polarity="anode"
            font={fApp}
          />

          <PoolHeaderBadge
            x={22}
            width={348}
            title="充电 · 电解池 (电解再生)"
            variant="amber"
            active={!isDischarge}
            f={f}
          />
          <ExternalCircuit
            leftX={72}
            rightX={320}
            mode="dc-right-pos"
            electronDirection="right-to-left"
            showElectrons={showE}
            currentAmp={params.currentAmp}
            isWorking={isWorking}
            tick={tick}
            sceneScale={sceneScale}
            f={f}
          />

          {showI && isWorking && (
            <g>
              <circle cx={260 - tick * 124} cy={148} r="5" fill={CHEMISTRY_COLORS.cation} />
              <text x={260 - tick * 124} y={134} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
                ←H⁺
              </text>
              <circle cx={132 + tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
              <text x={132 + tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
                SO₄²⁻→
              </text>
            </g>
          )}

          <ElectrodeEquationCard
            x={196}
            y={334}
            width={384}
            formulaSize={12}
            leftPole="阴极"
            leftFormula="PbSO₄ + 2e⁻ = Pb + SO₄²⁻"
            leftColor={CHEMISTRY_COLORS.cathode}
            rightPole="阳极"
            rightFormula="PbSO₄ + 2H₂O - 2e⁻ = PbO₂ + 4H⁺ + SO₄²⁻"
            rightColor={CHEMISTRY_COLORS.anode}
            f={f}
          />
        </g>
      </>
    )
  }

  return (
    <>
      {/* 左池：全钒液流放电态 (原电池) */}
      <g transform="translate(16, 212)" opacity={isDischarge ? 1 : 0.45}>
        <rect
          x="12"
          y="26"
          width="368"
          height="290"
          rx="12"
          fill={withAlpha(SCENE_COLORS.container.beaker, 0.14)}
          stroke={isDischarge ? CHEMISTRY_COLORS.current : SCENE_COLORS.container.beakerBorder}
          strokeWidth={isDischarge ? '2.5' : '2'}
        />
        <rect x="16" y="72" width="174" height="240" rx="6" fill={withAlpha(CHEMISTRY_COLORS.cation, 0.2)} />
        <rect x="202" y="72" width="174" height="240" rx="6" fill={withAlpha(CHEMISTRY_COLORS.equilibrium, 0.22)} />
        <text x="103" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
          V²⁺(紫) → V³⁺(绿)
        </text>
        <text x="289" y="298" textAnchor="middle" fill={SCENE_COLORS.materials.wood} fontSize={f(13)} fontWeight="bold">
          VO₂⁺(黄) → VO²⁺(蓝)
        </text>

        {showMem && (
          <rect
            data-testid="membrane-highlight"
            x="184"
            y="28"
            width="24"
            height="224"
            rx="4"
            fill={withAlpha(CHEMISTRY_COLORS.current, 0.14)}
            stroke={CHEMISTRY_COLORS.current}
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        )}
        <IonMembraneApparatus x={196} y={28} height={224} membraneType="proton" ionLabel="" font={fApp} />

        <ElectrodePlateApparatus x={72} y={6} width={24} height={200} material="Carbon" label="C" polarity="negative" font={fApp} />
        <ElectrodePlateApparatus x={320} y={6} width={24} height={200} material="Carbon" label="C" polarity="positive" font={fApp} />

        <PoolHeaderBadge
          x={22}
          width={348}
          title="放电 · 原电池 (H⁺ 往正极)"
          variant="emerald"
          active={isDischarge}
          f={f}
        />
        <ExternalCircuit
          leftX={72}
          rightX={320}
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
            <circle cx={152 + tick * 88} cy={160} r="5" fill={CHEMISTRY_COLORS.cation} />
            <text x={152 + tick * 88} y={146} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              H⁺→
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={334}
          width={384}
          leftPole="负极"
          leftFormula="V²⁺ - e⁻ = V³⁺"
          leftColor={CHEMISTRY_COLORS.negativePole}
          rightPole="正极"
          rightFormula="VO₂⁺ + 2H⁺ + e⁻ = VO²⁺ + H₂O"
          rightColor={CHEMISTRY_COLORS.positivePole}
          f={f}
        />
      </g>

      {/* 右池：全钒液流充电态 (电解池) */}
      <g transform="translate(432, 212)" opacity={!isDischarge ? 1 : 0.45}>
        <rect
          x="12"
          y="26"
          width="368"
          height="290"
          rx="12"
          fill={withAlpha(SCENE_COLORS.container.beaker, 0.14)}
          stroke={!isDischarge ? CHEMISTRY_COLORS.anode : SCENE_COLORS.container.beakerBorder}
          strokeWidth={!isDischarge ? '2.5' : '2'}
        />
        <rect x="16" y="72" width="174" height="240" rx="6" fill={withAlpha(CHEMISTRY_COLORS.amount, 0.18)} />
        <rect x="202" y="72" width="174" height="240" rx="6" fill={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.2)} />
        <text x="103" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.amount} fontSize={f(13)} fontWeight="bold">
          V³⁺(绿) → V²⁺(紫)
        </text>
        <text x="289" y="298" textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(13)} fontWeight="bold">
          VO²⁺(蓝) → VO₂⁺(黄)
        </text>

        {showMem && (
          <rect
            data-testid="membrane-highlight"
            x="184"
            y="28"
            width="24"
            height="224"
            rx="4"
            fill={withAlpha(CHEMISTRY_COLORS.current, 0.14)}
            stroke={CHEMISTRY_COLORS.current}
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        )}
        <IonMembraneApparatus x={196} y={28} height={224} membraneType="proton" ionLabel="" font={fApp} />

        <ElectrodePlateApparatus x={72} y={6} width={24} height={200} material="Carbon" label="C" polarity="cathode" font={fApp} />
        <ElectrodePlateApparatus x={320} y={6} width={24} height={200} material="Carbon" label="C" polarity="anode" font={fApp} />

        <PoolHeaderBadge
          x={22}
          width={348}
          title="充电 · 电解池 (H⁺ 往阴极)"
          variant="amber"
          active={!isDischarge}
          f={f}
        />
        <ExternalCircuit
          leftX={72}
          rightX={320}
          mode="dc-right-pos"
          electronDirection="right-to-left"
          showElectrons={showE}
          currentAmp={params.currentAmp}
          isWorking={isWorking}
          tick={tick}
          sceneScale={sceneScale}
          f={f}
        />

        {showI && isWorking && (
          <g>
            <circle cx={240 - tick * 88} cy={160} r="5" fill={CHEMISTRY_COLORS.cation} />
            <text x={240 - tick * 88} y={146} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              ←H⁺
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={334}
          width={384}
          leftPole="阴极"
          leftFormula="V³⁺ + e⁻ = V²⁺"
          leftColor={CHEMISTRY_COLORS.cathode}
          rightPole="阳极"
          rightFormula="VO²⁺ + H₂O - e⁻ = VO₂⁺ + 2H⁺"
          rightColor={CHEMISTRY_COLORS.anode}
          f={f}
        />
      </g>
    </>
  )
}
