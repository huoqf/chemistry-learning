/**
 * src/features/electrochemical-twin/components/scenes/MembraneCellScene.tsx
 * 模式 2：工业离子交换膜与四室双极膜 (BPM) 电解槽（840×650 满幅布局，originY=212）
 */

import React from 'react'
import { ElectrodePlateApparatus, IonMembraneApparatus } from '@/components/Chemistry'
import { CANVAS_COLORS, CHEMISTRY_COLORS, PHENOMENON_COLORS, SCENE_COLORS, withAlpha } from '@/theme'
import type { SceneScale } from '@/scene'
import type { ElectrochemicalParams } from '../../types'
import {
  ElectrodeEquationCard,
  ExternalCircuit,
  GasBubbles,
  PoolHeaderBadge,
} from './ElectrochemicalSharedSvg'
import { makeApparatusFont, type FontScaler } from './svgFont'

interface Props {
  params: ElectrochemicalParams
  tick: number
  isPlaying?: boolean
  sceneScale: SceneScale
  f: FontScaler
}

export const MembraneCellScene: React.FC<Props> = ({
  params,
  tick,
  isPlaying = false,
  sceneScale,
  f,
}) => {
  const isBPM = params.membraneType === 3
  const showE = params.showElectrons === 1
  const showI = params.showIons === 1
  const showMem = params.showMembraneFlow === 1
  const isWorking = Boolean(isPlaying) || params.timeSec > 0
  const fApp = makeApparatusFont(f)

  return (
    <g transform="translate(40, 212)">
      <rect
        x="0"
        y="26"
        width="760"
        height="290"
        rx="12"
        fill={withAlpha(SCENE_COLORS.container.beaker, 0.14)}
        stroke={SCENE_COLORS.container.beakerBorder}
        strokeWidth="2.5"
      />
      <rect x="-4" y="22" width="768" height="7" rx="3" fill={CANVAS_COLORS.trackHistory} opacity={0.6} />

      {isBPM ? (
        <>
          <rect x="6" y="72" width="176" height="238" rx="6" fill={withAlpha(CHEMISTRY_COLORS.cation, 0.12)} />
          <rect x="198" y="72" width="176" height="238" rx="4" fill={withAlpha(CHEMISTRY_COLORS.acid, 0.12)} />
          <rect x="386" y="72" width="176" height="238" rx="4" fill={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.12)} />
          <rect x="576" y="72" width="178" height="238" rx="6" fill={withAlpha(CHEMISTRY_COLORS.amount, 0.15)} />

          <text x="94" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
            阳极室 (O₂)
          </text>
          <text x="286" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.acid} fontSize={f(13)} fontWeight="bold">
            酸室 (HCl)
          </text>
          <text x="474" y="298" textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(13)} fontWeight="bold">
            原料室 (NaCl)
          </text>
          <text x="665" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.amount} fontSize={f(13)} fontWeight="bold">
            碱室 (NaOH)
          </text>

          {showMem && (
            <rect
              data-testid="membrane-highlight"
              x="178"
              y="32"
              width="24"
              height="248"
              rx="4"
              fill={withAlpha(CHEMISTRY_COLORS.cation, 0.14)}
              stroke={CHEMISTRY_COLORS.cation}
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          )}
          <rect
            x="184"
            y="36"
            width="12"
            height="242"
            rx="3"
            fill={CHEMISTRY_COLORS.cation}
            stroke={showMem ? CANVAS_COLORS.labelText : CHEMISTRY_COLORS.cation}
            strokeDasharray="4 2"
            strokeWidth={showMem ? '2.2' : '1.5'}
          />
          <text x="190" y="14" textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(12.5)} fontWeight="bold">
            双极膜 BPM
          </text>

          <text x="380" y="14" textAnchor="middle" fill={CHEMISTRY_COLORS.anode} fontSize={f(12.5)} fontWeight="bold">
            AEM (透 Cl⁻)
          </text>
          {showMem && (
            <rect
              data-testid="membrane-highlight"
              x="368"
              y="28"
              width="24"
              height="224"
              rx="4"
              fill={withAlpha(CHEMISTRY_COLORS.anode, 0.14)}
              stroke={CHEMISTRY_COLORS.anode}
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          )}
          <IonMembraneApparatus x={380} y={28} height={224} membraneType="anion" ionLabel="" font={fApp} />

          <text x="570" y="14" textAnchor="middle" fill={CHEMISTRY_COLORS.cathode} fontSize={f(12.5)} fontWeight="bold">
            CEM (透 Na⁺)
          </text>
          {showMem && (
            <rect
              data-testid="membrane-highlight"
              x="558"
              y="28"
              width="24"
              height="224"
              rx="4"
              fill={withAlpha(CHEMISTRY_COLORS.cathode, 0.14)}
              stroke={CHEMISTRY_COLORS.cathode}
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          )}
          <IonMembraneApparatus x={570} y={28} height={224} membraneType="cation" ionLabel="" font={fApp} />
        </>
      ) : (
        <>
          <rect x="6" y="72" width="368" height="238" rx="6" fill={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.16)} />
          <rect x="386" y="72" width="368" height="238" rx="6" fill={withAlpha(CHEMISTRY_COLORS.amount, 0.16)} />
          <text x="190" y="298" textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(14)} fontWeight="bold">
            阳极室 · 饱和 NaCl
          </text>
          <text x="570" y="298" textAnchor="middle" fill={CHEMISTRY_COLORS.amount} fontSize={f(14)} fontWeight="bold">
            阴极室 · NaOH 溶液
          </text>

          {params.membraneType === 0 ? (
            <g>
              {showMem && (
                <rect
                  data-testid="membrane-highlight"
                  x="368"
                  y="32"
                  width="24"
                  height="248"
                  rx="4"
                  fill={withAlpha(SCENE_COLORS.materials.wood, 0.14)}
                  stroke={SCENE_COLORS.materials.wood}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
              <rect
                x="374"
                y="36"
                width="12"
                height="242"
                rx="3"
                fill={CHEMISTRY_COLORS.equilibrium}
                stroke={showMem ? SCENE_COLORS.materials.wood : CHEMISTRY_COLORS.anion}
                strokeWidth={showMem ? '2.2' : '1.5'}
              />
              <text x="380" y="14" textAnchor="middle" fill={SCENE_COLORS.materials.wood} fontSize={f(13.5)} fontWeight="bold">
                多孔隔膜 (无选择性)
              </text>
            </g>
          ) : (
            <g>
              <text
                x="380"
                y="14"
                textAnchor="middle"
                fill={params.membraneType === 1 ? CHEMISTRY_COLORS.cathode : CHEMISTRY_COLORS.anode}
                fontSize={f(13.5)}
                fontWeight="bold"
              >
                {params.membraneType === 1 ? '只透 Na⁺ (阻隔 OH⁻/Cl⁻)' : '反例：透 OH⁻/Cl⁻ 致副反应'}
              </text>
              {showMem && (
                <rect
                  data-testid="membrane-highlight"
                  x="368"
                  y="28"
                  width="24"
                  height="224"
                  rx="4"
                  fill={withAlpha(params.membraneType === 1 ? CHEMISTRY_COLORS.cathode : CHEMISTRY_COLORS.anode, 0.14)}
                  stroke={params.membraneType === 1 ? CHEMISTRY_COLORS.cathode : CHEMISTRY_COLORS.anode}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
              <IonMembraneApparatus
                x={380}
                y={28}
                height={224}
                membraneType={params.membraneType === 1 ? 'cation' : 'anion'}
                ionLabel=""
                font={fApp}
              />
            </g>
          )}
        </>
      )}

      <ElectrodePlateApparatus
        x={86}
        y={6}
        width={28}
        height={205}
        material="Carbon"
        label={isBPM ? '惰性极' : '石墨 C'}
        polarity="anode"
        font={fApp}
      />
      <ElectrodePlateApparatus
        x={674}
        y={6}
        width={28}
        height={205}
        material="Pt"
        label="Fe / C"
        polarity="cathode"
        font={fApp}
      />

      <PoolHeaderBadge
        x={170}
        width={420}
        title={isBPM ? '四室双极膜电渗析制酸碱' : '氯碱工业 · 离子膜电解池'}
        variant="electrolytic"
        f={f}
      />
      <ExternalCircuit
        leftX={86}
        rightX={674}
        mode="dc-left-pos"
        electronDirection="left-to-right"
        showElectrons={showE}
        currentAmp={params.currentAmp}
        isWorking={isWorking}
        tick={tick}
        sceneScale={sceneScale}
        f={f}
      />

      {isWorking && (
        <>
          <GasBubbles
            x={86}
            y={148}
            label={isBPM ? 'O₂↑' : 'Cl₂↑'}
            tick={tick}
            color={isBPM ? CHEMISTRY_COLORS.amount : PHENOMENON_COLORS.cl2Gas}
            f={f}
            labelOffsetX={36}
            labelOffsetY={-58}
          />
          <GasBubbles
            x={674}
            y={148}
            label="H₂↑"
            tick={tick}
            color={CHEMISTRY_COLORS.cathode}
            f={f}
            labelOffsetX={-36}
            labelOffsetY={-58}
          />
        </>
      )}

      {showI && isWorking && params.membraneType === 0 && (
        <g>
          <circle cx={315 + tick * 130} cy={146} r="5" fill={CHEMISTRY_COLORS.cation} />
          <text x={315 + tick * 130} y={132} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13)} fontWeight="bold">
            Na⁺→
          </text>
          <circle cx={445 - tick * 130} cy={196} r="5" fill={CHEMISTRY_COLORS.anion} />
          <text x={445 - tick * 130} y={182} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(13)} fontWeight="bold">
            ←Cl⁻/OH⁻ (混合)
          </text>
        </g>
      )}
      {showI && isWorking && params.membraneType === 1 && (
        <g>
          <circle cx={315 + tick * 130} cy={168} r="5" fill={CHEMISTRY_COLORS.cation} />
          <text x={315 + tick * 130} y={154} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(13.5)} fontWeight="bold">
            Na⁺→
          </text>
        </g>
      )}
      {showI && isWorking && params.membraneType === 2 && (
        <g>
          <circle cx={445 - tick * 130} cy={168} r="5" fill={CHEMISTRY_COLORS.anode} />
          <text x={445 - tick * 130} y={154} textAnchor="middle" fill={CHEMISTRY_COLORS.anode} fontSize={f(13)} fontWeight="bold">
            ←OH⁻/Cl⁻ (副反应)
          </text>
        </g>
      )}
      {showI && isWorking && params.membraneType === 3 && (
        <g>
          <circle cx={180 - tick * 42} cy={136} r="4.5" fill={CHEMISTRY_COLORS.anion} />
          <text x={170 - tick * 42} y={124} textAnchor="middle" fill={CHEMISTRY_COLORS.anion} fontSize={f(12.5)} fontWeight="bold">
            ←OH⁻
          </text>
          <circle cx={202 + tick * 72} cy={166} r="4.5" fill={CHEMISTRY_COLORS.cation} />
          <text x={210 + tick * 72} y={154} textAnchor="middle" fill={CHEMISTRY_COLORS.cation} fontSize={f(12.5)} fontWeight="bold">
            H⁺→
          </text>
          <circle cx={426 - tick * 88} cy={208} r="4.5" fill={CANVAS_COLORS.objectStroke} />
          <text x={420 - tick * 88} y={196} textAnchor="middle" fill={CANVAS_COLORS.objectStroke} fontSize={f(12.5)} fontWeight="bold">
            ←Cl⁻
          </text>
          <circle cx={524 + tick * 88} cy={166} r="4.5" fill={CHEMISTRY_COLORS.amount} />
          <text x={530 + tick * 88} y={154} textAnchor="middle" fill={CHEMISTRY_COLORS.amount} fontSize={f(12.5)} fontWeight="bold">
            Na⁺→
          </text>
        </g>
      )}

      <ElectrodeEquationCard
        x={380}
        y={334}
        width={680}
        formulaSize={14.5}
        leftPole="阳极"
        leftFormula={isBPM ? '4OH⁻ - 4e⁻ = O₂↑ + 2H₂O' : '2Cl⁻ - 2e⁻ = Cl₂↑'}
        leftColor={CHEMISTRY_COLORS.anode}
        rightPole="阴极"
        rightFormula="2H₂O + 2e⁻ = H₂↑ + 2OH⁻"
        rightColor={CHEMISTRY_COLORS.cathode}
        f={f}
      />
    </g>
  )
}
