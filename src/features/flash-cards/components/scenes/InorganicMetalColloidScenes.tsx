import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  TestTubeApparatus,
  BeakerApparatus,
  AlcoholLampApparatus,
  GasJarApparatus,
  DropperApparatus,
  TripodMeshApparatus,
  IronSupportApparatus,
  BalanceApparatus,
} from '@/components/Chemistry'
import { FlowArrow } from './FlowArrow'
import {
  getAlcoholLampPlacement,
  getBeakerLiquidSurfaceY,
} from '../../utils/apparatusGeometry'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function InorganicMetalColloidScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 6. Cl2 vs S 与 Fe 价态对比（集气瓶无塞无管 hasTubes={false} + 铁夹夹左外壁 + 酒精灯外焰贴管底）
  if (card.sceneType === 'halogen-iron-valence') {
    const baseY = 485
    const smokeDy = (time * 32) % 60
    const tubeY = 90
    const tubeH = 255
    const lampPlace = getAlcoholLampPlacement(tubeY + tubeH, baseY, 115)

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="570" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="145" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">
          炽热铁丝 + 黄绿色 Cl₂
        </text>
        <GasJarApparatus
          x={140}
          y={baseY - 270}
          width={160}
          height={270}
          fillLevel={0.9}
          fillColor={withAlpha(colors.success[500], 0.25)}
          hasTubes={false}
          hasCover={false}
          font={font}
        />
        {/* 瓶底少量水/细沙层（严密位于瓶壁内侧） */}
        <rect x={146} y={baseY - 22} width={148} height={15} rx="3" fill={withAlpha(colors.primary[400], 0.4)} />
        {/* 瓶口微移开的毛玻璃片 */}
        <rect x={135} y={baseY - 275} width={74} height={6} rx="1.5" fill={withAlpha(SCENE_COLORS.materials.glass, 0.85)} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth="1.5" />
        {/* 螺旋状炽热铁丝从敞口伸入 */}
        <path d="M 220 185 L 220 270 Q 204 285 220 300 Q 236 315 220 330 Q 204 345 220 360" fill="none" stroke={stage >= 1 ? colors.danger[500] : colors.neutral[700]} strokeWidth="3.5" />
        {stage >= 1 && (
          <>
            <circle cx={200} cy={305 + smokeDy * 0.7} r="11" fill={withAlpha(colors.warning[700], 0.72)} />
            <circle cx={242} cy={325 + smokeDy * 0.6} r="13" fill={withAlpha(colors.warning[700], 0.65)} />
            <circle cx={218} cy={355 + smokeDy * 0.5} r="10" fill={withAlpha(colors.warning[700], 0.68)} />
          </>
        )}
        <text x="220" y="535" textAnchor="middle" fill={colors.warning[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '黄绿色 Cl₂ 集气瓶' : isRevealed ? '棕褐色烟 → FeCl₃ (+3 价)' : '剧烈燃烧，产生棕褐色烟'}
        </text>

        <text x="620" y="55" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          Fe 粉 + S 粉混合加热
        </text>
        <IronSupportApparatus
          x={475}
          y={85}
          width={95}
          height={baseY - 85}
          baseAlign="right"
          hasClamp={true}
          clampSide="right"
          targetClampPoint={{ x: 571, y: 175 }}
          font={font}
        />
        <TestTubeApparatus
          x={575}
          y={tubeY}
          width={90}
          height={tubeH}
          fillLevel={0.24}
          fillColor={stage >= 1 ? colors.neutral[800] : colors.warning[300]}
          font={font}
        />
        {lampPlace.blockHeight > 0 && (
          <rect x={575} y={lampPlace.blockY} width={90} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={570} y={lampPlace.lampY} width={100} height={115} lit={stage >= 1} font={font} />
        <text x="620" y="535" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? 'Fe 粉与淡黄 S 粉' : isRevealed ? '生成黑色 FeS (+2 价)' : '加热红热生成黑色固体'}
        </text>
      </g>
    )
  }

  // 7. 金属 Na 投入 CuSO4 溶液（镊子夹取投钠 + 半浸浮液面）
  if (card.sceneType === 'na-water-cuso4') {
    const baseY = 435
    const beakerY = 95
    const liquidY = getBeakerLiquidSurfaceY(beakerY, 340, 0.68, 260)
    const naX = stage === 1 ? 260 + Math.sin(time * 5) * 55 : 260
    const naY = stage === 0 ? beakerY + 14 : liquidY - 3
    const pptLevel = stage === 2 ? 0.34 * tStage : 0
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <text x="260" y="65" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          CuSO₄ 水溶液
        </text>
        <BeakerApparatus
          x={130}
          y={beakerY}
          width={260}
          height={340}
          fillLevel={0.68}
          fillColor={withAlpha(colors.primary[500], 0.28)}
          precipitateLevel={pptLevel}
          precipitateColor={colors.primary[500]}
          font={font}
        />
        {stage === 0 && (
          <path d={`M 235 45 L ${naX - 6} ${naY - 4} M 285 45 L ${naX + 6} ${naY - 4}`} stroke={colors.neutral[600]} strokeWidth="3.5" strokeLinecap="round" />
        )}
        <circle cx={naX} cy={naY} r={stage >= 1 ? 15 : 16} fill={colors.neutral[300]} stroke={colors.neutral[700]} strokeWidth="2.5" />
        <text x={naX} y={naY - 26} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(14)} fontWeight="bold">
          {stage === 0 ? '镊子投入 Na' : '熔化游动'}
        </text>
        {stage === 1 && (
          <>
            <circle cx={naX - 18} cy={liquidY - 12 - ((time * 35) % 40)} r="5" fill={colors.neutral.white} stroke={colors.primary[500]} />
            <circle cx={naX + 18} cy={liquidY - 14 - ((time * 45) % 45)} r="5" fill={colors.neutral.white} stroke={colors.primary[500]} />
            <text x={naX + 35} y={liquidY - 40} fill={colors.primary[700]} fontSize={font(14)} fontWeight="bold">H₂↑</text>
          </>
        )}

        <rect x="465" y="165" width="300" height="175" rx="14" fill={colors.neutral[50]} stroke={colors.neutral[300]} strokeWidth="2" />
        <text x="615" y="218" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">
          {stage === 0 && '投入金属钠'}
          {stage === 1 && '浮、熔、游、响'}
          {stage === 2 && (isRevealed ? '生成蓝色 Cu(OH)₂↓' : '出现蓝色絮状沉淀')}
        </text>
        <text x="615" y="268" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(15)}>
          {stage >= 1 ? (isRevealed ? '2Na + 2H₂O = 2NaOH + H₂↑' : '优先与水反应生成碱') : '先吸干表面煤油'}
        </text>
        {stage === 2 && (
          <text x="615" y="310" textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
            {isRevealed ? '不置换出单质 Cu' : '底部析出蓝色沉淀'}
          </text>
        )}
      </g>
    )
  }

  // 8. Na2O2 歧化与天平动态（复用 BalanceApparatus + 左烧杯右砝码）
  if (card.sceneType === 'na2o2-disproportionation') {
    const tiltDeg = stage === 0 ? 0 : stage === 1 ? -6 * tStage : -8
    const gasRise = (time * 38) % 85
    const baseY = 475

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <g transform={`translate(280, ${baseY - 188}) scale(2.8)`}>
          <BalanceApparatus
            x={0}
            y={0}
            variant="pan"
            tiltAngle={tiltDeg}
            showWeightText={false}
            leftPanLabel={stage >= 2 ? 'Na₂CO₃(212g)' : '2mol Na₂O₂'}
            rightPanLabel="156g 砝码"
            leftPanColor={stage >= 2 ? colors.neutral[200] : withAlpha(colors.warning[400], 0.7)}
            font={(n) => n}
          />
        </g>

        {stage >= 1 && (
          <>
            <FlowArrow x1={230} y1={245} x2={312} y2={315} color={colors.primary[600]} strokeWidth={2.5} label="2 mol CO₂ (88 g)" font={font} />
            <circle cx="348" cy={305 - gasRise * 0.7} r="6" fill={colors.success[500]} />
            <text x="392" y="252" textAnchor="middle" fill={colors.success[700]} fontSize={font(15)} fontWeight="bold">1 mol O₂↑ (32 g)</text>
          </>
        )}

        <text x="420" y="535" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">
          {isRevealed ? '156 g → 212 g（净增 56 g = 2 mol CO） · 转移 2 mol e⁻' : '观察天平左偏质量差 Δm'}
        </text>
      </g>
    )
  }

  // 9. Fe(OH)3 胶体制备与渗析（酒精灯垫木块贴网 + 玻璃棒搭在烧杯口沿）
  if (card.sceneType === 'colloid-prep-dialysis') {
    const baseY = 505
    const tripodY = 350
    const lampPlace = getAlcoholLampPlacement(tripodY + 8, baseY, 105)
    const ionDrift = (time * 22) % 44

    return (
      <g>
        <line x1="420" y1="30" x2="420" y2="590" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <text x="210" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
          沸水滴加饱和 FeCl₃
        </text>
        {stage === 0 && (
          <DropperApparatus
            x={210}
            y={82}
            bodyWidth={14}
            bodyHeight={55}
            liquidColor={colors.warning[600]}
            dropProgress={(time * 0.8) % 1}
            dropColor={colors.warning[600]}
            dropTargetY={165}
          />
        )}
        <BeakerApparatus
          x={105}
          y={135}
          width={210}
          height={215}
          fillLevel={0.65}
          fillColor={withAlpha(colors.warning[700], stage >= 1 ? 0.58 : 0.14)}
          font={font}
        />
        <TripodMeshApparatus x={95} y={tripodY} width={230} height={baseY - tripodY} hasMesh={true} font={font} />
        {lampPlace.blockHeight > 0 && (
          <rect x={170} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={165} y={lampPlace.lampY} width={90} height={105} lit={stage <= 1} font={font} />

        {stage >= 1 && (
          <>
            <rect x="42" y="246" width="38" height="18" rx="3" fill={colors.neutral[700]} />
            <polygon points="80,253 112,250 112,260 80,257" fill={colors.danger[500]} />
            <polygon points="112,250 308,242 308,268 112,260" fill={withAlpha(colors.warning[300], 0.72)} />
          </>
        )}
        <text x="210" y="550" textAnchor="middle" fill={colors.warning[800]} fontSize={font(16)} fontWeight="bold">
          {stage === 0 ? '煮沸蒸馏水' : '红褐色胶体 · 丁达尔光路'}
        </text>

        <text x="630" y="55" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
          半透膜渗析提纯
        </text>
        <BeakerApparatus x={505} y={225} width={250} height={baseY - 225} fillLevel={0.72} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.22)} font={font} />
        <text x="720" y="340" textAnchor="end" fill={colors.primary[700]} fontSize={font(13)} fontWeight="bold">蒸馏水</text>
        {/* 玻璃棒直接横架在烧杯上沿 y=223 */}
        <line x1="488" y1="223" x2="772" y2="223" stroke={colors.neutral[600]} strokeWidth="5" strokeLinecap="round" />
        <line x1="630" y1="223" x2="630" y2="245" stroke={colors.neutral[700]} strokeWidth="2.5" />
        <path d="M 616 245 Q 570 285 574 375 Q 630 432 686 375 Q 690 285 644 245 Z" fill={withAlpha(colors.warning[700], 0.48)} stroke={colors.neutral[700]} strokeWidth="2.5" strokeDasharray="6 3" />
        <text x="630" y="330" textAnchor="middle" fill={colors.neutral.white} fontSize={font(15)} fontWeight="bold">Fe(OH)₃ 胶粒</text>
        <text x="630" y="355" textAnchor="middle" fill={colors.neutral.white} fontSize={font(13)}>留于半透膜内</text>

        {stage === 2 && (
          <>
            <circle cx={555 - ionDrift} cy={360} r="7" fill={colors.success[600]} />
            <text x={555 - ionDrift} y={346} textAnchor="middle" fill={colors.success[700]} fontSize={font(13)} fontWeight="bold">Cl⁻</text>
            <circle cx={705 + ionDrift} cy={375} r="7" fill={colors.success[600]} />
            <text x={705 + ionDrift} y={361} textAnchor="middle" fill={colors.success[700]} fontSize={font(13)} fontWeight="bold">H⁺</text>
            <text x="630" y="550" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
              {isRevealed ? 'Cl⁻ / H⁺ 透出，胶粒不能透过' : '小微粒透出半透膜'}
            </text>
          </>
        )}
      </g>
    )
  }

  // 10. 阿伏加德罗常数 N_A 标况状态陷阱
  const gasDx = Math.sin(time * 3) * 32
  const gasDy = Math.cos(time * 2.5) * 26
  return (
    <g>
      <text x="420" y="48" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(16)} fontWeight="bold">
        标准状况（0 ℃，101 kPa）· 22.4 L 容器对比
      </text>

      <rect x="60" y="75" width="225" height="350" rx="14" fill={withAlpha(colors.success[500], 0.08)} stroke={colors.success[500]} strokeWidth="2.5" />
      <text x="172" y="115" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">CO₂ (0 ℃ 气态)</text>
      <circle cx={142 + gasDx} cy={210 + gasDy} r="9" fill={colors.success[600]} />
      <circle cx={202 - gasDx} cy={270 - gasDy} r="9" fill={colors.success[600]} />
      <circle cx={172 + gasDy} cy={325 - gasDx} r="9" fill={colors.success[600]} />
      <text x="172" y="468" textAnchor="middle" fill={colors.success[700]} fontSize={font(15)} fontWeight="bold">22.4 L = 1 mol</text>

      <rect x="307" y="75" width="225" height="350" rx="14" fill={withAlpha(colors.primary[500], 0.08)} stroke={colors.primary[500]} strokeWidth="2.5" />
      <text x="420" y="115" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">H₂O (0 ℃ 液态)</text>
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`w-${r}-${c}`} cx={360 + c * 38 + (r % 2) * 8} cy={175 + r * 36} r="9" fill={colors.primary[500]} />
        )),
      )}
      <text x="420" y="468" textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
        {isRevealed ? '非气体 · 不可用 22.4 L/mol' : '分子紧密挤在一起'}
      </text>

      <rect x="555" y="75" width="225" height="350" rx="14" fill={withAlpha(colors.warning[500], 0.08)} stroke={colors.warning[500]} strokeWidth="2.5" />
      <text x="667" y="115" textAnchor="middle" fill={colors.warning[700]} fontSize={font(17)} fontWeight="bold">SO₃ (0 ℃ 固态)</text>
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`s-${r}-${c}`} x={598 + c * 38} y={168 + r * 36} width="18" height="18" rx="4" fill={colors.warning[600]} />
        )),
      )}
      <text x="667" y="468" textAnchor="middle" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">
        {isRevealed ? '熔点 16.8 ℃ · 0 ℃ 为固体' : '规则紧密排布点阵'}
      </text>
    </g>
  )
}
