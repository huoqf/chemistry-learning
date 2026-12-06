/**
 * src/features/electrochemical-twin/components/scenes/CorrosionProtectionScene.tsx
 * 模式 5：金属电化学腐蚀与防护双池对比（840×650 满幅布局，originY=212）
 */

import React from 'react'
import { BeakerApparatus, ElectrodePlateApparatus } from '@/components/Chemistry'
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

export const CorrosionProtectionScene: React.FC<Props> = ({
  params,
  quantResult,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const isProtection = (params.corrosionSubtype ?? 0) === 1
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)
  const znThinning = Math.min(9, quantResult.molesElectron * 18)
  const rustOpacity = Math.min(0.95, 0.25 + quantResult.molesElectron * 1.5)

  if (isProtection) {
    return (
      <>
        {/* 左池：牺牲阳极法 (原电池) */}
        <g transform="translate(16, 212)">
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.16)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="海水环境" color={CANVAS_COLORS.objectStroke} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="Zn"
            label="Zn 块"
            polarity="negative"
            thinningAmount={znThinning}
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={28}
            height={205}
            material="Pb"
            label="钢铁 Fe"
            polarity="positive"
            font={fApp}
          />

          <PoolHeaderBadge x={26} width={340} title="牺牲阳极法 · 原电池" variant="emerald" f={f} />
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
                Na⁺→
              </text>
              <circle cx={260 - tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
              <text x={260 - tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
                ←Cl⁻/OH⁻
              </text>
            </g>
          )}

          <ElectrodeEquationCard
            x={196}
            y={334}
            width={384}
            leftPole="负极"
            leftFormula="Zn - 2e⁻ = Zn²⁺ (牺牲腐蚀)"
            leftColor={CHEMISTRY_COLORS.negativePole}
            rightPole="正极"
            rightFormula="O₂ + 2H₂O + 4e⁻ = 4OH⁻ (Fe 受护)"
            rightColor={CHEMISTRY_COLORS.positivePole}
            f={f}
          />
        </g>

        {/* 右池：外加电流法 (电解池) */}
        <g transform="translate(432, 212)">
          <BeakerApparatus
            x={12}
            y={26}
            width={368}
            height={290}
            fillLevel={0.72}
            fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.16)}
            font={fApp}
          />
          <SolutionFooterLabel x={196} y={298} text="海水环境" color={CANVAS_COLORS.objectStroke} f={f} />

          <ElectrodePlateApparatus
            x={72}
            y={6}
            width={26}
            height={205}
            material="Carbon"
            label="辅助阳极"
            polarity="anode"
            font={fApp}
          />
          <ElectrodePlateApparatus
            x={320}
            y={6}
            width={28}
            height={205}
            material="Pb"
            label="钢铁 Fe"
            polarity="cathode"
            font={fApp}
          />

          {isWorking && (
            <GasBubbles x={72} y={148} label="O₂↑" tick={tick} color={CHEMISTRY_COLORS.amount} f={f} labelOffsetX={34} labelOffsetY={-58} />
          )}

          <PoolHeaderBadge x={26} width={340} title="外加电流法 · 电解池" variant="electrolytic" f={f} />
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
              <circle cx={132 + tick * 124} cy={148} r="5" fill={CHEMISTRY_COLORS.cation} />
              <text x={132 + tick * 124} y={134} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
                Na⁺→
              </text>
              <circle cx={260 - tick * 124} cy={192} r="5" fill={CHEMISTRY_COLORS.anion} />
              <text x={260 - tick * 124} y={178} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
                ←Cl⁻/OH⁻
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
            rightFormula="O₂ + 2H₂O + 4e⁻ = 4OH⁻ (Fe 受护)"
            rightColor={CHEMISTRY_COLORS.cathode}
            f={f}
          />
        </g>
      </>
    )
  }

  // 子模式 0：教材经典“钢铁基体 + 碳杂质 + 表面水膜”微原电池剖面
  return (
    <>
      {/* 左图：酸性水膜析氢腐蚀 */}
      <g transform="translate(16, 212)">
        <PoolHeaderBadge x={26} y={-194} width={340} title="析氢腐蚀 · 酸性水膜" variant="amber" f={f} />

        <text x="196" y="-124" textAnchor="middle" fill={CHEMISTRY_COLORS.acid} fontSize={f(14)} fontWeight="bold">
          酸性水膜 (pH 较低，H⁺ 放电)
        </text>

        <path
          d="M 16 186 Q 196 -176 376 186 Z"
          fill={withAlpha(SCENE_COLORS.reagent.acid, 0.72)}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth="2.2"
        />

        <rect
          x="12"
          y="186"
          width="368"
          height="128"
          rx="10"
          fill={SCENE_COLORS.materials.iron}
          stroke={CANVAS_COLORS.labelText}
          strokeWidth="2.2"
        />
        <text x="116" y="286" textAnchor="middle" fill={CANVAS_COLORS.white} fontSize={f(14)} fontWeight="bold">
          钢铁基体 Fe (负极)
        </text>

        <ellipse cx="284" cy="186" rx="38" ry="14" fill={CANVAS_COLORS.labelText} stroke={CANVAS_COLORS.white} strokeWidth="1.4" />
        <text x="284" y="224" textAnchor="middle" fill={CANVAS_COLORS.white} fontSize={f(13)} fontWeight="bold">
          C 杂质 (正极)
        </text>

        {showE && isWorking && (
          <g>
            <line x1="106" y1="244" x2="272" y2="200" stroke={CHEMISTRY_COLORS.electron} strokeWidth="2.6" strokeDasharray="5 3" />
            <circle cx={106 + tick * 166} cy={244 - tick * 44} r="4.8" fill={CHEMISTRY_COLORS.electron} />
            <text x="172" y="242" textAnchor="middle" fill={CHEMISTRY_COLORS.electron} fontSize={f(13)} fontWeight="bold">
              e⁻ →
            </text>
          </g>
        )}

        {showI && isWorking && (
          <g>
            <circle cx="96" cy={166 - tick * 40} r="4.8" fill={CHEMISTRY_COLORS.cation} />
            <text x="96" y={152 - tick * 40} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              Fe²⁺↑
            </text>
            <circle cx={162 + tick * 86} cy={126} r="4.8" fill={CHEMISTRY_COLORS.acid} />
            <text x={162 + tick * 86} y={112} textAnchor="middle" fill={CHEMISTRY_COLORS.acid} fontSize={f(13)} fontWeight="bold">
              H⁺→
            </text>
          </g>
        )}

        {isWorking && (
          <GasBubbles x={284} y={148} label="H₂↑" tick={tick} color={CHEMISTRY_COLORS.positivePole} f={f} labelOffsetY={-120} />
        )}

        <ElectrodeEquationCard
          x={196}
          y={334}
          width={384}
          leftPole="负极"
          leftFormula="Fe - 2e⁻ = Fe²⁺"
          leftColor={CHEMISTRY_COLORS.negativePole}
          rightPole="正极"
          rightFormula="2H⁺ + 2e⁻ = H₂↑"
          rightColor={CHEMISTRY_COLORS.positivePole}
          f={f}
        />
      </g>

      {/* 右图：中性/弱酸性水膜吸氧腐蚀 */}
      <g transform="translate(432, 212)">
        <PoolHeaderBadge x={26} y={-194} width={340} title="吸氧腐蚀 · 中性/弱酸水膜" variant="galvanic" f={f} />

        <text x="196" y="-124" textAnchor="middle" fill={CHEMISTRY_COLORS.oxidant} fontSize={f(14)} fontWeight="bold">
          空气中 O₂ ↓ 溶入中性/弱酸性水膜
        </text>

        <path
          d="M 16 186 Q 196 -176 376 186 Z"
          fill={withAlpha(SCENE_COLORS.reagent.solution, 0.78)}
          stroke={SCENE_COLORS.container.beakerBorder}
          strokeWidth="2.2"
        />

        {/* 红褐色铁锈层置于基体表层界面，离子在上方泳道互不遮挡 */}
        <ellipse
          cx="176"
          cy="178"
          rx="56"
          ry="11"
          fill={SCENE_COLORS.reagentCharacteristic.fePptRedBrown}
          opacity={rustOpacity}
        />
        <text x="176" y="160" textAnchor="middle" fill={SCENE_COLORS.reagentCharacteristic.fePptRedBrown} fontSize={f(12.5)} fontWeight="bold">
          Fe(OH)₃ → 铁锈
        </text>

        <rect
          x="12"
          y="186"
          width="368"
          height="128"
          rx="10"
          fill={SCENE_COLORS.materials.iron}
          stroke={CANVAS_COLORS.labelText}
          strokeWidth="2.2"
        />
        <text x="116" y="286" textAnchor="middle" fill={CANVAS_COLORS.white} fontSize={f(14)} fontWeight="bold">
          钢铁基体 Fe (负极)
        </text>

        <ellipse cx="284" cy="186" rx="38" ry="14" fill={CANVAS_COLORS.labelText} stroke={CANVAS_COLORS.white} strokeWidth="1.4" />
        <text x="284" y="224" textAnchor="middle" fill={CANVAS_COLORS.white} fontSize={f(13)} fontWeight="bold">
          C 杂质 (正极)
        </text>

        {showE && isWorking && (
          <g>
            <line x1="106" y1="244" x2="272" y2="200" stroke={CHEMISTRY_COLORS.electron} strokeWidth="2.6" strokeDasharray="5 3" />
            <circle cx={106 + tick * 166} cy={244 - tick * 44} r="4.8" fill={CHEMISTRY_COLORS.electron} />
            <text x="172" y="242" textAnchor="middle" fill={CHEMISTRY_COLORS.electron} fontSize={f(13)} fontWeight="bold">
              e⁻ →
            </text>
          </g>
        )}

        {showI && isWorking && (
          <g>
            <circle cx={96 + tick * 64} cy={104} r="4.8" fill={CHEMISTRY_COLORS.cation} />
            <text x={96 + tick * 64} y={90} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
              Fe²⁺→
            </text>
            <circle cx={276 - tick * 68} cy={104} r="4.8" fill={CHEMISTRY_COLORS.anion} />
            <text x={276 - tick * 68} y={90} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
              ←OH⁻
            </text>
          </g>
        )}

        <ElectrodeEquationCard
          x={196}
          y={334}
          width={384}
          leftPole="负极"
          leftFormula="Fe - 2e⁻ = Fe²⁺"
          leftColor={CHEMISTRY_COLORS.negativePole}
          rightPole="正极"
          rightFormula="O₂ + 2H₂O + 4e⁻ = 4OH⁻"
          rightColor={CHEMISTRY_COLORS.positivePole}
          f={f}
        />
      </g>
    </>
  )
}
