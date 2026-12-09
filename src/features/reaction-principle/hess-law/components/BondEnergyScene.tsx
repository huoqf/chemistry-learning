import React from 'react'
import { VectorArrow } from '@/components/Chemistry'
import {
  ATOM_COLORS,
  CANVAS_COLORS,
  CHEMISTRY_COLORS,
  colors,
  withAlpha,
} from '@/theme'
import type { SceneScale } from '@/scene'
import type { FontScaler } from '@/theme'
import type { BondTopologyType } from '../types'
import { formatDeltaH, type UseHessLawChemistryReturn } from '../hooks/useHessLawChemistry'

interface BondEnergySceneProps {
  chemistry: UseHessLawChemistryReturn
  bondSolveMode: number
  progress: number
  font: FontScaler
  sceneScale: SceneScale
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

function TopologyBreakRecombine({
  topology,
  progress,
  font,
  breakCountLabel,
}: {
  topology: BondTopologyType
  progress: number
  font: FontScaler
  breakCountLabel: string
}) {
  // 0~0.40 断键拉远，0.40~0.55 游离原子态，0.55~1.0 重新成键
  const phaseRatio =
    progress < 0.4
      ? progress / 0.4
      : progress < 0.55
        ? 1
        : 1 - (progress - 0.55) / 0.45
  const isAtomized = progress >= 0.4 && progress < 0.55
  const isForming = progress >= 0.55
  const stageText =
    progress < 0.4 ? '断键吸热裂解' : isAtomized ? '气态自由原子态' : '新键形成放热'

  const bondStroke = isAtomized
    ? colors.warning[500]
    : isForming
      ? CHEMISTRY_COLORS.rateForward
      : CHEMISTRY_COLORS.enthalpy

  const stretch = phaseRatio * 18

  return (
    <g transform="translate(296, 108)">
      <rect
        x={0}
        y={0}
        width={208}
        height={146}
        rx={12}
        fill={CANVAS_COLORS.objectFillNeutral}
        stroke={colors.neutral[200]}
        strokeWidth={1.5}
      />
      <text
        x={104}
        y={22}
        fontSize={font(12.5)}
        fontWeight="bold"
        fill={bondStroke}
        textAnchor="middle"
      >
        {stageText}
      </text>

      {topology === 'p4-tetrahedron' && !isForming && (
        <g transform="translate(104, 78)">
          {[
            [0, -28 - stretch, -26 - stretch, 16 + stretch * 0.5],
            [0, -28 - stretch, 26 + stretch, 16 + stretch * 0.5],
            [0, -28 - stretch, 0, 2 + stretch * 0.3],
            [-26 - stretch, 16 + stretch * 0.5, 26 + stretch, 16 + stretch * 0.5],
            [-26 - stretch, 16 + stretch * 0.5, 0, 2 + stretch * 0.3],
            [26 + stretch, 16 + stretch * 0.5, 0, 2 + stretch * 0.3],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={bondStroke}
              strokeWidth={isAtomized ? 1.5 : 2.5}
              strokeDasharray={isAtomized ? '4 4' : undefined}
            />
          ))}
          {[
            [0, -28 - stretch],
            [-26 - stretch, 16 + stretch * 0.5],
            [26 + stretch, 16 + stretch * 0.5],
            [0, 2 + stretch * 0.3],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={8}
              fill={ATOM_COLORS.P}
              stroke={CANVAS_COLORS.white}
              strokeWidth={1.5}
            />
          ))}
        </g>
      )}

      {topology === 'p4-tetrahedron' && isForming && (
        <g transform="translate(104, 78)">
          {/* P₄O₁₀ 局域单元：1 根顶位 P=O 双键 + 3 根 P-O 桥键 */}
          <line x1={-3} y1={2} x2={-3} y2={-26 - stretch * 0.5} stroke={bondStroke} strokeWidth={2} />
          <line x1={3} y1={2} x2={3} y2={-26 - stretch * 0.5} stroke={bondStroke} strokeWidth={2} />
          <circle
            cx={0}
            cy={-26 - stretch * 0.5}
            r={7}
            fill={ATOM_COLORS.O}
            stroke={CANVAS_COLORS.white}
            strokeWidth={1.5}
          />
          {[
            [-24 - stretch * 0.5, 16 + stretch * 0.4],
            [24 + stretch * 0.5, 16 + stretch * 0.4],
            [0, 24 + stretch * 0.5],
          ].map(([ox, oy], idx) => (
            <g key={idx}>
              <line x1={0} y1={2} x2={ox} y2={oy} stroke={bondStroke} strokeWidth={2.5} />
              <circle
                cx={ox}
                cy={oy}
                r={7}
                fill={ATOM_COLORS.O}
                stroke={CANVAS_COLORS.white}
                strokeWidth={1.5}
              />
            </g>
          ))}
          <circle
            cx={0}
            cy={2}
            r={9}
            fill={ATOM_COLORS.P}
            stroke={CANVAS_COLORS.white}
            strokeWidth={1.5}
          />
        </g>
      )}

      {(topology === 'silicon-network' ||
        ((topology === 'diamond-network' || topology === 'methane') && !isForming)) && (
        <g transform="translate(104, 78)">
          {[
            [0, -26 - stretch * 0.65],
            [-26 - stretch * 0.65, 14 + stretch * 0.45],
            [26 + stretch * 0.65, 14 + stretch * 0.45],
            [0, 20 + stretch * 0.65],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <line
                x1={0}
                y1={0}
                x2={x}
                y2={y}
                stroke={bondStroke}
                strokeWidth={isAtomized ? 1.5 : 2.5}
                strokeDasharray={isAtomized ? '4 4' : undefined}
              />
              <circle
                cx={x}
                cy={y}
                r={7}
                fill={
                  topology === 'methane'
                    ? ATOM_COLORS.H
                    : topology === 'silicon-network'
                      ? isForming
                        ? ATOM_COLORS.O
                        : ATOM_COLORS.Si
                      : ATOM_COLORS.C
                }
                stroke={
                  topology === 'silicon-network' && isForming
                    ? CANVAS_COLORS.white
                    : CANVAS_COLORS.strokeDark
                }
                strokeWidth={1.5}
              />
            </g>
          ))}
          <circle
            cx={0}
            cy={0}
            r={9}
            fill={topology === 'silicon-network' ? ATOM_COLORS.Si : ATOM_COLORS.C}
            stroke={CANVAS_COLORS.white}
            strokeWidth={1.5}
          />
        </g>
      )}

      {topology === 'diamond-network' && isForming && (
        <g transform="translate(104, 78)">
          {/* 直线型 O=C=O */}
          <line x1={-(26 + stretch * 0.7)} y1={-3.5} x2={26 + stretch * 0.7} y2={-3.5} stroke={bondStroke} strokeWidth={2} />
          <line x1={-(26 + stretch * 0.7)} y1={3.5} x2={26 + stretch * 0.7} y2={3.5} stroke={bondStroke} strokeWidth={2} />
          <circle cx={-(26 + stretch * 0.7)} cy={0} r={8} fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
          <circle cx={26 + stretch * 0.7} cy={0} r={8} fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
          <circle cx={0} cy={0} r={9} fill={ATOM_COLORS.C} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
        </g>
      )}

      {topology === 'methane' && isForming && (
        <g transform="translate(104, 78)">
          {/* 上方 O=C=O */}
          <line x1={-(24 + stretch * 0.5)} y1={-17.5} x2={24 + stretch * 0.5} y2={-17.5} stroke={bondStroke} strokeWidth={2} />
          <line x1={-(24 + stretch * 0.5)} y1={-10.5} x2={24 + stretch * 0.5} y2={-10.5} stroke={bondStroke} strokeWidth={2} />
          <circle cx={-(24 + stretch * 0.5)} cy={-14} r={7} fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
          <circle cx={24 + stretch * 0.5} cy={-14} r={7} fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
          <circle cx={0} cy={-14} r={8} fill={ATOM_COLORS.C} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
          {/* 下方 V 形 H₂O */}
          <line x1={0} y1={14} x2={-(16 + stretch * 0.4)} y2={26 + stretch * 0.3} stroke={bondStroke} strokeWidth={2} />
          <line x1={0} y1={14} x2={16 + stretch * 0.4} y2={26 + stretch * 0.3} stroke={bondStroke} strokeWidth={2} />
          <circle cx={-(16 + stretch * 0.4)} cy={26 + stretch * 0.3} r={6} fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
          <circle cx={16 + stretch * 0.4} cy={26 + stretch * 0.3} r={6} fill={ATOM_COLORS.H} stroke={CANVAS_COLORS.strokeDark} strokeWidth={1.5} />
          <circle cx={0} cy={14} r={7.5} fill={ATOM_COLORS.O} stroke={CANVAS_COLORS.white} strokeWidth={1.5} />
        </g>
      )}

      {(topology === 'diatomic' || topology === 'nh3' || topology === 'no') && (
        <g transform="translate(104, 78)">
          {(topology === 'nh3' || topology === 'no') && !isForming ? (
            <>
              <line
                x1={-16 - stretch}
                y1={-5}
                x2={16 + stretch}
                y2={-5}
                stroke={bondStroke}
                strokeWidth={2}
                strokeDasharray={isAtomized ? '4 4' : undefined}
              />
              <line
                x1={-16 - stretch}
                y1={0}
                x2={16 + stretch}
                y2={0}
                stroke={bondStroke}
                strokeWidth={2}
                strokeDasharray={isAtomized ? '4 4' : undefined}
              />
              <line
                x1={-16 - stretch}
                y1={5}
                x2={16 + stretch}
                y2={5}
                stroke={bondStroke}
                strokeWidth={2}
                strokeDasharray={isAtomized ? '4 4' : undefined}
              />
              <circle
                cx={-18 - stretch}
                cy={0}
                r={10}
                fill={ATOM_COLORS.N}
                stroke={CANVAS_COLORS.white}
                strokeWidth={1.5}
              />
              <circle
                cx={18 + stretch}
                cy={0}
                r={10}
                fill={ATOM_COLORS.N}
                stroke={CANVAS_COLORS.white}
                strokeWidth={1.5}
              />
            </>
          ) : topology === 'nh3' && isForming ? (
            <>
              {[
                [-22 - stretch * 0.5, 16 + stretch * 0.4],
                [0, 22 + stretch * 0.5],
                [22 + stretch * 0.5, 16 + stretch * 0.4],
              ].map(([hx, hy], idx) => (
                <g key={idx}>
                  <line x1={0} y1={-10} x2={hx} y2={hy} stroke={bondStroke} strokeWidth={2.5} />
                  <circle
                    cx={hx}
                    cy={hy}
                    r={6.5}
                    fill={ATOM_COLORS.H}
                    stroke={CANVAS_COLORS.strokeDark}
                    strokeWidth={1.5}
                  />
                </g>
              ))}
              <circle
                cx={0}
                cy={-10}
                r={9.5}
                fill={ATOM_COLORS.N}
                stroke={CANVAS_COLORS.white}
                strokeWidth={1.5}
              />
            </>
          ) : (
            <>
              {topology === 'no' ? (
                <>
                  <line x1={-16 - stretch} y1={-3} x2={16 + stretch} y2={-3} stroke={bondStroke} strokeWidth={2} />
                  <line x1={-16 - stretch} y1={3} x2={16 + stretch} y2={3} stroke={bondStroke} strokeWidth={2} />
                </>
              ) : (
                <line
                  x1={-18 - stretch}
                  y1={0}
                  x2={18 + stretch}
                  y2={0}
                  stroke={bondStroke}
                  strokeWidth={isAtomized ? 1.5 : 3}
                  strokeDasharray={isAtomized ? '4 4' : undefined}
                />
              )}
              <circle
                cx={-18 - stretch}
                cy={0}
                r={10}
                fill={
                  topology === 'diatomic'
                    ? isForming
                      ? ATOM_COLORS.H
                      : ATOM_COLORS.Cl
                    : ATOM_COLORS.N
                }
                stroke={
                  topology === 'diatomic' && isForming
                    ? CANVAS_COLORS.strokeDark
                    : CANVAS_COLORS.white
                }
                strokeWidth={1.5}
              />
              <circle
                cx={18 + stretch}
                cy={0}
                r={10}
                fill={
                  topology === 'diatomic'
                    ? ATOM_COLORS.Cl
                    : ATOM_COLORS.O
                }
                stroke={CANVAS_COLORS.white}
                strokeWidth={1.5}
              />
            </>
          )}
        </g>
      )}

      {/* 断键/成键实时计数条 */}
      <text
        x={104}
        y={135}
        fontSize={font(12.5)}
        fontWeight="bold"
        fill={CANVAS_COLORS.labelTextLight}
        textAnchor="middle"
      >
        {breakCountLabel}
      </text>
    </g>
  )
}

export const BondEnergyScene: React.FC<BondEnergySceneProps> = ({
  chemistry,
  bondSolveMode,
  progress,
  font,
  sceneScale,
}) => {
  const { currentBondPreset, bondCalculated } = chemistry
  const { reactantEnergySum, productEnergySum, deltaH, reverseSolve } = bondCalculated
  const isEndothermic = deltaH > 0
  const isReverse = bondSolveMode === 1

  const yAtoms = 96
  const yReactant = isEndothermic ? 426 : 344
  const yProduct = isEndothermic ? 344 : 426

  const absorbFullLen = yReactant - yAtoms - 12
  const releaseFullLen = yProduct - yAtoms - 12
  const deltaHFullLen = Math.max(24, Math.abs(yProduct - yReactant) - 8)

  // 四阶段时间轴驱动：
  // 0.00~0.40: +Q吸 箭头从 0 向上生长，拓扑断键计数
  // 0.40~0.55: 抵达气态自由原子态
  // 0.55~0.85: -Q放 箭头从 0 向下生长
  // 0.85~1.00: ΔH 差值与反求结果锁定
  const upP = clamp01(progress / 0.4)
  const downP = clamp01((progress - 0.55) / 0.3)
  const finalP = clamp01((progress - 0.85) / 0.15)
  const showSolveResult = progress >= 0.85

  const totalReactantBonds = currentBondPreset.reactantBonds.reduce((sum, b) => sum + b.count, 0)
  const totalProductBonds = currentBondPreset.productBonds.reduce((sum, b) => sum + b.count, 0)
  const brokenBondsCount = Math.round(totalReactantBonds * upP)
  const formedBondsCount = Math.round(totalProductBonds * downP)

  const breakCountLabel =
    progress < 0.55
      ? `总断键：${brokenBondsCount}/${totalReactantBonds} mol`
      : `总成键：${formedBondsCount}/${totalProductBonds} mol`

  return (
    <g transform="translate(20, 20)">
      <rect
        x={0}
        y={0}
        width={800}
        height={610}
        rx={16}
        fill={CANVAS_COLORS.white}
        stroke={colors.neutral[200]}
        strokeWidth={2}
      />

      {/* 标题与反应式 */}
      <text x={24} y={36} fontSize={font(17)} fontWeight="bold" fill={CANVAS_COLORS.labelText}>
        微观断键与成键能量高程图 — {currentBondPreset.name}
      </text>
      <text x={24} y={62} fontSize={font(13.5)} fontWeight="bold" fill={colors.primary[700]}>
        {currentBondPreset.formula}
        {isReverse ? `　已知 ΔH = ${formatDeltaH(deltaH, 0)} kJ/mol，反求 ${reverseSolve.promptLabel}` : ''}
      </text>

      {/* 气态自由原子最高能级平台 */}
      <line
        x1={220}
        y1={yAtoms}
        x2={580}
        y2={yAtoms}
        stroke={colors.warning[500]}
        strokeWidth={2.5}
        strokeDasharray="6 4"
        opacity={progress >= 0.38 ? 1 : 0.35}
      />
      <text
        x={400}
        y={yAtoms - 10}
        fontSize={font(13)}
        fontWeight="bold"
        fill={colors.warning[700]}
        textAnchor="middle"
        opacity={progress >= 0.38 ? 1 : 0.45}
      >
        气态自由原子高能态（所有反应物化学键完全断裂）
      </text>

      {/* 中央拓扑断键/成键动态演示 */}
      <TopologyBreakRecombine
        topology={currentBondPreset.topologyType}
        progress={progress}
        font={font}
        breakCountLabel={breakCountLabel}
      />

      {/* 左平台：反应物能级 */}
      <line
        x1={36}
        y1={yReactant}
        x2={310}
        y2={yReactant}
        stroke={colors.primary[600]}
        strokeWidth={4}
      />
      <line
        x1={310}
        y1={yReactant}
        x2={640}
        y2={yReactant}
        stroke={colors.neutral[300]}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <text x={40} y={yReactant - 12} fontSize={font(13.5)} fontWeight="bold" fill={colors.primary[700]}>
        反应物能级
      </text>

      {/* 左侧上行箭头：+Q吸 从 0 向上生长 */}
      {upP > 0.02 && (
        <VectorArrow
          originDesign={{ x: 256, y: yReactant - 6 }}
          vector={{ x: 0, y: 1 }}
          type="heatFlow"
          sceneScale={sceneScale}
          pixelLength={Math.max(14, absorbFullLen * upP)}
          color={CHEMISTRY_COLORS.enthalpy}
          font={font}
        />
      )}
      <text
        x={244}
        y={(yAtoms + yReactant) / 2 - 8}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.enthalpy}
        textAnchor="end"
        opacity={upP > 0.1 ? 1 : 0.35}
      >
        断键吸热 Q吸
      </text>
      <text
        x={244}
        y={(yAtoms + yReactant) / 2 + 12}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={CHEMISTRY_COLORS.enthalpy}
        textAnchor="end"
        opacity={upP > 0.2 ? 1 : 0.35}
      >
        {isReverse && reverseSolve.side === 'reactant' && !showSolveResult
          ? '+? kJ/mol'
          : `+${Math.round(reactantEnergySum * upP)} kJ/mol`}
      </text>

      {/* 右平台：生成物能级 */}
      <line
        x1={490}
        y1={yProduct}
        x2={764}
        y2={yProduct}
        stroke={CHEMISTRY_COLORS.rateForward}
        strokeWidth={4}
        opacity={downP > 0.6 ? 1 : 0.45}
      />
      <line
        x1={360}
        y1={yProduct}
        x2={490}
        y2={yProduct}
        stroke={colors.neutral[300]}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <text
        x={760}
        y={yProduct - 12}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={colors.success[700]}
        textAnchor="end"
        opacity={downP > 0.6 ? 1 : 0.45}
      >
        生成物能级
      </text>

      {/* 右侧下行箭头：-Q放 从 0 向下生长 */}
      {downP > 0.02 && (
        <VectorArrow
          originDesign={{ x: 544, y: yAtoms + 6 }}
          vector={{ x: 0, y: -1 }}
          type="heatFlow"
          sceneScale={sceneScale}
          pixelLength={Math.max(14, releaseFullLen * downP)}
          color={CHEMISTRY_COLORS.rateForward}
          font={font}
        />
      )}
      <text
        x={558}
        y={(yAtoms + yProduct) / 2 - 8}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={colors.success[700]}
        textAnchor="start"
        opacity={downP > 0.1 ? 1 : 0.3}
      >
        成键放热 Q放
      </text>
      <text
        x={558}
        y={(yAtoms + yProduct) / 2 + 12}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={colors.success[700]}
        textAnchor="start"
        opacity={downP > 0.2 ? 1 : 0.3}
      >
        {isReverse && reverseSolve.side === 'product' && !showSolveResult
          ? '-? kJ/mol'
          : `-${Math.round(productEnergySum * downP)} kJ/mol`}
      </text>

      {/* 始末能级差 ΔH 矢量箭头（最终阶段揭示） */}
      {finalP > 0.05 && (
        <VectorArrow
          originDesign={{ x: 632, y: yReactant }}
          vector={{ x: 0, y: isEndothermic ? 1 : -1 }}
          type="heatFlow"
          sceneScale={sceneScale}
          pixelLength={Math.max(12, deltaHFullLen * finalP)}
          color={isEndothermic ? CHEMISTRY_COLORS.enthalpy : colors.primary[600]}
          font={font}
        />
      )}
      <text
        x={646}
        y={(yReactant + yProduct) / 2 - 6}
        fontSize={font(13.5)}
        fontWeight="bold"
        fill={isEndothermic ? CHEMISTRY_COLORS.enthalpy : colors.primary[700]}
        opacity={finalP > 0.3 ? 1 : 0.25}
      >
        {finalP > 0.3 ? `ΔH = ${formatDeltaH(deltaH, 0)}` : 'ΔH = ?'}
      </text>
      <text
        x={646}
        y={(yReactant + yProduct) / 2 + 14}
        fontSize={font(12.5)}
        fill={CANVAS_COLORS.textMuted}
        opacity={finalP > 0.3 ? 1 : 0.25}
      >
        kJ/mol（{isEndothermic ? '吸热' : '放热'}）
      </text>

      {/* 底部左右两张纯键数明细表 */}
      <g transform="translate(36, 466)">
        <rect
          x={0}
          y={0}
          width={344}
          height={122}
          rx={10}
          fill={withAlpha(CHEMISTRY_COLORS.enthalpy, 0.05)}
          stroke={colors.danger[200]}
        />
        <text x={14} y={24} fontSize={font(13)} fontWeight="bold" fill={colors.danger[800]}>
          {isReverse && reverseSolve.side === 'reactant'
            ? `反求目标：${reverseSolve.promptLabel}`
            : '反应物断键明细'}
        </text>
        {currentBondPreset.reactantBonds.map((b, i) => {
          const hideEnergy = isReverse && reverseSolve.side === 'reactant' && reverseSolve.index === i
          return (
            <text key={i} x={14} y={50 + i * 26} fontSize={font(12.5)} fill={CANVAS_COLORS.labelText}>
              {b.name}：{b.count} mol × {hideEnergy ? (showSolveResult ? `${b.bondEnergy}（解得）` : '?') : `${b.bondEnergy}`} kJ/mol
            </text>
          )
        })}
        {isReverse && reverseSolve.side === 'reactant' && (
          <text
            x={14}
            y={108}
            fontSize={font(12.5)}
            fontWeight="bold"
            fill={showSolveResult ? colors.primary[700] : CANVAS_COLORS.textMuted}
          >
            {showSolveResult
              ? `${reverseSolve.promptLabel} = ${reverseSolve.solvedBondEnergy} kJ/mol`
              : '正在根据 ΔH = Q吸 - Q放 移项求解...'}
          </text>
        )}
        {!isReverse && currentBondPreset.canvasPhaseNote && (
          <text x={14} y={108} fontSize={font(12.5)} fill={CANVAS_COLORS.textMuted}>
            {currentBondPreset.canvasPhaseNote}
          </text>
        )}
      </g>

      <g transform="translate(420, 466)">
        <rect
          x={0}
          y={0}
          width={344}
          height={122}
          rx={10}
          fill={withAlpha(CHEMISTRY_COLORS.rateForward, 0.05)}
          stroke={colors.success[200]}
        />
        <text x={14} y={24} fontSize={font(13)} fontWeight="bold" fill={colors.success[800]}>
          {isReverse && reverseSolve.side === 'product'
            ? `反求目标：${reverseSolve.promptLabel}`
            : '生成物成键明细'}
        </text>
        {currentBondPreset.productBonds.map((b, i) => {
          const hideEnergy = isReverse && reverseSolve.side === 'product' && reverseSolve.index === i
          return (
            <text key={i} x={14} y={50 + i * 26} fontSize={font(12.5)} fill={CANVAS_COLORS.labelText}>
              {b.name}：{b.count} mol × {hideEnergy ? (showSolveResult ? `${b.bondEnergy}（解得）` : '?') : `${b.bondEnergy}`} kJ/mol
            </text>
          )
        })}
        {isReverse && reverseSolve.side === 'product' && (
          <text
            x={14}
            y={108}
            fontSize={font(12.5)}
            fontWeight="bold"
            fill={showSolveResult ? colors.primary[700] : CANVAS_COLORS.textMuted}
          >
            {showSolveResult
              ? `${reverseSolve.promptLabel} = ${reverseSolve.solvedBondEnergy} kJ/mol`
              : '正在根据 ΔH = Q吸 - Q放 移项求解...'}
          </text>
        )}
      </g>
    </g>
  )
}
