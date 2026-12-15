import React from 'react'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  PHENOMENON_COLORS,
  SCENE_COLORS,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import { BeakerApparatus, OxidationBridgeArrow } from '@/components/Chemistry'
import { easeInOutQuad, easeOutCubic, stageProgress } from '../hooks/avogadroStages'
import { SvgUnitText } from './AvogadroSvgHelpers'
import type { AvogadroParams } from '../types'

interface AvogadroRedoxSceneProps {
  params: AvogadroParams
  animTime: number
  font: FontScaler
}

interface DisproportionationSpec {
  reactant: string
  oxProduct: string
  redProduct: string
  oxLabel: string
  redLabel: string
  caption: string
  subCaption: string
}

const DISPROP_SPECS: Record<string, DisproportionationSpec> = {
  'Cl2-NaOH': {
    reactant: 'Cl₂ (0)',
    oxProduct: 'NaClO (+1)',
    redProduct: 'NaCl (-1)',
    oxLabel: '失 1e⁻ 升价',
    redLabel: '得 1e⁻ 降价',
    caption: '歧化反应：1 mol Cl₂ 转移 1 mol e⁻ (非 2 mol)',
    subCaption: '同种元素自身升降价，转移电子数仅算单边',
  },
  'Cl2-H2O': {
    reactant: 'Cl₂ (0)',
    oxProduct: 'HClO (+1)',
    redProduct: 'HCl (-1)',
    oxLabel: '失 1e⁻ (部分)',
    redLabel: '得 1e⁻ (部分)',
    caption: '可逆歧化 ⇌：1 mol Cl₂ 溶于水转移电子 ≪ 1 mol',
    subCaption: '绝大多数 Cl₂ 仍以分子形式存在，反应不彻底',
  },
  'Na2O2-H2O': {
    reactant: 'Na₂O₂ (-1)',
    oxProduct: 'O₂ (0)',
    redProduct: 'NaOH (-2)',
    oxLabel: '失 1e⁻ 升至 0',
    redLabel: '得 1e⁻ 降至 -2',
    caption: '1 mol Na₂O₂ 歧化转移 1 mol e⁻，生成 0.5 mol O₂',
    subCaption: '电子仅在 Na₂O₂ 内部氧原子间转移，H₂O 不变价',
  },
  'NO2-H2O': {
    reactant: '3 NO₂ (+4)',
    oxProduct: '2 HNO₃ (+5)',
    redProduct: 'NO (+2)',
    oxLabel: '2 N 失 2e⁻',
    redLabel: '1 N 得 2e⁻',
    caption: '3 mol NO₂ 转移 2 mol e⁻ ➔ 1 mol NO₂ 转移 2/3 e⁻',
    subCaption: '切勿按 1 mol NO₂ 转移 1 mol e⁻ 误算',
  },
}

/**
 * 4. 氧化还原双线桥歧化、可逆反应、钝化与浓酸变稀 SVG 场景（三段式单向过程驱动）
 */
export const AvogadroRedoxScene: React.FC<AvogadroRedoxSceneProps> = ({
  params,
  animTime,
  font,
}) => {
  const { redoxItem } = params
  const p0 = easeOutCubic(stageProgress(animTime, 0, 2.5))
  const p1 = easeInOutQuad(stageProgress(animTime, 3.0, 5.8))
  const p2 = easeOutCubic(stageProgress(animTime, 6.0, 8.2))

  if (redoxItem === 'NO2-N2O4-reversible') {
    const conv = 0.25 + 0.55 * p1
    return (
      <g transform="translate(210, 252)">
        <rect
          x="-172"
          y="-130"
          width="344"
          height="260"
          rx="14"
          fill={CANVAS_COLORS.dangerBg}
          stroke={CANVAS_COLORS.alertRed}
          strokeWidth={2}
        />
        <text x="0" y="-98" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          2 NO₂(g) ⇌ N₂O₄(g) 可逆二聚平衡
        </text>

        {/* 左侧始终保留部分未反应 NO2 */}
        <g transform="translate(-88, -6)">
          <circle cx="-18" cy="-14" r="20" fill={PHENOMENON_COLORS.no2Gas} />
          <text x="-18" y="-9" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            NO₂
          </text>
          <circle cx="14" cy="18" r="20" fill={PHENOMENON_COLORS.no2Gas} />
          <text x="14" y="23" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            NO₂
          </text>
          <text x="0" y="54" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
            反应物共存
          </text>
        </g>

        <text x="0" y="8" fill={CANVAS_COLORS.dangerDark} fontSize={font(22)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p1}>
          ⇌
        </text>

        {/* 右侧部分生成 N2O4 */}
        <g transform="translate(92, -6)" opacity={conv}>
          <ellipse cx="0" cy="0" rx="40" ry="24" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerDark} strokeWidth={2} />
          <text x="0" y="5" fill={CANVAS_COLORS.dangerText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
            N₂O₄
          </text>
          <text x="0" y="54" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle">
            2 分子 ➔ 1 分子
          </text>
        </g>

        <text x="0" y="96" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          分子总数 &lt; n·<SvgUnitText unit="$N_{\\text{A}}$" /> (原子总数仍守恒)
        </text>
      </g>
    )
  }

  if (redoxItem === 'SO2-O2-reversible') {
    const conv = 0.25 + 0.75 * p1
    return (
      <g transform="translate(210, 252)">
        <rect
          x="-172"
          y="-130"
          width="344"
          height="260"
          rx="14"
          fill={CANVAS_COLORS.objectFill}
          stroke={CHEMISTRY_COLORS.concentration}
          strokeWidth={2}
        />
        <text x="0" y="-98" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          2 SO₂ + O₂ ⇌ 2 SO₃ (可逆反应限度)
        </text>

        <g transform="translate(-88, -6)">
          <circle cx="0" cy="-18" r="22" fill={ATOM_COLORS.S} />
          <text x="0" y="-13" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">SO₂</text>
          <circle cx="0" cy="26" r="17" fill={ATOM_COLORS.O} />
          <text x="0" y="30" fill={CANVAS_COLORS.white} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">O₂</text>
          <text x="0" y="58" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
            未完全消耗
          </text>
        </g>

        <text x="0" y="6" fill={CHEMISTRY_COLORS.concentration} fontSize={font(22)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p1}>
          ⇌
        </text>

        <g transform="translate(88, -6)" opacity={conv}>
          <circle cx="0" cy="0" r="30" fill={CHEMISTRY_COLORS.concentration} />
          <text x="0" y="5" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">SO₃</text>
          <text x="0" y="58" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle">
            产物共存
          </text>
        </g>

        <text x="0" y="96" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p2}>
          可逆共存：转移电子数 &lt; 2·n(SO₂)
        </text>
      </g>
    )
  }

  if (redoxItem === 'MnO2-concHCl') {
    // 真实单向过程：0–2.5s 浓酸就绪；2.5–6.2s 反应产 Cl2 且浓度下降；6.2–9s 稀酸阈值停反应（不再循环复位！）
    const drop = stageProgress(animTime, 2.5, 6.2)
    const isStopped = animTime >= 6.2
    const concPct = 1 - 0.72 * drop
    const barMaxH = 170
    const barH = barMaxH * concPct
    const thresholdY = 48 + barMaxH * 0.72

    return (
      <g transform="translate(44, 74)">
        <BeakerApparatus
          x={0}
          y={0}
          width={210}
          height={250}
          fillLevel={0.68}
          fillColor={withAlpha(PHENOMENON_COLORS.cl2Gas, isStopped ? 0.1 : 0.3)}
          precipitateLevel={0.14}
          precipitateColor={CANVAS_COLORS.strokeDark}
          label={isStopped ? '已变稀，反应停止' : '浓 HCl + MnO₂ (Δ)'}
          font={font}
        />

        {/* 仅在变稀前（2.5s..6.2s）浓度下降过程中有气泡上浮，停反应后永久停止 */}
        {!isStopped && animTime >= 2.5 &&
          [0, 1, 2].map((i) => {
            const rise = ((animTime * 0.8 + i * 0.33) % 1)
            const by = 195 - rise * 110
            const bx = 74 + i * 28
            return (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r="5.5"
                fill={PHENOMENON_COLORS.cl2Gas}
                stroke={CHEMISTRY_COLORS.amount}
                strokeWidth={1}
              />
            )
          })}

        <text
          x="105"
          y="112"
          fill={isStopped ? CANVAS_COLORS.dangerDark : CHEMISTRY_COLORS.amount}
          fontSize={font(FONT.label)}
          textAnchor="middle"
          fontWeight="bold"
        >
          {isStopped ? 'HCl 已变稀 · 停止反应！' : '浓盐酸正在生成 Cl₂↑'}
        </text>

        {/* 右侧：HCl 浓度单向下降指示柱 */}
        <g transform="translate(244, 18)">
          <rect x="0" y="0" width="84" height="224" rx="10" fill={CANVAS_COLORS.objectFillNeutral} stroke={CANVAS_COLORS.axis} strokeWidth={1.3} />
          <text x="42" y="22" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            HCl 浓度
          </text>
          <rect x="22" y="38" width="40" height={barMaxH} rx="4" fill={CANVAS_COLORS.gridSubtle} />
          <rect
            x="22"
            y={38 + (barMaxH - barH)}
            width="40"
            height={barH}
            rx="4"
            fill={isStopped ? CANVAS_COLORS.alertRed : CHEMISTRY_COLORS.concentration}
            opacity={0.75}
          />
          {/* 稀酸停止阈值线 */}
          <line x1="14" y1={thresholdY} x2="70" y2={thresholdY} stroke={CANVAS_COLORS.dangerDark} strokeWidth={1.8} strokeDasharray="3 2" />
          <text x="42" y={thresholdY + 14} fill={CANVAS_COLORS.dangerDark} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold">
            稀酸停止线
          </text>
        </g>

        <text x="166" y="294" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          示例：4 mol HCl(浓) 与足量 MnO₂ 生成 Cl₂ &lt; 1 mol
        </text>
        <text x="166" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
          稀盐酸还原性不足，无法与 MnO₂ 反应
        </text>
      </g>
    )
  }

  if (redoxItem === 'Fe-passivation') {
    // 真实单向过程：0–2.5s 铁片裸露；2.5–5.8s 生成致密氧化膜；5.8–9s 永久封膜阻断反应
    const filmProgress = easeOutCubic(stageProgress(animTime, 2.5, 5.8))
    const isSealed = animTime >= 5.8
    return (
      <g transform="translate(100, 74)">
        <BeakerApparatus
          x={0}
          y={0}
          width={220}
          height={250}
          fillLevel={0.72}
          fillColor={SCENE_COLORS.reagent.acid}
          label="常温冷浓 HNO₃ / H₂SO₄"
          font={font}
        />

        {/* Fe 块 */}
        <rect x="74" y="114" width="72" height="82" rx="5" fill={SCENE_COLORS.materials.iron} />
        <text x="110" y="160" fill={CANVAS_COLORS.white} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          Fe
        </text>

        {/* 致密氧化膜（单向生成并永久锁止） */}
        {filmProgress > 0.02 && (
          <rect
            x="70"
            y="110"
            width="80"
            height="90"
            rx="7"
            fill="none"
            stroke={CHEMISTRY_COLORS.equilibrium}
            strokeWidth={5 * filmProgress}
            opacity={filmProgress}
          />
        )}

        <text x="110" y="94" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
          {filmProgress < 0.2 ? 'Fe 接触冷浓酸表面裸露' : '化学变化生成致密氧化膜'}
        </text>

        {isSealed && (
          <g transform="translate(110, 218)">
            <rect x="-58" y="-11" width="116" height="22" rx="5" fill={CANVAS_COLORS.dangerBgFill} stroke={CANVAS_COLORS.dangerBorder} strokeWidth={1} />
            <text x="0" y="4" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
              氧化膜已封锁反应
            </text>
          </g>
        )}

        <text x="110" y="294" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          常温钝化阻断反应 · nₑ ≪ 3n(Fe)
        </text>
        <text x="110" y="318" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle">
          钝化是化学变化（生成氧化膜），非物理变化或“不反应”
        </text>
      </g>
    )
  }

  if (redoxItem === 'electrolysis-Cu') {
    // 粗铜电解精炼：左阳极粗铜 (含 Zn/Fe 溶解 + Ag/Au 阳极泥)，右阴极纯铜 (仅 Cu2+ 析出)
    const mudDrop = easeOutCubic(stageProgress(animTime, 3.2, 6.2))
    const anodeW = Math.max(20, 28 - 8 * p1)
    const plateGrow = 18 + 8 * p1

    return (
      <g transform="translate(100, 74)">
        {/* 直流电源与外电路导线 */}
        <line x1="46" y1="60" x2="46" y2="12" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2} />
        <line x1="172" y1="60" x2="172" y2="12" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2} />
        <line x1="46" y1="12" x2="172" y2="12" stroke={CANVAS_COLORS.strokeDark} strokeWidth={2} />
        <rect x="86" y="0" width="48" height="24" rx="6" fill={CANVAS_COLORS.objectFillWarm} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={1.6} />
        <text x="110" y="16" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
          直流电源
        </text>
        <text x="76" y="8" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">+</text>
        <text x="140" y="8" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">−</text>

        {/* 外电路电子流（分左右两段避开电源盒） */}
        {p1 > 0.04 && (
          <>
            <g transform={`translate(${46 + p1 * 32}, 12)`}>
              <circle cx="0" cy="0" r="7" fill={CHEMISTRY_COLORS.equilibrium} />
              <text x="0" y="3" fill={CANVAS_COLORS.white} fontSize={font(8)} textAnchor="middle" fontWeight="bold">e⁻</text>
            </g>
            <g transform={`translate(${140 + p1 * 32}, 12)`}>
              <circle cx="0" cy="0" r="7" fill={CHEMISTRY_COLORS.equilibrium} />
              <text x="0" y="3" fill={CANVAS_COLORS.white} fontSize={font(8)} textAnchor="middle" fontWeight="bold">e⁻</text>
            </g>
          </>
        )}

        <BeakerApparatus
          x={0}
          y={28}
          width={220}
          height={232}
          fillLevel={0.68}
          fillColor={withAlpha(PHENOMENON_COLORS.cu2Plus, 0.25)}
          label="CuSO₄ 精炼槽"
          font={font}
        />

        {/* 极板上方干区标注 */}
        <text x="46" y="52" fill={CANVAS_COLORS.dangerDark} fontSize={font(9)} textAnchor="middle" fontWeight="bold">
          阳极·粗铜
        </text>
        <text x="172" y="52" fill={CHEMISTRY_COLORS.concentration} fontSize={font(9)} textAnchor="middle" fontWeight="bold">
          阴极·纯铜
        </text>

        {/* 左阳极：粗铜 */}
        <rect x={46 - anodeW / 2} y="60" width={anodeW} height="126" rx="3" fill={SCENE_COLORS.materials.iron} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.2} />
        <text x="46" y="126" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
          粗铜
        </text>

        {/* 两极之间溶液空区分层标注 */}
        {p1 > 0.2 && (
          <text x="110" y="116" fill={CANVAS_COLORS.dangerDark} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold" opacity={p1}>
            Zn²⁺/Fe²⁺/Cu²⁺
          </text>
        )}
        <text x="110" y="152" fill={CHEMISTRY_COLORS.concentration} fontSize={font(8.5)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p1}>
          仅 Cu²⁺ 析出
        </text>

        {/* 阳极泥沉降 (Ag/Au 不放电) */}
        <g transform={`translate(46, ${196 + 26 * mudDrop})`} opacity={0.3 + 0.7 * mudDrop}>
          <circle cx="-8" cy="0" r="4" fill={CANVAS_COLORS.strokeDark} />
          <circle cx="2" cy="4" r="4.5" fill={CHEMISTRY_COLORS.heatRelease} />
          <circle cx="10" cy="-1" r="3.5" fill={CANVAS_COLORS.strokeDark} />
          <text x="24" y="4" fill={CANVAS_COLORS.dangerDark} fontSize={font(8.5)} fontWeight="bold">
            阳极泥 (Ag/Au)
          </text>
        </g>

        {/* 右阴极：纯铜（随 p1 增厚） */}
        <rect x={172 - plateGrow / 2} y="60" width={plateGrow} height="126" rx="3" fill={ATOM_COLORS.Cu} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.2} />
        <text x="172" y="126" fill={CANVAS_COLORS.white} fontSize={font(9.5)} textAnchor="middle" fontWeight="bold">
          纯铜
        </text>

        <text x="110" y="294" fill={CHEMISTRY_COLORS.concentration} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          阴极增重 64 g 恒转移 2 mol e⁻
        </text>
        <text x="110" y="318" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
          粗铜阳极含杂质与阳极泥，减重 64 g 转移电子数不定
        </text>
      </g>
    )
  }

  if (redoxItem === 'CH4-Cl2-sub') {
    const products = [
      { y: -78, label: 'CH₃Cl (气)', highlight: true },
      { y: -26, label: 'CH₂Cl₂ (液)', highlight: false },
      { y: 26, label: 'CHCl₃ (液)', highlight: false },
      { y: 78, label: 'CCl₄ (液)', highlight: false },
    ]
    const litCount = p1 <= 0 ? 0 : Math.min(4, Math.ceil(p1 * 4))

    return (
      <g transform="translate(210, 252)">
        <rect
          x="-176"
          y="-132"
          width="352"
          height="264"
          rx="14"
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.axis}
          strokeWidth={1.5}
        />
        <text x="-114" y="-12" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          CH₄ + Cl₂
        </text>
        <text x="-114" y="12" fill={CHEMISTRY_COLORS.equilibrium} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
          (光照取代)
        </text>

        {products.map((item, idx) => {
          const visible = idx < litCount
          return (
            <g key={idx} opacity={visible ? 1 : 0.2}>
              <line
                x1="-60"
                y1="0"
                x2="24"
                y2={item.y}
                stroke={item.highlight ? CANVAS_COLORS.dangerDark : CANVAS_COLORS.trackHistory}
                strokeWidth={item.highlight ? 2.5 : 1.6}
                strokeDasharray={item.highlight ? 'none' : '3 2'}
              />
              <rect
                x="26"
                y={item.y - 15}
                width="126"
                height="30"
                rx="6"
                fill={item.highlight ? CANVAS_COLORS.dangerBgFill : CANVAS_COLORS.gridSubtle}
                stroke={item.highlight ? CANVAS_COLORS.alertRed : CANVAS_COLORS.axis}
                strokeWidth={1}
              />
              <text
                x="89"
                y={item.y + 4}
                fill={item.highlight ? CANVAS_COLORS.dangerDark : CANVAS_COLORS.labelTextLight}
                fontSize={font(FONT.small)}
                textAnchor="middle"
                fontWeight="bold"
              >
                {item.label}
              </text>
            </g>
          )
        })}

        <text x="0" y="114" fill={CANVAS_COLORS.dangerDark} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold" opacity={0.4 + 0.6 * p2}>
          多步取代同时发生：CH₃Cl &lt; 1 mol，但 HCl = 1 mol
        </text>
      </g>
    )
  }

  // ── 歧化反应：三段式标定化合价 → 双线桥单次推进电子 → 定量破译锁止 ──
  const disprop = DISPROP_SPECS[redoxItem]
  if (disprop) {
    const xStart = -90
    const yStartTop = -22
    const xEnd = 58
    const yEndTop = -36
    const arcTop = 42
    const midYTop = (yStartTop + yEndTop) / 2 - arcTop
    const exTop = (1 - p1) * (1 - p1) * xStart + 2 * p1 * (1 - p1) * ((xStart + xEnd) / 2) + p1 * p1 * xEnd
    const eyTop = (1 - p1) * (1 - p1) * yStartTop + 2 * p1 * (1 - p1) * midYTop + p1 * p1 * yEndTop

    return (
      <g transform="translate(210, 252)">
        <g opacity={0.18 + 0.82 * p1}>
          <OxidationBridgeArrow
            startPos={[xStart, yStartTop]}
            endPos={[xEnd, yEndTop]}
            label={disprop.oxLabel}
            arcHeight={arcTop}
            color={CHEMISTRY_COLORS.oxidation}
            font={font}
          />
          <OxidationBridgeArrow
            startPos={[xStart, 22]}
            endPos={[xEnd, 36]}
            label={disprop.redLabel}
            arcHeight={-42}
            color={CHEMISTRY_COLORS.reduction}
            font={font}
          />
        </g>

        {/* 单股净转移电子粒子，沿二次贝塞尔弧线从起点平滑推至终点并落位 */}
        {p1 > 0.02 && (
          <g transform={`translate(${exTop}, ${eyTop})`}>
            <circle cx="0" cy="0" r="8" fill="url(#electron-glow)" />
            <circle cx="0" cy="0" r="4" fill={CHEMISTRY_COLORS.equilibrium} />
          </g>
        )}

        <g transform="translate(0, 0)" opacity={0.4 + 0.6 * p0}>
          <rect
            x="-158"
            y="-22"
            width="96"
            height="44"
            rx="10"
            fill={CANVAS_COLORS.objectFillWarm}
            stroke={CHEMISTRY_COLORS.equilibrium}
            strokeWidth={2}
          />
          <text x="-110" y="5" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            {disprop.reactant}
          </text>

          <rect
            x="58"
            y="-54"
            width="108"
            height="36"
            rx="8"
            fill={CANVAS_COLORS.dangerBg}
            stroke={CHEMISTRY_COLORS.oxidation}
            strokeWidth={1.8}
          />
          <text x="112" y="-31" fill={CHEMISTRY_COLORS.oxidation} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            {disprop.oxProduct}
          </text>

          <rect
            x="58"
            y="18"
            width="108"
            height="36"
            rx="8"
            fill={CANVAS_COLORS.objectFill}
            stroke={CHEMISTRY_COLORS.reduction}
            strokeWidth={1.8}
          />
          <text x="112" y="41" fill={CHEMISTRY_COLORS.reduction} fontSize={font(FONT.small)} textAnchor="middle" fontWeight="bold">
            {disprop.redProduct}
          </text>
        </g>

        <text x="0" y="106" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          {disprop.caption}
        </text>
        <text x="0" y="128" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
          {disprop.subCaption}
        </text>
      </g>
    )
  }

  // ── 变价金属氧化还原 (Cu-S / Fe-HNO3) ──
  const meta =
    redoxItem === 'Cu-S'
      ? {
          fromVal: 'Cu (0)',
          toVal: 'Cu₂S (+1)',
          bridge: '失 1e⁻ (S 弱氧化剂)',
          caption: '2Cu + S =Δ= Cu₂S：1 mol Cu 转移 1 mol e⁻',
          subCaption: 'S、I₂ 均只能将 Cu/Fe 氧化至低价态 (+1 / +2)',
        }
      : {
          fromVal: 'Fe (0)',
          toVal: 'Fe³⁺ (+3)',
          bridge: '失 3e⁻ (足量稀 HNO₃)',
          caption: '足量稀硝酸将 Fe 氧化为 +3 价，转移 3 mol e⁻',
          subCaption: '若 Fe 过量，则后续 Fe + 2Fe³⁺ = 3Fe²⁺ 变为 +2 价',
        }
  const ex = -80 + p1 * 160
  const ey = -2 * 40 * p1 * (1 - p1)

  return (
    <g transform="translate(210, 252)">
      <g opacity={0.18 + 0.82 * p1}>
        <OxidationBridgeArrow
          startPos={[-80, 0]}
          endPos={[80, 0]}
          label={meta.bridge}
          arcHeight={40}
          color={CHEMISTRY_COLORS.oxidation}
          font={font}
        />
      </g>
      {p1 > 0.02 && (
        <g transform={`translate(${ex}, ${ey})`}>
          <circle cx="0" cy="0" r="8" fill="url(#electron-glow)" />
          <circle cx="0" cy="0" r="4" fill={CHEMISTRY_COLORS.equilibrium} />
        </g>
      )}
      <g opacity={0.4 + 0.6 * p0}>
        <rect x="-126" y="-22" width="92" height="44" rx="10" fill={CANVAS_COLORS.objectFillWarm} stroke={CHEMISTRY_COLORS.equilibrium} strokeWidth={2} />
        <text x="-80" y="5" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          {meta.fromVal}
        </text>
        <rect x="34" y="-22" width="98" height="44" rx="10" fill={withAlpha(CHEMISTRY_COLORS.amount, 0.12)} stroke={CHEMISTRY_COLORS.amount} strokeWidth={2} />
        <text x="83" y="5" fill={CHEMISTRY_COLORS.amount} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
          {meta.toVal}
        </text>
      </g>
      <text x="0" y="88" fill={CANVAS_COLORS.labelText} fontSize={font(FONT.label)} textAnchor="middle" fontWeight="bold">
        {meta.caption}
      </text>
      <text x="0" y="110" fill={CANVAS_COLORS.textMuted} fontSize={font(FONT.small)} textAnchor="middle" opacity={0.4 + 0.6 * p2}>
        {meta.subCaption}
      </text>
    </g>
  )
}
