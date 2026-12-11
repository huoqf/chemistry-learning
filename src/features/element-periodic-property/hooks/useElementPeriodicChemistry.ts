import { useMemo } from 'react'
import type {
  ElementIonPreset,
  ElementPeriodicParams,
  OrbitalElectron,
  OrbitalSubshellGroup,
  StateType,
} from '../types'
import {
  PERIODIC_ELEMENTS,
  RADIUS_COMPARE_GROUPS,
  GAOKAO_INFERENCE_CASES,
} from '../data/periodicData'
import {
  PERIODIC_ANIM_MAX_TIME,
  buildPeriodicAnimationStages,
  computeProgressiveAufbauCounts,
  type ExcitedAnimPhase,
  type IonAnimPhase,
} from './periodicAnimationStages'

export { PERIODIC_ANIM_MAX_TIME }

const SUBSCRIPT_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
const SUPERSCRIPT_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']

function toSubscript(num: number): string {
  return String(num)
    .split('')
    .map((ch) => SUBSCRIPT_DIGITS[Number(ch)] ?? ch)
    .join('')
}

function toSuperscript(num: number): string {
  return String(num)
    .split('')
    .map((ch) => SUPERSCRIPT_DIGITS[Number(ch)] ?? ch)
    .join('')
}

export function formatIonizationSymbol(stepIndex: number): string {
  return `I${toSubscript(stepIndex)}`
}

interface SubshellDef {
  n: number
  l: 's' | 'p' | 'd'
  label: string
  indices: number[]
}

const SUBSHELL_ORDER: Array<{ n: number; l: 's' | 'p' | 'd'; label: string }> = [
  { n: 1, l: 's', label: '1s' },
  { n: 2, l: 's', label: '2s' },
  { n: 2, l: 'p', label: '2p' },
  { n: 3, l: 's', label: '3s' },
  { n: 3, l: 'p', label: '3p' },
  { n: 3, l: 'd', label: '3d' },
  { n: 4, l: 's', label: '4s' },
  { n: 4, l: 'p', label: '4p' },
  { n: 5, l: 's', label: '5s' },
]

// 将简并轨道的电子数按洪特规则重新分布（先单占同向，再成对）
function redistributeHund(totalElectrons: number, boxCount: number): number[] {
  const res = Array(boxCount).fill(0)
  for (let i = 0; i < totalElectrons && i < boxCount; i++) {
    res[i] += 1
  }
  const remaining = Math.max(0, totalElectrons - boxCount)
  for (let i = 0; i < remaining && i < boxCount; i++) {
    res[i] += 1
  }
  return res
}

function formatSubshellConfigs(
  subshellCounts: Array<{ n: number; l: 's' | 'p' | 'd'; label: string; count: number }>,
  period: number,
  isIon: boolean,
  z: number,
) {
  const occupied = subshellCounts.filter((s) => s.count > 0)
  if (occupied.length === 0) {
    return {
      fullConfig: '无核外电子 (H⁺ 裸质子)',
      shortConfig: '无核外电子',
      outerConfig: '1s⁰',
    }
  }

  const fullConfig = occupied.map((s) => `${s.label}${toSuperscript(s.count)}`).join(' ')

  // 简化电子排布式核心选取（按电子总数/周期匹配稀有气体内芯）
  const totalE = occupied.reduce((sum, s) => sum + s.count, 0)
  let coreSymbol = ''
  let coreCutN = 0
  if (totalE > 18 && (period >= 4 || z > 18)) {
    const arReady =
      (subshellCounts.find((s) => s.label === '3p')?.count ?? 0) === 6 &&
      (subshellCounts.find((s) => s.label === '3s')?.count ?? 0) === 2
    if (arReady && totalE > 18) {
      coreSymbol = '[Ar]'
      coreCutN = 3
    }
  }
  if (!coreSymbol && totalE > 10) {
    const neReady = (subshellCounts.find((s) => s.label === '2p')?.count ?? 0) === 6
    if (neReady) {
      coreSymbol = '[Ne]'
      coreCutN = 2
    }
  }
  if (!coreSymbol && totalE > 2) {
    const heReady = (subshellCounts.find((s) => s.label === '1s')?.count ?? 0) === 2
    if (heReady) {
      coreSymbol = '[He]'
      coreCutN = 1
    }
  }

  const outerAfterCore = occupied.filter((s) => {
    if (coreCutN === 0) return true
    if (coreSymbol === '[Ar]') {
      return s.n >= 4 || (s.n === 3 && s.l === 'd')
    }
    return s.n > coreCutN
  })

  const shortConfig = coreSymbol
    ? `${coreSymbol}${outerAfterCore.map((s) => `${s.label}${toSuperscript(s.count)}`).join(' ')}`
    : fullConfig

  // 价层电子排布式：对主族/稀有气体取最外层；对 d/ds 区过渡元素含 (n-1)d 与 ns；
  // 过渡金属阳离子若已失去 4s 仅剩 3d（如 Cr³⁺/Fe³⁺/Cu⁺），3s²3p⁶ 属 [Ar] 内芯，价层仅写 3dⁿ
  const maxN = occupied.reduce((m, s) => Math.max(m, s.n), 1)
  const has4p = (subshellCounts.find((s) => s.label === '4p')?.count ?? 0) > 0
  const d3Count = subshellCounts.find((s) => s.label === '3d')?.count ?? 0
  const valenceParts =
    isIon && z >= 21 && maxN === 3 && d3Count > 0
      ? occupied.filter((s) => s.label === '3d')
      : occupied.filter((s) => {
          if (s.n === maxN) return true
          if (s.label === '3d' && !has4p && (z >= 21 && z <= 30 || isIon)) {
            return true
          }
          return false
        })
  const outerConfig = valenceParts.map((s) => `${s.label}${toSuperscript(s.count)}`).join(' ')

  return { fullConfig, shortConfig, outerConfig }
}

export function useElementPeriodicChemistry(
  params: ElementPeriodicParams,
  playbackTime: number = PERIODIC_ANIM_MAX_TIME,
) {
  const currentElement = useMemo(() => {
    return PERIODIC_ELEMENTS[params.selectedAtomicNumber] || PERIODIC_ELEMENTS[6]
  }, [params.selectedAtomicNumber])

  // 解析当前元素的有效离子预设（仅在 stateType === 'ion' 时生效）
  const activeIon: ElementIonPreset | null = useMemo(() => {
    if (params.stateType !== 'ion') return null
    const list = currentElement.commonIons
    if (!list || list.length === 0) return null
    if (params.selectedIonCharge !== null) {
      const matched = list.find((item) => item.charge === params.selectedIonCharge)
      if (matched) return matched
    }
    return list[0]
  }, [currentElement, params.stateType, params.selectedIonCharge])

  // 过程动画早期（激发前 / 电子得失前）微粒仍是基态原子，轨道图与能层图应显示基态
  const showNeutralNow =
    params.exploreMode === 'orbital-config' &&
    playbackTime < PERIODIC_ANIM_MAX_TIME - 0.05 &&
    ((params.stateType === 'excited' && playbackTime < 1.8) ||
      (params.stateType === 'ion' && activeIon !== null && playbackTime < 2.2))
  const displayStateType: StateType = showNeutralNow ? 'ground' : params.stateType

  // 轨道方框图（Orbital Boxes）自旋电子分布与规范能级分组计算
  const orbitalData = useMemo(() => {
    const isExcited = displayStateType === 'excited'
    const isIon = displayStateType === 'ion' && activeIon !== null
    const z = currentElement.z

    // 轨道定义（按构造原理填充顺序：1s 2s 2p 3s 3p 4s 3d 4p 5s）
    const orbitals: { n: number; l: 's' | 'p' | 'd'; label: string; maxCap: number }[] = [
      { n: 1, l: 's', label: '1s', maxCap: 2 },
      { n: 2, l: 's', label: '2s', maxCap: 2 },
      { n: 2, l: 'p', label: '2px', maxCap: 2 },
      { n: 2, l: 'p', label: '2py', maxCap: 2 },
      { n: 2, l: 'p', label: '2pz', maxCap: 2 },
      { n: 3, l: 's', label: '3s', maxCap: 2 },
      { n: 3, l: 'p', label: '3px', maxCap: 2 },
      { n: 3, l: 'p', label: '3py', maxCap: 2 },
      { n: 3, l: 'p', label: '3pz', maxCap: 2 },
      { n: 4, l: 's', label: '4s', maxCap: 2 },
      { n: 3, l: 'd', label: '3d1', maxCap: 2 },
      { n: 3, l: 'd', label: '3d2', maxCap: 2 },
      { n: 3, l: 'd', label: '3d3', maxCap: 2 },
      { n: 3, l: 'd', label: '3d4', maxCap: 2 },
      { n: 3, l: 'd', label: '3d5', maxCap: 2 },
      { n: 4, l: 'p', label: '4px', maxCap: 2 },
      { n: 4, l: 'p', label: '4py', maxCap: 2 },
      { n: 4, l: 'p', label: '4pz', maxCap: 2 },
      { n: 5, l: 's', label: '5s', maxCap: 2 },
    ]

    const counts: number[] = orbitals.map(() => 0)
    const idxOf = (label: string) => orbitals.findIndex((o) => o.label === label)

    const isCr = z === 24
    const isCu = z === 29

    // 1. 基态填充（构造原理 + 洪特规则 + Cr/Cu 特例，支持 1~36 号全元素）
    const fillGround = () => {
      counts.fill(0)
      if (isCr || isCu) {
        ;['1s', '2s', '2px', '2py', '2pz', '3s', '3px', '3py', '3pz'].forEach((l) => {
          counts[idxOf(l)] = 2
        })
        counts[idxOf('4s')] = 1
        ;['3d1', '3d2', '3d3', '3d4', '3d5'].forEach((l) => {
          counts[idxOf(l)] = isCu ? 2 : 1
        })
        return
      }

      counts[idxOf('1s')] = Math.min(2, z)
      counts[idxOf('2s')] = Math.min(2, Math.max(0, z - 2))
      const p2 = Math.min(6, Math.max(0, z - 4))
      ;['2px', '2py', '2pz'].forEach((l, i) => {
        counts[idxOf(l)] = p2 > i ? (p2 >= i + 4 ? 2 : 1) : 0
      })
      counts[idxOf('3s')] = Math.min(2, Math.max(0, z - 10))
      const p3 = Math.min(6, Math.max(0, z - 12))
      ;['3px', '3py', '3pz'].forEach((l, i) => {
        counts[idxOf(l)] = p3 > i ? (p3 >= i + 4 ? 2 : 1) : 0
      })
      counts[idxOf('4s')] = Math.min(2, Math.max(0, z - 18))
      const d3 = Math.min(10, Math.max(0, z - 20))
      ;['3d1', '3d2', '3d3', '3d4', '3d5'].forEach((l, i) => {
        counts[idxOf(l)] = d3 > i ? (d3 >= i + 6 ? 2 : 1) : 0
      })
      const p4 = Math.min(6, Math.max(0, z - 30))
      ;['4px', '4py', '4pz'].forEach((l, i) => {
        counts[idxOf(l)] = p4 > i ? (p4 >= i + 4 ? 2 : 1) : 0
      })
    }

    fillGround()

    let excitationShell: number | null = null
    let excitationTargetShell: number | null = null
    let excitationTransitionLabel: string | null = null
    let expectedTotal = z

    // 2. 激发态跃迁（最外层电子吸收能量跃迁至更高能级未满/空轨道）
    if (isExcited) {
      let bestN = -1
      orbitals.forEach((o, i) => {
        if (o.l === 's' && counts[i] > 0 && o.n > bestN) {
          bestN = o.n
        }
      })

      let src = -1
      let tgt = -1
      if (bestN > 0) {
        const sameShellP = orbitals
          .map((o, i) => ({ o, i }))
          .filter(({ o }) => o.n === bestN && o.l === 'p')
        const openSameShellP = sameShellP.filter(({ o, i }) => counts[i] < o.maxCap)

        if (sameShellP.length > 0 && openSameShellP.length === 0) {
          // 同层 np 已满（稀有气体如 Ne / Ar / Kr）：取最高占据 np 电子跃迁至 (n+1)s
          const occupiedP = sameShellP.filter(({ i }) => counts[i] > 0)
          src = occupiedP[occupiedP.length - 1]?.i ?? -1
          tgt = orbitals.findIndex((o) => o.l === 's' && o.n === bestN + 1)
        } else {
          // 常规主/副族元素：从最外层 ns 激发至同层空位（无同层 p 如 H/He 则升至 (n+1)s）
          src = orbitals.findIndex((o, idx) => o.n === bestN && o.l === 's' && counts[idx] > 0)
          if (openSameShellP.length > 0) {
            tgt = openSameShellP.reduce((best, cur) => (counts[cur.i] < counts[best.i] ? cur : best)).i
          } else {
            tgt = orbitals.findIndex((o) => o.l === 's' && o.n === bestN + 1)
          }
        }
      }

      if (src >= 0 && tgt >= 0 && src !== tgt) {
        counts[src] -= 1
        counts[tgt] += 1
        excitationShell = bestN
        excitationTargetShell = orbitals[tgt].n
        const srcSubshell = `${orbitals[src].n}${orbitals[src].l}`
        const tgtSubshell = `${orbitals[tgt].n}${orbitals[tgt].l}`
        excitationTransitionLabel = `${srcSubshell}→${tgtSubshell}`
      }
    }

    // 3. 常见简单离子态（严格遵循：阳离子先失最外层，同能层先失 p 再失 s 再失 d）
    if (isIon && activeIon) {
      expectedTotal = z - activeIon.charge
      if (activeIon.charge > 0) {
        // 失电子顺序：n 从大到小；同 n 按 p -> s -> d
        const removalOrder: SubshellDef[] = [
          { n: 4, l: 'p', label: '4p', indices: [idxOf('4px'), idxOf('4py'), idxOf('4pz')] },
          { n: 4, l: 's', label: '4s', indices: [idxOf('4s')] },
          { n: 3, l: 'd', label: '3d', indices: [idxOf('3d1'), idxOf('3d2'), idxOf('3d3'), idxOf('3d4'), idxOf('3d5')] },
          { n: 3, l: 'p', label: '3p', indices: [idxOf('3px'), idxOf('3py'), idxOf('3pz')] },
          { n: 3, l: 's', label: '3s', indices: [idxOf('3s')] },
          { n: 2, l: 'p', label: '2p', indices: [idxOf('2px'), idxOf('2py'), idxOf('2pz')] },
          { n: 2, l: 's', label: '2s', indices: [idxOf('2s')] },
          { n: 1, l: 's', label: '1s', indices: [idxOf('1s')] },
        ]
        let toRemove = activeIon.charge
        for (const sub of removalOrder) {
          if (toRemove <= 0) break
          const currentInSub = sub.indices.reduce((sum, idx) => sum + counts[idx], 0)
          if (currentInSub === 0) continue
          const removeHere = Math.min(toRemove, currentInSub)
          const nextInSub = currentInSub - removeHere
          const redistributed = redistributeHund(nextInSub, sub.indices.length)
          sub.indices.forEach((idx, pos) => {
            counts[idx] = redistributed[pos]
          })
          toRemove -= removeHere
        }
      } else if (activeIon.charge < 0) {
        // 阴离子得电子：按构造原理填入未满空位，并用洪特规则重排
        const gainOrder: SubshellDef[] = [
          { n: 1, l: 's', label: '1s', indices: [idxOf('1s')] },
          { n: 2, l: 's', label: '2s', indices: [idxOf('2s')] },
          { n: 2, l: 'p', label: '2p', indices: [idxOf('2px'), idxOf('2py'), idxOf('2pz')] },
          { n: 3, l: 's', label: '3s', indices: [idxOf('3s')] },
          { n: 3, l: 'p', label: '3p', indices: [idxOf('3px'), idxOf('3py'), idxOf('3pz')] },
          { n: 4, l: 's', label: '4s', indices: [idxOf('4s')] },
          { n: 3, l: 'd', label: '3d', indices: [idxOf('3d1'), idxOf('3d2'), idxOf('3d3'), idxOf('3d4'), idxOf('3d5')] },
          { n: 4, l: 'p', label: '4p', indices: [idxOf('4px'), idxOf('4py'), idxOf('4pz')] },
        ]
        let toAdd = Math.abs(activeIon.charge)
        for (const sub of gainOrder) {
          if (toAdd <= 0) break
          const currentInSub = sub.indices.reduce((sum, idx) => sum + counts[idx], 0)
          const cap = sub.indices.length * 2
          if (currentInSub >= cap) continue
          const addHere = Math.min(toAdd, cap - currentInSub)
          const nextInSub = currentInSub + addHere
          const redistributed = redistributeHund(nextInSub, sub.indices.length)
          sub.indices.forEach((idx, pos) => {
            counts[idx] = redistributed[pos]
          })
          toAdd -= addHere
        }
      }
    }

    // 4. 电子总数守恒护栏
    const total = counts.reduce((a, b) => a + b, 0)
    if (total !== expectedTotal) {
      fillGround()
      excitationShell = null
      excitationTargetShell = null
      excitationTransitionLabel = null
    }

    // 5. 按主量子数 n 实时汇总壳层电子数（基态/激发态/离子态均严格一致）
    const maxN = orbitals.reduce((acc, o, i) => (counts[i] > 0 ? Math.max(acc, o.n) : acc), 1)
    const shellLayers = Array.from({ length: maxN }, (_, idx) => {
      const nVal = idx + 1
      return orbitals.reduce((sum, o, i) => (o.n === nVal ? sum + counts[i] : sum), 0)
    })

    // 6. 扁平轨道方框列表（仅展示到构造原理最后一个已占据轨道所在子层为止，保持向后兼容）
    let endIdx = -1
    counts.forEach((c, i) => {
      if (c > 0) endIdx = i
    })
    if (endIdx >= 0) {
      const ref = orbitals[endIdx]
      orbitals.forEach((o, i) => {
        if (i > endIdx && o.n === ref.n && o.l === ref.l) endIdx = i
      })
    }

    const toBox = (o: (typeof orbitals)[number], i: number): OrbitalElectron => {
      const c = counts[i]
      const arrows: ('up' | 'down')[] = []
      if (c >= 1) arrows.push('up')
      if (c >= 2) arrows.push('down')
      return { n: o.n, l: o.l, label: o.label, electrons: arrows, isFull: c >= 2, isHalf: c === 1 }
    }

    const boxes = endIdx >= 0 ? orbitals.slice(0, endIdx + 1).map((o, i) => toBox(o, i)) : []

    // 7. 规范能级连框分组（按 n 升序、s -> p -> d，确保 3d 在 4s 前、简并轨道整组相连不拆行）
    const subshellCounts = SUBSHELL_ORDER.map((sub) => {
      const matched = orbitals
        .map((o, i) => ({ o, i }))
        .filter(({ o }) => o.n === sub.n && o.l === sub.l)
      const count = matched.reduce((sum, { i }) => sum + counts[i], 0)
      return { ...sub, count, matched }
    })

    const hasAny4p = (subshellCounts.find((s) => s.label === '4p')?.count ?? 0) > 0
    const d3CountForValence = subshellCounts.find((s) => s.label === '3d')?.count ?? 0
    const isIon3dOnly = isIon && z >= 21 && maxN === 3 && d3CountForValence > 0
    const orbitalGroups: OrbitalSubshellGroup[] = subshellCounts
      .filter((s) => s.count > 0)
      .map((s) => {
        const isValence = isIon3dOnly
          ? s.label === '3d'
          : s.n === maxN || (s.label === '3d' && !hasAny4p && ((z >= 21 && z <= 30) || isIon))
        return {
          n: s.n,
          l: s.l,
          subshellLabel: s.label,
          boxes: s.matched.map(({ o, i }) => toBox(o, i)),
          isValence,
        }
      })

    // 8. 实时计算当前微粒的电子排布表达与未成对电子数
    const unpairedElectrons = counts.filter((c) => c === 1).length
    const totalElectrons = counts.reduce((a, b) => a + b, 0)
    const formattedConfigs = formatSubshellConfigs(subshellCounts, currentElement.period, isIon, z)
    const stateBadge = isIon && activeIon
      ? `${activeIon.symbol} (${activeIon.name})`
      : isExcited
      ? `${currentElement.symbol}* (激发态)`
      : `${currentElement.symbol} (基态)`

    return {
      boxes,
      orbitalGroups,
      excitationShell,
      excitationTargetShell,
      excitationTransitionLabel,
      shellLayers,
      activeConfigSummary: {
        ...formattedConfigs,
        unpairedElectrons,
        totalElectrons,
        stateBadge,
      },
    }
  }, [currentElement, displayStateType, activeIon])

  // 同周期第一电离能与电负性对比列表（第 2 周期 Li~Ne，第 3 周期 Na~Ar，第 4 周期 Zn~Kr）
  const periodTrendData = useMemo(() => {
    const period = params.periodFilter || 2
    const list = Object.values(PERIODIC_ELEMENTS).filter((e) => {
      if (period === 4) return e.z >= 30 && e.z <= 36
      return e.period === period
    })

    return list.map((e) => {
      const isIonizationAnomaly =
        e.symbol === 'Be' ||
        e.symbol === 'N' ||
        e.symbol === 'Mg' ||
        e.symbol === 'P' ||
        e.symbol === 'Zn' ||
        e.symbol === 'As'

      let anomalyReason = ''
      if (e.symbol === 'Be' || e.symbol === 'Mg') {
        anomalyReason = `${e.outerConfig} 全充满稳态`
      } else if (e.symbol === 'N' || e.symbol === 'P' || e.symbol === 'As') {
        anomalyReason = `${e.period}p³ 半充满稳态`
      } else if (e.symbol === 'Zn') {
        anomalyReason = '3d¹⁰ 4s² 全充满稳态'
      }

      return {
        symbol: e.symbol,
        name: e.name,
        z: e.z,
        group: e.group,
        value: e.firstIonization,
        ionization: e.firstIonization,
        electronegativity: e.electronegativity,
        isAnomaly: isIonizationAnomaly,
        isIonizationAnomaly,
        reason: anomalyReason,
      }
    })
  }, [params.periodFilter])

  // 当前元素的逐级电离能突跃分析
  const stepIonizationAnalysis = useMemo(() => {
    const steps = currentElement.stepIonization
    const ratios: number[] = []
    const rawRatios: number[] = []
    let maxJumpIndex = 0
    let maxJumpRatio = 0

    for (let i = 0; i < steps.length - 1; i++) {
      const ratio = steps[i + 1] / steps[i]
      rawRatios.push(ratio)
      ratios.push(Number(ratio.toFixed(1)))
      if (ratio > maxJumpRatio) {
        maxJumpRatio = ratio
        maxJumpIndex = i + 1
      }
    }

    const otherMaxRatio = rawRatios.reduce(
      (m, r, idx) => (idx === maxJumpIndex - 1 ? m : Math.max(m, r)),
      0,
    )

    const JUMP_THRESHOLD = 4
    // 第 4 周期 p 区（Ga~Kr）次外层含 3d¹⁰ 且与 4s/4p 能量接近，逐级电离能无清晰跨层突跃，同样不适用
    const isPeriod4P = currentElement.z >= 31 && currentElement.z <= 36
    const isTransition = currentElement.block === 'd' || currentElement.block === 'ds'
    const isNobleGas = currentElement.group === '0'
    const meetsAbsolute = maxJumpRatio >= JUMP_THRESHOLD
    const meetsRelative =
      maxJumpRatio >= 3.5 && (otherMaxRatio === 0 || maxJumpRatio / otherMaxRatio >= 1.7)
    const hasCredibleJump =
      !isTransition && !isPeriod4P && !isNobleGas && (meetsAbsolute || meetsRelative)

    let valenceCountPredicted = 0
    let jumpDescription: string

    if (isPeriod4P) {
      jumpDescription = `${currentElement.symbol} 位于第 4 周期 p 区，次外层有 3d¹⁰ 且与 4s/4p 能量接近，逐级电离能的跨层突跃不明显，不能据此判定最外层价电子数。`
    } else if (isTransition) {
      jumpDescription = `${currentElement.symbol} 属于 ${currentElement.block} 区过渡元素，价电子涉及 (n−1)d 与 ns 两个能级，逐级电离能的简单"突跃"规律不适用，不能据此直接判定最外层价电子数。`
    } else if (hasCredibleJump) {
      valenceCountPredicted = maxJumpIndex
      const symCur = formatIonizationSymbol(maxJumpIndex)
      const symNext = formatIonizationSymbol(maxJumpIndex + 1)
      const jumpReason = meetsAbsolute ? `≥ ${JUMP_THRESHOLD} 倍` : '显著高于其余相邻倍率'
      jumpDescription = `从 ${symCur} (${steps[maxJumpIndex - 1]} kJ/mol) 到 ${symNext} (${steps[maxJumpIndex]} kJ/mol) 出现剧烈突跃 (倍率 ${maxJumpRatio.toFixed(
        1,
      )} 倍，${jumpReason})，表明电离已跨越内层，该元素最外层价电子数为 ${maxJumpIndex}。`
    } else if (steps.length < 2) {
      jumpDescription = `${currentElement.symbol} 仅给出 ${formatIonizationSymbol(1)} = ${steps[0]} kJ/mol，缺少 ${formatIonizationSymbol(2)} 及更高级电离能数据，无法通过突跃倍率判定价电子数。`
    } else if (isNobleGas) {
      jumpDescription = `${currentElement.symbol} 为稀有气体，最外层已达全充满稳定结构，逐级电离能不呈现简单的跨层突跃规律，不能依据本图判定价电子数。`
    } else {
      const symRange = `${formatIonizationSymbol(1)}~${formatIonizationSymbol(steps.length)}`
      const symNext = formatIonizationSymbol(steps.length)
      const symNextPlus = formatIonizationSymbol(steps.length + 1)
      jumpDescription = `在 ${symRange} 数据窗口内相邻最大倍率仅 ${maxJumpRatio.toFixed(
        1,
      )} 倍（均 < ${JUMP_THRESHOLD} 倍），未见跨层突跃：${currentElement.symbol} 的最外层价电子数 ≥ ${steps.length}，真正的突跃出现在 ${symNext}→${symNextPlus} 及以后，超出本题给定数据窗口，故不能仅凭本图判定价电子数。`
    }

    return {
      steps,
      ratios,
      maxJumpIndex,
      maxJumpRatio,
      valenceCountPredicted,
      hasCredibleJump,
      isTransition,
      isPeriod4P,
      jumpDescription,
    }
  }, [currentElement])

  // 当前选中的高考推断案例
  const activeInferenceCase = useMemo(() => {
    return (
      GAOKAO_INFERENCE_CASES.find((c) => c.id === params.inferenceId) ||
      GAOKAO_INFERENCE_CASES[0]
    )
  }, [params.inferenceId])

  const activeRadiusGroup = useMemo(() => {
    return RADIUS_COMPARE_GROUPS[params.isoGroupFilter] || RADIUS_COMPARE_GROUPS['10e']
  }, [params.isoGroupFilter])

  // 过程动画阶段与逐帧/分段快照计算（默认 playbackTime = 6 返回完整终态）
  const animationMeta = useMemo(() => {
    const stages = buildPeriodicAnimationStages(
      params.exploreMode,
      params.stateType,
      currentElement,
      activeIon,
      stepIonizationAnalysis.steps,
      stepIonizationAnalysis.maxJumpIndex,
      stepIonizationAnalysis.hasCredibleJump,
    )

    const isAtFinal = playbackTime >= PERIODIC_ANIM_MAX_TIME - 0.05

    // 1. 激发态动画阶段
    let excitedPhase: ExcitedAnimPhase = 'emitting'
    if (params.stateType === 'excited') {
      if (playbackTime < 1.8) excitedPhase = 'ground'
      else if (playbackTime < 3.8) excitedPhase = 'absorbing'
      else if (playbackTime < 5.5) excitedPhase = 'excited'
      else excitedPhase = 'emitting'
    }

    // 2. 离子态动画阶段
    let ionPhase: IonAnimPhase = 'formed'
    if (params.stateType === 'ion' && activeIon) {
      if (playbackTime < 2.2) ionPhase = 'neutral'
      else if (playbackTime < 5.0) ionPhase = 'stripping'
      else ionPhase = 'formed'
    }

    // 3. 基态逐电子填充快照（仅在 orbital-config + ground 且 playbackTime < 5.95 时启用）
    let displayOrbitalGroups = orbitalData.orbitalGroups
    let displayShellLayers = orbitalData.shellLayers
    let highlightedSubshell: string | null = null
    let hundAdjustActive =
      isAtFinal &&
      params.exploreMode === 'orbital-config' &&
      params.stateType === 'ground' &&
      Boolean(currentElement.isHundSpecial)
    let progressText = `${orbitalData.activeConfigSummary.totalElectrons} / ${orbitalData.activeConfigSummary.totalElectrons} e⁻`

    if (params.exploreMode === 'orbital-config' && params.stateType === 'ground' && !isAtFinal) {
      const miniOrbitals: { n: number; l: 's' | 'p' | 'd'; label: string }[] = [
        { n: 1, l: 's', label: '1s' },
        { n: 2, l: 's', label: '2s' },
        { n: 2, l: 'p', label: '2px' },
        { n: 2, l: 'p', label: '2py' },
        { n: 2, l: 'p', label: '2pz' },
        { n: 3, l: 's', label: '3s' },
        { n: 3, l: 'p', label: '3px' },
        { n: 3, l: 'p', label: '3py' },
        { n: 3, l: 'p', label: '3pz' },
        { n: 4, l: 's', label: '4s' },
        { n: 3, l: 'd', label: '3d1' },
        { n: 3, l: 'd', label: '3d2' },
        { n: 3, l: 'd', label: '3d3' },
        { n: 3, l: 'd', label: '3d4' },
        { n: 3, l: 'd', label: '3d5' },
        { n: 4, l: 'p', label: '4px' },
        { n: 4, l: 'p', label: '4py' },
        { n: 4, l: 'p', label: '4pz' },
      ]
      const idxMap = (lbl: string) => miniOrbitals.findIndex((o) => o.label === lbl)
      const prog = computeProgressiveAufbauCounts(
        currentElement.z,
        playbackTime,
        idxMap,
        miniOrbitals.length,
      )
      highlightedSubshell = prog.latestSubshellLabel
      hundAdjustActive = prog.hundAdjustActive
      progressText = `${prog.filledElectronCount} / ${currentElement.z} e⁻`

      const maxN = miniOrbitals.reduce((acc, o, i) => (prog.counts[i] > 0 ? Math.max(acc, o.n) : acc), 1)
      displayShellLayers = Array.from({ length: maxN }, (_, idx) => {
        const nVal = idx + 1
        return miniOrbitals.reduce((sum, o, i) => (o.n === nVal ? sum + prog.counts[i] : sum), 0)
      })

      const hasProg4p = ['4px', '4py', '4pz'].some((l) => prog.counts[idxMap(l)] > 0)
      displayOrbitalGroups = SUBSHELL_ORDER.filter((s) => s.label !== '5s')
        .map((sub) => {
          const matched = miniOrbitals
            .map((o, i) => ({ o, i }))
            .filter(({ o }) => o.n === sub.n && o.l === sub.l)
          const sum = matched.reduce((acc, { i }) => acc + prog.counts[i], 0)
          if (sum === 0 && !(sub.label === '1s' && prog.filledElectronCount === 0)) return null
          return {
            n: sub.n,
            l: sub.l,
            subshellLabel: sub.label,
            isValence:
              sub.n === maxN ||
              (sub.label === '3d' && !hasProg4p && currentElement.z >= 21 && currentElement.z <= 30),
            boxes: matched.map(({ o, i }) => {
              const c = prog.counts[i]
              const arrows: ('up' | 'down')[] = []
              if (c >= 1) arrows.push('up')
              if (c >= 2) arrows.push('down')
              return { n: o.n, l: o.l, label: o.label, electrons: arrows, isFull: c >= 2, isHalf: c === 1 }
            }),
          }
        })
        .filter((g): g is OrbitalSubshellGroup => g !== null)
    } else if (params.exploreMode === 'orbital-config' && params.stateType === 'excited') {
      progressText =
        excitedPhase === 'ground'
          ? '基态'
          : excitedPhase === 'absorbing'
          ? '吸收跃迁'
          : excitedPhase === 'excited'
          ? '激发态'
          : '退激发光'
    } else if (params.exploreMode === 'orbital-config' && params.stateType === 'ion' && activeIon) {
      progressText =
        ionPhase === 'neutral'
          ? `${currentElement.symbol} (${currentElement.z}e⁻)`
          : ionPhase === 'stripping'
          ? '电子得失中'
          : `${activeIon.symbol} (${orbitalData.activeConfigSummary.totalElectrons}e⁻)`
    }

    // 4. 逐级电离能剥离步数
    const totalSteps = stepIonizationAnalysis.steps.length
    const strippedCount =
      params.exploreMode === 'step-ion-energy'
        ? isAtFinal
          ? totalSteps
          : Math.min(totalSteps, Math.floor((playbackTime / 5.6) * (totalSteps + 0.4)))
        : 0
    const activeStepIndex = strippedCount > 0 ? strippedCount - 1 : -1

    if (params.exploreMode === 'step-ion-energy') {
      progressText = `已剥离 ${strippedCount} / ${totalSteps} e⁻`
    }

    return {
      stages,
      progressText,
      excitedPhase,
      ionPhase,
      displayOrbitalGroups,
      displayShellLayers,
      highlightedSubshell,
      hundAdjustActive,
      strippedCount,
      activeStepIndex,
    }
  }, [
    params.exploreMode,
    params.stateType,
    currentElement,
    activeIon,
    stepIonizationAnalysis,
    playbackTime,
    orbitalData,
  ])

  return {
    currentElement,
    activeIon,
    displayStateType,
    orbitalBoxes: orbitalData.boxes,
    orbitalGroups: orbitalData.orbitalGroups,
    displayOrbitalGroups: animationMeta.displayOrbitalGroups,
    displayShellLayers: animationMeta.displayShellLayers,
    highlightedSubshell: animationMeta.highlightedSubshell,
    hundAdjustActive: animationMeta.hundAdjustActive,
    excitedPhase: animationMeta.excitedPhase,
    ionPhase: animationMeta.ionPhase,
    strippedCount: animationMeta.strippedCount,
    activeStepIndex: animationMeta.activeStepIndex,
    animationStages: animationMeta.stages,
    playbackProgressText: animationMeta.progressText,
    excitationShell: orbitalData.excitationShell,
    excitationTargetShell: orbitalData.excitationTargetShell,
    excitationTransitionLabel: orbitalData.excitationTransitionLabel,
    shellLayers: orbitalData.shellLayers,
    activeConfigSummary: orbitalData.activeConfigSummary,
    periodTrendData,
    periodIonizationData: periodTrendData,
    stepIonizationAnalysis,
    activeRadiusGroup,
    isoParticles: activeRadiusGroup.particles,
    activeInferenceCase,
  }
}
