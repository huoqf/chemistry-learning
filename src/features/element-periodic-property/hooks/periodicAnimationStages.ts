import type { AnimationStage } from '@/components/UI'
import type { ElementInfo, ElementIonPreset, PeriodicExploreMode, StateType } from '../types'
import { formatIonizationSymbol } from './useElementPeriodicChemistry'

export const PERIODIC_ANIM_MAX_TIME = 6

export type ExcitedAnimPhase = 'ground' | 'absorbing' | 'excited' | 'emitting'
export type IonAnimPhase = 'neutral' | 'stripping' | 'formed'

export function buildPeriodicAnimationStages(
  exploreMode: PeriodicExploreMode,
  stateType: StateType,
  element: ElementInfo,
  activeIon: ElementIonPreset | null,
  steps: number[],
  maxJumpIndex: number,
  hasCredibleJump: boolean,
): AnimationStage[] {
  if (exploreMode === 'step-ion-energy') {
    const stages: AnimationStage[] = [
      { label: '基态原子', time: 0, hint: `${element.symbol} 初始核外电子层数：${element.electronLayers.length} 层` },
    ]
    const n = steps.length
    for (let i = 0; i < n; i++) {
      const t = Number((((i + 1) / n) * PERIODIC_ANIM_MAX_TIME).toFixed(2))
      const sym = formatIonizationSymbol(i + 1)
      const isJump = hasCredibleJump && i + 1 === maxJumpIndex + 1
      stages.push({
        label: isJump ? `跨层突跃 (${sym})` : `失第${i + 1}e⁻ (${sym})`,
        time: t,
        hint: isJump
          ? `电离跨越内层边界，${sym} 急剧增大`
          : `逐级剥离第 ${i + 1} 个电子 (${sym} = ${steps[i]} kJ/mol)`,
      })
    }
    return stages
  }

  if (exploreMode === 'orbital-config') {
    if (stateType === 'excited') {
      return [
        { label: '基态', time: 0, hint: '电子处于能量最低的基态轨道' },
        { label: '吸收跃迁', time: 2.0, hint: '价电子吸收能量跃迁至更高能级（吸收光谱）' },
        { label: '激发态', time: 4.0, hint: '存在处于较高能级的受激价电子' },
        { label: '退激发光', time: 6.0, hint: '受激电子回落释放能量，形成发射光谱/焰色试验' },
      ]
    }

    if (stateType === 'ion' && activeIon) {
      if (activeIon.charge > 0) {
        return [
          { label: '基态原子', time: 0, hint: `${element.symbol} 基态排布：${element.shortConfig}` },
          { label: '先失最外层', time: 2.8, hint: '阳离子优先失去主量子数 n 最大的最外层电子（如先失 4s）' },
          { label: `形成 ${activeIon.symbol}`, time: 6.0, hint: activeIon.note ?? `形成 ${activeIon.symbol}` },
        ]
      }
      return [
        { label: '基态原子', time: 0, hint: `${element.symbol} 基态排布：${element.shortConfig}` },
        { label: '最外层得电子', time: 3.0, hint: '按构造原理填入最外层未满 p/s 轨道' },
        { label: `形成 ${activeIon.symbol}`, time: 6.0, hint: activeIon.note ?? `形成 ${activeIon.symbol}` },
      ]
    }

    // 基态填充：Cr / Cu 专设构造过渡与洪特特例阶段
    if (element.z === 24 || element.z === 29) {
      const normalStr = element.z === 24 ? '3d⁴ 4s²' : '3d⁹ 4s²'
      const specialStr = element.outerConfig
      return [
        { label: '初始核', time: 0, hint: '按能量最低原理依次填入内层轨道' },
        { label: '内层填充', time: 2.0, hint: '1s → 2s → 2p → 3s → 3p 逐层填满' },
        { label: '构造过渡', time: 4.0, hint: `先按一般构造原理暂排为 ${normalStr}` },
        { label: '洪特特例', time: 6.0, hint: `1 个 4s 电子转入 3d 形成 ${specialStr} 半/全充满稳态` },
      ]
    }

    return [
      { label: '初始核', time: 0, hint: '核外电子按构造原理由低能级向高能级依次填充' },
      { label: '内层填充', time: 2.0, hint: '遵循泡利原理：每个原子轨道最多 2 个自旋相反电子' },
      { label: '价层排布', time: 4.2, hint: '遵循洪特规则：简并轨道先单占且自旋平行' },
      { label: '基态完成', time: 6.0, hint: `${element.symbol} 基态完成：${element.shortConfig}` },
    ]
  }

  return []
}

export function computeProgressiveAufbauCounts(
  z: number,
  playbackTime: number,
  idxOf: (label: string) => number,
  orbitalCount: number,
): {
  counts: number[]
  filledElectronCount: number
  latestSubshellLabel: string | null
  hundAdjustActive: boolean
} {
  const counts = Array(orbitalCount).fill(0)

  // Cr/Cu 在 t >= 5.2 时进入洪特规则特例稳态
  if ((z === 24 || z === 29) && playbackTime >= 5.2) {
    ;['1s', '2s', '2px', '2py', '2pz', '3s', '3px', '3py', '3pz'].forEach((l) => {
      counts[idxOf(l)] = 2
    })
    counts[idxOf('4s')] = 1
    ;['3d1', '3d2', '3d3', '3d4', '3d5'].forEach((l) => {
      counts[idxOf(l)] = z === 29 ? 2 : 1
    })
    return {
      counts,
      filledElectronCount: z,
      latestSubshellLabel: '3d',
      hundAdjustActive: true,
    }
  }

  const ratio = Math.max(0, Math.min(1, playbackTime / 3.8))
  const targetElectrons = Math.round(ratio * z)
  let rem = targetElectrons
  let latestSubshellLabel: string | null = null

  const fillSimple = (label: string, subshell: string, cap = 2) => {
    if (rem <= 0) return
    const add = Math.min(cap, rem)
    counts[idxOf(label)] = add
    rem -= add
    latestSubshellLabel = subshell
  }

  const fillHund = (labels: string[], subshell: string) => {
    if (rem <= 0) return
    for (const l of labels) {
      if (rem <= 0) break
      counts[idxOf(l)] += 1
      rem -= 1
      latestSubshellLabel = subshell
    }
    for (const l of labels) {
      if (rem <= 0) break
      counts[idxOf(l)] += 1
      rem -= 1
      latestSubshellLabel = subshell
    }
  }

  fillSimple('1s', '1s')
  fillSimple('2s', '2s')
  fillHund(['2px', '2py', '2pz'], '2p')
  fillSimple('3s', '3s')
  fillHund(['3px', '3py', '3pz'], '3p')
  fillSimple('4s', '4s')
  fillHund(['3d1', '3d2', '3d3', '3d4', '3d5'], '3d')
  fillHund(['4px', '4py', '4pz'], '4p')

  return {
    counts,
    filledElectronCount: targetElectrons,
    latestSubshellLabel,
    hundAdjustActive: false,
  }
}

export function getElectronAngle(eIdx: number, eCount: number): number {
  if (eCount <= 1) return -Math.PI / 4
  return ((eIdx + 0.5) / eCount) * 2 * Math.PI - Math.PI / 2
}
