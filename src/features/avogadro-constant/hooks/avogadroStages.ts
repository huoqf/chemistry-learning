import type { AnimationStage } from '@/components/UI'
import type { AvogadroParams, AvogadroResult } from '../types'

/**
 * 母题九三段式教学时间轴总时长（秒）：
 * - 阶段 1 (0–3s)：初始设境 / 条件审视
 * - 阶段 2 (3–6s)：微观过程演变 / 逐键计数 / 限度触发
 * - 阶段 3 (6–9s)：定量破译与规律锁止
 */
export const AVOGADRO_MAX_TIME = 9

/**
 * 将动画时间映射到 [start, end] 区间内的归一化进度 [0, 1]。
 *
 * @param animTime 当前时间轴秒数
 * @param start 阶段起始秒数
 * @param end 阶段结束秒数
 */
export function stageProgress(animTime: number, start: number, end: number): number {
  if (end <= start) return animTime >= end ? 1 : 0
  return Math.min(1, Math.max(0, (animTime - start) / (end - start)))
}

/**
 * 三次缓出函数，用于粒子扩散、膜层包覆等减速落位动画。
 */
export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t))
  return 1 - Math.pow(1 - clamped, 3)
}

/**
 * 二次缓入缓出函数，用于体积压缩、分子缔合与电子沿弧线平滑转移。
 */
export function easeInOutQuad(t: number): number {
  const clamped = Math.min(1, Math.max(0, t))
  return clamped < 0.5 ? 2 * clamped * clamped : 1 - Math.pow(-2 * clamped + 2, 2) / 2
}

export interface AvogadroPlaybackMeta {
  hasProcessTimeline: boolean
  stages: AnimationStage[]
  progressText: string
  equilibriumReached: boolean
  currentStageIndex: number
  currentStageLabel: string
}

const EQUILIBRIUM_ELECTROLYTES = new Set(['CH3COOH', 'Na2CO3', 'NH4Cl', 'pureH2O'])
const EQUILIBRIUM_REDOX = new Set(['NO2-N2O4-reversible', 'SO2-O2-reversible', 'Cl2-H2O'])

function buildStagesForParams(params: AvogadroParams, chemistry: AvogadroResult): AnimationStage[] {
  const { trapCategory } = params

  if (trapCategory === 'state-volume') {
    if (params.stateItem === 'O2-O3-mix' || params.stateItem === 'CO-N2-mix') {
      return [
        { label: '混合投料', time: 0, hint: '混合比例任意变动，体积/摩尔比例未知' },
        { label: '拆解守恒单元', time: 3, hint: '提取相同最简式或等摩尔质量基准单元' },
        { label: '质量守恒定论', time: 6, hint: '定质量时微粒/原子/电子数恒定不变' },
      ]
    }
    if (!chemistry.isStateGas) {
      return [
        { label: '审标况条件', time: 0, hint: '核对温度压强与熔沸点，区分气态与凝聚态' },
        { label: '凝聚态压缩', time: 3, hint: '1 mol 液/固态实际体积仅约几十毫升' },
        { label: '体积落差破译', time: 6, hint: '非气态严禁套用 Vₘ，粒子数远超气体基准' },
      ]
    }
    if (params.stateItem === 'HF') {
      if (params.amountUnit === 'L') {
        return [
          { label: '常温气态', time: 0, hint: '25℃ 高于 HF 沸点 (19.5℃)，呈气态' },
          { label: '氢键缔合', time: 3, hint: 'HF 分子间形成氢键缔合为 (HF)ₙ' },
          { label: 'HF 单元偏多', time: 6, hint: '24.5 L 气态微粒约 1 倍，但因 (HF)ₙ 缔合含 HF 单元大于 V/Vₘ' },
        ]
      }
      return [
        { label: '定量投料', time: 0, hint: '25℃ 高于 HF 沸点 (19.5℃)，给定 HF 质量或摩尔数' },
        { label: '氢键缔合', time: 3, hint: 'HF 分子间形成氢键缔合为 (HF)ₙ' },
        { label: '独立分子偏少', time: 6, hint: '定量 HF 因 (HF)ₙ 氢键缔合，独立分子数小于投料摩尔数' },
      ]
    }
    if (params.stateItem === 'He') {
      return [
        { label: '气体充盈', time: 0, hint: '稀有气体 He 均匀分布充满容器' },
        { label: '单原子甄别', time: 3, hint: 'He 为单原子分子，分子内不含共价键' },
        { label: '原子数破译', time: 6, hint: '1 mol He 仅含 1 mol 原子，切勿乘 2' },
      ]
    }
    return [
      { label: '气体充盈', time: 0, hint: '气态分子均匀分布充满整个容器' },
      { label: '热运动分布', time: 3, hint: '分子间距远大于分子直径，体积由温压决定' },
      { label: 'Vₘ 定量换算', time: 6, hint: 'n = V / Vₘ 精确锁定气体分子与原子数' },
    ]
  }

  if (trapCategory === 'structure-bonds') {
    if (params.structureItem === 'D2O' || params.structureItem === 'T2O' || params.structureItem === 'OH-radical') {
      return [
        { label: '微粒组成', time: 0, hint: '展示原子核素构成或电性差异' },
        { label: '逐粒清点', time: 3, hint: '逐一核对中子数或价电子得失' },
        { label: '中子电子定论', time: 6, hint: '对比常见误算基准，锁定精确微粒数' },
      ]
    }
    if (params.structureItem === 'Na2O2') {
      return [
        { label: '晶格拆分', time: 0, hint: '识别离子晶体中的阳离子与过氧根' },
        { label: '标定阳阴离子', time: 3, hint: '2 个 Na⁺ 与 1 个整体 [O-O]²⁻ 计数' },
        { label: '2:1 比例破译', time: 6, hint: '阴阳离子总数为 3 mol，含 1 mol O-O 键' },
      ]
    }
    return [
      { label: '构型呈现', time: 0, hint: '展示分子空间构型或晶体局部配位单元' },
      { label: '逐键计数均摊', time: 3, hint: '依次标号成键或按 1/2 共享切割均摊' },
      { label: '键数陷阱破译', time: 6, hint: '汇总单双键/σ-π/配位键精确总数' },
    ]
  }

  if (trapCategory === 'electrolyte-hydrolysis') {
    switch (params.electrolyteItem) {
      case 'CH3COOH':
        return [
          { label: '溶于水', time: 0, hint: 'CH₃COOH 分子分散于水溶液中' },
          { label: '微弱电离', time: 3, hint: '仅极少数分子电离为 CH₃COO⁻ 与 H⁺' },
          { label: '电离平衡', time: 6, hint: '达电离平衡，H⁺ 远少于 c·V' },
        ]
      case 'FeCl3':
        return [
          { label: '滴入沸水', time: 0, hint: 'Fe³⁺ 水解生成大量 Fe(OH)₃ 分子单元' },
          { label: '水解聚集成胶粒', time: 3, hint: '众多 Fe(OH)₃ 聚集成单个胶体粒子' },
          { label: '胶体成型', time: 6, hint: '出现丁达尔效应，胶粒数远小于投料 Fe³⁺' },
        ]
      case 'Na2CO3':
        return [
          { label: '完全电离', time: 0, hint: 'Na₂CO₃ 完全电离出 2 Na⁺ 和 1 CO₃²⁻' },
          { label: 'CO₃²⁻ 步步水解', time: 3, hint: '1 个 CO₃²⁻ 结合水生成 HCO₃⁻ 与 OH⁻' },
          { label: '阴离子增多平衡', time: 6, hint: '阴离子数由 1 变 2，总阴离子数 > c·V' },
        ]
      case 'NH4Cl':
        return [
          { label: '完全电离', time: 0, hint: 'NH₄Cl 完全电离出 1 NH₄⁺ 和 1 Cl⁻' },
          { label: 'NH₄⁺ 微弱水解', time: 3, hint: '部分 NH₄⁺ 结合水生成 NH₃·H₂O 与 H⁺' },
          { label: '水解平衡守恒', time: 6, hint: 'NH₄⁺ 数目 < c·V，物料守恒恒成立' },
        ]
      case 'NaHSO4-molten':
        return [
          { label: '加热熔融', time: 0, hint: '无水熔融态仅受热破坏离子键' },
          { label: '仅断离子键', time: 3, hint: '拆出 Na⁺ 与完整 HSO₄⁻，O-H 共价键不断' },
          { label: '守恒定论', time: 6, hint: '1 mol 熔融 NaHSO₄ 仅含 2 mol 离子' },
        ]
      case 'pureH2O':
        return [
          { label: '纯水体系', time: 0, hint: '25℃ 纯水中绝大部分为未电离 H₂O 分子' },
          { label: '极微弱自偶电离', time: 3, hint: '每 5.56×10⁸ 个水分子仅电离 1 对 H⁺/OH⁻' },
          { label: '水电离平衡', time: 6, hint: 'c(H⁺)=c(OH⁻)=10⁻⁷ mol/L 达到平衡' },
        ]
      case 'missing-volume':
        return [
          { label: '仅知浓度/pH', time: 0, hint: '题干仅给出浓度 c 或 pH，缺溶液体积 V' },
          { label: '改变未知体积 V', time: 3, hint: '相同浓度下，不同 V 对应不同粒子总数' },
          { label: '无法定值', time: 6, hint: '缺少体积 V 时微粒数发散，无法确定数值' },
        ]
      case 'solvent-oxygen':
        return [
          { label: '清点溶质 O', time: 0, hint: '先计算溶质乙醇分子中含有的氧原子数' },
          { label: '计入溶剂水 O', time: 3, hint: '切勿漏掉占质量 54% 的溶剂水分子含氧' },
          { label: '总氧原子破译', time: 6, hint: '总氧原子数 = 溶质含氧 + 溶剂水含氧' },
        ]
    }
  }

  // redox-electron
  switch (params.redoxItem) {
    case 'MnO2-concHCl':
      return [
        { label: '浓酸共热', time: 0, hint: '浓盐酸与 MnO₂ 共热开始发生氧化还原反应' },
        { label: '变稀产 Cl₂', time: 3, hint: '消耗 HCl 使浓度下降，持续产生 Cl₂ 气体' },
        { label: '变稀反应停止', time: 6, hint: 'HCl 降至稀酸阈值后反应永久停止' },
      ]
    case 'Fe-passivation':
      return [
        { label: '浸入冷浓酸', time: 0, hint: '常温下铁片接触冷浓硝酸或冷浓硫酸' },
        { label: '生成致密氧化膜', time: 3, hint: '发生化学变化在表面迅速形成致密氧化膜' },
        { label: '钝化阻断反应', time: 6, hint: '氧化膜封锁金属表面，反应停止无法按足量计' },
      ]
    case 'NO2-N2O4-reversible':
    case 'SO2-O2-reversible':
    case 'Cl2-H2O':
      return [
        { label: '初始投料', time: 0, hint: '反应物投入密闭体系准备发生可逆转化' },
        { label: '正逆同时进行', time: 3, hint: '正反应生成产物，同时逆反应消耗产物' },
        { label: '达平衡共存', time: 6, hint: '达到化学平衡，反应物与产物共存无法完全转化' },
      ]
    case 'CH4-Cl2-sub':
      return [
        { label: '光照引发', time: 0, hint: 'CH₄ 与 Cl₂ 在光照条件下启动自由基取代' },
        { label: '四步连续取代', time: 3, hint: 'CH₃Cl、CH₂Cl₂、CHCl₃、CCl₄ 四种产物同时生成' },
        { label: '产率分散破译', time: 6, hint: '单一氯代甲烷 < 1 mol，但副产物 HCl = 1 mol' },
      ]
    case 'electrolysis-Cu':
      return [
        { label: '通电精炼', time: 0, hint: '粗铜作阳极、纯铜作阴极，CuSO₄ 作电解液' },
        { label: '杂质先放电', time: 3, hint: '阳极 Zn/Fe 先失电子且 Ag/Au 沉降为阳极泥' },
        { label: '两极定论对比', time: 6, hint: '阴极增重 64 g 恒转移 2e⁻，粗铜阳极减重不定' },
      ]
    default:
      return [
        { label: '标定初终价态', time: 0, hint: '先标出变价元素反应前后的准确化合价' },
        { label: '双线桥电子转移', time: 3, hint: '沿双线桥追踪电子得失守恒与单边净转移' },
        { label: '转移电子定论', time: 6, hint: '锁定 1 mol 反应物对应转移电子的精确摩尔数' },
      ]
  }
}

/**
 * 计算母题九中屏播控所需的阶段列表、平衡态标记与语义化进度文本。
 * 当 `trapCategory === '5-step-matrix'` 时返回 `hasProcessTimeline: false` 以隐藏时间轴播控。
 */
export function getAvogadroPlaybackMeta(
  params: AvogadroParams,
  chemistry: AvogadroResult,
  animTime: number,
): AvogadroPlaybackMeta {
  if (params.trapCategory === '5-step-matrix') {
    return {
      hasProcessTimeline: false,
      stages: [],
      progressText: '',
      equilibriumReached: false,
      currentStageIndex: 0,
      currentStageLabel: '五步决策矩阵',
    }
  }

  const stages = buildStagesForParams(params, chemistry)
  const clampedTime = Math.min(AVOGADRO_MAX_TIME, Math.max(0, animTime))
  const currentStageIndex = clampedTime >= 6 ? 2 : clampedTime >= 3 ? 1 : 0
  const currentStageLabel = stages[currentStageIndex]?.label ?? ''
  const progressText = `阶段 ${currentStageIndex + 1}/3 · ${currentStageLabel}`

  const isEquilibriumSystem =
    (params.trapCategory === 'electrolyte-hydrolysis' &&
      EQUILIBRIUM_ELECTROLYTES.has(params.electrolyteItem)) ||
    (params.trapCategory === 'redox-electron' && EQUILIBRIUM_REDOX.has(params.redoxItem))

  const equilibriumReached = isEquilibriumSystem && clampedTime >= AVOGADRO_MAX_TIME - 0.05

  return {
    hasProcessTimeline: true,
    stages,
    progressText,
    equilibriumReached,
    currentStageIndex,
    currentStageLabel,
  }
}
