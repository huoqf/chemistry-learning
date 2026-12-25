/**
 * src/features/industrial-flow/hooks/industrialFlowNodes.ts
 * 实验二：10 大无机工业流程体系的方框图节点、槽间流向标签、播控阶段与可循环物质清单
 */

import type { AnimationStage } from '@/components/UI'
import { colors } from '@/theme'
import type { IndustrialFlowChemistry, IndustrialFlowSystemId } from '../types'

const STATUS_WARN = colors.warning[600]
const STATUS_OK = colors.success[600]
const STATUS_DANGER = colors.danger[600]
const STATUS_INFO = colors.primary[600]
const STATUS_PRODUCT = colors.secondary[700]

export interface StepNodeConfig {
  step: number
  title: string
  subTitle: string
  reagentIn?: string
  wasteOut?: string
  filtrateOut?: string
  statusTag?: string
  statusColor?: string
}

export interface FlowTopologyConfig {
  nodes: StepNodeConfig[]
  linkLabels: [string, string, string]
}

const RECYCLABLE_MAP: Record<IndustrialFlowSystemId, string[]> = {
  'fe-al-mn': ['结晶母液', '洗液乙醇'],
  'fe-cu-zn': ['结晶母液', '置换铜渣'],
  'ti-fe': ['稀硫酸', '绿矾副产物'],
  'ni-co-li': ['有机相 P507【信息题素材】', '结晶母液'],
  'mg-ca': ['中和母液'],
  'al-fe-si': ['CO₂ (煅烧回收)', 'NaHCO₃ 母液'],
  'li-fe-p': ['高温沉锂母液', 'FePO₄ 前驱体'],
  'cu-fe': ['结晶母液'],
  'cr-fe': ['CO₂ 尾气', 'Fe₂O₃ 滤渣'],
  'cu-ni-ext': ['有机相 HR【信息题素材】', 'HCl 吸收液'],
}

export function getRecyclableMaterials(systemId: IndustrialFlowSystemId): string[] {
  return RECYCLABLE_MAP[systemId] ?? ['结晶母液']
}

export function getFlowStages(systemId: IndustrialFlowSystemId): AnimationStage[] {
  switch (systemId) {
    case 'fe-al-mn':
      return [
        { time: 0, label: '工序① 浸出', hint: '破矿还原酸浸，温度与粒度决定浸出率' },
        { time: 4, label: '工序② 氧化预处理', hint: '将难沉淀的 Fe²⁺ 氧化为低 pH 即可沉淀的 Fe³⁺' },
        { time: 8, label: '工序③ 调pH除杂', hint: '按 Ksp 与不增杂原则控制安全 pH 窗口分离杂质' },
        { time: 12, label: '工序④ 结晶提取', hint: '80℃+ 蒸发浓缩结晶 MnSO₄·H₂O，趁热过滤防回溶转晶' },
      ]
    case 'ti-fe':
      return [
        { time: 0, label: '工序① 钛铁矿酸浸', hint: '浓硫酸酸解钛铁矿得到 TiOSO₄ 与铁盐' },
        { time: 4, label: '工序② 铁屑还原', hint: '逆向还原 Fe³⁺ → Fe²⁺，防止 Fe(OH)₃ 混入降低白度' },
        { time: 8, label: '工序③ 加热水解', hint: '控制 pH 1.0~2.5 加热稀释水解制偏钛酸 H₂TiO₃' },
        { time: 12, label: '工序④ 绿矾与煅烧', hint: '冷冻结晶副产绿矾，H₂TiO₃ 煅烧得 TiO₂' },
      ]
    case 'al-fe-si':
      return [
        { time: 0, label: '工序① 强碱浸出', hint: '利用 Al₂O₃ 两性溶于 NaOH，Fe₂O₃ 不溶' },
        { time: 4, label: '工序② 赤泥脱硅', hint: '分离赤泥 Fe₂O₃ 与脱硅渣【信息题素材】' },
        { time: 8, label: '工序③ 通CO₂酸化', hint: '过量 CO₂ 降 pH 至 7.0~8.5 析出 Al(OH)₃ 不反溶' },
        { time: 12, label: '工序④ 煅烧与TG', hint: '高温脱水得 Al₂O₃，理论残留质量分数 65.4%' },
      ]
    case 'li-fe-p':
      return [
        { time: 0, label: '工序① 氧化浸出', hint: '选择性氧化浸出，Li⁺ 进入溶液、FePO₄ 析出' },
        { time: 4, label: '工序② 控沉分离', hint: 'pH 2.0~2.5 下分离电池级 FePO₄ 前驱体' },
        { time: 8, label: '工序③ 深度除杂', hint: '精密去除微量杂质离子，确保电池级纯度' },
        { time: 12, label: '工序④ 趁热沉锂', hint: '90℃ 高温析出 Li₂CO₃，趁热过滤并热水洗涤' },
      ]
    case 'cr-fe':
      return [
        { time: 0, label: '工序① 碱熔焙烧', hint: 'Na₂CO₃+O₂ 高温氧化铬铁矿得 Na₂CrO₄' },
        { time: 4, label: '工序② 水浸除杂', hint: '滤去 Fe₂O₃，微调 pH 7~8 除 Al/Si' },
        { time: 8, label: '工序③ 硫酸酸化', hint: '2CrO₄²⁻+2H⁺⇌Cr₂O₇²⁻+H₂O，严禁用盐酸' },
        { time: 12, label: '工序④ 复分解结晶', hint: '加 KCl 后蒸发趁热除 NaCl、冷却析出 K₂Cr₂O₇' },
      ]
    case 'cu-ni-ext':
      return [
        { time: 0, label: '工序① 焙烧酸浸', hint: '氧化焙烧脱硫后稀酸浸出 Cu²⁺/Ni²⁺/Fe' },
        { time: 4, label: '工序② 氧化除铁', hint: 'H₂O₂ 将 Fe²⁺ 氧化为 Fe³⁺ 以便低 pH 沉淀' },
        { time: 8, label: '工序③ 转化/萃取', hint: 'MnS 沉淀转化或 HR 萃取【信息题素材】分离铜镍' },
        { time: 12, label: '工序④ 控水解脱水', hint: 'HCl 气流中加热 NiCl₂·6H₂O 抑制水解' },
      ]
    case 'ni-co-li':
      return [
        { time: 0, label: '工序① 破晶酸溶', hint: '稀硫酸溶解正极料，滤去炭黑与 PVDF【信息题素材】' },
        { time: 4, label: '工序② H₂O₂还原', hint: 'H₂O₂ 作还原剂将难溶 Co(III) 还原为 Co²⁺' },
        { time: 8, label: '工序③ 分步除杂', hint: 'Na₂CO₃ 除 Fe/Al，NaF 除 Ca/Mg' },
        { time: 12, label: '工序④ 萃取结晶', hint: 'P507 萃取【信息题素材】分离并结晶高纯盐' },
      ]
    case 'mg-ca':
      return [
        { time: 0, label: '工序① 盐酸酸溶', hint: '用稀盐酸溶解白云石（避免硫酸生成 CaSO₄）' },
        { time: 4, label: '工序② 氧化调价', hint: 'H₂O₂ 将 Fe²⁺ 氧化为 Fe³⁺' },
        { time: 8, label: '工序③ 除铁铝钙', hint: 'MgO 调 pH 除 Fe/Al，草酸铵沉淀分离 Ca²⁺' },
        { time: 12, label: '工序④ 沉镁煅烧', hint: 'Mg(OH)₂ 煅烧得 MgO，TG 理论残留 69.1%' },
      ]
    case 'cu-fe':
      return [
        { time: 0, label: '工序① 孔雀石酸浸', hint: '稀硫酸溶解碱式碳酸铜，过滤除 SiO₂' },
        { time: 4, label: '工序② 双氧水氧化', hint: 'H₂O₂ 将 Fe²⁺ 氧化为 Fe³⁺' },
        { time: 8, label: '工序③ CuO调pH', hint: '选用 CuO 不增杂沉淀除去 Fe(OH)₃' },
        { time: 12, label: '工序④ 冷却结晶', hint: '蒸发浓缩、冷却结晶得 CuSO₄·5H₂O 胆矾' },
      ]
    default:
      return [
        { time: 0, label: '工序① 矿渣酸浸', hint: '稀硫酸酸浸，温度与粒度决定浸出率' },
        { time: 4, label: '工序② 氧化预处理', hint: 'H₂O₂ 将 Fe²⁺ 氧化为 Fe³⁺' },
        { time: 8, label: '工序③ 中和除铁铝', hint: 'ZnO 调 pH 除 Fe³⁺/Al³⁺，残留 Cu²⁺ 待置换' },
        { time: 12, label: '工序④ 锌粉置换', hint: '过量 Zn 粉置换除 Cu²⁺，结晶得 ZnSO₄·7H₂O' },
      ]
  }
}

export function getFlowTopology(
  systemId: IndustrialFlowSystemId,
  chemistry: IndustrialFlowChemistry,
  pH: number
): FlowTopologyConfig {
  const { isPhInSafeRange, isOxidized, leachRate } = chemistry

  if (systemId === 'fe-al-mn') {
    return {
      linkLabels: ['浸出滤液', '氧化液', '净化液'],
      nodes: [
        {
          step: 1,
          title: '还原酸浸槽',
          subTitle: '破矿浸出',
          reagentIn: '稀H₂SO₄ + FeSO₄',
          wasteOut: '滤渣I: SiO₂等',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '氧化反应槽',
          subTitle: 'Fe²⁺➔Fe³⁺',
          reagentIn: 'H₂O₂ 溶液',
          statusTag: isOxidized ? '已氧化 Fe³⁺' : '未氧化 (含Fe²⁺)',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '调 pH 沉淀槽',
          subTitle: '除 Fe³⁺ / Al³⁺',
          reagentIn: 'MnO / MnCO₃',
          wasteOut: '渣II: Fe/Al(OH)₃',
          statusTag: isPhInSafeRange ? `pH=${pH.toFixed(1)} 最佳` : `pH=${pH.toFixed(1)} 偏离`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '蒸发浓缩结晶',
          subTitle: '产物提取',
          reagentIn: '无水乙醇洗涤',
          wasteOut: '母液循环',
          statusTag: '趁热过滤防回溶转晶',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'fe-cu-zn') {
    return {
      linkLabels: ['浸出滤液', '氧化液', '除铁铝液'],
      nodes: [
        {
          step: 1,
          title: '矿渣酸浸槽',
          subTitle: '酸溶固液接触',
          reagentIn: '稀 H₂SO₄',
          wasteOut: '浸出渣 (脉石)',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '氧化反应池',
          subTitle: 'Fe²⁺➔Fe³⁺',
          reagentIn: 'H₂O₂ 溶液',
          statusTag: isOxidized ? 'Fe³⁺ 充分氧化' : '氧化不足 (含Fe²⁺)',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '中和除铁铝',
          subTitle: '调 pH 沉淀',
          reagentIn: 'ZnO 矿粉',
          wasteOut: '渣: Fe/Al(OH)₃',
          statusTag: isPhInSafeRange ? `pH=${pH.toFixed(1)} 安全` : `pH=${pH.toFixed(1)} 需调控`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '锌粉置换除铜',
          subTitle: '深度除杂与结晶',
          reagentIn: '过量 Zn 粉',
          wasteOut: '铜置换渣 (Cu)',
          statusTag: '置换除残留 Cu²⁺',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'ti-fe') {
    return {
      linkLabels: ['酸解液', '全Fe²⁺液', '富钛滤饼'],
      nodes: [
        {
          step: 1,
          title: '钛铁矿酸浸',
          subTitle: '浓 H₂SO₄ 浸取',
          reagentIn: '浓硫酸 + 破矿',
          wasteOut: '滤渣: 不溶脉石',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '加铁屑还原',
          subTitle: 'Fe³⁺➔Fe²⁺防水解',
          reagentIn: '铁屑 (Fe)',
          statusTag: '防止 Fe³⁺ 水解发黄',
          statusColor: STATUS_INFO,
        },
        {
          step: 3,
          title: '加热稀释水解',
          subTitle: '析出偏钛酸',
          reagentIn: '热水稀释·微调',
          wasteOut: '含 Fe²⁺ 稀酸母液',
          statusTag: isPhInSafeRange ? 'pH 1.0~2.5 最佳' : `pH=${pH.toFixed(1)} 偏离`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '绿矾与煅烧',
          subTitle: '副产结晶+煅烧',
          reagentIn: '冷冻结晶+煅烧',
          wasteOut: '副产绿矾晶体',
          statusTag: '煅烧得高纯 TiO₂',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'ni-co-li') {
    return {
      linkLabels: ['酸溶浸液', '还原浸液', '净化主液'],
      nodes: [
        {
          step: 1,
          title: '正极酸溶破晶',
          subTitle: '稀硫酸浸取',
          reagentIn: '稀 H₂SO₄',
          wasteOut: '炭黑/PVDF【信息】',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: 'H₂O₂ 还原调价',
          subTitle: 'Co(III)➔Co²⁺',
          reagentIn: 'H₂O₂ 还原剂',
          wasteOut: '少量 O₂↑ 逸出',
          statusTag: isOxidized ? 'H₂O₂ 还原充分' : '还原浸出不足',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '除铁铝钙镁',
          subTitle: '中和与氟化除杂',
          reagentIn: 'Na₂CO₃ / NaF',
          wasteOut: 'Fe/Al渣 + CaF₂',
          statusTag: isPhInSafeRange ? '杂质沉降彻底' : '注意 pH 控制',
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '萃取分离结晶',
          subTitle: '高纯盐提取',
          reagentIn: 'P507【信息题素材】',
          wasteOut: '有机相循环',
          statusTag: '分步回收 Co/Ni',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'mg-ca') {
    return {
      linkLabels: ['盐酸浸液', '氧化液', '纯净Mg²⁺液'],
      nodes: [
        {
          step: 1,
          title: '白云石酸溶',
          subTitle: '稀盐酸浸出',
          reagentIn: '稀盐酸 (HCl)',
          wasteOut: '滤渣: SiO₂ 泥沙',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '杂质价态调控',
          subTitle: '氧化预处理',
          reagentIn: 'H₂O₂ 氧化剂',
          statusTag: isOxidized ? 'Fe²⁺ 氧化充分' : '未充分氧化',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '除铁铝与除钙',
          subTitle: '中和与草酸沉钙',
          reagentIn: 'MgO + 草酸铵',
          wasteOut: 'Fe/Al渣+CaC₂O₄',
          statusTag: isPhInSafeRange ? 'MgO 不增杂除杂' : '注意 pH 控制',
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '沉镁高温煅烧',
          subTitle: 'TG 热重脱水',
          reagentIn: 'NaOH + 煅烧',
          wasteOut: '母液回流',
          statusTag: '残留率 69.1%',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'al-fe-si') {
    return {
      linkLabels: ['强碱浸液', '净化铝液', 'Al(OH)₃滤饼'],
      nodes: [
        {
          step: 1,
          title: '铝土矿强碱浸',
          subTitle: '两性溶解破矿',
          reagentIn: '过量 NaOH 溶液',
          wasteOut: '赤泥初步形成',
          statusTag: `碱浸率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '赤泥脱硅分离',
          subTitle: '【信息题素材】',
          reagentIn: '加热脱硅澄清',
          wasteOut: 'Fe₂O₃/脱硅渣',
          statusTag: '铁不溶留赤泥',
          statusColor: STATUS_OK,
        },
        {
          step: 3,
          title: '通 CO₂ 酸化槽',
          subTitle: '酸化水解析出',
          reagentIn: '过量 CO₂ 气流',
          wasteOut: '副产 NaHCO₃ 母液',
          statusTag: isPhInSafeRange ? 'pH 7.0~8.5 最佳' : `pH=${pH.toFixed(1)} 偏离`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '高温煅烧脱水',
          subTitle: 'TG 热重分析',
          reagentIn: '高温煅烧',
          wasteOut: '水蒸气外排',
          statusTag: '残留率 65.4%',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'li-fe-p') {
    return {
      linkLabels: ['浸出悬浊', '富锂滤液', '高纯锂液'],
      nodes: [
        {
          step: 1,
          title: '选择性氧化浸出',
          subTitle: '氧化提锂留铁',
          reagentIn: 'H₂SO₄ + H₂O₂',
          wasteOut: '炭黑不溶渣 I',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: 'FePO₄ 控沉分离',
          subTitle: 'pH 2.0~2.5 控沉',
          reagentIn: '微调 pH 2.0~2.5',
          wasteOut: '高纯 FePO₄ 滤饼',
          statusTag: 'FePO₄ 回收利用',
          statusColor: STATUS_OK,
        },
        {
          step: 3,
          title: '沉淀深度除杂',
          subTitle: '除微量金属',
          reagentIn: '精密除杂剂',
          wasteOut: '微量杂质渣',
          statusTag: isPhInSafeRange ? '除杂窗口达标' : '注意控 pH',
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '加热趁热沉锂',
          subTitle: '90℃ 反常析晶',
          reagentIn: '饱和 Na₂CO₃+90℃',
          wasteOut: '高温母液循环',
          statusTag: '趁热滤+热水洗',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'cr-fe') {
    return {
      linkLabels: ['碱熔熟料', 'CrO₄²⁻液', 'Cr₂O₇²⁻液'],
      nodes: [
        {
          step: 1,
          title: '碱熔氧化焙烧',
          subTitle: 'Cr(III)➔Cr(VI)',
          reagentIn: 'Na₂CO₃ + O₂ 高温',
          wasteOut: 'CO₂ 尾气回收',
          statusTag: `转化率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '水浸除铁铝硅',
          subTitle: '调 pH 7~8',
          reagentIn: '热水浸取+微调',
          wasteOut: 'Fe₂O₃/Al(OH)₃',
          statusTag: '铁铝硅彻底分离',
          statusColor: STATUS_OK,
        },
        {
          step: 3,
          title: '稀硫酸酸化槽',
          subTitle: '黄 ➔ 橙红平衡',
          reagentIn: '稀 H₂SO₄',
          statusTag: isPhInSafeRange ? `pH=${pH.toFixed(1)} 橙红` : `pH=${pH.toFixed(1)} 偏高`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '复分解结晶',
          subTitle: '分离 NaCl',
          reagentIn: '加入 KCl',
          wasteOut: '趁热除 NaCl',
          statusTag: '冷却析 K₂Cr₂O₇',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else if (systemId === 'cu-ni-ext') {
    return {
      linkLabels: ['酸浸滤液', '氧化除铁', '纯净Ni²⁺液'],
      nodes: [
        {
          step: 1,
          title: '焙烧脱硫酸浸',
          subTitle: 'CuS 氧化酸溶',
          reagentIn: 'O₂ 高温 + 稀酸',
          wasteOut: 'SO₂ 吸收制酸',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '双氧水氧化',
          subTitle: 'Fe²⁺➔Fe³⁺',
          reagentIn: 'H₂O₂ 溶液',
          statusTag: isOxidized ? 'Fe³⁺ 充分氧化' : '未充分氧化',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '转化与萃取槽',
          subTitle: '分离 Cu²⁺/Ni²⁺',
          reagentIn: 'MnS / HR【信息】',
          wasteOut: 'CuS / 反萃液',
          statusTag: 'K≈4.0×10²² 彻底',
          statusColor: STATUS_OK,
        },
        {
          step: 4,
          title: '控水解脱水',
          subTitle: '抑制 Ni²⁺ 水解',
          reagentIn: '干燥 HCl 气流',
          wasteOut: 'HCl 吸收循环',
          statusTag: '得无水 NiCl₂',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  } else {
    // cu-fe
    return {
      linkLabels: ['浸出滤液', '氧化液', 'CuSO₄净液'],
      nodes: [
        {
          step: 1,
          title: '孔雀石酸浸槽',
          subTitle: '稀硫酸破矿浸取',
          reagentIn: '稀 H₂SO₄',
          wasteOut: '滤渣I: SiO₂ 脉石',
          statusTag: `浸出率 ${leachRate}%`,
          statusColor: STATUS_WARN,
        },
        {
          step: 2,
          title: '双氧水氧化池',
          subTitle: 'Fe²⁺➔Fe³⁺ 调价',
          reagentIn: 'H₂O₂ 溶液',
          statusTag: isOxidized ? 'Fe³⁺ 氧化充分' : '未充分氧化',
          statusColor: isOxidized ? STATUS_OK : STATUS_DANGER,
        },
        {
          step: 3,
          title: '加 CuO 调 pH 槽',
          subTitle: '不增杂水解沉铁',
          reagentIn: 'CuO / 碱式碳酸铜',
          wasteOut: '中和渣: Fe(OH)₃',
          statusTag: isPhInSafeRange ? `pH=${pH.toFixed(1)} 最佳` : `pH=${pH.toFixed(1)} 偏离`,
          statusColor: isPhInSafeRange ? STATUS_OK : STATUS_WARN,
        },
        {
          step: 4,
          title: '蒸发冷却结晶',
          subTitle: '制胆矾晶体',
          reagentIn: '浓缩 + 冷却',
          wasteOut: '结晶母液回流',
          statusTag: '冰水洗防溶解',
          statusColor: STATUS_PRODUCT,
        },
      ],
    }
  }
}
