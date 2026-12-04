import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  TestTubeApparatus,
  TestTubeRackApparatus,
  BeakerApparatus,
  AlcoholLampApparatus,
  TripodMeshApparatus,
  IronSupportApparatus,
  GlassTubingConnectionApparatus,
} from '@/components/Chemistry'
import {
  getAlcoholLampPlacement,
  getBeakerLiquidSurfaceY,
  getTestTubeLiquidSurfaceY,
} from '../../utils/apparatusGeometry'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function InorganicGasRedoxScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. SO2 vs Cl2 漂白品红加热对比（铁夹夹持左外壁 + 酒精灯外焰紧贴管底 + 通气导管）
  if (card.sceneType === 'bleach-heating') {
    const baseY = 505
    const tubeY = 95
    const tubeH = 275
    const tubeW = 90
    const liquidY = getTestTubeLiquidSurfaceY(tubeY, tubeH, 0.32, tubeW)
    const bubbleY = liquidY + 42 - ((time * 38) % 34)
    const lampPlace = getAlcoholLampPlacement(tubeY + tubeH, baseY, 115)

    const bleachAlpha = stage === 0 ? 0.78 : stage === 1 ? 0.78 * (1 - tStage) : 0
    const so2Color =
      stage === 2
        ? withAlpha(colors.danger[500], 0.78 * tStage)
        : withAlpha(colors.danger[500], bleachAlpha)
    const cl2Color =
      stage === 2
        ? withAlpha(SCENE_COLORS.reagent.solution, 0.25)
        : withAlpha(colors.danger[500], bleachAlpha)

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        {/* 左侧：SO2 */}
        <text x="225" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          通入 SO₂ 试管
        </text>
        <IronSupportApparatus
          x={85}
          y={95}
          width={95}
          height={baseY - 95}
          baseAlign="right"
          hasClamp={true}
          clampSide="right"
          targetClampPoint={{ x: 176, y: 175 }}
          font={font}
        />
        <TestTubeApparatus x={180} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.32} fillColor={so2Color} font={font} />
        {stage <= 1 && (
          <>
            <GlassTubingConnectionApparatus
              x={0}
              y={0}
              customPathD={`M 110 72 L 225 72 L 225 ${liquidY + 46}`}
              tubeWidth={7}
              lineCap="butt"
              font={font}
            />
            <circle cx={225} cy={bubbleY} r="4.5" fill={colors.neutral.white} stroke={colors.primary[500]} strokeWidth="1.5" />
          </>
        )}
        {lampPlace.blockHeight > 0 && (
          <rect x={185} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={175} y={lampPlace.lampY} width={100} height={115} lit={stage === 2} font={font} />
        <text x="225" y="555" textAnchor="middle" fill={stage === 2 && isRevealed ? colors.danger[600] : colors.neutral[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '红色品红溶液 (≤ 1/3)'}
          {stage === 1 && '褪为无色'}
          {stage === 2 && (isRevealed ? '加热复红（可逆结合）' : '加热后颜色变化')}
        </text>

        {/* 右侧：Cl2 */}
        <text x="615" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          通入 Cl₂ 试管
        </text>
        <IronSupportApparatus
          x={475}
          y={95}
          width={95}
          height={baseY - 95}
          baseAlign="right"
          hasClamp={true}
          clampSide="right"
          targetClampPoint={{ x: 566, y: 175 }}
          font={font}
        />
        <TestTubeApparatus x={570} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.32} fillColor={cl2Color} font={font} />
        {stage <= 1 && (
          <>
            <GlassTubingConnectionApparatus
              x={0}
              y={0}
              customPathD={`M 500 72 L 615 72 L 615 ${liquidY + 46}`}
              tubeWidth={7}
              lineCap="butt"
              font={font}
            />
            <circle cx={615} cy={bubbleY} r="4.5" fill={colors.neutral.white} stroke={colors.success[600]} strokeWidth="1.5" />
          </>
        )}
        {lampPlace.blockHeight > 0 && (
          <rect x={575} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={565} y={lampPlace.lampY} width={100} height={115} lit={stage === 2} font={font} />
        <text x="615" y="555" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '红色品红溶液 (≤ 1/3)'}
          {stage === 1 && '褪为无色'}
          {stage === 2 && (isRevealed ? '加热不复红（不可逆氧化）' : '加热后颜色变化')}
        </text>
      </g>
    )
  }

  // 2. 等物质的量 SO2 + Cl2 混合（双壁 Y 形三通导管通入液面下 + 试管架）
  if (card.sceneType === 'bleach-mix') {
    const baseY = 465
    const tubeY = baseY - 300
    const tubeH = 300
    const tubeW = 100
    const liquidY = getTestTubeLiquidSurfaceY(tubeY, tubeH, 0.58, tubeW)
    const tipY = liquidY + 75
    const bubbleOffset = (time * 38) % 62

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        {/* 左侧双气体进气管源 */}
        <rect x="65" y="125" width="160" height="68" rx="12" fill={withAlpha(colors.primary[500], 0.1)} stroke={colors.primary[400]} strokeWidth="2.5" />
        <text x="145" y="156" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">1 mol SO₂</text>
        <text x="145" y="180" textAnchor="middle" fill={colors.neutral[600]} fontSize={font(13)}>还原性气体</text>

        <rect x="65" y="265" width="160" height="68" rx="12" fill={withAlpha(colors.success[500], 0.1)} stroke={colors.success[500]} strokeWidth="2.5" />
        <text x="145" y="296" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">1 mol Cl₂</text>
        <text x="145" y="320" textAnchor="middle" fill={colors.neutral[600]} fontSize={font(13)}>氧化性气体</text>

        {/* Y 形三通双壁玻璃导气管：汇合后直插品红溶液液面下 */}
        <GlassTubingConnectionApparatus
          x={0}
          y={0}
          customPathD="M 225 159 L 330 159 L 370 229"
          tubeWidth={8}
          font={font}
        />
        <GlassTubingConnectionApparatus
          x={0}
          y={0}
          customPathD="M 225 299 L 330 299 L 370 229"
          tubeWidth={8}
          font={font}
        />
        <GlassTubingConnectionApparatus
          x={0}
          y={0}
          customPathD={`M 370 229 L 470 229 L 470 112 L 645 112 L 645 ${tipY}`}
          tubeWidth={8}
          lineCap="butt"
          font={font}
        />
        <circle cx="370" cy="229" r="7" fill={withAlpha(SCENE_COLORS.materials.glass, 0.9)} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth="2.5" />

        <text x="450" y="92" textAnchor="middle" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
          {stage >= 1 && isRevealed ? '1:1 混合通水生成 H₂SO₄ + 2HCl' : '等摩尔混合通入溶液'}
        </text>

        {/* 右侧试管架 + 品红溶液试管 */}
        <text x="645" y="150" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
          品红溶液
        </text>
        <TestTubeRackApparatus x={570} y={baseY - 115} width={150} height={115} slots={1} font={font} />
        <TestTubeApparatus
          x={595}
          y={tubeY}
          width={tubeW}
          height={tubeH}
          fillLevel={0.58}
          fillColor={withAlpha(colors.danger[500], 0.76)}
          font={font}
        />
        {stage >= 1 && (
          <circle cx={645} cy={tipY - 6 - bubbleOffset} r="5.5" fill={colors.neutral.white} stroke={colors.neutral[500]} strokeWidth="1.2" opacity="0.92" />
        )}
        <text x="420" y="528" textAnchor="middle" fill={isRevealed ? colors.danger[700] : colors.neutral[700]} fontSize={font(16)} fontWeight="bold">
          {isRevealed ? 'SO₂ + Cl₂ + 2H₂O = H₂SO₄ + 2HCl · 溶液不褪色' : '观察品红溶液颜色变化'}
        </text>
      </g>
    )
  }

  // 3. SO2 vs CO2 鉴别（试管架支撑 + 双壁导气管伸入液面下冒泡）
  if (card.sceneType === 'so2-co2-compare') {
    const baseY = 435
    const tubeY = baseY - 280
    const tubeH = 280
    const tubeW = 80
    const liquidY = getTestTubeLiquidSurfaceY(tubeY, tubeH, 0.58, tubeW)
    const tipY = liquidY + 55
    const bubbleDy = (time * 36) % 45
    const limePpt = stage === 0 ? 0 : 0.28 * (stage === 1 ? tStage : 1)
    const kmno4Alpha = stage === 0 ? 0.82 : stage === 1 ? 0.82 * (1 - tStage) : 0.08

    const tubes = [
      { cx: 140, gas: 'SO₂', x: 100 },
      { cx: 290, gas: 'CO₂', x: 250 },
      { cx: 550, gas: 'SO₂', x: 510 },
      { cx: 700, gas: 'CO₂', x: 660 },
    ]

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="215" y="48" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          通入澄清石灰水
        </text>
        <text x="625" y="48" textAnchor="middle" fill={colors.accent[700]} fontSize={font(18)} fontWeight="bold">
          通入酸性 KMnO₄ 溶液
        </text>

        <TestTubeRackApparatus x={75} y={baseY - 105} width={280} height={105} slots={2} font={font} />
        <TestTubeRackApparatus x={485} y={baseY - 105} width={280} height={105} slots={2} font={font} />

        {tubes.map((t, idx) => (
          <g key={idx}>
            <text x={t.cx} y="82" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">
              {t.gas}
            </text>
            <GlassTubingConnectionApparatus
              x={0}
              y={0}
              customPathD={`M ${t.cx - 28} 96 L ${t.cx} 96 L ${t.cx} ${tipY}`}
              tubeWidth={6}
              lineCap="butt"
              font={font}
            />
          </g>
        ))}

        <TestTubeApparatus x={100} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.58} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)} precipitateLevel={limePpt} precipitateColor={SCENE_COLORS.reagent.precipitate} font={font} />
        <TestTubeApparatus x={250} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.58} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)} precipitateLevel={limePpt} precipitateColor={SCENE_COLORS.reagent.precipitate} font={font} />
        <TestTubeApparatus x={510} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.58} fillColor={withAlpha(colors.accent[600], kmno4Alpha)} font={font} />
        <TestTubeApparatus x={660} y={tubeY} width={tubeW} height={tubeH} fillLevel={0.58} fillColor={withAlpha(colors.accent[600], 0.82)} font={font} />

        {stage >= 1 &&
          tubes.map((t, idx) => (
            <circle key={`b-${idx}`} cx={t.cx} cy={tipY - 6 - bubbleDy} r="4.5" fill={colors.neutral.white} stroke={colors.neutral[500]} strokeWidth="1" />
          ))}

        <text x="140" y="485" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(15)} fontWeight="bold">
          {stage === 0 ? '澄清溶液' : 'CaSO₃↓ 变浑浊'}
        </text>
        <text x="290" y="485" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(15)} fontWeight="bold">
          {stage === 0 ? '澄清溶液' : 'CaCO₃↓ 变浑浊'}
        </text>
        <text x="550" y="485" textAnchor="middle" fill={stage === 0 ? colors.accent[700] : colors.success[700]} fontSize={font(15)} fontWeight="bold">
          {stage === 0 ? '紫红色' : isRevealed ? '褪色（还原性）' : '紫红色褪去'}
        </text>
        <text x="700" y="485" textAnchor="middle" fill={colors.neutral[600]} fontSize={font(15)} fontWeight="bold">
          不褪色
        </text>
      </g>
    )
  }

  // 4. 常温钝化与加热破膜（酒精灯垫木块紧贴石棉网 + 铁片斜靠杯内）
  if (card.sceneType === 'passivation-heat') {
    const baseY = 525
    const tripodY = 340
    const meshBottomY = tripodY + 8
    const lampPlace = getAlcoholLampPlacement(meshBottomY, baseY, 115)
    const isHeat = stage === 2
    const beakerLiquidY = getBeakerLiquidSurfaceY(75, 265, 0.65, 220)
    const bubbleRange = Math.max(20, 308 - beakerLiquidY - 10)
    const solutionColor = isHeat
      ? withAlpha(colors.warning[400], 0.38 * tStage)
      : withAlpha(SCENE_COLORS.reagent.solution, 0.25)

    return (
      <g>
        <text x="330" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
          98% 浓 H₂SO₄
        </text>
        <BeakerApparatus x={220} y={75} width={220} height={265} fillLevel={0.65} fillColor={solutionColor} font={font} />
        <g transform="rotate(-12 330 325)">
          <rect x={314} y={96} width={32} height={224} rx={4} fill={colors.neutral[500]} stroke={colors.neutral[700]} strokeWidth="2.5" />
          {stage === 1 && isRevealed && (
            <rect x={310} y={beakerLiquidY - 2} width={40} height={322 - beakerLiquidY} rx={4} fill="none" stroke={colors.primary[600]} strokeWidth="3.5" strokeDasharray="6 3" />
          )}
        </g>
        <text x="302" y="90" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">Fe 片</text>

        {isHeat && (
          <>
            <circle cx={302} cy={305 - ((time * 38) % bubbleRange)} r="6" fill={colors.neutral.white} stroke={colors.neutral[500]} />
            <circle cx={354} cy={305 - ((time * 45) % bubbleRange)} r="7" fill={colors.neutral.white} stroke={colors.neutral[500]} />
          </>
        )}

        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <TripodMeshApparatus x={205} y={tripodY} width={250} height={baseY - tripodY} hasMesh={true} font={font} />
        {lampPlace.blockHeight > 0 && (
          <rect x={285} y={lampPlace.blockY} width={90} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={280} y={lampPlace.lampY} width={100} height={115} lit={isHeat} font={font} />

        <rect x="495" y="135" width="285" height="170" rx="14" fill={colors.neutral[50]} stroke={colors.neutral[300]} strokeWidth="2" />
        <text x="637" y="185" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
          {stage === 0 && '常温浸入浓硫酸'}
          {stage === 1 && '常温表面状态'}
          {stage === 2 && '加热条件反应'}
        </text>
        <text
          x="637"
          y="235"
          textAnchor="middle"
          fill={stage === 2 ? colors.danger[600] : colors.primary[700]}
          fontSize={font(16)}
          fontWeight="bold"
        >
          {stage === 0 && '立即发生表面氧化'}
          {stage === 1 && (isRevealed ? '致密钝化膜（化学变化）' : '表面无气泡产生')}
          {stage === 2 && (isRevealed ? '破膜产生 SO₂↑ · 液呈黄色' : '剧烈冒出刺激性气泡')}
        </text>
      </g>
    )
  }

  // 5. 铜与浓/稀 HNO3 对比（试管架稳固支撑 + 柔和气体云团）
  const baseY = 445
  const tubeY = baseY - 330
  const tubeLiquidY = getTestTubeLiquidSurfaceY(tubeY, 330, 0.5, 96)
  const bubbleRange = Math.max(20, 405 - tubeLiquidY - 8)
  const concSolutionColor =
    stage >= 1 ? withAlpha(colors.success[600], 0.48) : withAlpha(SCENE_COLORS.reagent.solution, 0.28)
  const dilSolutionColor =
    stage >= 1 ? withAlpha(colors.primary[500], 0.45) : withAlpha(SCENE_COLORS.reagent.solution, 0.28)
  const no2Alpha = stage >= 1 ? 0.52 : 0
  const mouthNo2Alpha = stage === 2 ? 0.58 * tStage : 0
  return (
    <g>
      <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
      <line x1="420" y1="30" x2="420" y2="555" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

      <text x="220" y="65" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
        Cu + 浓 HNO₃
      </text>
      <TestTubeRackApparatus x={145} y={baseY - 110} width={150} height={110} slots={1} font={font} />
      <TestTubeApparatus x={172} y={tubeY} width={96} height={330} fillLevel={0.5} fillColor={concSolutionColor} font={font} />
      <rect x={204} y={baseY - 40} width="32" height="16" rx="4" fill={colors.warning[600]} />
      {stage >= 1 && (
        <rect
          x="179"
          y={tubeY + 12}
          width="82"
          height={tubeLiquidY - tubeY - 14}
          rx="6"
          fill={withAlpha(colors.warning[700], no2Alpha)}
        />
      )}
      <text x="220" y="505" textAnchor="middle" fill={colors.warning[700]} fontSize={font(16)} fontWeight="bold">
        {stage === 0 ? '投入 Cu 片' : isRevealed ? '溶液呈绿色 · 产生红棕色 NO₂↑' : '溶液变绿 · 产生红棕色气体'}
      </text>

      <text x="620" y="65" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
        Cu + 稀 HNO₃
      </text>
      <TestTubeRackApparatus x={545} y={baseY - 110} width={150} height={110} slots={1} font={font} />
      <TestTubeApparatus x={572} y={tubeY} width={96} height={330} fillLevel={0.5} fillColor={dilSolutionColor} font={font} />
      <rect x={604} y={baseY - 40} width="32" height="16" rx="4" fill={colors.warning[600]} />
      {stage === 1 && (
        <circle cx={620} cy={402 - ((time * 42) % bubbleRange)} r="5.5" fill={colors.neutral.white} stroke={colors.neutral[500]} />
      )}
      {stage === 2 && <ellipse cx="620" cy={tubeY + 8} rx="50" ry="26" fill={withAlpha(colors.warning[700], mouthNo2Alpha)} />}
      <text x="620" y="505" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
        {stage === 0 && '投入 Cu 片'}
        {stage === 1 && (isRevealed ? '溶液呈蓝色 · 生成无色 NO↑' : '溶液变蓝 · 产生无色气体')}
        {stage === 2 && (isRevealed ? '管口遇 O₂ 变为红棕色 NO₂' : '管口处气体变为红棕色')}
      </text>
    </g>
  )
}
