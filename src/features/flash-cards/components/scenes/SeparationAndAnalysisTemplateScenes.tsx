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
  VolumetricFlaskApparatus,
  SeparatoryFunnelApparatus,
  FilterFunnelApparatus,
  EvaporatingDishApparatus,
  WaterBathApparatus,
  DropperApparatus,
  IronSupportApparatus,
  TripodMeshApparatus,
  AlcoholLampApparatus,
  FiltrationSetup,
  TitrationSetup,
  getIronSupportPorts,
  getSeparatoryFunnelPorts,
  getFilterFunnelPorts,
} from '@/components/Chemistry'
import {
  getVolumetricMarkY,
  getEvaporatingDishBottomY,
  getAlcoholLampPlacement,
} from '../../utils/apparatusGeometry'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export function SeparationAndAnalysisTemplateScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. 沉淀洗涤规范（直接复用 L3 FiltrationSetup）
  if (card.sceneType === 'precip-wash') {
    const baseY = 485
    const washLiquid = stage === 0 ? 0.72 : stage === 1 ? 0.72 - 0.5 * tStage : 0.45

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <FiltrationSetup
          x={185}
          y={135}
          baseY={baseY}
          liquidLevel={washLiquid}
          filtrateLevel={0.32 + stage * 0.16}
          liquidColor={withAlpha(SCENE_COLORS.reagent.solution, 0.38)}
          hasPrecipitate={true}
          precipitateLabel="沉淀"
          showPouringBeaker={true}
          font={font}
        />
        <text x="195" y="110" textAnchor="end" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">沿玻璃棒注水</text>
        <text x="488" y="380" textAnchor="start" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">
          漏斗下端紧靠烧杯内壁
        </text>

        <text x="420" y="545" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察加液高度、流下方式与操作禁忌' : '浸没沉淀 → 自然流下 → 重复 2～3 次（严禁搅拌）'}
        </text>
      </g>
    )
  }

  // 2. 沉淀洗净检验（试管架承载圆底试管）
  if (card.sceneType === 'precip-wash-test') {
    const baseY = 470
    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <DropperApparatus
          x={420}
          y={112}
          bodyWidth={14}
          bodyHeight={62}
          liquidColor={colors.primary[500]}
          dropProgress={stage >= 1 ? (time * 0.8) % 1 : undefined}
          dropColor={colors.primary[500]}
          dropTargetY={210}
        />
        <text x="465" y="92" textAnchor="start" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {stage >= 1 ? '滴加酸化检验试剂' : '准备检验试剂'}
        </text>

        <TestTubeRackApparatus x={345} y={baseY - 110} width={150} height={110} slots={1} font={font} />
        <TestTubeApparatus
          x={370}
          y={baseY - 305}
          width={100}
          height={305}
          fillLevel={0.58}
          fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.32)}
          font={font}
        />
        <text x="330" y="305" textAnchor="end" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          最后一次洗涤滤液
        </text>

        <text x="420" y="530" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '注意样品来源与判断依据' : '取最后一次洗涤液，酸化加试剂无沉淀即洗净'}
        </text>
      </g>
    )
  }

  // 3. 滴定终点判定（直接复用 L3 TitrationSetup）
  if (card.sceneType === 'titration-endpoint') {
    const baseY = 480
    const flaskColor =
      stage === 0
        ? withAlpha(SCENE_COLORS.reagent.solution, 0.25)
        : withAlpha(colors.accent[500], stage === 1 ? 0.36 * tStage : 0.34)
    const holdSeconds = stage === 2 ? Math.round(30 * tStage) : 0

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <TitrationSetup
          centerX={374}
          topY={45}
          baseY={baseY}
          variant="acid"
          buretteFillLevel={0.68}
          buretteFillColor={withAlpha(colors.accent[600], 0.78)}
          flaskFillLevel={0.55}
          flaskFillColor={flaskColor}
          isOpen={stage === 0}
          showDrop={stage === 0}
          font={font}
        />

        <text x="235" y="135" textAnchor="end" fill={colors.accent[700]} fontSize={font(15)} fontWeight="bold">
          酸性 KMnO₄ 标准液
        </text>
        <text x="280" y="395" textAnchor="end" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">
          H₂C₂O₄ 溶液
        </text>

        {stage === 2 && (
          <g transform="translate(495, 315)">
            <rect x="0" y="0" width="235" height="82" rx="10" fill={colors.neutral[50]} stroke={colors.accent[400]} strokeWidth="2" />
            <text x="117" y="30" textAnchor="middle" fill={colors.accent[700]} fontSize={font(15)} fontWeight="bold">
              稳态计时：{holdSeconds} s / 30 s
            </text>
            <rect x="20" y="48" width="195" height="14" rx="7" fill={colors.neutral[200]} />
            <rect x="20" y="48" width={195 * (holdSeconds / 30)} height="14" rx="7" fill={colors.accent[500]} />
          </g>
        )}

        <text x="420" y="540" textAnchor="middle" fill={colors.accent[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察颜色突变与稳态保持时间' : '滴入最后半滴由无色变浅紫红，半分钟内不褪色'}
        </text>
      </g>
    )
  }

  // 4. 结晶提纯三大路径（冰水浴 + 酒精灯外焰紧贴蒸发皿 + 趁热过滤铁架台与靠壁）
  if (card.sceneType === 'crystallization-choice') {
    const baseY = 465
    const tripodY = 305
    const dishH = 85
    const dishY = tripodY - dishH * 0.75 + 6
    const dishBottom = getEvaporatingDishBottomY(dishY, dishH)
    const lampPlace = getAlcoholLampPlacement(dishBottom, baseY, 105)
    const stirX = 420 + (stage === 1 ? Math.sin(time * 5) * 12 : 0)

    const hotStandX = 560
    const hotStandY = 145
    const hotStandPorts = getIronSupportPorts(hotStandX, hotStandY, 145, baseY - hotStandY, 0.35, 0.3, 36)
    const hotFunnelW = 115
    const hotFunnelH = 165
    const hotFunnelX = hotStandPorts.ringCenterPos.x - hotFunnelW * 0.5
    const hotFunnelY = hotStandPorts.ringCenterPos.y - Math.round(hotFunnelH * 0.55 * 0.72)
    const hotFunnelPorts = getFilterFunnelPorts(hotFunnelX, hotFunnelY, hotFunnelW, hotFunnelH, 'left')
    const hotBeakerW = 115
    const hotWallT = Math.max(2, hotBeakerW * 0.04)
    const hotBeakerX = hotFunnelPorts.tipContactPort.x - hotWallT

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />

        <text x="150" y="95" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">
          冷却结晶 (CuSO₄·5H₂O)
        </text>
        <WaterBathApparatus x={65} y={baseY - 125} width={170} height={125} bathType="water" tempLabel="冰水浴" font={font} />
        <BeakerApparatus
          x={90}
          y={baseY - 185}
          width={120}
          height={150}
          fillLevel={0.55}
          fillColor={withAlpha(colors.primary[500], 0.3)}
          precipitateLevel={stage >= 1 ? 0.22 * tStage : 0}
          precipitateColor={colors.primary[600]}
          font={font}
        />
        <text x="150" y={baseY + 28} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(14)}>
          蒸发浓缩后降温析晶
        </text>

        <text x="410" y="95" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">
          蒸发结晶 (NaCl)
        </text>
        <EvaporatingDishApparatus x={325} y={dishY} width={170} height={dishH} hasCrystals={stage >= 1} fillLevel={0.28} font={font} />
        <line x1={stirX + 20} y1={dishY - 55} x2={stirX - 5} y2={dishBottom - 18} stroke={colors.primary[500]} strokeWidth="4" strokeLinecap="round" />
        <TripodMeshApparatus x={330} y={tripodY} width={160} height={baseY - tripodY} hasMesh={false} font={font} />
        {lampPlace.blockHeight > 0 && (
          <rect x={370} y={lampPlace.blockY} width={80} height={lampPlace.blockHeight} rx={2} fill={SCENE_COLORS.materials.woodenBench} stroke={SCENE_COLORS.materials.woodenBenchBorder} strokeWidth="1.5" />
        )}
        <AlcoholLampApparatus x={365} y={lampPlace.lampY} width={90} height={105} lit={true} font={font} />
        <text x="410" y={baseY + 28} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(14)}>
          玻璃棒搅拌 · 余热蒸干
        </text>

        <text x="675" y="95" textAnchor="middle" fill={colors.warning[700]} fontSize={font(17)} fontWeight="bold">
          趁热过滤
        </text>
        <IronSupportApparatus x={hotStandX} y={hotStandY} width={145} height={baseY - hotStandY} hasClamp={false} hasRing={true} ringPos={0.3} ringRadius={36} font={font} />
        <FilterFunnelApparatus x={hotFunnelX} y={hotFunnelY} width={hotFunnelW} height={hotFunnelH} liquidLevel={0.6} liquidColor={withAlpha(SCENE_COLORS.reagent.solution, 0.38)} tipSide="left" font={font} />
        <line x1={hotFunnelPorts.topRimCenter.x - 45} y1={hotFunnelY - 40} x2={hotFunnelPorts.topRimCenter.x - 16} y2={hotFunnelY + 32} stroke={colors.primary[500]} strokeWidth="4" strokeLinecap="round" />
        <BeakerApparatus x={hotBeakerX} y={baseY - 125} width={hotBeakerW} height={125} fillLevel={0.42} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.3)} font={font} />
        <text x="675" y={baseY + 28} textAnchor="middle" fill={colors.neutral[800]} fontSize={font(14)}>
          高温过滤防杂盐析出
        </text>

        <text x="420" y="540" textAnchor="middle" fill={colors.danger[600]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '思考：获取结晶水合物应选哪种方法？' : '结晶水合物：蒸发浓缩、冷却结晶、过滤洗涤干燥'}
        </text>
      </g>
    )
  }

  // 5. 分液操作与容量瓶定容（tipSide="left" 紧贴烧杯左内壁 + 盖塞后隐藏滴管）
  if (card.sceneType === 'separation-volumetric') {
    const baseY = 470
    const standPorts = getIronSupportPorts(80, 95, 130, baseY - 95, 0.35, 0.25, 36)
    const funnelW = 92
    const funnelH = 245
    const funnelX = standPorts.ringCenterPos.x - funnelW * 0.5
    const funnelY = standPorts.ringCenterPos.y - funnelH * 0.28
    const funnelPorts = getSeparatoryFunnelPorts(funnelX, funnelY, funnelW, funnelH, 'left')
    const beakerW = 120
    const wallT = Math.max(2, beakerW * 0.04)
    const beakerX = funnelPorts.tipContactPort.x - wallT
    const beakerH = 145

    const volY = baseY - 250
    const volH = 250
    const volMarkY = getVolumetricMarkY(volY, volH)
    const volFill = stage === 0 ? 0.78 : stage === 1 ? 0.78 + 0.22 * tStage : 1

    return (
      <g>
        <line x1="60" y1={baseY} x2="780" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <line x1="420" y1="30" x2="420" y2="545" stroke={CANVAS_COLORS.grid} strokeDasharray="5 5" strokeWidth="2" />

        <text x="220" y="58" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          分液漏斗分离
        </text>
        <IronSupportApparatus
          x={80}
          y={95}
          width={130}
          height={baseY - 95}
          hasClamp={false}
          hasRing={true}
          ringPos={0.25}
          ringRadius={36}
          font={font}
        />
        <SeparatoryFunnelApparatus
          x={funnelX}
          y={funnelY}
          width={funnelW}
          height={funnelH}
          bottomFillLevel={stage === 0 ? 0.5 : 0.15}
          bottomFillColor={withAlpha(colors.primary[500], 0.35)}
          topFillLevel={0.45}
          topFillColor={withAlpha(colors.warning[400], 0.4)}
          hasStopper={stage === 0}
          isOpen={stage === 1}
          tipSide="left"
          font={font}
        />
        <BeakerApparatus
          x={beakerX}
          y={baseY - beakerH}
          width={beakerW}
          height={beakerH}
          fillLevel={stage >= 1 ? 0.45 : 0.08}
          fillColor={withAlpha(colors.primary[500], 0.35)}
          font={font}
        />
        {stage === 2 && (
          <g>
            <BeakerApparatus
              x={beakerX + beakerW + 25}
              y={baseY - 110}
              width={88}
              height={110}
              fillLevel={0.4}
              fillColor={withAlpha(colors.warning[400], 0.45)}
              font={font}
            />
            <text x={beakerX + beakerW + 69} y={baseY - 122} textAnchor="middle" fill={colors.warning[800]} fontSize={font(13)} fontWeight="bold">
              上层上倒
            </text>
          </g>
        )}
        <text x="220" y="520" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察上下层液体出口方向' : '打开上塞 → 下层下放 → 上层上倒'}
        </text>

        <text x="615" y="58" textAnchor="middle" fill={colors.success[700]} fontSize={font(18)} fontWeight="bold">
          250 mL 容量瓶定容
        </text>
        {stage < 2 && (
          <DropperApparatus
            x={615}
            y={volY - 12}
            bodyWidth={12}
            bodyHeight={55}
            liquidColor={colors.primary[400]}
            dropProgress={stage === 1 ? (time * 0.8) % 1 : undefined}
            dropColor={colors.primary[400]}
            dropTargetY={volMarkY}
          />
        )}
        <VolumetricFlaskApparatus
          x={550}
          y={volY}
          width={130}
          height={volH}
          fillLevel={volFill}
          fillColor={withAlpha(colors.primary[400], 0.35)}
          hasStopper={stage === 2}
          specification="250 mL"
          font={font}
        />
        <line x1="475" y1={volMarkY} x2="710" y2={volMarkY} stroke={colors.danger[500]} strokeWidth="2" strokeDasharray="5 4" />
        <text x="470" y={volMarkY - 8} textAnchor="end" fill={colors.danger[700]} fontSize={font(14)} fontWeight="bold">平视刻度线</text>

        <text x="615" y="520" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {!isRevealed ? '观察凹液面与视线关系' : '凹液面最低处与刻度线相切'}
        </text>
      </g>
    )
  }

  // 6. 洗涤剂选择与试纸规范（完整过滤淋洗装置 + 试管口验气试纸）
  const leftBaseY = 425
  const washStandX = 95
  const washStandY = 145
  const washStandPorts = getIronSupportPorts(washStandX, washStandY, 130, leftBaseY - washStandY, 0.35, 0.32, 34)
  const washFunnelW = 112
  const washFunnelH = 155
  const washFunnelX = washStandPorts.ringCenterPos.x - washFunnelW * 0.5
  const washFunnelY = washStandPorts.ringCenterPos.y - Math.round(washFunnelH * 0.55 * 0.72)
  const washFunnelPorts = getFilterFunnelPorts(washFunnelX, washFunnelY, washFunnelW, washFunnelH, 'left')
  const washBeakerW = 110
  const washWallT = Math.max(2, washBeakerW * 0.04)
  const washBeakerX = washFunnelPorts.tipContactPort.x - washWallT

  return (
    <g>
      <rect x="45" y="65" width="350" height="415" rx="16" fill={withAlpha(colors.primary[500], 0.08)} stroke={colors.primary[400]} strokeWidth="2.5" />
      <text x="220" y="105" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">乙醇 / 冰水淋洗晶体</text>
      <line x1="70" y1={leftBaseY} x2="370" y2={leftBaseY} stroke={CANVAS_COLORS.grid} strokeWidth="2" />
      <IronSupportApparatus x={washStandX} y={washStandY} width={130} height={leftBaseY - washStandY} hasClamp={false} hasRing={true} ringPos={0.32} ringRadius={34} font={font} />
      <DropperApparatus x={washFunnelPorts.topRimCenter.x} y={washFunnelY - 45} bodyWidth={10} bodyHeight={38} liquidColor={colors.primary[400]} dropProgress={(time * 0.8) % 1} dropColor={colors.primary[400]} dropTargetY={washFunnelY + 45} />
      <FilterFunnelApparatus x={washFunnelX} y={washFunnelY} width={washFunnelW} height={washFunnelH} liquidLevel={0.45} liquidColor={withAlpha(colors.primary[400], 0.32)} hasPrecipitate={true} precipitateLabel="晶体" tipSide="left" font={font} />
      <BeakerApparatus x={washBeakerX} y={leftBaseY - 115} width={washBeakerW} height={115} fillLevel={0.38} fillColor={withAlpha(colors.primary[400], 0.25)} font={font} />
      <text x="220" y="458" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">
        {isRevealed ? '减少溶解损失 · 乙醇易挥发快干' : '观察晶体淋洗过程'}
      </text>

      <rect x="445" y="65" width="350" height="415" rx="16" fill={withAlpha(colors.warning[500], 0.08)} stroke={colors.warning[500]} strokeWidth="2.5" />
      <text x="620" y="105" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">试纸使用标准操作对照</text>

      <rect x="468" y="255" width="136" height="10" rx="2" fill={withAlpha(SCENE_COLORS.materials.glass, 0.65)} stroke={SCENE_COLORS.materials.glassBorder} strokeWidth="1.5" />
      <rect x="488" y="235" width="96" height="20" rx="3" fill={colors.warning[200]} stroke={colors.warning[600]} strokeWidth="1.5" />
      <line x1="560" y1="168" x2="536" y2="235" stroke={colors.primary[500]} strokeWidth="4" strokeLinecap="round" />
      <text x="536" y="294" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(14)} fontWeight="bold">pH 试纸 (玻棒点滴)</text>
      <text x="536" y="318" textAnchor="middle" fill={colors.danger[600]} fontSize={font(14)} fontWeight="bold">干燥不润湿</text>

      {/* 右侧：玻璃棒粘润湿试纸靠近释放气体的试管口 */}
      <line x1="650" y1={leftBaseY} x2="770" y2={leftBaseY} stroke={CANVAS_COLORS.grid} strokeWidth="2" />
      <TestTubeRackApparatus x={665} y={leftBaseY - 68} width={90} height={68} slots={1} font={font} />
      <TestTubeApparatus x={685} y={285} width={50} height={140} fillLevel={0.45} fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)} font={font} />
      <line x1="710" y1="155" x2="710" y2="235" stroke={colors.neutral[600]} strokeWidth="4" strokeLinecap="round" />
      <rect x="682" y="226" width="56" height="20" rx="3" fill={colors.primary[200]} stroke={colors.primary[500]} strokeWidth="1.5" />
      <text x="710" y="264" textAnchor="middle" fill={colors.primary[700]} fontSize={font(12)} fontWeight="bold">气体↑</text>
      <text x="710" y="448" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(13)} fontWeight="bold">验气试纸</text>
      <text x="710" y="468" textAnchor="middle" fill={colors.success[700]} fontSize={font(13)} fontWeight="bold">润湿后靠管口</text>

      <text x="420" y="525" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
        {isRevealed ? '测 pH 不可润湿；验气体试纸须先用蒸馏水润湿' : '比较两种试纸润湿要求'}
      </text>
    </g>
  )
}
