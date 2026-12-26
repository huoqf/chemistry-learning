import React from 'react'
import { BeakerApparatus } from '@/components/Chemistry'
import type { IonItem, CoexistenceConflict } from '../types'
import {
  SCENE_COLORS,
  PHENOMENON_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  FONT,
  withAlpha,
} from '@/theme'
import { formatIonUnicode, COLORLESS_SOLUTION_RGBA } from '../utils/ionDisplay'

interface CoexistenceBeakerSceneProps {
  coexistenceIons: IonItem[]
  conflicts: CoexistenceConflict[]
  animTime: number
  font: (size: number) => number
}

/** 根据冲突离子对推断真实物理沉淀颜色 */
function inferPrecipitateAppearance(conflicts: CoexistenceConflict[]): {
  color: string
  label: string
} {
  const pptConflicts = conflicts.filter(
    (c) =>
      c.type === 'precipitate' ||
      c.type === 'double-hydrolysis' ||
      c.equation.includes('\\downarrow')
  )
  const eqs = pptConflicts.map((c) => c.equation).join(' ')
  if (eqs.includes('Fe(OH)_3')) {
    return { color: PHENOMENON_COLORS.feOh3Precipitate, label: '红褐色 Fe(OH)₃ 等沉淀析出' }
  }
  if (/(^|[^A-Za-z_])(?:CuS|FeS|Ag_2S)(?:\\downarrow|[^A-Za-z_]|$)/.test(eqs)) {
    return { color: PHENOMENON_COLORS.blackSulfides, label: '黑色硫化物沉淀析出' }
  }
  if (eqs.includes('Cu_2(OH)_2CO_3')) {
    return { color: PHENOMENON_COLORS.cu2oh2co3Precipitate, label: '孔雀绿色碱式碳酸铜沉淀析出' }
  }
  if (eqs.includes('Cu(OH)_2')) {
    return { color: PHENOMENON_COLORS.cuOh2Precipitate, label: '天蓝色 Cu(OH)₂ 等沉淀析出' }
  }
  if (eqs.includes('Ag_2CrO_4')) {
    return { color: PHENOMENON_COLORS.ag2cro4Precipitate, label: '砖红色 Ag₂CrO₄ 沉淀析出' }
  }
  if (eqs.includes('Ag_2Cr_2O_7')) {
    return { color: PHENOMENON_COLORS.ag2cr2o7Precipitate, label: '红褐色 Ag₂Cr₂O₇ 沉淀析出' }
  }
  if (eqs.includes('AgI') || eqs.includes('Ag_3PO_4') || eqs.includes('BaCrO_4') || eqs.includes('FeC_2O_4')) {
    return { color: PHENOMENON_COLORS.agiPrecipitate, label: '特征黄色沉淀析出' }
  }
  if (eqs.includes('MnO_2')) {
    return { color: PHENOMENON_COLORS.feOh3Precipitate, label: '棕褐色 MnO₂ 等沉淀析出' }
  }
  if (/(^|[^A-Za-z_])MnS(?:\\downarrow|[^A-Za-z_]|$)/.test(eqs)) {
    return { color: PHENOMENON_COLORS.mnsPrecipitate, label: '肉粉色 MnS 沉淀析出' }
  }
  if (/(^|[^A-Za-z_])S\\downarrow/.test(eqs)) {
    return { color: PHENOMENON_COLORS.sPrecipitate, label: '淡黄色单质硫沉淀析出' }
  }
  if (eqs.includes('AgBr')) {
    return { color: PHENOMENON_COLORS.agbrPrecipitate, label: '淡黄色 AgBr 沉淀析出' }
  }
  if (eqs.includes('Cr(OH)_3')) {
    return { color: withAlpha(PHENOMENON_COLORS.cr3Plus, 0.72), label: '灰绿色 Cr(OH)₃ 等沉淀析出' }
  }
  return { color: PHENOMENON_COLORS.baso4Precipitate, label: '白色难溶/微溶沉淀析出' }
}

/** 根据烧杯离子与冲突推断溶液真实外观色 */
function inferBeakerLiquidColor(
  ions: IonItem[],
  conflicts: CoexistenceConflict[]
): string {
  if (ions.length === 0) return COLORLESS_SOLUTION_RGBA
  const hasFeScn = conflicts.some(
    (c) =>
      (c.ionA === 'Fe3+' && c.ionB === 'SCN-') ||
      (c.ionA === 'SCN-' && c.ionB === 'Fe3+')
  )
  if (hasFeScn) return withAlpha(PHENOMENON_COLORS.ag2cro4Precipitate, 0.72)
  if (ions.some((i) => i.id === 'MnO4-')) return withAlpha(SCENE_COLORS.reagentCharacteristic.kmno4, 0.32)
  if (ions.some((i) => i.id === 'Cr2O72-')) return withAlpha(SCENE_COLORS.reagentCharacteristic.bromineWater, 0.35)
  if (ions.some((i) => i.id === 'CrO42-')) return withAlpha(SCENE_COLORS.reagentCharacteristic.anodeMudGold, 0.35)
  if (ions.some((i) => i.id === 'Cu2+')) return withAlpha(PHENOMENON_COLORS.cu2Plus, 0.35)
  if (ions.some((i) => i.id === 'Fe3+')) return withAlpha(SCENE_COLORS.reagentCharacteristic.feIonYellow, 0.35)
  if (ions.some((i) => i.id === 'Fe2+')) return withAlpha(SCENE_COLORS.reagentCharacteristic.fe2IonGreen, 0.42)
  if (ions.some((i) => i.id === 'Cr3+')) return withAlpha(PHENOMENON_COLORS.cr3Plus, 0.32)
  return conflicts.length > 0
    ? withAlpha(SCENE_COLORS.reagent.acid, 0.75)
    : COLORLESS_SOLUTION_RGBA
}

export const CoexistenceBeakerScene: React.FC<CoexistenceBeakerSceneProps> = ({
  coexistenceIons,
  conflicts,
  animTime,
  font,
}) => {
  const hasPrecipitateConflict = conflicts.some(
    (c) =>
      c.type === 'precipitate' ||
      c.type === 'double-hydrolysis' ||
      c.equation.includes('\\downarrow')
  )
  const hasGasConflict = conflicts.some(
    (c) => c.type === 'gas' || c.equation.includes('\\uparrow')
  )
  const pptAppearance = inferPrecipitateAppearance(conflicts)
  const liquidColor = inferBeakerLiquidColor(coexistenceIons, conflicts)

  const totalIons = coexistenceIons.length
  const cols = totalIons > 12 ? 5 : 4
  const totalRows = Math.max(1, Math.ceil(totalIons / cols))
  const availHeight = hasPrecipitateConflict ? 185 : 210
  const rowStep = totalRows > 3 ? Math.min(54, Math.floor(availHeight / totalRows)) : 65
  const colStep = cols === 5 ? 68 : 85
  const startX = cols === 5 ? 64 : 75
  const startY = totalRows > 3 ? 132 : 155
  const ionRadius = totalIons > 15 ? 17 : 22
  const bubblePhase = (animTime * 0.7) % 1
  // animTime === 0 时保持完整可见兼容既有单测；播放时按三阶段平滑增强冲突与沉淀显现
  const stageReveal = animTime === 0 ? 1 : Math.min(1, Math.max(0.25, animTime / 6))
  const pptLevel = hasPrecipitateConflict ? 0.08 + 0.08 * stageReveal : 0

  return (
    <g className="ion-coexistence-virtual-scene select-none">
      {/* ── 顶部共存诊断徽章 ── */}
      <g transform="translate(420, 42)">
        <rect
          x={-280}
          y={-18}
          width={560}
          height={36}
          rx={18}
          fill={conflicts.length === 0 ? '#f0fdf4' : CANVAS_COLORS.dangerBg}
          stroke={conflicts.length === 0 ? '#86efac' : CANVAS_COLORS.dangerBorder}
          strokeWidth={1.5}
          filter="drop-shadow(0 2px 6px rgba(0, 0, 0, 0.04))"
        />
        <text
          x={0}
          y={5}
          textAnchor="middle"
          fontSize={font(FONT.small)}
          fontWeight="bold"
          fill={conflicts.length === 0 ? '#15803d' : CANVAS_COLORS.dangerText}
        >
          {conflicts.length === 0
            ? `✓ 已选 ${coexistenceIons.length} 种离子，体系无冲突可大量共存`
            : `⚠ 检测到 ${conflicts.length} 组互斥反应，无法大量共存`}
        </text>
      </g>

      {/* ── 烧杯标准器材组件：微观离子混合体系 ── */}
      <g className="chem-beaker-container" transform="translate(220, 95)">
        <BeakerApparatus
          x={0}
          y={0}
          width={400}
          height={380}
          fillLevel={coexistenceIons.length > 0 ? 0.72 : 0}
          fillColor={liquidColor}
          precipitateLevel={pptLevel}
          precipitateColor={pptAppearance.color}
          label="500mL"
          font={font}
        />

        {/* 动态上升气泡（含气体冲突时渲染） */}
        {hasGasConflict && (
          <g>
            {[0, 0.2, 0.4, 0.6, 0.8].map((offset, idx) => {
              const p = (bubblePhase + offset) % 1
              const xPos = 90 + ((idx * 58) % 220) + Math.sin(animTime * 3 + idx) * 4
              const yPos = 310 - p * 185
              return (
                <circle
                  key={idx}
                  cx={xPos}
                  cy={yPos}
                  r={4 + (idx % 2)}
                  fill={CANVAS_COLORS.white}
                  stroke={CANVAS_COLORS.axis}
                  strokeWidth={0.6}
                  opacity={0.85 * (1 - p * 0.4)}
                />
              )
            })}
          </g>
        )}

        {/* 烧杯内离子悬浮球（规范 Unicode 上下标 + 温和热运动） */}
        {coexistenceIons.length === 0 ? (
          <text
            x={200}
            y={210}
            textAnchor="middle"
            fontSize={font(FONT.label)}
            fill={CANVAS_COLORS.trackHistory}
            fontWeight="bold"
          >
            ← 请在左侧勾选待检测离子
          </text>
        ) : (
          coexistenceIons.map((ion, idx) => {
            const row = Math.floor(idx / cols)
            const col = idx % cols
            const driftX = Math.sin(animTime * 1.4 + idx * 1.1) * 3.5
            const driftY = Math.cos(animTime * 1.6 + idx * 0.9) * 3.5
            const posX = startX + col * colStep + driftX
            const posY = Math.min(315, startY + row * rowStep) + driftY

            return (
              <g key={ion.id} transform={`translate(${posX}, ${posY})`}>
                <circle
                  r={ionRadius}
                  fill={ion.type === 'cation' ? '#dbeafe' : '#fef3c7'}
                  stroke={
                    ion.type === 'cation'
                      ? CHEMISTRY_COLORS.concentration
                      : CHEMISTRY_COLORS.pressure
                  }
                  strokeWidth={2}
                  filter="drop-shadow(0 2px 6px rgba(0, 0, 0, 0.08))"
                />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fontSize={font(totalIons > 15 ? 11 : FONT.annotation)}
                  fontWeight="bold"
                  fill={CANVAS_COLORS.labelText}
                >
                  {formatIonUnicode(ion.id)}
                </text>
              </g>
            )
          })
        )}

        {/* 沉淀底部标注（适配高对比度文字颜色） */}
        {hasPrecipitateConflict && (
          <text
            x={200}
            y={355}
            textAnchor="middle"
            fontSize={font(FONT.annotation)}
            fill={
              pptAppearance.color === PHENOMENON_COLORS.baso4Precipitate ||
              pptAppearance.color === PHENOMENON_COLORS.sPrecipitate ||
              pptAppearance.color === PHENOMENON_COLORS.agbrPrecipitate ||
              pptAppearance.color === PHENOMENON_COLORS.agiPrecipitate ||
              pptAppearance.color === PHENOMENON_COLORS.mnsPrecipitate
                ? CANVAS_COLORS.labelText
                : CANVAS_COLORS.white
            }
            fontWeight="bold"
          >
            {pptAppearance.label}
          </text>
        )}
      </g>
    </g>
  )
}
