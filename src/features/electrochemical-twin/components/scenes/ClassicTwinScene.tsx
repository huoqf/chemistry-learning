/**
 * src/features/electrochemical-twin/components/scenes/ClassicTwinScene.tsx
 * 模式 0：经典双池基准对比（840×650 满幅布局，originY=212，大字号全宽双行反应卡）
 */

import React from 'react'
import {
  BeakerApparatus,
  ElectrodePlateApparatus,
  SaltBridgeApparatus,
} from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, PHENOMENON_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { ElectrochemicalParams, QuantResult } from '../../types'
import {
  ElectrodeEquationCard,
  ExternalCircuit,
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

export const ClassicTwinScene: React.FC<Props> = ({
  params,
  quantResult,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const subtype = params.classicSubtype ?? 0
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)
  const thinning = Math.min(8, quantResult.molesElectron * 18)
  const deposit = Math.min(8, quantResult.molesElectron * 18)

  if (subtype === 1) {
    return (
      <>
        {/* 左池：Mg-Al-NaOH 极性反转原电池 */}
        <g transform="translate(16, 212)">
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(SCENE_COLORS.reagent.base, 0.72)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="NaOH 溶液" color={CHEMISTRY_COLORS.base} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="Zn"
            label="Al"
            polarity="negative"
            thinningAmount={thinning}
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={26}
            height={205}
            material="Carbon"
            label="Mg"
            polarity="positive"
            font={fApp}
          />

          {isWorking && (
            <GasBubbles x={320} y={148} label="H₂↑" tick={tick} color={CHEMISTRY_COLORS.positivePole} f={f} labelOffsetX={-34} labelOffsetY={-58} />
          )}

          <PoolHeaderBadge x={16} width={360} title="极性反转原电池 · Al 负 / Mg 正" variant="galvanic" f={f} />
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
              <circle cx={260 - tick * 124} cy={148} r="5" fill={CHEMISTRY_COLORS.anion} />
              <text x={260 - tick * 124} y={134} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
                ←OH⁻
              </text>
              <circle cx={132 + tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.cation} />
              <text x={132 + tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
                Na⁺→
              </text>
            </g>
          )}

          <ElectrodeEquationCard
            x={196}
            y={334}
            width={384}
            leftPole="负极"
            leftFormula="Al + 4OH⁻ - 3e⁻ = [Al(OH)₄]⁻"
            leftColor={CHEMISTRY_COLORS.negativePole}
            rightPole="正极"
            rightFormula="2H₂O + 2e⁻ = H₂↑ + 2OH⁻"
            rightColor={CHEMISTRY_COLORS.positivePole}
            f={f}
          />
        </g>

        {/* 右池：粗铜电解精炼 */}
        <g transform="translate(432, 212)">
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.24)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="CuSO₄ 精炼液" color={CANVAS_COLORS.objectStroke} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="ImpureCu"
            label="粗铜"
            polarity="anode"
            thinningAmount={thinning}
            attachmentType="AnodeMud"
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={26}
            height={205}
            material="Cu"
            label="纯铜"
            polarity="cathode"
            depositThickness={deposit}
            font={fApp}
          />

          <PoolHeaderBadge x={16} width={360} title="粗铜电解精炼 · 活性阳极" variant="electrolytic" f={f} />
          <ExternalCircuit
            leftX={72}
            rightX={320}
            mode="dc-left-pos"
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
              <circle cx={132 + tick * 124} cy={148} r="5" fill={PHENOMENON_COLORS.cu2Plus} />
              <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(13)} fontWeight="bold">
                Cu²⁺→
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
            leftPole="阳极"
            leftFormula="Cu - 2e⁻ = Cu²⁺ (Zn/Fe 先溶)"
            leftColor={CHEMISTRY_COLORS.anode}
            rightPole="阴极"
            rightFormula="Cu²⁺ + 2e⁻ = Cu"
            rightColor={CHEMISTRY_COLORS.cathode}
            f={f}
          />
        </g>
      </>
    )
  }

  return (
    <>
      {/* 左池：标准双烧杯盐桥原电池 */}
      <g transform="translate(16, 212)">
        <BeakerApparatus
          x={4}
          y={26}
          width={176}
          height={290}
          fillLevel={0.72}
          fillColor={withAlpha(CANVAS_COLORS.trackHistory, 0.22)}
          font={fApp}
        />
        <SolutionFooterLabel x={92} y={298} text="ZnSO₄ 溶液" color={CANVAS_COLORS.labelTextLight} f={f} />

        <BeakerApparatus
          x={212}
          y={26}
          width={176}
          height={290}
          fillLevel={0.72}
          fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.26)}
          font={fApp}
        />
        <SolutionFooterLabel x={300} y={298} text="CuSO₄ 溶液" color={CANVAS_COLORS.objectStroke} f={f} />

        <SaltBridgeApparatus
          x={136}
          y={24}
          width={120}
          height={152}
          label="KCl 盐桥"
          font={fApp}
        />

        <ElectrodePlateApparatus
          x={56}
          y={6}
          width={24}
          height={200}
          material="Zn"
          label="Zn"
          polarity="negative"
          thinningAmount={thinning}
          font={fApp}
        />
        <ElectrodePlateApparatus
          x={336}
          y={6}
          width={24}
          height={200}
          material="Cu"
          label="Cu"
          polarity="positive"
          depositThickness={deposit}
          font={fApp}
        />

        <PoolHeaderBadge x={26} width={340} title="原电池 · 化学能→电能" variant="galvanic" f={f} />
        <ExternalCircuit
          leftX={56}
          rightX={336}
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
            <circle cx={138 - tick * 42} cy={190 + tick * 24} r="5" fill={CHEMISTRY_COLORS.anion} />
            <text x={126 - tick * 42} y={178 + tick * 24} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
              ←Cl⁻
            </text>
            <circle cx={254 + tick * 42} cy={190 + tick * 24} r="5" fill={CHEMISTRY_COLORS.cation} />
            <text x={266 + tick * 42} y={178 + tick * 24} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              K⁺→
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={334}
          width={384}
          leftPole="负极"
          leftFormula="Zn - 2e⁻ = Zn²⁺"
          leftColor={CHEMISTRY_COLORS.negativePole}
          rightPole="正极"
          rightFormula="Cu²⁺ + 2e⁻ = Cu"
          rightColor={CHEMISTRY_COLORS.positivePole}
          f={f}
        />
      </g>

      {/* 右池：外接电解池 */}
      <g transform="translate(432, 212)">
        <BeakerApparatus
          x={12}
          y={26}
          width={368}
          height={290}
          fillLevel={0.72}
          fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.26)}
          font={fApp}
        />
        <SolutionFooterLabel x={196} y={298} text="CuSO₄ 电解液" color={CANVAS_COLORS.objectStroke} f={f} />

        <ElectrodePlateApparatus
          x={72}
          y={6}
          width={26}
          height={205}
          material="Carbon"
          label="石墨 C"
          polarity="anode"
          font={fApp}
        />
        <ElectrodePlateApparatus
          x={320}
          y={6}
          width={26}
          height={205}
          material="Cu"
          label="Cu"
          polarity="cathode"
          depositThickness={deposit}
          font={fApp}
        />

        {isWorking && (
          <GasBubbles x={72} y={148} label="O₂↑" tick={tick} color={CHEMISTRY_COLORS.amount} f={f} labelOffsetX={34} labelOffsetY={-58} />
        )}

        <PoolHeaderBadge x={26} width={340} title="电解池 · 电能→化学能" variant="electrolytic" f={f} />
        <ExternalCircuit
          leftX={72}
          rightX={320}
          mode="dc-left-pos"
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
            <circle cx={132 + tick * 124} cy={148} r="5" fill={PHENOMENON_COLORS.cu2Plus} />
            <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(13)} fontWeight="bold">
              Cu²⁺→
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
          leftPole="阳极"
          leftFormula="2H₂O - 4e⁻ = O₂↑ + 4H⁺"
          leftColor={CHEMISTRY_COLORS.anode}
          rightPole="阴极"
          rightFormula="Cu²⁺ + 2e⁻ = Cu"
          rightColor={CHEMISTRY_COLORS.cathode}
          f={f}
        />
      </g>
    </>
  )
}
