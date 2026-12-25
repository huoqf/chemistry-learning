import type { BenzeneDirectingRuleItem, ProtectionCheatItem } from '../types'

/**
 * 高考有机合成核心官能团保护策略速查表
 *
 * 层级口径（与 `syllabusTiers` 一致）：
 * - `textbook`  教材主线：人教版选择性必修3 正文要求，必学必考
 * - `info-item` 信息题素材：教材未作正文要求，高考以“给出信息”方式考查
 */
export const GAOKAO_PROTECTION_CHEAT_SHEET: ProtectionCheatItem[] = [
  {
    targetGroup: '碳碳双键 (C=C)',
    reagents: 'HCl（一定条件加成）',
    protectedForm: '一氯代烷 (-CHCl-CH₂-)',
    tolerance: '消除双键不饱和性，耐酸性 KMnO₄ 等强氧化剂',
    deprotection: 'NaOH 乙醇溶液加热消去（含羧基时再稀酸酸化）',
    examTip: '【教材主线】首选双键保护手段，注意消去后若分子含羧基必须补写“稀盐酸酸化”。',
    syllabusTier: 'textbook',
  },
  {
    targetGroup: '酚羟基 (-OH)',
    reagents: '乙酸酐 (CH₃CO)₂O / 浓硫酸加热',
    protectedForm: '乙酸酯 (-OOCCH₃)',
    tolerance: '耐酸性 KMnO₄ 氧化侧链甲基、避免分子间缩合或被强氧化破坏',
    deprotection: 'NaOH 水溶液加热水解，再稀盐酸酸化',
    examTip: '1 mol 酚酯基碱性水解消耗 2 mol NaOH，产物酚钠必须经酸化才能复原为酚羟基。',
    syllabusTier: 'textbook',
  },
  {
    targetGroup: '氨基 (-NH₂)',
    reagents: '乙酸酐 (CH₃CO)₂O',
    protectedForm: '乙酰胺基 (-NHCOCH₃)',
    tolerance: '减弱氨基的还原性与活化能力，防浓硝酸氧化并利于对位取代',
    deprotection: '稀酸或 NaOH 溶液加热水解',
    examTip: '与专题三口径统一：苯胺乙酰化保护再硝化属高考高频【信息题素材】，题目常给出条件。',
    syllabusTier: 'info-item',
  },
  {
    targetGroup: '醛基 / 酮羰基 (-CHO / >C=O)',
    reagents: '乙二醇 HOCH₂CH₂OH / 酸催化分水',
    protectedForm: '五元环状缩醛 / 缩酮',
    tolerance: '耐强碱及强还原剂（如 LiAlH₄）',
    deprotection: '稀酸溶液加热水解（绝不能用碱）',
    examTip: '缩醛在碱中稳定、只在酸中水解；LiAlH₄ 选择性还原酯基时必先保护醛基。',
    syllabusTier: 'info-item',
  },
  {
    targetGroup: '碳碳双键 (C=C)',
    reagents: 'Br₂ / CCl₄ 溶液（避光加成）',
    protectedForm: '邻二溴代烷 (-CHBr-CHBr-)',
    tolerance: '耐强氧化剂；注意避开含游离酚羟基的底物（防止苯环溴代取代）',
    deprotection: '锌粉 / 乙醇加热脱溴',
    examTip: '若路线采用加溴保护双键，收尾绝不可漏写锌粉/乙醇脱溴复原步骤。',
    syllabusTier: 'info-item',
  },
]

/**
 * 苯环多取代引入顺序与定位规则速查表（高频综合题眼）
 */
export const BENZENE_DIRECTING_RULES: BenzeneDirectingRuleItem[] = [
  {
    route: '甲苯 → 对硝基苯甲酸',
    order: '先硝化 → 后酸性 KMnO₄ 氧化',
    reason: '-CH₃ 为邻、对位定位基，先硝化可得对硝基甲苯，再氧化甲基得对硝基苯甲酸。',
    syllabusTier: 'info-item',
  },
  {
    route: '甲苯 → 间硝基苯甲酸',
    order: '先酸性 KMnO₄ 氧化 → 后硝化',
    reason: '-COOH 为间位定位基，先氧化甲基为苯甲酸，再硝化得间硝基苯甲酸。',
    syllabusTier: 'info-item',
  },
]
