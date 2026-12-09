import type { ReactionMechanismType } from './types'
import {
  CORE_MAINLINE_MECHANISM_DETAILS,
  CORE_MAINLINE_CONTRAST_MATRICES,
  CORE_MAINLINE_TEACHING_GUIDES,
  getCoreMainlineQuantities,
  getCoreMainlineFormulas,
  getCoreMainlineWarnings,
  getCoreMainlineGaokaoPoints,
  getCoreMainlineMnemonic,
  getCoreMainlineFormulaBadge,
} from './coreMainlineMechanisms'

export const EXTENDED_MECHANISM_DETAILS: Record<
  number,
  {
    id: ReactionMechanismType
    name: string
    subtitle: string
    cleavageFormula: string
    ruleTip: string
  }
> = {
  6: {
    id: 'dehydration',
    name: '醇的温度控向脱水',
    subtitle: '170℃ 消去成烯 vs 140℃ 成醚',
    cleavageFormula: 'CH₃CH₂OH → CH₂=CH₂↑ + H₂O (浓 H₂SO₄, 170℃)',
    ruleTip: '【教材主线】浓硫酸作催化剂与脱水剂：170℃ 断裂 C—O 与 β-C—H 发生分子内消去生成乙烯；140℃ 一分子断 C—O、另一分子断 O—H 发生分子间取代生成乙醚。',
  },
  7: {
    id: 'aromatic',
    name: '芳香烃条件控向反应',
    subtitle: '催化/硝化进苯环 vs 光照/氧化进侧链',
    cleavageFormula: 'C₆H₅CH₃ + Br₂ → Br-C₆H₄-CH₃ + HBr (FeBr₃)',
    ruleTip: '【教材主线】液溴/FeBr₃ 断苯环邻对位 C—H；苯与浓 HNO₃/浓 H₂SO₄ 50~60℃ 硝化断苯环 C—H；Cl₂/光照断甲基 α-C—H 得苯基氯甲烷（氯化苄）；酸性 KMnO₄ 氧化含 α-H 侧链得苯甲酸。',
  },
  8: {
    id: 'alkene-ox-hcn',
    name: '烯烃氧化断键与羰基增碳',
    subtitle: '【信息题素材】KMnO₄ 断双键规律 vs HCN 增碳',
    cleavageFormula: 'CH₃-CH=C(CH₃)₂ —(酸性 KMnO₄)→ CH₃COOH + (CH₃)₂C=O',
    ruleTip: '【信息题素材】酸性 KMnO₄ 彻底切断 C=C 双键的取代产物规律（=CH₂→CO₂，=CHR→—COOH，=CR₂→酮）常用于有机推断反推骨架（教材主线要求烯烃能使酸性 KMnO₄ 褪色）；醛酮与 HCN 加成断 C=O π 键实现碳链 +1。',
  },
  9: {
    id: 'nitrogen-polymer',
    name: '含氮转化与高聚物反推单体',
    subtitle: '【信息题素材】-CN/-NO₂ vs 【教材主线】加聚/缩聚',
    cleavageFormula: 'R-CN + HCl + 2H₂O —(Δ)→ R-COOH + NH₄Cl',
    ruleTip: '【信息题素材】—CN 水解得羧酸、加氢得伯胺；—NO₂ 经 Fe/HCl 还原得氨基；【教材主线】加聚物见双键断两头，缩聚物断酯键/肽键补 —OH 与 —H。',
  },
  ...CORE_MAINLINE_MECHANISM_DETAILS,
}

export const EXTENDED_CONTRAST_MATRICES = [
  {
    mechanism: 6,
    title: '【教材主线】温度分叉：分子内消去 (170℃) vs 分子间脱水成醚 (140℃)',
    reactionA: '170℃：CH₃CH₂OH → CH₂=CH₂↑ + H₂O（浓 H₂SO₄，断 C—O 与 β-C—H）',
    reactionB: '140℃：2CH₃CH₂OH → CH₃CH₂OCH₂CH₃ + H₂O（浓 H₂SO₄，分子间取代成醚）',
    memoryTip: '口诀：“一七零出乙烯，一四零出乙醚；水银球插液面下，碎瓷片防暴沸”。',
  },
  {
    mechanism: 7,
    title: '【教材主线】芳香烃四路径：环溴代 / 硝化 vs 光照侧链 / 侧链氧化',
    reactionA: '进苯环：液溴 + FeBr₃ 取代邻/对位 H；苯 + 浓 HNO₃（浓 H₂SO₄, 50~60℃）→ 硝基苯 + H₂O',
    reactionB: '进侧链：Cl₂ + 光照取代甲基 α-H 得苯基氯甲烷（氯化苄）；酸性 KMnO₄ 氧化 α-H 侧链得 —COOH',
    memoryTip: '口诀：“铁盐硝化入苯环，光照氯化攻侧链；高锰酸化看 α-氢，有氢皆变苯甲酸”。',
  },
  {
    mechanism: 8,
    title: '【信息题素材】碳骨架重构：烯烃 KMnO₄ 切断规律 vs 醛酮 HCN 增碳',
    reactionA: '【信息题素材】氧化断键：=CH₂→CO₂，=CHR→—COOH，=CR₂→>C=O（反推拼接去氧成双键）',
    reactionB: '【信息题素材】加成增碳：R-CHO + HCN → R-CH(OH)CN ➔ 水解得 R-CH(OH)COOH',
    memoryTip: '口诀：“单氢成酸双氢二，无氢成酮记住它；氢氰加成碳加一，水解即得羟基酸”。',
  },
  {
    mechanism: 9,
    title: '【教材主线】高分子逆推：加聚主链全碳 vs 缩聚链节含 O/N 杂原子',
    reactionA: '加聚反推：两碳单烯直接收拢成双键；四碳含双键单双互换断中间还原共轭二烯',
    reactionB: '缩聚反推：切断酯基 C—O 或肽键 C—N 单键，羰基补 —OH，氧/氮补 —H',
    memoryTip: '口诀：“主链全碳是加聚，见双键向两头收；主链含氧氮缩聚，断单键补水回单体”。',
  },
  ...CORE_MAINLINE_CONTRAST_MATRICES,
]

export const EXTENDED_TEACHING_GUIDES: Record<
  number,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  6: {
    condition: '浓硫酸作催化剂和脱水剂，温度计水银球插入反应液液面以下，加碎瓷片防暴沸',
    coreQuestion: '为什么同样是乙醇和浓硫酸共热，140℃ 与 170℃ 断裂的化学键和产物完全不同？',
    observationGuide: '切换 170℃ 与 140℃ 条件开关，对比“一分子内脱 β-H”与“两分子间断 C—O/O—H 成醚”。',
  },
  7: {
    condition: '区分液溴/FeBr₃（催化）、浓 HNO₃/浓 H₂SO₄（50~60℃ 水浴）、Cl₂/光照与酸性 KMnO₄',
    coreQuestion: '如何通过调控反应条件，让芳香烃分别在苯环上取代（溴代/硝化）、在甲基上取代或氧化断侧链？',
    observationGuide: '依次切换四种条件模式，观察断键位置从苯环 C—H 向侧链 α-C—H 的转移。',
  },
  8: {
    condition: '【信息题素材】酸性 KMnO₄ 加热氧化断键反推双键位置；或碱催化与 HCN 加成增碳',
    coreQuestion: '已知烯烃被 KMnO₄ 氧化后只生成丙酮和乙酸，如何反推出原烯烃的精确结构简式？',
    observationGuide: '观察阶段 1 中 C=C 双键 σ 键与 π 键同时断开，并将两种氧化产物反向去氧拼回双键。',
  },
  9: {
    condition: '【信息题素材】—CN 稀酸水解或加氢、—NO₂ 用 Fe/HCl 还原；【教材主线】高聚物先看主链原子构成',
    coreQuestion: '给出一条高分子链节结构简式，如何判断是加聚产物还是缩聚产物并写出单体？',
    observationGuide: '切换【含氮转化】与【高聚物反推单体】，观察酯基 C—O 断键补 —OH/—H 还原出二酸与二醇。',
  },
  ...CORE_MAINLINE_TEACHING_GUIDES,
}

export function getExtendedMechanismQuantities(
  mechanism: number,
  stage: number,
  conditionMode: number
) {
  if (mechanism >= 10) {
    return getCoreMainlineQuantities(mechanism, stage, conditionMode)
  }
  const stageLabels = ['基态反应物', '断键过渡态 ✂', '产物已生成 ✓']
  switch (mechanism) {
    case 6:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '温度控向条件', value: conditionMode === 1 ? '140℃ (分子间成醚)' : '170℃ (分子内消去)', unit: '浓 H₂SO₄' },
        { label: '断键位点', value: conditionMode === 1 ? '断 C—O 键 + O—H 键' : '断 C—O 键 + β-C—H 键', unit: '竞争控向' },
      ]
    case 7: {
      const modeNames = ['液溴 / FeBr₃', 'Cl₂ / 光照', '酸性 KMnO₄', '浓 HNO₃ / 浓 H₂SO₄']
      const siteNames = ['苯环邻对位 C—H', '甲基侧链 α-C—H', '甲基侧链 α-C—H', '苯环 C—H 与 HO—NO₂']
      const unitNames = ['环上溴代', '得苯基氯甲烷（氯化苄）', '氧化为 —COOH', '50~60℃ 硝化']
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '反应控向条件', value: modeNames[conditionMode] || modeNames[0], unit: '芳香烃控向' },
        { label: '作用位点', value: siteNames[conditionMode] || siteNames[0], unit: unitNames[conditionMode] || unitNames[0] },
      ]
    }
    case 8:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '反应类型', value: conditionMode === 1 ? '【信息题素材】羰基 HCN 加成' : '【信息题素材】烯烃 KMnO₄ 断键规律', unit: conditionMode === 1 ? '碳链 +1' : '定双键位置' },
        { label: '断键特征', value: conditionMode === 1 ? '断 C=O π 键与 H—CN' : '彻底切断 C=C (σ+π)', unit: '' },
      ]
    case 9:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '专题场景', value: conditionMode === 1 ? '【教材主线】高聚物反推单体' : '【信息题素材】-CN/-NO₂ 转化', unit: '' },
        { label: '关键断键口诀', value: conditionMode === 1 ? '加聚收双键，缩聚断 C—O/C—N' : '—CN→—COOH / —CH₂NH₂', unit: '' },
      ]
    default:
      return []
  }
}

export function getExtendedMechanismFormulas(
  mechanism: number,
  stage: number,
  conditionMode: number
) {
  if (mechanism >= 10) {
    return getCoreMainlineFormulas(mechanism, stage, conditionMode)
  }
  switch (mechanism) {
    case 6:
      if (conditionMode === 1) {
        if (stage === 0) {
          return [{ name: '【教材主线】两分子乙醇反应物 (140℃)', latex: '2\\mathrm{CH_3CH_2OH}', condition: '浓 H₂SO₄, 140℃', note: '温度较低时以分子间脱水成醚为主。' }]
        }
        if (stage === 1) {
          return [{ name: '【教材主线】分子间断键过渡 (140℃)', latex: '\\mathrm{CH_3CH_2{-}OH + H{-}OCH_2CH_3} \\xrightarrow[140^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} [\\text{断 }\\mathrm{C{-}O}\\text{ 与 }\\mathrm{O{-}H}\\text{ 键}]', condition: '属于取代反应', note: '一分子断 C—O 键，另一分子断 O—H 键。' }]
        }
        return [{ name: '【教材主线】乙醇分子间脱水成醚 (140℃)', latex: '2\\mathrm{CH_3CH_2OH} \\xrightarrow[140^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{CH_3CH_2OCH_2CH_3 + H_2O}', condition: '温度计插液面下，140℃ 控温', note: '生成乙醚，属于分子间脱水取代反应。' }]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】乙醇分子内消去始态 (170℃)', latex: '\\mathrm{CH_3CH_2OH}', condition: '浓 H₂SO₄, 170℃', note: '碎瓷片防暴沸，温度计水银球插在反应液液面下。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】分子内消去断键过渡 (170℃)', latex: '\\mathrm{H{-}CH_2{-}CH_2{-}OH} \\xrightarrow[170^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} [\\text{断 }\\alpha\\text{-C{-}O}\\text{ 与 }\\beta\\text{-C{-}H}]', condition: '迅速升温至 170℃', note: '同时断开 α-C—O 键与 β-C—H 键，碳碳单键变为双键。' }]
      }
      return [{ name: '【教材主线】乙醇分子内消去制乙烯 (170℃)', latex: '\\mathrm{CH_3CH_2OH} \\xrightarrow[170^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{CH_2{=}CH_2\\uparrow + H_2O}', condition: '迅速升温至 170℃ 减少乙醚副产物', note: '用 NaOH 溶液洗气除去挥发的 SO₂ 与 CO₂ 杂质。' }]

    case 7:
      if (conditionMode === 0) {
        if (stage === 0) return [{ name: '【教材主线】甲苯与液溴始态', latex: '\\mathrm{C_6H_5CH_3 + Br_2}', condition: '液溴 + FeBr₃ 催化', note: '甲基使苯环邻、对位 C—H 键活化。' }]
        if (stage === 1) return [{ name: '【教材主线】苯环邻对位断 C—H 过渡', latex: '\\mathrm{C_6H_5CH_3 + Br{-}Br} \\xrightarrow{\\mathrm{FeBr_3}} [\\text{断苯环邻/对位 }\\mathrm{C{-}H}\\text{ 与 }\\mathrm{Br{-}Br}]', condition: '无水避光催化', note: '苯与溴水仅发生萃取，不能发生取代。' }]
        return [{ name: '【教材主线】甲苯苯环邻对位催化溴代', latex: '\\mathrm{C_6H_5CH_3 + Br_2} \\xrightarrow{\\mathrm{FeBr_3}} \\mathrm{Br{-}C_6H_4{-}CH_3 + HBr}', condition: '液溴 (非溴水) + FeBr₃ 催化', note: '生成邻溴甲苯与对溴甲苯混合物。' }]
      }
      if (conditionMode === 1) {
        if (stage === 0) return [{ name: '【教材主线】甲苯与氯气光照始态', latex: '\\mathrm{C_6H_5CH_3 + Cl_2}', condition: '光照 (hν)', note: '光照条件下侧链甲基上的 C—H 键断裂发生取代。' }]
        if (stage === 1) return [{ name: '【教材主线】侧链 α-C—H 断键过渡', latex: '\\mathrm{C_6H_5CH_2{-}H + Cl{-}Cl} \\xrightarrow{\\text{光照}} [\\text{断甲基 }\\alpha\\text{-C{-}H}\\text{ 与 }\\mathrm{Cl{-}Cl}]', condition: '苯环完全保留', note: '区别于 FeBr₃ 催化进苯环的“氯甲苯”。' }]
        return [{ name: '【教材主线】甲苯侧链光照氯代（得氯化苄）', latex: '\\mathrm{C_6H_5CH_3 + Cl_2} \\xrightarrow{\\text{光照}} \\mathrm{C_6H_5CH_2Cl + HCl}', condition: 'Cl₂ + 光照', note: '产物规范命名为苯基氯甲烷（俗称氯化苄/苄氯），注意与氯甲苯区分。' }]
      }
      if (conditionMode === 3) {
        if (stage === 0) return [{ name: '【教材主线】苯与浓硝酸反应物', latex: '\\mathrm{C_6H_6 + HNO_3}', condition: '浓 H₂SO₄, 50~60℃ 水浴', note: '浓硫酸作催化剂和吸水剂。' }]
        if (stage === 1) return [{ name: '【教材主线】苯环硝化断键过渡', latex: '\\mathrm{C_6H_5{-}H + HO{-}NO_2} \\xrightarrow[50\\text{--}60^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} [\\text{断苯环 }\\mathrm{C{-}H}\\text{ 与 }\\mathrm{HO{-}NO_2}]', condition: '水浴控温防止多取代及硝酸分解', note: '硝基（—NO₂）取代苯环上的氢原子。' }]
        return [{ name: '【教材主线】苯的硝化反应总方程式', latex: '\\mathrm{C_6H_6 + HNO_3} \\xrightarrow[50\\text{--}60^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{C_6H_5NO_2 + H_2O}', condition: '硝基苯为淡黄色油状液体，密度大于水', note: '加试剂顺序：先加浓硝酸，再缓缓加入浓硫酸并冷却，最后滴入苯。' }]
      }
      if (stage === 0) return [{ name: '【教材主线】甲苯与酸性 KMnO₄ 始态', latex: '\\mathrm{5C_6H_5CH_3 + 6KMnO_4 + 9H_2SO_4}', condition: '酸性 KMnO₄ 溶液, Δ', note: '要求与苯环直接相连的 α-C 上必须至少有 1 个 H 原子。' }]
      if (stage === 1) return [{ name: '【教材主线】侧链 α-C 氧化断链过渡', latex: '\\mathrm{C_6H_5CH_3} \\xrightarrow{\\mathrm{KMnO_4/H^+}} [\\text{断侧链 }\\mathrm{C{-}H}\\text{，直接氧化为 }\\mathrm{-COOH}]', condition: '无论侧链多长均变为 —COOH', note: '叔丁基苯无 α-H，不能使酸性 KMnO₄ 褪色。' }]
      return [{ name: '【教材主线】甲苯侧链酸性高锰酸钾氧化方程式', latex: '\\mathrm{5C_6H_5CH_3 + 6KMnO_4 + 9H_2SO_4} \\longrightarrow \\mathrm{5C_6H_5COOH + 3K_2SO_4 + 6MnSO_4 + 14H_2O}', condition: '酸性 KMnO₄ 溶液加热', note: '可用于鉴别苯与甲苯（或二甲苯）。' }]

    case 8:
      if (conditionMode === 1) {
        if (stage === 0) return [{ name: '【信息题素材】乙醛与 HCN 反应物', latex: '\\mathrm{CH_3CHO + HCN}', condition: '碱催化', note: '羰基碳带部分正电荷 (δ⁺)，氧带部分负电荷 (δ⁻)，断 C=O π 键发生加成。' }]
        if (stage === 1) return [{ name: '【信息题素材】断 C=O π 键与 H—CN 过渡', latex: '\\mathrm{CH_3CH{=}O + H{-}CN} \\longrightarrow [\\text{断 }\\mathrm{C{=}O}\\;\\pi\\text{ 键与 }\\mathrm{H{-}CN}]', condition: '碳链增长 +1', note: '—CN 接在羰基碳上，—H 接在氧原子上。' }]
        return [{ name: '【信息题素材】乙醛与 HCN 加成及水解增碳链路', latex: '\\mathrm{CH_3CHO + HCN} \\longrightarrow \\mathrm{CH_3CH(OH)CN} \\xrightarrow{\\mathrm{H_3O^+}} \\mathrm{CH_3CH(OH)COOH}', condition: '碱催化 HCN 加成，随后酸性水解', note: '有机合成核心增碳途径之一，直接构建 α-羟基酸骨架。' }]
      }
      if (stage === 0) return [{ name: '【信息题素材】不对称烯烃与酸性 KMnO₄ 始态', latex: '\\mathrm{CH_3{-}CH{=}C(CH_3)_2}', condition: '酸性 KMnO₄ 溶液', note: '左侧双键碳连 1 个 H（=CHR），右侧双键碳无 H（=CR₂）。' }]
      if (stage === 1) return [{ name: '【信息题素材】C=C 双键彻底断裂过渡', latex: '\\mathrm{CH_3{-}CH{=}C(CH_3)_2} \\xrightarrow{\\mathrm{KMnO_4/H^+}} [\\text{彻底切断 }\\mathrm{C{=}C}\\text{ 双键 }(\\sigma+\\pi)]', condition: '两端双键碳分别氧化', note: '=CH₂→CO₂，=CHR→—COOH，=CR₂→>C=O。' }]
      return [{ name: '【信息题素材】不对称烯烃酸性 KMnO₄ 氧化断键', latex: '\\mathrm{CH_3{-}CH{=}C(CH_3)_2} \\xrightarrow{\\mathrm{KMnO_4/H^+}} \\mathrm{CH_3COOH + (CH_3)_2C{=}O}', condition: '酸性 KMnO₄ 强氧化切断 C=C', note: '逆推原烯烃时，删去产物中的 =O 后直接双键拼接。' }]

    case 9:
      if (conditionMode === 1) {
        if (stage === 0) return [{ name: '【教材主线】涤纶 (PET) 高聚物链节', latex: '\\mathrm{H{-}[O{-}CH_2CH_2{-}O{-}CO{-}C_6H_4{-}CO]_n{-}OH}', condition: '主链含杂原子 O（酯基）', note: '识别特征：主链并非全碳，而是含酯基 —CO—O—。' }]
        if (stage === 1) return [{ name: '【教材主线】缩聚物断键补水过渡', latex: '\\mathrm{-CO{-}O-} \\xrightarrow{\\text{断键补 }\\mathrm{H_2O}} \\mathrm{-CO{-}OH + H{-}O-}', condition: '切断酯基 C—O 单键', note: '羰基端补 —OH，氧端补 —H；加聚物则单双互换收拢成双键。' }]
        return [{ name: '【教材主线】缩聚物涤纶 (PET) 合成与断键反推', latex: 'n\\mathrm{HOCH_2CH_2OH} + n\\mathrm{HOOC{-}C_6H_4{-}COOH} \\xrightarrow{\\text{催化剂}} \\mathrm{H{-}[O{-}CH_2CH_2{-}O{-}CO{-}C_6H_4{-}CO]_n{-}OH} + (2n-1)\\mathrm{H_2O}', condition: '缩聚切断酯基 C—O 单键补 —OH 与 —H', note: '加聚物沿主链每两个碳断开并闭合单双键即可还原单体。' }]
      }
      if (stage === 0) return [{ name: '【信息题素材】腈基 (-CN) 与硝基 (-NO₂) 始态', latex: '\\mathrm{R{-}CN \\quad / \\quad Ar{-}NO_2}', condition: '稀酸水解 / 催化加氢 / Fe+HCl 还原', note: '—CN 常由卤代烃与 NaCN 取代引入（碳链 +1）。' }]
      if (stage === 1) return [{ name: '【信息题素材】断 C≡N / N—O 键过渡', latex: '\\mathrm{R{-}C{\\equiv}N + HCl + 2H_2O} \\xrightarrow{\\Delta} [\\text{断 }\\mathrm{C{\\equiv}N}\\text{ 键}]', condition: '水解得酸，加氢得伯胺', note: 'Fe/HCl 还原 —NO₂ 先成苯铵盐，再加碱游离出苯胺。' }]
      return [{ name: '【信息题素材】腈基 (-CN) 与硝基 (-NO₂) 高频转化', latex: '\\mathrm{R{-}CN + HCl + 2H_2O} \\xrightarrow{\\Delta} \\mathrm{R{-}COOH + NH_4Cl}', condition: '-CN 酸性水解变酸，催化加氢变伯胺 R-CH₂NH₂', note: '硝基还原 (Fe/HCl) 先生成 Ar-NH₃⁺Cl⁻，加 NaOH 中和游离出苯胺。' }]

    default:
      return []
  }
}

export function getExtendedMechanismWarnings(mechanism: number, conditionMode: number = 0) {
  if (mechanism >= 10) {
    return getCoreMainlineWarnings(mechanism, conditionMode)
  }
  switch (mechanism) {
    case 6:
      if (conditionMode === 1) {
        return [{ text: '【140℃ 成醚温控易错】：温度计水银球必须插入反应液液面以下！若温度过高（达 170℃）则主要发生分子内消去生成乙烯。', level: 'warning' as const }]
      }
      return [{ text: '【实验室制乙烯易错】：浓硫酸使乙醇炭化产生 SO₂ 和 CO₂，必须用 NaOH 溶液洗气后再通入溴水/KMnO₄ 检验乙烯！', level: 'danger' as const }]
    case 7:
      if (conditionMode === 1) {
        return [{ text: '【命名易错警示】：Cl₂ 光照取代甲基上的 H 生成苯基氯甲烷（氯化苄/苄氯，C₆H₅CH₂Cl）；只有氯取代在苯环上才叫“氯甲苯”！', level: 'danger' as const }]
      }
      if (conditionMode === 3) {
        return [{ text: '【苯的硝化操作规范】：加试剂顺序为先浓硝酸→再浓硫酸→冷却后加苯；50~60℃ 水浴加热，浓硫酸兼作催化剂与吸水剂。', level: 'warning' as const }]
      }
      return [{ text: '【条件混淆警示】：苯/甲苯不能与溴水发生取代（仅萃取）；叔丁基苯 (Ph-C(CH₃)₃) 侧链 α-C 无 H，不能使酸性 KMnO₄ 褪色！', level: 'danger' as const }]
    case 8:
      if (conditionMode === 1) {
        return [{ text: '【信息题素材提示】：醛酮与 HCN 加成属于信息题常见增碳路径；需注意生成物中的 —CN 后续酸性水解即转化为 —COOH。', level: 'info' as const }]
      }
      return [{ text: '【碳骨架反推警示】：烯烃被 KMnO₄ 氧化生成 CO₂ 时，说明原双键碳上连接两个 H 原子（末端 =CH₂）；除杂（除甲烷中乙烯）用溴水而不用 KMnO₄（会引入 CO₂）。', level: 'warning' as const }]
    case 9:
      if (conditionMode === 0) {
        return [{ text: '【信息题素材提示】：Fe/HCl 还原硝基在强酸性下先生成 Ar-NH₃⁺Cl⁻（苯铵盐），题干要求得游离苯胺时需补写加 NaOH 中和步骤。', level: 'info' as const }]
      }
      return [{ text: '【缩聚小分子系数陷阱】：n mol 二元酸与 n mol 二元醇缩聚（带 H— 与 —OH 端基）生成的高聚物脱去 (2n−1) mol H₂O（而非 n mol）。', level: 'warning' as const }]
    default:
      return []
  }
}

export function getExtendedMechanismGaokaoPoints(mechanism: number) {
  if (mechanism >= 10) {
    return getCoreMainlineGaokaoPoints(mechanism)
  }
  switch (mechanism) {
    case 6:
      return [
        { text: '170℃ 消去生成乙烯；140℃ 分子间脱水生成乙醚；温度计插入液面下测反应液温度。', importance: 'core' as const },
        { text: '副产物 SO₂ 也会使溴水或酸性 KMnO₄ 褪色，检验乙烯前须先用 NaOH 溶液除杂。', importance: 'gaokao' as const },
      ]
    case 7:
      return [
        { text: '芳香烃反应取向：催化溴代/硝化进苯环，光照卤代进侧链得苯基氯甲烷（氯化苄/苄氯），酸性 KMnO₄ 氧化含 α-H 的侧链为羧基。', importance: 'gaokao' as const },
      ]
    case 8:
      return [
        { text: '【信息题素材】由 KMnO₄ 氧化取代产物反推原烯烃结构（=CH₂→CO₂、=CHR→—COOH、=CR₂→>C=O；教材主线要求烯烃使酸性 KMnO₄ 溶液褪色）；HCN 加成增碳亦属【信息题素材】。', importance: 'gaokao' as const },
      ]
    case 9:
      return [
        { text: '【教材主线】加聚物“单双互换”找单体；缩聚物切开酯键/酰胺键，羰基补 —OH、O/N 补 —H。', importance: 'gaokao' as const },
        { text: '【信息题素材】—CN 酸性水解变 —COOH、催化加氢变 —CH₂NH₂，以及 Fe/HCl 还原 —NO₂ 变 —NH₂ 均常以流程/信息步骤考查。', importance: 'hard' as const },
      ]
    default:
      return []
  }
}

export function getExtendedMechanismMnemonic(mechanism: number) {
  if (mechanism >= 10) {
    return getCoreMainlineMnemonic(mechanism)
  }
  switch (mechanism) {
    case 6:
      return '一七零消去出乙烯，一四零脱水成乙醚；温度计插液面下，碱液洗去二氧化硫。'
    case 7:
      return '催化硝化入苯环，光照氯化攻侧链；高锰酸钾看阿尔法，有氢断成苯甲酸。'
    case 8:
      return '双键氧化彻彻底，双氢二氧化碳起；单氢变酸无氢酮，氢氰加成碳加一。'
    case 9:
      return '腈基水解变成酸，加氢还原得伯胺；加聚收拢双键找，缩聚断键补水还。'
    default:
      return '官能团定反应类，条件控制断键位。'
  }
}

export function getExtendedMechanismFormulaBadge(mechanism: number, conditionMode: number = 0) {
  if (mechanism >= 10) {
    return getCoreMainlineFormulaBadge(mechanism, conditionMode)
  }
  switch (mechanism) {
    case 6:
      return conditionMode === 1
        ? '2CH₃CH₂OH → CH₃CH₂OCH₂CH₃ + H₂O (浓 H₂SO₄, 140℃)'
        : 'CH₃CH₂OH → CH₂=CH₂↑ + H₂O (浓 H₂SO₄, 170℃)'
    case 7:
      if (conditionMode === 1) return 'C₆H₅CH₃ + Cl₂ → C₆H₅CH₂Cl + HCl (光照)'
      if (conditionMode === 2) return '5C₆H₅CH₃ + 6KMnO₄ + 9H₂SO₄ → 5C₆H₅COOH + 3K₂SO₄ + 6MnSO₄ + 14H₂O'
      if (conditionMode === 3) return 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (浓 H₂SO₄, 50~60℃)'
      return 'C₆H₅CH₃ + Br₂ → Br-C₆H₄-CH₃ + HBr (FeBr₃)'
    case 8:
      return conditionMode === 1
        ? 'CH₃CHO + HCN → CH₃CH(OH)CN → CH₃CH(OH)COOH'
        : 'CH₃-CH=C(CH₃)₂ —(酸性 KMnO₄)→ CH₃COOH + (CH₃)₂C=O'
    case 9:
      return conditionMode === 1
        ? 'nHOCH₂CH₂OH + nHOOC-C₆H₄-COOH → PET + (2n-1)H₂O'
        : 'R-CN + HCl + 2H₂O → R-COOH + NH₄Cl (Δ)'
    default:
      return ''
  }
}
