import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  TestTubeApparatus,
  TestTubeRackApparatus,
  EvaporatingDishApparatus,
  CrucibleApparatus,
  ClayTriangleApparatus,
  AlcoholLampApparatus,
  TripodMeshApparatus,
  DropperApparatus,
  GalvanicCellSetup,
} from '@/components/Chemistry'
import { computeNo2Conc } from '../../utils/no2Kinetics'
import {
  getEvaporatingDishBottomY,
  getAlcoholLampPlacement,
} from '../../utils/apparatusGeometry'
import { FlowArrow } from './FlowArrow'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function PrincipleStructureScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. NO2 / N2O4 加压两段变色（针筒左嘴加橡胶密封帽）
  if (card.sceneType === 'no2-compress') {
    const pistonProgress = time < 3.0 ? 0 : time < 3.6 ? (time - 3.0) / 0.6 : 1
    const pistonX = 560 - pistonProgress * 220
    const conc = computeNo2Conc(time)
    const gasOpacity = 0.28 + (conc - 1.0) * 0.6

    return (
      <g>
        <text x="275" y="34" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          2NO₂(g, 红棕色) ⇌ N₂O₄(g, 无色)
        </text>
        <rect x="615" y="14" width="185" height="32" rx="8" fill={withAlpha(colors.warning[500], 0.12)} stroke={colors.warning[500]} strokeWidth="1.5" />
        <text x="707" y="35" textAnchor="middle" fill={colors.warning[800]} fontSize={font(14)} fontWeight="bold">
          c(NO₂) 相对值 = {conc.toFixed(2)}
        </text>

        <rect x="120" y="62" width="490" height="165" rx="12" fill="none" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="4.5" />
        <path d="M 120 144 L 74 144" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="14" strokeLinecap="round" />
        {/* 密封橡胶帽封堵针口 */}
        <rect x="52" y="131" width="24" height="26" rx="4" fill={SCENE_COLORS.materials.rubber} stroke={SCENE_COLORS.materials.metalBorder} strokeWidth="2" />
        <text x="64" y="120" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(12)} fontWeight="bold">胶帽密封</text>

        <rect x="123" y="65" width={pistonX - 123} height="159" fill={withAlpha(colors.warning[700], gasOpacity)} />
        <rect x={pistonX} y="65" width="30" height="159" fill={colors.neutral[600]} />
        <line x1={pistonX + 30} y1="144" x2="735" y2="144" stroke={colors.neutral[600]} strokeWidth="16" strokeLinecap="round" />
        <line x1="735" y1="112" x2="735" y2="176" stroke={colors.neutral[700]} strokeWidth="8" strokeLinecap="round" />

        <text x="420" y="275" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {time < 3.0 && '常压平衡：体系呈红棕色'}
          {time >= 3.0 && time < 3.6 && '迅速压缩：体积骤减，颜色急剧变深'}
          {time >= 3.6 && (isRevealed ? '平衡右移：颜色略变浅，最终仍比初始深' : '建立新平衡：颜色逐渐回落')}
        </text>
      </g>
    )
  }

  // 2. FeCl3 + KSCN 平衡移动（试管架支撑 + 药匙/胶头滴管加料）
  if (card.sceneType === 'fe-kscn-equilibrium') {
    const baseY = 445
    const tubeY = baseY - 310
    const leftAlpha = stage === 0 ? 0.35 : stage === 1 ? 0.35 + 0.52 * tStage : 0.87
    const rightAlpha = stage === 0 ? 0.35 : stage === 1 ? 0.35 - 0.2 * tStage : 0.15
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="575" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          加入固体 KSCN
        </text>
        {stage >= 1 && (
          <g>
            <line x1="220" y1="78" x2="275" y2="62" stroke={colors.neutral[600]} strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="215" cy="80" rx="10" ry="5" fill={colors.neutral[400]} stroke={colors.neutral[700]} strokeWidth="1.5" />
            <circle cx="214" cy="96" r="3.5" fill={colors.neutral.white} stroke={colors.neutral[600]} />
            <circle cx="222" cy="112" r="3" fill={colors.neutral.white} stroke={colors.neutral[600]} />
          </g>
        )}
        <TestTubeRackApparatus x={145} y={baseY - 110} width={150} height={110} slots={1} font={font} />
        <TestTubeApparatus
          x={170}
          y={tubeY}
          width={100}
          height={310}
          fillLevel={0.62}
          fillColor={withAlpha(colors.danger[700], leftAlpha)}
          font={font}
        />
        <text x="220" y="495" textAnchor="middle" fill={colors.danger[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '浅红色平衡态' : isRevealed ? 'c(SCN⁻)↑ 平衡正移 · 红色加深' : '溶液红色明显加深'}
        </text>

        <text x="620" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          加入 NaOH 溶液
        </text>
        {stage >= 1 && (
          <DropperApparatus
            x={620}
            y={75}
            bodyWidth={13}
            bodyHeight={52}
            liquidColor={colors.primary[400]}
            dropProgress={(time * 0.8) % 1}
            dropColor={colors.primary[400]}
            dropTargetY={tubeY + 35}
          />
        )}
        <TestTubeRackApparatus x={545} y={baseY - 110} width={150} height={110} slots={1} font={font} />
        <TestTubeApparatus
          x={570}
          y={tubeY}
          width={100}
          height={310}
          fillLevel={0.62}
          fillColor={withAlpha(colors.danger[500], rightAlpha)}
          precipitateLevel={stage >= 1 ? 0.24 * tStage : 0}
          precipitateColor={colors.warning[700]}
          font={font}
        />
        <text x="620" y="495" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '浅红色平衡态' : isRevealed ? '消耗 Fe³⁺ 得 Fe(OH)₃↓ · 红色变浅' : '溶液变浅并有红褐色沉淀'}
        </text>
      </g>
    )
  }

  // 3. 恒温恒容 vs 恒温恒压充 Ar（活塞配拉杆 + 分子随容积扩大均匀分散）
  if (card.sceneType === 'inert-gas-equilibrium') {
    const rightPistonY = stage === 0 ? 225 : 225 - 85 * (stage === 1 ? tStage : 1)
    const boxBottom = 397
    const gasSpan = boxBottom - rightPistonY
    const drift = Math.sin(time * 2.5) * 14
    return (
      <g>
        <line x1="420" y1="30" x2="420" y2="590" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="60" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          恒温恒容（固定容器）
        </text>
        <rect x="105" y="100" width="230" height="300" rx="10" fill={withAlpha(colors.primary[500], 0.08)} stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="3.5" />
        <circle cx={165 + drift} cy={180} r="8" fill={colors.primary[600]} />
        <circle cx={265 - drift} cy={220} r="8" fill={colors.primary[600]} />
        <circle cx={210 + drift * 0.6} cy={310} r="8" fill={colors.warning[600]} />
        {stage >= 1 && (
          <>
            <circle cx={155 - drift} cy={260} r="8" fill={colors.success[600]} />
            <circle cx={275 + drift} cy={160} r="8" fill={colors.success[600]} />
            <text x="275" y="142" textAnchor="middle" fill={colors.success[700]} fontSize={font(13)} fontWeight="bold">Ar</text>
          </>
        )}
        <text x="220" y="455" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '初始平衡态' : '充入 Ar（体积 V 不变）'}
        </text>
        <text x="220" y="495" textAnchor="middle" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
          {stage < 2 ? '总压增大' : isRevealed ? '各组分浓度不变 → 平衡不动' : '分压是否改变？'}
        </text>

        <text x="620" y="60" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">
          恒温恒压（可动活塞）
        </text>
        <rect x="505" y="95" width="230" height="305" rx="10" fill="none" stroke={SCENE_COLORS.container.beakerBorder} strokeWidth="3.5" />
        <rect x="508" y={rightPistonY} width="224" height={400 - rightPistonY - 3} fill={withAlpha(colors.warning[500], 0.12)} />
        <rect x="507" y={rightPistonY - 16} width="226" height="16" fill={colors.neutral[600]} />
        <line x1="620" y1="74" x2="620" y2={rightPistonY - 16} stroke={colors.neutral[600]} strokeWidth="8" strokeLinecap="round" />
        <line x1="595" y1="74" x2="645" y2="74" stroke={colors.neutral[700]} strokeWidth="6" strokeLinecap="round" />

        <circle cx={565 + drift} cy={rightPistonY + gasSpan * 0.35} r="8" fill={colors.primary[600]} />
        <circle cx={665 - drift} cy={rightPistonY + gasSpan * 0.72} r="8" fill={colors.primary[600]} />
        <circle cx={615} cy={rightPistonY + gasSpan * 0.52} r="8" fill={colors.warning[600]} />
        {stage >= 1 && (
          <>
            <circle cx={575} cy={rightPistonY + gasSpan * 0.22} r="8" fill={colors.success[600]} />
            <circle cx={665} cy={rightPistonY + gasSpan * 0.28} r="8" fill={colors.success[600]} />
            <text x="665" y={rightPistonY + gasSpan * 0.28 - 14} textAnchor="middle" fill={colors.success[700]} fontSize={font(13)} fontWeight="bold">Ar</text>
          </>
        )}
        <text x="620" y="455" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '初始平衡态' : '充入 Ar（活塞上移，V 增大）'}
        </text>
        <text x="620" y="495" textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
          {stage < 2 ? '总压保持不变' : isRevealed ? '等效减压 → 平衡逆移' : '平衡向哪个方向移动？'}
        </text>
      </g>
    )
  }

  // 4. 盐溶液蒸干灼烧（外焰精准贴底 + 灼烧阶段切换瓷坩埚与泥三角）
  if (card.sceneType === 'salt-evaporation') {
    const baseY = 430
    const tripodY = 280
    const dishH = 90
    const dishY = tripodY - dishH * 0.75 + 6
    const dishBottomY = getEvaporatingDishBottomY(dishY, dishH)
    const dishLamp = getAlcoholLampPlacement(dishBottomY, baseY, 105)
    const crucibleLamp = getAlcoholLampPlacement(tripodY + 4, baseY, 105)
    const stirDx = stage <= 1 ? Math.sin(time * 5) * 10 : 0
    const isAlcl3Roast = stage === 2

    return (
      <g>
        <line x1="45" y1={baseY} x2="795" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        {/* AlCl3：蒸干后灼烧用坩埚+泥三角 */}
        <text x="150" y="75" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          AlCl₃ 溶液
        </text>
        {stage >= 1 && (
          <FlowArrow x1={150} y1={175} x2={150} y2={105} color={colors.danger[600]} strokeWidth={2.5} label="HCl↑ 挥发" font={font} />
        )}
        {isAlcl3Roast ? (
          <>
            <ClayTriangleApparatus x={110} y={tripodY - 12} width={80} height={45} font={font} />
            <CrucibleApparatus x={120} y={tripodY - 46} width={60} height={50} isGlowing={true} sampleColor={colors.neutral[100]} font={font} />
          </>
        ) : (
          <>
            <EvaporatingDishApparatus x={60} y={dishY} width={180} height={dishH} hasCrystals={stage >= 1} fillLevel={stage === 0 ? 0.7 : 0.2} font={font} />
            <line x1={178 + stirDx} y1={dishY - 26} x2={144 + stirDx * 0.5} y2={dishBottomY - 16} stroke={colors.primary[500]} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        <TripodMeshApparatus x={65} y={tripodY} width={170} height={baseY - tripodY} hasMesh={false} font={font} />
        {(isAlcl3Roast ? crucibleLamp : dishLamp).blockHeight > 0 && (
          <rect
            x={110}
            y={(isAlcl3Roast ? crucibleLamp : dishLamp).blockY}
            width={80}
            height={(isAlcl3Roast ? crucibleLamp : dishLamp).blockHeight}
            rx={2}
            fill={SCENE_COLORS.materials.woodenBench}
            stroke={SCENE_COLORS.materials.woodenBenchBorder}
            strokeWidth="1.5"
          />
        )}
        <AlcoholLampApparatus x={105} y={(isAlcl3Roast ? crucibleLamp : dishLamp).lampY} width={90} height={105} lit={true} font={font} />
        <text x="150" y="472" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '加热水解'}
          {stage === 1 && 'HCl 不断挥发'}
          {stage === 2 && (isRevealed ? '坩埚灼烧得 Al₂O₃' : '灼烧残留白色固体')}
        </text>

        {/* Al2(SO4)3 */}
        <text x="420" y="75" textAnchor="middle" fill={colors.success[700]} fontSize={font(18)} fontWeight="bold">
          Al₂(SO₄)₃ 溶液
        </text>
        {stage >= 1 && (
          <text x="420" y="145" textAnchor="middle" fill={colors.success[700]} fontSize={font(14)} fontWeight="bold">
            H₂SO₄ 难挥发留于液中
          </text>
        )}
        <EvaporatingDishApparatus x={330} y={dishY} width={180} height={dishH} hasCrystals={stage >= 1} fillLevel={stage === 0 ? 0.7 : 0.2} font={font} />
        <line x1={448 + stirDx} y1={dishY - 26} x2={414 + stirDx * 0.5} y2={dishBottomY - 16} stroke={colors.primary[500]} strokeWidth="3.5" strokeLinecap="round" />
        <TripodMeshApparatus x={335} y={tripodY} width={170} height={baseY - tripodY} hasMesh={false} font={font} />
        {dishLamp.blockHeight > 0 && (
          <rect x={380} y={dishLamp.blockY} width={80} height={dishLamp.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={375} y={dishLamp.lampY} width={90} height={105} lit={true} font={font} />
        <text x="420" y="472" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '加热水解'}
          {stage === 1 && '酸不挥发抑制水解'}
          {stage === 2 && (isRevealed ? '得原盐 Al₂(SO₄)₃' : '残留无水固体')}
        </text>

        {/* Na2SO3 */}
        <text x="690" y="75" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">
          Na₂SO₃ 溶液
        </text>
        {stage >= 1 && (
          <FlowArrow x1={690} y1={105} x2={690} y2={180} color={colors.warning[700]} strokeWidth={2.5} label="空气 O₂ 氧化" font={font} />
        )}
        <EvaporatingDishApparatus x={600} y={dishY} width={180} height={dishH} hasCrystals={stage >= 1} fillLevel={stage === 0 ? 0.7 : 0.2} font={font} />
        <line x1={718 + stirDx} y1={dishY - 26} x2={684 + stirDx * 0.5} y2={dishBottomY - 16} stroke={colors.primary[500]} strokeWidth="3.5" strokeLinecap="round" />
        <TripodMeshApparatus x={605} y={tripodY} width={170} height={baseY - tripodY} hasMesh={false} font={font} />
        {dishLamp.blockHeight > 0 && (
          <rect x={650} y={dishLamp.blockY} width={80} height={dishLamp.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={645} y={dishLamp.lampY} width={90} height={105} lit={true} font={font} />
        <text x="690" y="472" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 && '空气中加热'}
          {stage === 1 && 'SO₃²⁻ 被氧化'}
          {stage === 2 && (isRevealed ? '得 Na₂SO₄' : '残留硫酸盐')}
        </text>
      </g>
    )
  }

  // 5. 电化学导电本质（直接复用 L3 GalvanicCellSetup，离子箭头贴合盐桥通道）
  const baseY = 455
  return (
    <g>
      <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

      <GalvanicCellSetup
        centerX={420}
        baseY={baseY}
        thinningAmount={stage >= 1 ? 4 : 0}
        depositThickness={stage >= 1 ? 5 : 0}
        font={font}
      />

      <text x="420" y="34" textAnchor="middle" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">
        外电路：e⁻ 沿导线从负极流向正极
      </text>

      {stage >= 1 && (
        <>
          <FlowArrow x1={350} y1={188} x2={490} y2={188} color={colors.danger[600]} strokeWidth={2.5} label="K⁺ → 正极" font={font} />
          <FlowArrow x1={490} y1={236} x2={350} y2={236} color={colors.success[600]} strokeWidth={2.5} label="Cl⁻ → 负极" font={font} />
        </>
      )}

      <text x="420" y="515" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
        {isRevealed ? '电子不下水，离子不上岸 · 盐桥连通内电路并平衡电荷' : '观察外电路电子与盐桥离子定向移动'}
      </text>
    </g>
  )
}
