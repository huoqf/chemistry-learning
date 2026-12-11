import React from 'react'
import { CHEMISTRY_COLORS, CANVAS_COLORS, FLAME_COLORS, withAlpha } from '@/theme'
import type { ElementInfo, ElementIonPreset, PeriodicExploreMode, StateType } from '../types'
import { getElectronAngle, type ExcitedAnimPhase } from '../hooks/periodicAnimationStages'

interface AtomShellSceneProps {
  element: ElementInfo
  stateType: StateType
  activeIon?: ElementIonPreset | null
  exploreMode?: PeriodicExploreMode
  stepJumpIndex?: number
  strippedElectronCount?: number
  hundAdjustActive?: boolean
  excitedPhase?: ExcitedAnimPhase
  displayRadiusPm?: number | null
  radiusReferenceMaxPm?: number
  /**
   * 激发态跃迁电子所在的电子层主量子数 n（由 useElementPeriodicChemistry 计算，与轨道方框图同源）。
   */
  excitationShell?: number | null
  /** 激发后电子实际到达的壳层主量子数 n */
  excitationTargetShell?: number | null
  /** 具体跃迁路径标签（如 "2s→2p"） */
  excitationTransitionLabel?: string | null
  /** 与轨道方框图同源实时汇总的各层电子数 [K, L, M, ...] */
  shellLayers?: number[]
  /** 兼容测试入参 */
  orbitPhase?: number
  /** 兼容入参 */
  animate?: boolean
  font: (size: number) => number
}

const FLAME_LABELS: Record<string, { color: string; label: string }> = {
  Na: { color: FLAME_COLORS.Na, label: '黄色焰色 (Na)' },
  K: { color: FLAME_COLORS.K, label: '浅紫色焰色 (K, 透过蓝钴玻璃)' },
  Ca: { color: FLAME_COLORS.Ca, label: '砖红色焰色 (Ca)' },
  Cu: { color: FLAME_COLORS.Cu, label: '绿色焰色 (Cu)' },
  Li: { color: FLAME_COLORS.Li, label: '紫红色焰色 (Li)' },
}

const SHELL_RADII_BY_COUNT: Record<number, number[]> = {
  1: [122],
  2: [94, 166],
  3: [76, 122, 168],
  4: [64, 100, 136, 172],
  5: [58, 86, 114, 142, 170],
}

export const AtomShellScene: React.FC<AtomShellSceneProps> = ({
  element,
  stateType,
  activeIon = null,
  exploreMode = 'orbital-config',
  stepJumpIndex = 0,
  strippedElectronCount = 0,
  hundAdjustActive = false,
  excitedPhase = 'emitting',
  displayRadiusPm = null,
  radiusReferenceMaxPm = 212,
  excitationShell,
  excitationTargetShell,
  excitationTransitionLabel,
  shellLayers,
  font,
}) => {
  const isExcited = stateType === 'excited' && excitedPhase !== 'ground'
  const isIon = stateType === 'ion' && activeIon !== null
  const layerNames = ['K(n=1)', 'L(n=2)', 'M(n=3)', 'N(n=4)', 'O(n=5)']
  const baseLayers =
    shellLayers && shellLayers.length > 0 ? shellLayers : element.electronLayers

  const displayLayers = React.useMemo(() => {
    if (exploreMode !== 'step-ion-energy' || strippedElectronCount <= 0) {
      return baseLayers
    }
    const next = [...baseLayers]
    let rem = strippedElectronCount
    for (let i = next.length - 1; i >= 0 && rem > 0; i--) {
      const take = Math.min(next[i], rem)
      next[i] -= take
      rem -= take
    }
    while (next.length > 1 && next[next.length - 1] === 0) {
      next.pop()
    }
    return next
  }, [baseLayers, exploreMode, strippedElectronCount])

  const neutralLayerCount = element.electronLayers.length
  const showEmptyOuterShell =
    ((isIon && activeIon && activeIon.charge > 0) ||
      (exploreMode === 'step-ion-energy' && strippedElectronCount > 0)) &&
    displayLayers.length < neutralLayerCount

  const targetN = excitationTargetShell ?? excitationShell
  const excitedLayerIdx =
    typeof targetN === 'number' && targetN > 0
      ? Math.min(targetN - 1, displayLayers.length - 1)
      : displayLayers.length - 1

  const totalLayersForRadius = Math.max(1, showEmptyOuterShell ? neutralLayerCount : displayLayers.length)
  const baseRadii = SHELL_RADII_BY_COUNT[Math.min(5, totalLayersForRadius)] ?? SHELL_RADII_BY_COUNT[4]

  // 微粒半径对比模式：最外层在 [102, 172] 之间随真实 pm 缩放，保留对比差距又避免过小看不清
  const isRadiusMode = exploreMode === 'radius-matrix' && typeof displayRadiusPm === 'number'
  const rawMaxR = baseRadii[baseRadii.length - 1] || 168
  const targetOuterR = isRadiusMode
    ? Math.round(102 + 70 * Math.min(1, Math.max(0, ((displayRadiusPm as number) - 50) / Math.max(1, radiusReferenceMaxPm - 50))))
    : rawMaxR
  const radiusFactor = targetOuterR / rawMaxR

  const getShellRadius = (idx: number) => {
    const r = baseRadii[idx] ?? rawMaxR
    return Math.round(r * radiusFactor)
  }

  const highlightJumpBoundary =
    exploreMode === 'step-ion-energy' && stepJumpIndex > 0 && baseLayers.length >= 2

  const flameInfo = isExcited && excitedPhase === 'emitting' ? FLAME_LABELS[element.symbol] : undefined

  return (
    <g transform="translate(210, 316)">
      {/* 顶部科学模型声明 */}
      <text
        x={0}
        y={-288}
        textAnchor="middle"
        fill={CANVAS_COLORS.textMuted}
        fontSize={font(12)}
      >
        能层分布示意（电子按电子云概率分布，无固定轨道）
      </text>

      {/* 顶部微粒状态徽章 */}
      <g transform="translate(0, -256)">
        <rect
          x={-168}
          y={-15}
          width={336}
          height={30}
          rx={15}
          fill={
            isIon
              ? CANVAS_COLORS.objectFill
              : isExcited
              ? CANVAS_COLORS.dangerBg
              : hundAdjustActive
              ? CANVAS_COLORS.objectFillWarm
              : CANVAS_COLORS.objectFillNeutral
          }
          stroke={
            isIon
              ? CANVAS_COLORS.objectStroke
              : isExcited
              ? CANVAS_COLORS.dangerBorder
              : hundAdjustActive
              ? CHEMISTRY_COLORS.equilibrium
              : CANVAS_COLORS.axis
          }
        />
        <text
          x={0}
          y={1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={
            isIon
              ? CANVAS_COLORS.objectStroke
              : isExcited
              ? CANVAS_COLORS.dangerText
              : CANVAS_COLORS.labelText
          }
          fontSize={font(13)}
          fontWeight="bold"
        >
          {isRadiusMode
            ? `${isIon && activeIon ? activeIon.symbol : element.symbol} · r=${displayRadiusPm} pm · Z=+${element.z}`
            : isIon && activeIon
            ? `${activeIon.symbol} (${activeIon.name}) · Z=${element.z}`
            : isExcited
            ? `${element.symbol}* 激发态 (${excitationTransitionLabel ?? '能量跃迁'})`
            : hundAdjustActive
            ? `${element.symbol} 洪特特例：${element.outerConfig}`
            : `Z=${element.z} · ${element.outerConfig} · χ=${element.electronegativity !== null ? element.electronegativity.toFixed(1) : '未标定'}`}
        </text>
      </g>

      {/* 1. 外围电子云概率分布柔和光晕 */}
      <circle
        r={Math.round(192 * radiusFactor)}
        fill={withAlpha(flameInfo ? flameInfo.color : CHEMISTRY_COLORS.concentration, flameInfo ? 0.14 : 0.04)}
        style={{ transition: 'r 260ms ease-out' }}
      />
      <circle
        r={Math.round(142 * radiusFactor)}
        fill={withAlpha(flameInfo ? flameInfo.color : CHEMISTRY_COLORS.concentration, flameInfo ? 0.12 : 0.06)}
        style={{ transition: 'r 260ms ease-out' }}
      />

      {/* 2. 原子核中心 */}
      <circle r={48} fill={withAlpha(CHEMISTRY_COLORS.concentration, 0.08)} />
      <circle
        r={34}
        fill={withAlpha(CHEMISTRY_COLORS.pressure, 0.18)}
        stroke={CHEMISTRY_COLORS.pressure}
        strokeWidth={2.4}
      />
      <text
        x={0}
        y={-6}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={CANVAS_COLORS.labelText}
        fontSize={font(16)}
        fontWeight="bold"
      >
        +{element.z}
      </text>
      <text
        x={0}
        y={13}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={CHEMISTRY_COLORS.equilibrium}
        fontSize={font(13)}
        fontWeight="bold"
      >
        {isIon && activeIon ? `${activeIon.symbol} (${element.name})` : `${element.symbol} (${element.name})`}
      </text>

      {/* 3. 各电子层同心能层示意 */}
      {displayLayers.map((eCount, idx) => {
        const radius = getShellRadius(idx)
        const isInnerBoundary = highlightJumpBoundary && idx === baseLayers.length - 2
        const isLostShell =
          eCount === 0 && ((isIon && activeIon && activeIon.charge > 0) || exploreMode === 'step-ion-energy')

        return (
          <g key={idx}>
            <circle
              r={radius}
              fill="none"
              stroke={isInnerBoundary ? CANVAS_COLORS.alertRed : CANVAS_COLORS.axis}
              strokeWidth={isInnerBoundary ? 2.2 : isLostShell ? 1.3 : 1.5}
              strokeDasharray={isInnerBoundary ? '6 3' : isLostShell ? '3 5' : '4 4'}
              style={{ transition: 'r 260ms ease-out' }}
            />
            <text
              x={0}
              y={-radius - 7}
              textAnchor="middle"
              fill={
                isInnerBoundary
                  ? CANVAS_COLORS.dangerDark
                  : isLostShell
                  ? CANVAS_COLORS.textMuted
                  : CANVAS_COLORS.labelTextLight
              }
              fontSize={font(12.5)}
              fontWeight="bold"
            >
              {layerNames[idx] || `n=${idx + 1}`}: {eCount}e⁻
              {isInnerBoundary ? ' (内层)' : isLostShell ? ' (已失去)' : ''}
            </text>

            {/* 电子点位：避开 12 点钟能层标签 */}
            {Array.from({ length: eCount }).map((_, eIdx) => {
              const angle = getElectronAngle(eIdx, eCount)
              const ex = Math.cos(angle) * radius
              const ey = Math.sin(angle) * radius

              const isExcitedElectron = isExcited && idx === excitedLayerIdx && eIdx === eCount - 1

              return (
                <g key={eIdx}>
                  <circle
                    r={isExcitedElectron ? 8.5 : 5.5}
                    cx={ex}
                    cy={ey}
                    fill={isExcitedElectron ? CHEMISTRY_COLORS.temperature : CHEMISTRY_COLORS.concentration}
                    stroke={isExcitedElectron ? CANVAS_COLORS.dangerBg : CANVAS_COLORS.white}
                    strokeWidth={1.5}
                  />
                  <circle r={2} cx={ex} cy={ey} fill={CANVAS_COLORS.white} />

                  {isExcitedElectron && (
                    <g transform={`translate(${ex}, ${ey})`}>
                      <circle
                        r={13}
                        fill="none"
                        stroke={CANVAS_COLORS.alertRed}
                        strokeWidth={1.6}
                        opacity={0.78}
                      />
                      <text
                        x={ex > 60 ? -15 : 15}
                        y={-12}
                        textAnchor={ex > 60 ? 'end' : 'start'}
                        fill={CANVAS_COLORS.dangerDark}
                        fontSize={font(12.5)}
                        fontWeight="bold"
                      >
                        受激价电子
                      </text>
                    </g>
                  )}
                </g>
              )
            })}
          </g>
        )
      })}

      {/* 3A. 阳离子或电离剥离失去最外层电子后的空能层虚线示意 */}
      {showEmptyOuterShell && (
        <g>
          <circle
            r={getShellRadius(neutralLayerCount - 1)}
            fill="none"
            stroke={CANVAS_COLORS.axis}
            strokeWidth={1.3}
            strokeDasharray="3 5"
          />
          <text
            x={0}
            y={-getShellRadius(neutralLayerCount - 1) - 7}
            textAnchor="middle"
            fill={CANVAS_COLORS.textMuted}
            fontSize={font(12)}
          >
            {layerNames[neutralLayerCount - 1] || `n=${neutralLayerCount}`}: 0e⁻ (已失去)
          </text>
        </g>
      )}

      {/* 3A-2. 微粒半径对比模式：4 方向核电荷向心引力箭头示意 */}
      {isRadiusMode && displayLayers.length > 0 && (() => {
        const outerR = getShellRadius(displayLayers.length - 1)
        const rStart = outerR - 5
        const rEnd = Math.max(42, outerR - 26)
        return (
          <g opacity={0.78}>
            {[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map((ang, i) => {
              const x1 = Math.cos(ang) * rStart
              const y1 = Math.sin(ang) * rStart
              const tipX = Math.cos(ang) * rEnd
              const tipY = Math.sin(ang) * rEnd
              const ux = -Math.cos(ang)
              const uy = -Math.sin(ang)
              const px = -uy
              const py = ux
              const baseX = tipX - ux * 6
              const baseY = tipY - uy * 6
              return (
                <g key={i}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={baseX}
                    y2={baseY}
                    stroke={CANVAS_COLORS.objectStroke}
                    strokeWidth={1.6}
                  />
                  <polygon
                    points={`${tipX},${tipY} ${baseX + px * 3},${baseY + py * 3} ${baseX - px * 3},${baseY - py * 3}`}
                    fill={CANVAS_COLORS.objectStroke}
                  />
                </g>
              )
            })}
          </g>
        )
      })()}

      {/* 3B. 跨壳层激发态：源层虚线空位 → 目标受激电子的单向跃迁箭头 */}
      {isExcited &&
        typeof excitationShell === 'number' &&
        typeof excitationTargetShell === 'number' &&
        excitationShell > 0 &&
        excitationTargetShell > excitationShell &&
        (() => {
          const fromIdx = Math.min(excitationShell - 1, displayLayers.length - 1)
          const toIdx = Math.min(excitationTargetShell - 1, displayLayers.length - 1)
          if (toIdx <= fromIdx) return null
          const rFrom = getShellRadius(fromIdx)
          const rTo = getShellRadius(toIdx)
          const toCount = Math.max(1, displayLayers[toIdx] || 1)
          const hopAngle = getElectronAngle(toCount - 1, toCount)
          const xFrom = Math.cos(hopAngle) * rFrom
          const yFrom = Math.sin(hopAngle) * rFrom
          const xTo = Math.cos(hopAngle) * (rTo - 10)
          const yTo = Math.sin(hopAngle) * (rTo - 10)
          const dx = xTo - xFrom
          const dy = yTo - yFrom
          const len = Math.hypot(dx, dy) || 1
          const ux = dx / len
          const uy = dy / len
          const px = -uy
          const py = ux
          const tipX = xTo
          const tipY = yTo
          const baseX = tipX - ux * 8
          const baseY = tipY - uy * 8

          return (
            <g>
              <circle
                cx={xFrom}
                cy={yFrom}
                r={5.5}
                fill={CANVAS_COLORS.white}
                stroke={CANVAS_COLORS.alertRed}
                strokeWidth={1.6}
                strokeDasharray="2 2"
              />
              <line
                x1={xFrom}
                y1={yFrom}
                x2={baseX}
                y2={baseY}
                stroke={CANVAS_COLORS.alertRed}
                strokeWidth={1.8}
                strokeDasharray="3 2"
              />
              <polygon
                points={`${tipX},${tipY} ${baseX + px * 3.8},${baseY + py * 3.8} ${baseX - px * 3.8},${baseY - py * 3.8}`}
                fill={CANVAS_COLORS.alertRed}
              />
            </g>
          )
        })()}

      {/* 4. 激发态能级跃迁迷你图 */}
      {isExcited && (
        <g transform="translate(0, 224)">
          <rect
            x={-194}
            y={-24}
            width={388}
            height={48}
            rx={8}
            fill={CANVAS_COLORS.dangerBg}
            stroke={CANVAS_COLORS.dangerBorder}
          />
          <line x1={-176} y1={11} x2={-128} y2={11} stroke={CANVAS_COLORS.labelTextLight} strokeWidth={2} />
          <line x1={-176} y1={-11} x2={-128} y2={-11} stroke={CANVAS_COLORS.dangerDark} strokeWidth={2} />
          {excitedPhase === 'emitting' ? (
            <>
              <line x1={-152} y1={-10} x2={-152} y2={5} stroke={flameInfo ? flameInfo.color : CHEMISTRY_COLORS.equilibrium} strokeWidth={2} />
              <polygon points="-152,10 -155.5,4 -148.5,4" fill={flameInfo ? flameInfo.color : CHEMISTRY_COLORS.equilibrium} />
            </>
          ) : (
            <>
              <line x1={-152} y1={10} x2={-152} y2={-5} stroke={CANVAS_COLORS.dangerDark} strokeWidth={2} />
              <polygon points="-152,-10 -155.5,-4 -148.5,-4" fill={CANVAS_COLORS.dangerDark} />
            </>
          )}
          <text
            x={26}
            y={-6}
            textAnchor="middle"
            fill={CANVAS_COLORS.dangerText}
            fontSize={font(12)}
            fontWeight="bold"
          >
            {excitedPhase === 'emitting' && flameInfo
              ? `退激释放光能：${flameInfo.label}`
              : excitedPhase === 'emitting'
              ? excitationTransitionLabel
                ? `激发态（${excitationTransitionLabel}）：高能电子回落释放能量`
                : '激发态：高能电子回落释放能量（发射光谱）'
              : excitationTransitionLabel
              ? `激发态（${excitationTransitionLabel}）：吸收能量跃迁至高能级`
              : '激发态：价电子吸收能量跃迁至高能级'}
          </text>
          <text
            x={26}
            y={12}
            textAnchor="middle"
            fill={CANVAS_COLORS.labelTextLight}
            fontSize={font(11.5)}
          >
            吸收能量形成吸收光谱 · 退激放光对应焰色试验
          </text>
        </g>
      )}

      {/* 4B. 离子态提示卡 */}
      {isIon && activeIon?.note && (
        <g transform="translate(0, 224)">
          <rect
            x={-194}
            y={-17}
            width={388}
            height={34}
            rx={8}
            fill={CANVAS_COLORS.objectFill}
            stroke={CANVAS_COLORS.objectStroke}
          />
          <text
            x={0}
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={CANVAS_COLORS.objectStroke}
            fontSize={font(12)}
            fontWeight="bold"
          >
            {activeIon.note}
          </text>
        </g>
      )}

      {/* 5. 底部周期、族与分区标注 */}
      <g transform="translate(0, 276)">
        <rect
          x={-136}
          y={-15}
          width={272}
          height={30}
          rx={15}
          fill={CANVAS_COLORS.objectFillNeutral}
          stroke={CANVAS_COLORS.axis}
        />
        <text
          x={0}
          y={1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={CANVAS_COLORS.labelText}
          fontSize={font(13)}
          fontWeight="bold"
        >
          【第 {element.period} 周期 · {element.group} 族 · {element.block} 区】
        </text>
      </g>
    </g>
  )
}
