import React from 'react'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  SCENE_COLORS,
  withAlpha,
} from '@/theme'
import type { FontScaler } from '@/theme'
import type { StructureKey } from '../types'

interface OrganicStructureSvgProps {
  structureKey: StructureKey
  font: FontScaler
  /** 0~1：断键分离进度（用于逆推切断步骤） */
  cleavageProgress?: number
  /** 0~1：保护盾光框透明度（直接控制上锁 0→1 / 解锁 1→0） */
  shieldOpacity?: number
  /** 额外脉冲亮度（0~1） */
  pulse?: number
}

const BOND_COLOR = CANVAS_COLORS.strokeDark
const CARBON_COLOR = ATOM_COLORS.C
const O_COLOR = ATOM_COLORS.O
const Cl_COLOR = ATOM_COLORS.Cl
const N_COLOR = ATOM_COLORS.N
const Br_COLOR = SCENE_COLORS.reagentCharacteristic.bromineWater
const CUT_COLOR = CANVAS_COLORS.alertRed
const SHIELD_COLOR = CHEMISTRY_COLORS.amount
const GROUP_HIGHLIGHT = CHEMISTRY_COLORS.functionalGroup

/** 绘制苯环（正六边形 + 内圆环） */
function BenzeneRing({ cx, cy, r = 20 }: { cx: number; cy: number; r?: number }) {
  const pts = Array.from({ length: 6 })
    .map((_, i) => {
      const angle = ((i * 60 - 30) * Math.PI) / 180
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`
    })
    .join(' ')
  return (
    <g>
      <polygon points={pts} fill={CANVAS_COLORS.white} stroke={BOND_COLOR} strokeWidth={1.8} />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.54}
        fill="none"
        stroke={CANVAS_COLORS.textMuted}
        strokeWidth={1.2}
      />
    </g>
  )
}

/** 保护态绿盾光环包裹（纯虚线光框 + 小盾标点） */
function ShieldAura({
  x,
  y,
  w,
  h,
  opacity,
}: {
  x: number
  y: number
  w: number
  h: number
  opacity: number
}) {
  const clamped = Math.max(0, Math.min(1, opacity))
  if (clamped <= 0.02) return null
  return (
    <g opacity={clamped}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={withAlpha(SHIELD_COLOR, 0.14)}
        stroke={SHIELD_COLOR}
        strokeWidth={1.8}
        strokeDasharray="4 2.5"
      />
      <circle
        cx={x + w - 4}
        cy={y + 4}
        r={5}
        fill={SHIELD_COLOR}
        stroke={CANVAS_COLORS.white}
        strokeWidth={1.2}
      />
    </g>
  )
}

/** 逆推切断红线与脉冲 */
function CleavageCut({ x, y1, y2, progress }: { x: number; y1: number; y2: number; progress: number }) {
  if (progress <= 0.05) return null
  return (
    <g opacity={0.45 + 0.55 * progress}>
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={y2}
        stroke={CUT_COLOR}
        strokeWidth={2.2}
        strokeDasharray="4 3"
      />
      <circle cx={x} cy={(y1 + y2) / 2} r={3.5 + progress * 2} fill={withAlpha(CUT_COLOR, 0.25)} stroke={CUT_COLOR} strokeWidth={1.2} />
    </g>
  )
}

/**
 * OrganicStructureSvg — 高中化学规范有机分子简化结构式 / 键线式 SVG 渲染器
 *
 * 所有图形以 (0, 0) 为视觉中心，适配 cardW = 266 容器，字号 11.5~14。
 */
export const OrganicStructureSvg: React.FC<OrganicStructureSvgProps> = ({
  structureKey,
  font,
  cleavageProgress = 0,
  shieldOpacity = 0,
  pulse = 0.5,
}) => {
  const shift = cleavageProgress * 6

  switch (structureKey) {
    case 'diethyl-oxalate':
      return (
        <g>
          <g transform={`translate(${-shift}, 0)`}>
            <text x={-78} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.6)} fontWeight="bold">
              CH₃CH₂
            </text>
            <line x1={-54} y1={0} x2={-48} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
            <text x={-41} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(12.2)} fontWeight="bold">
              O
            </text>
          </g>
          <line
            x1={-34}
            y1={0}
            x2={-20}
            y2={0}
            stroke={BOND_COLOR}
            strokeWidth={1.6}
            opacity={Math.max(0.15, 1 - cleavageProgress)}
          />
          <CleavageCut x={-27} y1={-19} y2={19} progress={cleavageProgress} />
          <text x={-13} y={-18} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">O</text>
          <line x1={-15.5} y1={-12} x2={-15.5} y2={-6} stroke={BOND_COLOR} strokeWidth={1.3} />
          <line x1={-10.5} y1={-12} x2={-10.5} y2={-6} stroke={BOND_COLOR} strokeWidth={1.3} />
          <text x={-13} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.5)} fontWeight="bold">C</text>
          <line x1={-6} y1={0} x2={6} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={13} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.5)} fontWeight="bold">C</text>
          <text x={13} y={-18} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">O</text>
          <line x1={10.5} y1={-12} x2={10.5} y2={-6} stroke={BOND_COLOR} strokeWidth={1.3} />
          <line x1={15.5} y1={-12} x2={15.5} y2={-6} stroke={BOND_COLOR} strokeWidth={1.3} />
          <line
            x1={20}
            y1={0}
            x2={34}
            y2={0}
            stroke={BOND_COLOR}
            strokeWidth={1.6}
            opacity={Math.max(0.15, 1 - cleavageProgress)}
          />
          <CleavageCut x={27} y1={-19} y2={19} progress={cleavageProgress} />
          <g transform={`translate(${shift}, 0)`}>
            <text x={41} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(12.2)} fontWeight="bold">
              O
            </text>
            <line x1={48} y1={0} x2={54} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
            <text x={78} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.6)} fontWeight="bold">
              CH₂CH₃
            </text>
          </g>
        </g>
      )

    case 'oxalic-acid':
      return (
        <g>
          <text x={-44} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(13.5)} fontWeight="bold">HOOC</text>
          <line x1={-16} y1={0} x2={16} y2={0} stroke={BOND_COLOR} strokeWidth={1.9} />
          <text x={44} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(13.5)} fontWeight="bold">COOH</text>
        </g>
      )

    case 'ethanol':
      return (
        <g>
          <text x={-22} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(13.5)} fontWeight="bold">CH₃CH₂</text>
          <line x1={12} y1={0} x2={26} y2={0} stroke={BOND_COLOR} strokeWidth={1.8} />
          <text x={42} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(13.5)} fontWeight="bold">OH</text>
        </g>
      )

    case 'ethylene':
      return (
        <g>
          <text x={-35} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(14)} fontWeight="bold">CH₂</text>
          <line x1={-14} y1={-3} x2={14} y2={-3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <line x1={-14} y1={3} x2={14} y2={3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <text x={35} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(14)} fontWeight="bold">CH₂</text>
        </g>
      )

    case 'dibromoethane':
      return (
        <g>
          <text x={-58} y={5} textAnchor="middle" fill={Br_COLOR} fontSize={font(13)} fontWeight="bold">Br</text>
          <line x1={-47} y1={0} x2={-37} y2={0} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={-20} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(13)} fontWeight="bold">CH₂</text>
          <line x1={-2} y1={0} x2={8} y2={0} stroke={BOND_COLOR} strokeWidth={1.8} />
          <text x={25} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(13)} fontWeight="bold">CH₂</text>
          <line x1={43} y1={0} x2={52} y2={0} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={63} y={5} textAnchor="middle" fill={Br_COLOR} fontSize={font(13)} fontWeight="bold">Br</text>
        </g>
      )

    case 'ethylene-glycol':
      return (
        <g>
          <text x={0} y={-6} textAnchor="middle" fill={O_COLOR} fontSize={font(12.5)} fontWeight="bold">HO—CH₂—CH₂—OH</text>
          <path d="M -36 4 Q 0 21 36 4" fill="none" stroke={withAlpha(SHIELD_COLOR, 0.75)} strokeWidth={1.6} strokeDasharray="3.5 2" />
          <text x={0} y={24} textAnchor="middle" fill={SHIELD_COLOR} fontSize={font(11)} fontWeight="bold">双羟基成环</text>
        </g>
      )

    case 'glyoxal':
      return (
        <g>
          <text x={-40} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(13.8)} fontWeight="bold">OHC</text>
          <line x1={-16} y1={0} x2={16} y2={0} stroke={BOND_COLOR} strokeWidth={1.9} />
          <text x={40} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(13.8)} fontWeight="bold">CHO</text>
        </g>
      )

    case 'butenediol':
      return (
        <g>
          <text x={-64} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(11.8)} fontWeight="bold">HOCH₂</text>
          <line x1={-39} y1={0} x2={-30} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-18} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.2)} fontWeight="bold">CH</text>
          <line x1={-6} y1={-3} x2={10} y2={-3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <line x1={-6} y1={3} x2={10} y2={3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <text x={22} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.2)} fontWeight="bold">CH</text>
          <line x1={34} y1={0} x2={42} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={68} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(11.8)} fontWeight="bold">CH₂OH</text>
        </g>
      )

    case 'chlorobutanediol':
      return (
        <g>
          <ShieldAura x={-38} y={-20} w={78} h={52} opacity={shieldOpacity} />
          <text x={-68} y={4} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">HOCH₂</text>
          <line x1={-44} y1={0} x2={-35} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-22} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12)} fontWeight="bold">CH</text>
          <line x1={-22} y1={9} x2={-22} y2={15} stroke={Cl_COLOR} strokeWidth={1.6} />
          <text x={-22} y={24} textAnchor="middle" fill={Cl_COLOR} fontSize={font(11.5)} fontWeight="bold">Cl</text>
          <line x1={-9} y1={0} x2={7} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={22} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12)} fontWeight="bold">CH₂</text>
          <line x1={37} y1={0} x2={44} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={70} y={4} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">CH₂OH</text>
        </g>
      )

    case 'chlorobutanedioic':
      return (
        <g>
          <ShieldAura x={-38} y={-20} w={78} h={52} opacity={shieldOpacity} />
          <text x={-68} y={4} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.6)} fontWeight="bold">HOOC</text>
          <line x1={-44} y1={0} x2={-35} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-22} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12)} fontWeight="bold">CH</text>
          <line x1={-22} y1={9} x2={-22} y2={15} stroke={Cl_COLOR} strokeWidth={1.6} />
          <text x={-22} y={24} textAnchor="middle" fill={Cl_COLOR} fontSize={font(11.5)} fontWeight="bold">Cl</text>
          <line x1={-9} y1={0} x2={7} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={22} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12)} fontWeight="bold">CH₂</text>
          <line x1={37} y1={0} x2={44} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={70} y={4} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.6)} fontWeight="bold">COOH</text>
        </g>
      )

    case 'maleic-acid':
      return (
        <g>
          <text x={-62} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.2)} fontWeight="bold">HOOC</text>
          <line x1={-37} y1={0} x2={-28} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-17} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.5)} fontWeight="bold">CH</text>
          <line x1={-5} y1={-3} x2={11} y2={-3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <line x1={-5} y1={3} x2={11} y2={3} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <text x={23} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.5)} fontWeight="bold">CH</text>
          <line x1={35} y1={0} x2={43} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={68} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.2)} fontWeight="bold">COOH</text>
        </g>
      )

    case 'p-cresol':
      return (
        <g>
          <text x={-56} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.8)} fontWeight="bold">CH₃</text>
          <line x1={-39} y1={0} x2={-23} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <BenzeneRing cx={0} cy={0} r={22} />
          <line x1={23} y1={0} x2={34} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={52} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(12.8)} fontWeight="bold">OH</text>
        </g>
      )

    case 'acetic-anhydride':
      return (
        <g>
          <text x={0} y={2} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(13)} fontWeight="bold">(CH₃CO)₂O</text>
          <text x={0} y={22} textAnchor="middle" fill={SHIELD_COLOR} fontSize={font(11.2)} fontWeight="bold">乙酰化保护剂</text>
        </g>
      )

    case 'p-cresyl-acetate':
      return (
        <g>
          <ShieldAura x={25} y={-16} w={68} h={32} opacity={shieldOpacity} />
          <text x={-54} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.2)} fontWeight="bold">CH₃</text>
          <line x1={-38} y1={0} x2={-22} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <BenzeneRing cx={0} cy={0} r={21} />
          <line x1={21} y1={0} x2={27} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={59} y={5} textAnchor="middle" fill={SHIELD_COLOR} fontSize={font(11.6)} fontWeight="bold">OOCCH₃</text>
        </g>
      )

    case 'p-acetoxybenzoic':
      return (
        <g>
          <ShieldAura x={25} y={-16} w={68} h={32} opacity={shieldOpacity} />
          <text x={-57} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.8)} fontWeight="bold">HOOC</text>
          <line x1={-35} y1={0} x2={-22} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <BenzeneRing cx={0} cy={0} r={21} />
          <line x1={21} y1={0} x2={27} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={59} y={5} textAnchor="middle" fill={SHIELD_COLOR} fontSize={font(11.6)} fontWeight="bold">OOCCH₃</text>
        </g>
      )

    case 'p-hydroxybenzoic':
      return (
        <g>
          <text x={-58} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.5)} fontWeight="bold">HOOC</text>
          <line x1={-35} y1={0} x2={-23} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <BenzeneRing cx={0} cy={0} r={22} />
          <line x1={23} y1={0} x2={34} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={52} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(12.8)} fontWeight="bold">OH</text>
        </g>
      )

    case 'succinic-acid':
      return (
        <g>
          <g transform={`translate(${-shift}, 0)`}>
            <text x={-64} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.2)} fontWeight="bold">HOOC</text>
          </g>
          <CleavageCut x={-38} y1={-16} y2={16} progress={cleavageProgress} />
          <line x1={-36} y1={0} x2={-27} y2={0} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={0} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.5)} fontWeight="bold">CH₂—CH₂</text>
          <line x1={27} y1={0} x2={36} y2={0} stroke={BOND_COLOR} strokeWidth={1.6} />
          <CleavageCut x={38} y1={-16} y2={16} progress={cleavageProgress} />
          <g transform={`translate(${shift}, 0)`}>
            <text x={64} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.2)} fontWeight="bold">COOH</text>
          </g>
        </g>
      )

    case 'succinonitrile':
      return (
        <g>
          <text x={-60} y={5} textAnchor="middle" fill={N_COLOR} fontSize={font(13)} fontWeight="bold">NC</text>
          <line x1={-46} y1={0} x2={-34} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={0} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.8)} fontWeight="bold">CH₂—CH₂</text>
          <line x1={34} y1={0} x2={46} y2={0} stroke={BOND_COLOR} strokeWidth={1.7} />
          <text x={60} y={5} textAnchor="middle" fill={N_COLOR} fontSize={font(13)} fontWeight="bold">CN</text>
        </g>
      )

    case 'chalcone':
      return (
        <g>
          <g transform={`translate(${-shift}, 0)`}>
            <BenzeneRing cx={-68} cy={0} r={16} />
            <line x1={-52} y1={0} x2={-42} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
            <text x={-29} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.6)} fontWeight="bold">CH</text>
          </g>
          <line x1={-16} y1={-2.8} x2={4} y2={-2.8} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <line x1={-16} y1={2.8} x2={4} y2={2.8} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2.2} />
          <CleavageCut x={-6} y1={-18} y2={18} progress={cleavageProgress} />
          <g transform={`translate(${shift}, 0)`}>
            <text x={17} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.6)} fontWeight="bold">CH</text>
            <line x1={29} y1={0} x2={36} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
            <text x={49} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.5)} fontWeight="bold">CO</text>
            <line x1={61} y1={0} x2={68} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
            <BenzeneRing cx={83} cy={0} r={14} />
          </g>
        </g>
      )

    case 'benzaldehyde':
      return (
        <g>
          <BenzeneRing cx={-20} cy={0} r={20} />
          <line x1={0} y1={0} x2={12} y2={0} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={32} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.8)} fontWeight="bold">CHO</text>
        </g>
      )

    case 'acetophenone':
      return (
        <g>
          <text x={-48} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(12.2)} fontWeight="bold">CH₃</text>
          <line x1={-32} y1={0} x2={-24} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-11} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12.2)} fontWeight="bold">CO</text>
          <line x1={2} y1={0} x2={12} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <BenzeneRing cx={32} cy={0} r={19} />
        </g>
      )

    case 'aldol-intermediate':
      return (
        <g>
          <BenzeneRing cx={-82} cy={0} r={13} />
          <line x1={-69} y1={0} x2={-62} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-36} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.2)} fontWeight="bold">CH(OH)</text>
          <line x1={-10} y1={0} x2={4} y2={0} stroke={SHIELD_COLOR} strokeWidth={2.4} />
          <circle cx={-3} cy={0} r={4 + pulse * 1.4} fill={withAlpha(SHIELD_COLOR, 0.25)} stroke={SHIELD_COLOR} strokeWidth={1.2} />
          <text x={-3} y={22} textAnchor="middle" fill={SHIELD_COLOR} fontSize={font(11.2)} fontWeight="bold">新成 C-C 键</text>
          <text x={18} y={4} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.2)} fontWeight="bold">CH₂</text>
          <line x1={32} y1={0} x2={38} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={50} y={4} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.2)} fontWeight="bold">CO</text>
          <line x1={62} y1={0} x2={68} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <BenzeneRing cx={82} cy={0} r={13} />
        </g>
      )

    case 'butadiene':
      return (
        <g>
          <polyline
            points="-38,8 -15,-12 15,-12 38,8"
            fill="none"
            stroke={BOND_COLOR}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <line x1={-34} y1={12} x2={-14} y2={-6} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <line x1={34} y1={12} x2={14} y2={-6} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <text x={0} y={27} textAnchor="middle" fill={CANVAS_COLORS.labelTextLight} fontSize={font(11.5)}>
            共轭双烯 (4C)
          </text>
        </g>
      )

    case 'methyl-oxobutenoate':
      return (
        <g>
          <text x={-62} y={5} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(11.5)} fontWeight="bold">OHC</text>
          <line x1={-43} y1={0} x2={-35} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={-22} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.5)} fontWeight="bold">CH</text>
          <line x1={-10} y1={-2.8} x2={4} y2={-2.8} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <line x1={-10} y1={2.8} x2={4} y2={2.8} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <text x={16} y={5} textAnchor="middle" fill={CARBON_COLOR} fontSize={font(11.5)} fontWeight="bold">CH</text>
          <line x1={28} y1={0} x2={36} y2={0} stroke={BOND_COLOR} strokeWidth={1.5} />
          <text x={66} y={5} textAnchor="middle" fill={O_COLOR} fontSize={font(11.2)} fontWeight="bold">COOCH₃</text>
        </g>
      )

    case 'cyclohexene-formyl-ester':
      return (
        <g>
          <polygon
            points="-36,-18 -10,-30 14,-16 14,16 -10,30 -36,18"
            fill={CANVAS_COLORS.white}
            stroke={BOND_COLOR}
            strokeWidth={1.9}
          />
          <line x1={-31} y1={-14} x2={-31} y2={14} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <line x1={14} y1={-14} x2={26} y2={-20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={46} y={-17} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12)} fontWeight="bold">CHO</text>
          <line x1={14} y1={14} x2={26} y2={20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={58} y={24} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">COOCH₃</text>
        </g>
      )

    case 'acetal-protected-ester':
      return (
        <g>
          <ShieldAura x={20} y={-40} w={54} h={39} opacity={shieldOpacity} />
          <polygon
            points="-38,-18 -12,-30 12,-16 12,16 -12,30 -38,18"
            fill={CANVAS_COLORS.white}
            stroke={BOND_COLOR}
            strokeWidth={1.9}
          />
          <line x1={-33} y1={-14} x2={-33} y2={14} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <line x1={12} y1={-14} x2={24} y2={-20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <polygon
            points="24,-20 39,-31 58,-29 58,-11 39,-9"
            fill={withAlpha(SHIELD_COLOR, 0.16)}
            stroke={SHIELD_COLOR}
            strokeWidth={1.6}
          />
          <circle cx={39} cy={-31} r={7} fill={CANVAS_COLORS.white} />
          <text x={39} y={-31} textAnchor="middle" dominantBaseline="central" fill={O_COLOR} fontSize={font(11.2)} fontWeight="bold">O</text>
          <circle cx={39} cy={-9} r={7} fill={CANVAS_COLORS.white} />
          <text x={39} y={-9} textAnchor="middle" dominantBaseline="central" fill={O_COLOR} fontSize={font(11.2)} fontWeight="bold">O</text>
          <line x1={12} y1={14} x2={24} y2={20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={56} y={24} textAnchor="middle" fill={O_COLOR} fontSize={font(11.5)} fontWeight="bold">COOCH₃</text>
        </g>
      )

    case 'cyclohexene-formyl-alcohol':
      return (
        <g>
          <polygon
            points="-36,-18 -10,-30 14,-16 14,16 -10,30 -36,18"
            fill={CANVAS_COLORS.white}
            stroke={BOND_COLOR}
            strokeWidth={1.9}
          />
          <line x1={-31} y1={-14} x2={-31} y2={14} stroke={CHEMISTRY_COLORS.doubleBond} strokeWidth={2} />
          <line x1={14} y1={-14} x2={26} y2={-20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={46} y={-17} textAnchor="middle" fill={GROUP_HIGHLIGHT} fontSize={font(12)} fontWeight="bold">CHO</text>
          <line x1={14} y1={14} x2={26} y2={20} stroke={BOND_COLOR} strokeWidth={1.6} />
          <text x={56} y={24} textAnchor="middle" fill={O_COLOR} fontSize={font(11.6)} fontWeight="bold">CH₂OH</text>
        </g>
      )
  }
}
