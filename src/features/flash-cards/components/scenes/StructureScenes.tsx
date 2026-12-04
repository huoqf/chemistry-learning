import {
  SCENE_COLORS,
  CANVAS_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import {
  BeakerApparatus,
  DcPowerSupplyApparatus,
  ExternalLoadApparatus,
  ElectrodePlateApparatus,
  DropperApparatus,
} from '@/components/Chemistry'
import { FlowArrow } from './FlowArrow'
import type { FlashCard } from '../../types'

interface SceneProps {
  card: FlashCard
  time: number
  isRevealed: boolean
  font: (n: number) => number
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

/** 生成正六边形顶点路径 */
function hexagonPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

export function StructureScenes({ card, time, isRevealed, font }: SceneProps) {
  const stage = time < 3 ? 0 : time < 6 ? 1 : 2
  const tStage = clamp01((time - stage * 3) / 2.2)

  // 1. 第一电离能反常（适配 CANVAS_PRESETS.splitV 840×325）
  if (card.sceneType === 'ionization-energy') {
    return (
      <g>
        <rect x="35" y="18" width="375" height="282" rx="14" fill={withAlpha(colors.primary[500], 0.08)} stroke={colors.primary[400]} strokeWidth="2.5" />
        <text x="222" y="54" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">
          Be (2s²) vs B (2s²2p¹)
        </text>

        <rect x="75" y="95" width="46" height="46" rx="5" fill={colors.neutral.white} stroke={colors.primary[600]} strokeWidth="2.5" />
        <text x="98" y="125" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">↑↓</text>
        <text x="98" y="168" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">Be 2s²</text>

        <rect x="175" y="95" width="42" height="46" rx="5" fill={colors.neutral.white} stroke={colors.neutral[400]} strokeWidth="2" />
        <text x="196" y="125" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(17)} fontWeight="bold">↑↓</text>
        {[0, 1, 2].map((i) => (
          <g key={`b-2p-${i}`}>
            <rect
              x={230 + i * 44}
              y="95"
              width="40"
              height="46"
              rx="5"
              fill={colors.neutral.white}
              stroke={i === 0 ? colors.warning[500] : colors.neutral[400]}
              strokeWidth={i === 0 ? '2.5' : '2'}
            />
            {i === 0 && (
              <text x={250 + i * 44} y="125" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">↑</text>
            )}
          </g>
        ))}
        <text x="196" y="168" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(13)}>2s²</text>
        <text x="294" y="168" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">B 2p¹</text>

        <text x="222" y="245" textAnchor="middle" fill={colors.primary[700]} fontSize={font(16)} fontWeight="bold">
          {isRevealed ? '2s² 全满稳定 → I₁(Be) > I₁(B)' : '观察 Be → B 第一电离能变化'}
        </text>

        <rect x="430" y="18" width="375" height="282" rx="14" fill={withAlpha(colors.success[500], 0.08)} stroke={colors.success[500]} strokeWidth="2.5" />
        <text x="617" y="54" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">
          N (2p³) vs O (2p⁴)
        </text>

        {[0, 1, 2].map((i) => (
          <g key={`n-${i}`}>
            <rect x={465 + i * 44} y="95" width="40" height="46" rx="5" fill={colors.neutral.white} stroke={colors.success[600]} strokeWidth="2.5" />
            <text x={485 + i * 44} y="125" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">↑</text>
          </g>
        ))}
        <text x="529" y="168" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">N 2p³</text>

        {[0, 1, 2].map((i) => (
          <g key={`o-${i}`}>
            <rect x={635 + i * 44} y="95" width="40" height="46" rx="5" fill={colors.neutral.white} stroke={colors.neutral[400]} strokeWidth="2" />
            <text x={655 + i * 44} y="125" textAnchor="middle" fill={i === 0 ? colors.danger[600] : colors.neutral[700]} fontSize={font(17)} fontWeight="bold">
              {i === 0 ? '↑↓' : '↑'}
            </text>
          </g>
        ))}
        <text x="699" y="168" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(14)} fontWeight="bold">O 2p⁴</text>

        <text x="617" y="245" textAnchor="middle" fill={colors.success[700]} fontSize={font(16)} fontWeight="bold">
          {isRevealed ? '2p³ 半满稳定 → I₁(N) > I₁(O)' : '观察 N → O 第一电离能变化'}
        </text>
      </g>
    )
  }

  // 2. 氢键对比
  if (card.sceneType === 'hydrogen-bond-compare') {
    const floatDy = stage >= 1 ? -34 * tStage : 0
    return (
      <g>
        <rect x="55" y="65" width="345" height="410" rx="16" fill={withAlpha(colors.warning[500], 0.08)} stroke={colors.warning[400]} strokeWidth="2.5" />
        <text x="227" y="110" textAnchor="middle" fill={colors.warning[700]} fontSize={font(18)} fontWeight="bold">
          邻羟基苯甲醛（分子内氢键）
        </text>
        <g transform={`translate(0, ${floatDy})`}>
          <polygon points={hexagonPoints(190, 245, 48)} fill={withAlpha(colors.warning[400], 0.22)} stroke={colors.warning[600]} strokeWidth="2.5" />
          <circle cx="190" cy="245" r="24" fill="none" stroke={colors.warning[600]} strokeWidth="2" />
          <line x1="190" y1="197" x2="232" y2="178" stroke={colors.neutral[700]} strokeWidth="2" />
          <text x="240" y="182" fill={colors.danger[600]} fontSize={font(15)} fontWeight="bold">O—H</text>
          <line x1="231" y1="221" x2="265" y2="236" stroke={colors.neutral[700]} strokeWidth="2" />
          <text x="272" y="242" fill={colors.primary[700]} fontSize={font(15)} fontWeight="bold">CH=O</text>
          <line x1="274" y1="190" x2="294" y2="225" stroke={colors.danger[500]} strokeWidth="3" strokeDasharray="5 4" />
        </g>
        <text x="227" y="425" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">
          {isRevealed ? '分子间作用弱 · 沸点更低 (197 ℃)' : '单分子易挥发逸出'}
        </text>

        <rect x="440" y="65" width="355" height="410" rx="16" fill={withAlpha(colors.primary[500], 0.08)} stroke={colors.primary[400]} strokeWidth="2.5" />
        <text x="617" y="110" textAnchor="middle" fill={colors.primary[700]} fontSize={font(18)} fontWeight="bold">
          对羟基苯甲醛（分子间氢键）
        </text>
        <text x="452" y="250" fill={colors.primary[700]} fontSize={font(13)} fontWeight="bold">OHC-</text>
        <polygon points={hexagonPoints(520, 245, 32)} fill={withAlpha(colors.primary[400], 0.22)} stroke={colors.primary[600]} strokeWidth="2.5" />
        <circle cx="520" cy="245" r="16" fill="none" stroke={colors.primary[600]} strokeWidth="1.5" />
        <text x="556" y="250" fill={colors.danger[600]} fontSize={font(14)} fontWeight="bold">-OH</text>
        <line x1="590" y1="245" x2="635" y2="245" stroke={colors.danger[500]} strokeWidth="3.5" strokeDasharray="5 4" />
        <text x="638" y="250" fill={colors.primary[700]} fontSize={font(14)} fontWeight="bold">O=CH-</text>
        <polygon points={hexagonPoints(716, 245, 32)} fill={withAlpha(colors.primary[400], 0.22)} stroke={colors.primary[600]} strokeWidth="2.5" />
        <circle cx="716" cy="245" r="16" fill="none" stroke={colors.primary[600]} strokeWidth="1.5" />
        <text x="752" y="250" fill={colors.danger[600]} fontSize={font(13)} fontWeight="bold">-OH</text>

        <text x="612" y="425" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(15)} fontWeight="bold">
          {isRevealed ? '分子间缔合 · 沸点显著升高' : '相邻分子互相牵拉 (熔点 >115 ℃)'}
        </text>

        <text x="420" y="540" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(16)} fontWeight="bold">
          {isRevealed ? '氢键影响熔沸点 · 热稳定性看共价键键能' : '思考：氢键是否决定 H₂O 与 H₂S 的热稳定性？'}
        </text>
      </g>
    )
  }

  // 3. 化学键与晶体类型陷阱（复用 DcPowerSupplyApparatus + ExternalLoadApparatus + ElectrodePlateApparatus）
  if (card.sceneType === 'bond-crystal-trap') {
    const isTesting = stage >= 1
    const baseY = 430
    return (
      <g>
        <line x1="55" y1={baseY} x2="395" y2={baseY} stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
        <text x="225" y="52" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(18)} fontWeight="bold">
          熔融 AlCl₃ (Al₂Cl₆)
        </text>

        <DcPowerSupplyApparatus
          x={235}
          y={76}
          width={145}
          height={64}
          voltage={3.0}
          current={0}
          isWorking={isTesting}
          font={font}
        />
        <ExternalLoadApparatus cx={155} cy={108} loadType="bulb" current={0} font={font} />

        {/* 导线严格接至电极顶端，不穿刺电极体 */}
        <path
          d="M 155 198 L 155 120 M 167 108 L 235 108 M 365 140 L 365 170 L 295 170 L 295 198"
          fill="none"
          stroke={colors.neutral[600]}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        <BeakerApparatus
          x={115}
          y={baseY - 195}
          width={215}
          height={195}
          fillLevel={0.62}
          fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.35)}
          font={font}
        />
        <ElectrodePlateApparatus x={155} y={198} width={14} height={155} material="Carbon" font={font} />
        <ElectrodePlateApparatus x={295} y={198} width={14} height={155} material="Carbon" font={font} />

        <circle cx="198" cy="325" r="14" fill={withAlpha(colors.primary[500], 0.3)} />
        <text x="225" y="330" textAnchor="middle" fill={colors.primary[700]} fontSize={font(13)} fontWeight="bold">Al₂Cl₆</text>
        <circle cx="252" cy="325" r="14" fill={withAlpha(colors.primary[500], 0.3)} />

        <text x="225" y="485" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(16)} fontWeight="bold">
          {!isTesting ? '待接通电源测试' : isRevealed ? '共价化合物（分子晶体）：不导电' : '熔融无自由离子，灯泡不亮'}
        </text>

        <rect x="445" y="45" width="350" height="445" rx="16" fill={withAlpha(colors.success[500], 0.08)} stroke={colors.success[500]} strokeWidth="2.5" />
        <text x="620" y="85" textAnchor="middle" fill={colors.success[700]} fontSize={font(18)} fontWeight="bold">
          NH₄Cl 晶体（全非金属元素）
        </text>

        {[
          { x: 555, y: 175, label: 'NH₄⁺', isCat: true },
          { x: 685, y: 175, label: 'Cl⁻', isCat: false },
          { x: 555, y: 285, label: 'Cl⁻', isCat: false },
          { x: 685, y: 285, label: 'NH₄⁺', isCat: true },
        ].map((node, idx) => (
          <g key={`lat-${idx}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.isCat ? 28 : 24}
              fill={node.isCat ? colors.danger[500] : colors.primary[600]}
            />
            <text x={node.x} y={node.y + 6} textAnchor="middle" fill={colors.neutral.white} fontSize={font(15)} fontWeight="bold">
              {node.label}
            </text>
          </g>
        ))}
        <line x1="585" y1="175" x2="658" y2="175" stroke={colors.neutral[500]} strokeWidth="2.5" strokeDasharray="5 4" />
        <line x1="555" y1="205" x2="555" y2="258" stroke={colors.neutral[500]} strokeWidth="2.5" strokeDasharray="5 4" />
        <line x1="685" y1="202" x2="685" y2="255" stroke={colors.neutral[500]} strokeWidth="2.5" strokeDasharray="5 4" />
        <line x1="582" y1="285" x2="655" y2="285" stroke={colors.neutral[500]} strokeWidth="2.5" strokeDasharray="5 4" />

        <text x="620" y="385" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(15)} fontWeight="bold">
          含离子键 + 极性共价键 + 配位键
        </text>
        <text x="620" y="430" textAnchor="middle" fill={colors.success[700]} fontSize={font(15)} fontWeight="bold">
          {isRevealed ? '离子晶体 · 水溶液电离 · 受热易分解' : '由 NH₄⁺ 与 Cl⁻ 构成'}
        </text>
      </g>
    )
  }

  // 4. 配合物内界与外界（补齐烧杯桌面线与 AgNO3 滴管）
  const agTravel = stage >= 1 ? tStage : 0
  const ligands = [
    { x: 225, y: 155, label: 'NH₃', isCl: false },
    { x: 315, y: 195, label: 'NH₃', isCl: false },
    { x: 315, y: 295, label: 'NH₃', isCl: false },
    { x: 225, y: 335, label: 'NH₃', isCl: false },
    { x: 135, y: 295, label: 'NH₃', isCl: false },
    { x: 135, y: 195, label: 'Cl⁻', isCl: true },
  ]
  return (
    <g>
      <rect x="65" y="75" width="320" height="360" rx="18" fill={withAlpha(colors.primary[500], 0.08)} stroke={colors.primary[600]} strokeWidth="2.5" />
      <text x="225" y="112" textAnchor="middle" fill={colors.primary[700]} fontSize={font(17)} fontWeight="bold">
        内界 [Co(NH₃)₅Cl]²⁺ (6 配位)
      </text>

      {ligands.map((lig, i) => {
        const dx = 225 - lig.x
        const dy = 245 - lig.y
        const len = Math.hypot(dx, dy) || 1
        const ux = dx / len
        const uy = dy / len
        const sx = lig.x + ux * 22
        const sy = lig.y + uy * 22
        const ex = 225 - ux * 29
        const ey = 245 - uy * 29
        return (
          <g key={`lig-${i}`}>
            <FlowArrow x1={sx} y1={sy} x2={ex} y2={ey} color={colors.neutral[700]} strokeWidth={2.5} font={font} />
            <circle cx={lig.x} cy={lig.y} r="22" fill={lig.isCl ? colors.success[600] : colors.primary[500]} />
            <text x={lig.x} y={lig.y + 5} textAnchor="middle" fill={colors.neutral.white} fontSize={font(13)} fontWeight="bold">
              {lig.label}
            </text>
          </g>
        )
      })}
      <circle cx="225" cy="245" r="28" fill={colors.primary[700]} />
      <text x="225" y="251" textAnchor="middle" fill={colors.neutral.white} fontSize={font(15)} fontWeight="bold">Co³⁺</text>

      <text x="225" y="405" textAnchor="middle" fill={colors.neutral[700]} fontSize={font(15)} fontWeight="bold">
        配位键牢固，内界 Cl⁻ 不电离
      </text>

      <FlowArrow x1={395} y1={255} x2={465} y2={255} color={colors.neutral[600]} strokeWidth={3} font={font} />

      <text x="625" y="68" textAnchor="middle" fill={colors.neutral[800]} fontSize={font(17)} fontWeight="bold">
        外界 Cl⁻ + 足量 AgNO₃
      </text>
      {stage >= 1 && (
        <DropperApparatus
          x={625}
          y={85}
          bodyWidth={13}
          bodyHeight={48}
          liquidColor={colors.primary[400]}
          dropProgress={(time * 0.8) % 1}
          dropColor={colors.primary[400]}
          dropTargetY={230}
        />
      )}
      <line x1="460" y1="435" x2="790" y2="435" stroke={CANVAS_COLORS.grid} strokeWidth="2.5" />
      <BeakerApparatus
        x={480}
        y={135}
        width={290}
        height={300}
        fillLevel={0.62}
        fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.25)}
        precipitateLevel={stage === 2 ? 0.3 * tStage : 0}
        precipitateColor={SCENE_COLORS.reagent.precipitate}
        font={font}
      />
      {[0, 1].map((idx) => (
        <g key={`outer-cl-${idx}`}>
          <circle cx={575 + idx * 100} cy={235 + agTravel * 65} r="17" fill={colors.success[600]} />
          <text x={575 + idx * 100} y={241 + agTravel * 65} textAnchor="middle" fill={colors.neutral.white} fontSize={font(13)} fontWeight="bold">Cl⁻</text>
        </g>
      ))}
      <text x="420" y="510" textAnchor="middle" fill={colors.success[700]} fontSize={font(17)} fontWeight="bold">
        {isRevealed ? '1 mol 配合物 → 仅外界 2 mol Cl⁻ 沉淀 → 2 mol AgCl↓' : '观察内界与外界 Cl⁻ 的电离差异'}
      </text>
    </g>
  )
}
