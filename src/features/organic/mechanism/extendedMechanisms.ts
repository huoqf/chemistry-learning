import type { ReactionMechanismType } from './types'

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
    ruleTip: '浓硫酸作催化剂与脱水剂：170℃ 断裂 C-O 与 β-C-H 发生分子内消去生成乙烯；140℃ 一分子断 C-O、另一分子断 O-H 发生分子间取代生成乙醚。',
  },
  7: {
    id: 'aromatic',
    name: '甲苯条件控向反应',
    subtitle: '催化进苯环 vs 光照/氧化进侧链',
    cleavageFormula: 'C₆H₅CH₃ + Br₂ → Br-C₆H₄-CH₃ + HBr (FeBr₃)',
    ruleTip: '液溴/FeBr₃ 断苯环邻对位 C-H；Cl₂/光照断甲基 α-C-H；酸性 KMnO₄ 氧化切断含 α-H 的侧链生成苯甲酸。',
  },
  8: {
    id: 'alkene-ox-hcn',
    name: '烯烃氧化断键与羰基增碳',
    subtitle: 'KMnO₄ 断双键 vs HCN 加成',
    cleavageFormula: 'CH₃-CH=C(CH₃)₂ —(酸性 KMnO₄)→ CH₃COOH + (CH₃)₂C=O',
    ruleTip: '酸性 KMnO₄ 切断 C=C 双键：=CH₂ 氧化为 CO₂，=CHR 氧化为 -COOH，=CR₂ 氧化为酮；醛酮与 HCN 加成断 C=O π 键实现碳链 +1。',
  },
  9: {
    id: 'nitrogen-polymer',
    name: '含氮转化与高聚物反推单体',
    subtitle: '-CN/-NO₂ 转化 vs 加聚/缩聚断键',
    cleavageFormula: 'R-CN + HCl + 2H₂O —(Δ)→ R-COOH + NH₄Cl',
    ruleTip: '【信息题素材】-CN 水解得羧酸、加氢得伯胺；-NO₂ 经 Fe/HCl 还原得氨基；【教材主线】加聚物见双键断两头，缩聚物断酯键/肽键补 -OH 与 -H。',
  },
}

export const EXTENDED_CONTRAST_MATRICES = [
  {
    mechanism: 6,
    title: '温度分叉：分子内消去 (170℃) vs 分子间脱水成醚 (140℃)',
    reactionA: '170℃：CH₃CH₂OH → CH₂=CH₂↑ + H₂O（浓 H₂SO₄，断 C-O 与 β-C-H）',
    reactionB: '140℃：2CH₃CH₂OH → CH₃CH₂OCH₂CH₃ + H₂O（浓 H₂SO₄，分子间取代成醚）',
    memoryTip: '口诀：“一七零出乙烯，一四零出乙醚；水银球插液面下，碎瓷片防暴沸”。',
  },
  {
    mechanism: 7,
    title: '芳香烃三岔路口：苯环催化取代 vs 光照侧链取代 vs 侧链氧化',
    reactionA: '液溴 + FeBr₃：取代苯环邻/对位 H，保留甲基碳骨架',
    reactionB: 'Cl₂ + 光照：取代甲基 α-H；酸性 KMnO₄：α-C 有 H 即氧化断链为 -COOH',
    memoryTip: '口诀：“铁盐催入环，光照攻侧链；高锰酸化看 α-氢，有氢皆变苯甲酸”。',
  },
  {
    mechanism: 8,
    title: '碳骨架重构：烯烃 KMnO₄ 切断 vs 醛酮 HCN 增碳',
    reactionA: '氧化断键：=CH₂→CO₂，=CHR→-COOH，=CR₂→>C=O（反推拼接去氧成双键）',
    reactionB: '亲核增碳：R-CHO + HCN → R-CH(OH)CN ➔ 水解得 R-CH(OH)COOH',
    memoryTip: '口诀：“单氢成酸双氢二，无氢成酮记住它；氢氰加成碳加一，水解即得羟基酸”。',
  },
  {
    mechanism: 9,
    title: '高分子逆推：加聚主链全碳 vs 缩聚链节含 O/N 杂原子',
    reactionA: '加聚反推：两碳单烯直接收拢成双键；四碳含双键单双互换断中间还原共轭二烯',
    reactionB: '缩聚反推：切断酯基 C-O 或肽键 C-N 单键，羰基补 -OH，氧/氮补 -H',
    memoryTip: '口诀：“主链全碳是加聚，见双键向两头收；主链含氧氮缩聚，断单键补水回单体”。',
  },
]

export const EXTENDED_TEACHING_GUIDES: Record<
  number,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  6: {
    condition: '浓硫酸作催化剂和脱水剂，温度计水银球插入反应液液面以下，加碎瓷片防暴沸',
    coreQuestion: '为什么同样是乙醇和浓硫酸共热，140℃ 与 170℃ 断裂的化学键和产物完全不同？',
    observationGuide: '切换 170℃ 与 140℃ 条件开关，对比“一分子内脱 β-H”与“两分子间断 C-O/O-H 成醚”。',
  },
  7: {
    condition: '区分液溴/FeBr₃（无水避光催化）、Cl₂/光照（自由基）与酸性 KMnO₄（强氧化剂）',
    coreQuestion: '如何仅通过调控反应条件，让甲苯分别在苯环上取代、在甲基上取代或氧化断侧链？',
    observationGuide: '依次切换三种条件模式，观察断键位置从苯环对位 C-H 向侧链 α-C-H 的转移。',
  },
  8: {
    condition: '酸性 KMnO₄ 加热氧化断键；或碱性催化下与 HCN 发生亲核加成',
    coreQuestion: '已知烯烃被 KMnO₄ 氧化后只生成丙酮和乙酸，如何反推出原烯烃的精确结构简式？',
    observationGuide: '观察阶段 1 中 C=C 双键 σ 键与 π 键同时断开，并将两种氧化产物反向去氧拼回双键。',
  },
  9: {
    condition: '-CN 需稀酸加热水解或催化加氢；-NO₂ 用 Fe/HCl 还原；高聚物需先看主链原子构成',
    coreQuestion: '给出一条高分子链节结构简式，如何一秒判断是加聚产物还是缩聚产物并写出单体？',
    observationGuide: '切换【含氮转化】与【高聚物反推单体】，观察酯基 C-O 断键补 -OH/-H 还原出二酸与二醇。',
  },
}

export function getExtendedMechanismQuantities(
  mechanism: number,
  stage: number,
  conditionMode: number
) {
  const stageLabels = ['基态反应物', '断键过渡态 ✂', '产物已生成 ✓']
  switch (mechanism) {
    case 6:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '温度控向条件', value: conditionMode === 1 ? '140℃ (分子间成醚)' : '170℃ (分子内消去)', unit: '浓 H₂SO₄' },
        { label: '断键位点', value: conditionMode === 1 ? '断 C-O 键 + O-H 键' : '断 C-O 键 + β-C-H 键', unit: '竞争控向' },
      ]
    case 7:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '反应控向条件', value: conditionMode === 0 ? '液溴 / FeBr₃' : conditionMode === 1 ? 'Cl₂ / 光照' : '酸性 KMnO₄', unit: '甲苯三岔口' },
        { label: '作用位点', value: conditionMode === 0 ? '苯环邻对位 C-H' : '甲基侧链 α-C-H', unit: conditionMode === 2 ? '氧化为 -COOH' : '取代反应' },
      ]
    case 8:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '反应类型', value: conditionMode === 1 ? '羰基 HCN 亲核加成' : '烯烃酸性 KMnO₄ 断键', unit: conditionMode === 1 ? '碳链 +1' : '定双键位置' },
        { label: '断键特征', value: conditionMode === 1 ? '断 C=O π 键与 H-CN' : '彻底切断 C=C (σ+π)', unit: '' },
      ]
    case 9:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
        { label: '专题场景', value: conditionMode === 1 ? '高聚物断键反推单体' : '-CN / -NO₂ 转化', unit: '' },
        { label: '关键断键口诀', value: conditionMode === 1 ? '加聚收双键，缩聚断 C-O/C-N' : '-CN→-COOH / -CH₂NH₂', unit: '' },
      ]
    default:
      return []
  }
}

export function getExtendedMechanismFormulas(
  mechanism: number,
  _stage: number,
  conditionMode: number
) {
  switch (mechanism) {
    case 6:
      return [
        conditionMode === 1
          ? {
              name: '乙醇分子间脱水成醚 (140℃)',
              latex: '2\\mathrm{CH_3CH_2OH} \\xrightarrow[140^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{CH_3CH_2OCH_2CH_3 + H_2O}',
              condition: '温度计插液面下，140℃ 控温',
              note: '一分子乙醇断 C—O 键，另一分子乙醇断 O—H 键，属于取代反应。',
            }
          : {
              name: '乙醇分子内消去制乙烯 (170℃)',
              latex: '\\mathrm{CH_3CH_2OH} \\xrightarrow[170^\\circ\\mathrm{C}]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{CH_2{=}CH_2\\uparrow + H_2O}',
              condition: '迅速升温至 170℃ 减少乙醚副产物',
              note: '同时断开 α-C—O 键与 β-C—H 键，NaOH 洗气瓶除去挥发 SO₂ 与 CO₂。',
            },
      ]
    case 7:
      if (conditionMode === 0) {
        return [
          {
            name: '甲苯苯环邻对位催化溴代',
            latex: '\\mathrm{C_6H_5CH_3 + Br_2} \\xrightarrow{\\mathrm{FeBr_3}} \\mathrm{Br{-}C_6H_4{-}CH_3 + HBr}',
            condition: '液溴 (非溴水) + FeBr₃ 催化',
            note: '甲基推电子基活化苯环邻、对位 C—H 键。',
          },
        ]
      }
      if (conditionMode === 1) {
        return [
          {
            name: '甲苯侧链光照自由基氯代',
            latex: '\\mathrm{C_6H_5CH_3 + Cl_2} \\xrightarrow{\\text{光照}} \\mathrm{C_6H_5CH_2Cl + HCl}',
            condition: 'Cl₂ + 光照 (hν)',
            note: '发生侧链甲基 α-C—H 键自由基取代，苯环完全不受影响。',
          },
        ]
      }
      return [
        {
          name: '甲苯侧链酸性高锰酸钾氧化断键',
          latex: '\\mathrm{5C_6H_5CH_3 + 6KMnO_4 + 9H_2SO_4} \\longrightarrow \\mathrm{5C_6H_5COOH + 3K_2SO_4 + 6MnSO_4 + 14H_2O}',
          condition: '酸性 KMnO₄ 溶液加热',
          note: '只要苯环侧链 α-C 连有至少 1 个 H 原子，无论碳链多长均被氧化成 —COOH。',
        },
      ]
    case 8:
      return [
        conditionMode === 1
          ? {
              name: '乙醛与 HCN 加成及水解增碳链路',
              latex: '\\mathrm{CH_3CHO + HCN} \\longrightarrow \\mathrm{CH_3CH(OH)CN} \\xrightarrow{\\mathrm{H_3O^+}} \\mathrm{CH_3CH(OH)COOH}',
              condition: '碱催化 HCN 加成，随后酸性水解',
              note: '有机合成核心增碳途径之一，直接构建 α-羟基酸骨架。',
            }
          : {
              name: '不对称烯烃酸性 KMnO₄ 氧化断键',
              latex: '\\mathrm{CH_3{-}CH{=}C(CH_3)_2} \\xrightarrow{\\mathrm{KMnO_4/H^+}} \\mathrm{CH_3COOH + (CH_3)_2C{=}O}',
              condition: '酸性 KMnO₄ 强氧化切断 C=C',
              note: '=CH₂ 氧化成 CO₂，=CHR 氧化成 -COOH，=CR₂ 氧化成酮。',
            },
      ]
    case 9:
      return [
        conditionMode === 1
          ? {
              name: '缩聚物涤纶 (PET) 合成与断键反推',
              latex: 'n\\mathrm{HOCH_2CH_2OH} + n\\mathrm{HOOC{-}C_6H_4{-}COOH} \\xrightarrow{\\text{催化剂}} \\mathrm{H{-}[O{-}CH_2CH_2{-}O{-}CO{-}C_6H_4{-}CO]_n{-}OH} + (2n-1)\\mathrm{H_2O}',
              condition: '缩聚切断酯基 C—O 单键补 —OH 与 —H',
              note: '加聚物则沿主链每两个碳断开并闭合单双键即可还原单体。',
            }
          : {
              name: '腈基 (-CN) 与硝基 (-NO₂) 高频转化',
              latex: '\\mathrm{R{-}CN + HCl + 2H_2O} \\xrightarrow{\\Delta} \\mathrm{R{-}COOH + NH_4Cl}',
              condition: '-CN 酸性水解变酸，催化加氢变伯胺 R-CH₂NH₂',
              note: '硝基还原 (Fe/HCl) 先生成 Ar-NH₃⁺Cl⁻，加 NaOH 中和游离出苯胺。',
            },
      ]
    default:
      return []
  }
}

export function getExtendedMechanismWarnings(mechanism: number) {
  switch (mechanism) {
    case 6:
      return [{ text: '【实验室制乙烯易错】：浓硫酸使乙醇炭化产生 SO₂ 和 CO₂，必须用 NaOH 溶液洗气后再通入溴水/KMnO₄ 检验乙烯！', level: 'danger' as const }]
    case 7:
      return [{ text: '【条件混淆警示】：苯/甲苯不能与溴水发生取代（仅萃取）；叔丁基苯 (Ph-C(CH₃)₃) 侧链 α-C 无 H，不能使酸性 KMnO₄ 褪色！', level: 'danger' as const }]
    case 8:
      return [{ text: '【碳骨架反推警示】：烯烃被 KMnO₄ 氧化生成 CO₂ 时，说明原双键碳上连接两个 H 原子（末端 =CH₂）。', level: 'warning' as const }]
    case 9:
      return [{ text: '【缩聚小分子系数陷阱】：n mol 二元酸与 n mol 二元醇缩聚（带 H- 与 -OH 端基）生成的高聚物脱去 (2n-1) mol H₂O（而非 n mol）。', level: 'warning' as const }]
    default:
      return []
  }
}

export function getExtendedMechanismGaokaoPoints(mechanism: number) {
  switch (mechanism) {
    case 6:
      return [
        { text: '170℃ 消去生成乙烯；140℃ 分子间脱水生成乙醚；温度计插入液面下测反应液温度。', importance: 'core' as const },
        { text: '副产物 SO₂ 也会使溴水或酸性 KMnO₄ 褪色，检验乙烯前须先用 NaOH 溶液除杂。', importance: 'gaokao' as const },
      ]
    case 7:
      return [
        { text: '芳香烃反应取向：催化卤代进苯环邻对位，光照卤代进侧链，酸性 KMnO₄ 氧化含 α-H 的侧链为羧基（氯甲苯别名苄氯）。', importance: 'gaokao' as const },
      ]
    case 8:
      return [
        { text: '由 KMnO₄ 氧化产物反推原烯烃结构：删去新增的 =O（羧基变 =CH-，酮基变 =C<，CO₂ 变 =CH₂）重新连接双键；HCN 加成增碳属【信息题素材】。', importance: 'gaokao' as const },
      ]
    case 9:
      return [
        { text: '【教材主线】加聚物“单双互换”找单体；缩聚物切开酯键/酰胺键，羰基补 -OH、O/N 补 -H。', importance: 'gaokao' as const },
        { text: '【信息题素材】-CN 酸性水解变 -COOH、催化加氢变 -CH₂NH₂，以及 Fe/HCl 还原 -NO₂ 变 -NH₂ 均常以流程/信息步骤考查。', importance: 'hard' as const },
      ]
    default:
      return []
  }
}

export function getExtendedMechanismMnemonic(mechanism: number) {
  switch (mechanism) {
    case 6:
      return '一七零消去出乙烯，一四零脱水成乙醚；温度计插液面下，碱液洗去二氧化硫。'
    case 7:
      return '催化取代入苯环，光照卤代攻侧链；高锰酸钾看阿尔法，有氢断成苯甲酸。'
    case 8:
      return '双键氧化彻彻底，双氢二氧化碳起；单氢变酸无氢酮，氢氰加成碳加一。'
    case 9:
      return '腈基水解变成酸，加氢还原得伯胺；加聚收拢双键找，缩聚断键补水还。'
    default:
      return '官能团定反应类，条件控制断键位。'
  }
}
