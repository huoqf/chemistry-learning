import type { ReactionMechanismType } from './types'

export const CORE_MAINLINE_MECHANISM_DETAILS: Record<
  number,
  {
    id: ReactionMechanismType
    name: string
    subtitle: string
    cleavageFormula: string
    ruleTip: string
  }
> = {
  10: {
    id: 'aldehyde-redox',
    name: '醛基氧化与催化加氢还原',
    subtitle: '断醛基 C—H 氧化成酸 vs 断 C=O π 键加氢成醇',
    cleavageFormula: 'CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O (Δ)',
    ruleTip: '【教材主线】乙醛发生银镜反应或与新制 Cu(OH)₂ 共热时，断醛基 C—H 键并引入氧原子生成羧酸盐；催化加氢时断开 C=O 的 π 键，还原为乙醇。酮（如丙酮 CH₃COCH₃）羰基碳上无 C—H 键，不能被银氨溶液或新制 Cu(OH)₂ 氧化，但可断 C=O π 键催化加氢还原为仲醇（2-丙醇）。',
  },
  11: {
    id: 'alkane-alkyne',
    name: '烷烃光照取代与炔烃分步加成',
    subtitle: '甲烷断 C—H 光照取代 vs 乙炔断 C≡C π 键分步加成',
    cleavageFormula: 'CH₄ + Cl₂ → CH₃Cl + HCl (光照)',
    ruleTip: '【教材主线】甲烷与 Cl₂ 在光照下发生逐级取代，每取代 1 mol H 消耗 1 mol Cl₂；乙炔含 2 个 π 键，可与 HCl/Br₂/H₂ 分步加成，控制 1:1 可得氯乙烯。',
  },
}

export const CORE_MAINLINE_CONTRAST_MATRICES = [
  {
    mechanism: 10,
    title: '【教材主线】醛基两面性：氧化断 C—H vs 还原断 C=O π 键',
    reactionA: '氧化反应：CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O（水浴加热；酮无醛基 C—H 键，不发生该反应）',
    reactionB: '还原反应：CH₃CHO + H₂ → CH₃CH₂OH（催化剂、加热，断开 C=O 中 π 键）',
    memoryTip: '口诀：“银镜新铜碱条件，醛基断氢变成盐；催化加氢断双键，酮无醛氢不银镜，仍可加氢变仲醇”。',
  },
  {
    mechanism: 11,
    title: '【教材主线】饱和与三键对比：烷烃逐级取代 vs 炔烃分步加成',
    reactionA: '烷烃取代：CH₄ + Cl₂ → CH₃Cl + HCl（光照，1 mol 取代耗 1 mol Cl₂，产物为四者混合物）',
    reactionB: '炔烃加成：HC≡CH + HCl → CH₂=CHCl（催化剂、Δ，断 1 个 π 键，1:2 加成得饱和氯代烷）',
    memoryTip: '口诀：“烷烃光照逐级换，一氯一氢比例一比一；炔烃三键两步加，控量可得氯乙烯”。',
  },
]

export const CORE_MAINLINE_TEACHING_GUIDES: Record<
  number,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  10: {
    condition: '银镜反应需洁净试管、水浴加热、碱性氨水环境；新制 Cu(OH)₂ 需 NaOH 过量、直接加热煮沸；加氢需 Ni/Pt 催化加热',
    coreQuestion: '乙醛既能被银氨溶液氧化，又能与 H₂ 发生加成还原，这两种反应分别断裂醛基中的哪根化学键？为什么丙酮（酮类）不能发生银镜反应，却仍能与 H₂ 发生加成还原？',
    observationGuide: '切换【银镜/Cu(OH)₂ 氧化】与【催化加氢还原】，对比“断 C—H 键插氧成羧酸盐”与“断 C=O π 键加氢成醇”。',
  },
  11: {
    condition: '甲烷取代需 Cl₂ + 光照（不能用氯水）；乙炔与 HCl 加成需催化剂、加热（与溴水直接褪色）',
    coreQuestion: '为什么 1 mol 甲烷与 Cl₂ 发生取代反应不能只停留在 CH₃Cl，而 1 mol 乙炔与 Br₂ 可发生 1:1 或 1:2 加成？',
    observationGuide: '切换【甲烷光照取代】与【乙炔分步加成】，观察 C—H 单键逐级替换与 C≡C 三键 π 键分步打开。',
  },
}

export function getCoreMainlineQuantities(mechanism: number, stage: number, conditionMode: number) {
  const stageLabels = ['基态反应物', '断键过渡态 ✂', '产物已生成 ✓']
  if (mechanism === 10) {
    return [
      { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
      { label: '反应类型', value: conditionMode === 1 ? '催化加氢 (还原反应)' : '弱氧化剂氧化 (银镜/Cu(OH)₂)', unit: '【教材主线】' },
      { label: '断键位点', value: conditionMode === 1 ? '断 C=O π 键与 H—H 键' : '断醛基 C—H 键', unit: conditionMode === 1 ? '还原为醇' : '氧化为羧酸盐' },
    ]
  }
  return [
    { label: '反应历程阶段', value: stageLabels[stage], unit: '' },
    { label: '反应类型', value: conditionMode === 1 ? '炔烃分步加成' : '烷烃光照逐级取代', unit: '【教材主线】' },
    { label: '断键位点', value: conditionMode === 1 ? '断 C≡C π 键与 H—Cl' : '断 C—H 键与 Cl—Cl', unit: conditionMode === 1 ? '可制氯乙烯' : '逐级四步取代' },
  ]
}

export function getCoreMainlineFormulas(mechanism: number, stage: number, conditionMode: number) {
  if (mechanism === 10) {
    if (conditionMode === 1) {
      if (stage === 0) {
        return [{ name: '【教材主线】乙醛与氢气反应物', latex: '\\mathrm{CH_3CHO + H_2}', condition: '催化剂, Δ', note: '醛基 C=O 双键中 π 键键能较小，可催化加氢。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】断 C=O π 键与 H—H 键过渡', latex: '\\mathrm{CH_3CH{=}O + H{-}H} \\xrightarrow{\\text{催化剂}, \\Delta} [\\text{断 } \\mathrm{C{=}O}\\;\\pi\\text{ 键与 } \\mathrm{H{-}H}\\text{ 键}]', condition: '加氢即还原', note: '1 mol 醛基消耗 1 mol H₂，碳原子由平面三角形转为四面体。' }]
      }
      return [{ name: '【教材主线】乙醛催化加氢总方程式', latex: '\\mathrm{CH_3CHO + H_2} \\xrightarrow{\\text{催化剂}, \\Delta} \\mathrm{CH_3CH_2OH}', condition: '加成反应（还原反应）', note: '有机化学中“加氢或失氧”称为还原反应。' }]
    }
    if (stage === 0) {
      return [{ name: '【教材主线】乙醛与弱氧化剂始态', latex: '\\mathrm{CH_3CHO + 2[Ag(NH_3)_2]OH}', condition: '碱性环境, 水浴加热', note: '醛基中与羰基相连的 C—H 键易被弱氧化剂氧化。' }]
    }
    if (stage === 1) {
      return [{ name: '【教材主线】断醛基 C—H 键氧化过渡', latex: '\\mathrm{CH_3C({=}O){-}H} \\xrightarrow{\\text{弱氧化剂}, \\Delta} [\\text{断醛基 } \\mathrm{C{-}H}\\text{ 键，氧化为 } \\mathrm{-COO^-}]', condition: '1 mol —CHO ~ 2 mol Ag ~ 1 mol Cu₂O', note: '碱性条件下生成的羧酸立即转化为羧酸盐。' }]
    }
    return [
      { name: '【教材主线】乙醛银镜反应总方程式', latex: '\\mathrm{CH_3CHO + 2[Ag(NH_3)_2]OH} \\xrightarrow{\\Delta} \\mathrm{CH_3COONH_4 + 2Ag\\downarrow + 3NH_3 + H_2O}', condition: '水浴加热，试管壁析出光亮银镜', note: '注意系数 3NH₃ 与 H₂O 守恒。' },
      { name: '【教材主线】乙醛与新制 Cu(OH)₂ 反应', latex: '\\mathrm{CH_3CHO + 2Cu(OH)_2 + NaOH} \\xrightarrow{\\Delta} \\mathrm{CH_3COONa + Cu_2O\\downarrow + 3H_2O}', condition: 'NaOH 过量，直接加热煮沸', note: '生成砖红色 Cu₂O 沉淀。' },
    ]
  }
  // mechanism === 11
  if (conditionMode === 1) {
    if (stage === 0) {
      return [{ name: '【教材主线】乙炔与氯化氢反应物', latex: '\\mathrm{HC{\\equiv}CH + HCl}', condition: '催化剂, Δ', note: '三键含 1 个 σ 键和 2 个较弱的 π 键。' }]
    }
    if (stage === 1) {
      return [{ name: '【教材主线】乙炔断 π 键分步加成过渡', latex: '\\mathrm{HC{\\equiv}CH + H{-}Cl} \\xrightarrow{\\text{催化剂}, \\Delta} [\\text{断 } 1\\text{ 个 }\\pi\\text{ 键与 }\\mathrm{H{-}Cl}]', condition: '1:1 加成得氯乙烯', note: '氯乙烯含 C=C 双键，是聚氯乙烯（PVC）的单体。' }]
    }
    return [
      { name: '【教材主线】乙炔与 HCl 1:1 加成（制氯乙烯）', latex: '\\mathrm{HC{\\equiv}CH + HCl} \\xrightarrow{\\text{催化剂}, \\Delta} \\mathrm{CH_2{=}CHCl}', condition: '工业制 PVC 单体路线', note: '继续与 HCl 加成可断第 2 个 π 键生成 1,1-二氯乙烷。' },
    ]
  }
  if (stage === 0) {
    return [{ name: '【教材主线】甲烷与氯气始态', latex: '\\mathrm{CH_4 + Cl_2}', condition: '光照（漫射光）', note: '甲烷为正四面体结构，4 个 C—H 键完全等效。' }]
  }
  if (stage === 1) {
    return [{ name: '【教材主线】断 C—H 键与 Cl—Cl 键过渡', latex: '\\mathrm{H_3C{-}H + Cl{-}Cl} \\xrightarrow{\\text{光照}} [\\text{断 }\\mathrm{C{-}H}\\text{ 与 }\\mathrm{Cl{-}Cl}]', condition: '光照逐级取代', note: '1 mol 氢原子被取代需消耗 1 mol Cl₂，同时生成 1 mol HCl。' }]
  }
  return [{ name: '【教材主线】甲烷一氯取代方程式', latex: '\\mathrm{CH_4 + Cl_2} \\xrightarrow{\\text{光照}} \\mathrm{CH_3Cl + HCl}', condition: '四步连续发生，产物为四种氯代甲烷与 HCl 的混合物', note: 'CH₃Cl 为气体，CH₂Cl₂、CHCl₃、CCl₄ 常温下为液体。' }]
}

export function getCoreMainlineWarnings(mechanism: number, conditionMode: number) {
  if (mechanism === 10) {
    if (conditionMode === 1) {
      return [{ text: '【醛基加氢易错】：1 mol —CHO 加成消耗 1 mol H₂；注意酯基、羧基中的 C=O 一般不与 H₂ 发生加成。', level: 'warning' as const }]
    }
    return [{ text: '【银镜/Cu(OH)₂ 配平与条件】：必须在碱性条件下进行！1 mol —CHO 反应生成 2 mol Ag 或 1 mol Cu₂O；甲酸、甲酸酯、葡萄糖均含 —CHO 结构也能反应。反例：丙酮（CH₃COCH₃）等酮类无醛基 C—H 键，不能发生银镜反应，也不与新制 Cu(OH)₂ 共热生成砖红色沉淀！', level: 'danger' as const }]
  }
  if (conditionMode === 1) {
    return [{ text: '【乙炔加成易错】：电石制得的乙炔常混有 H₂S、PH₃ 等杂质，检验乙烯/乙炔前需用 CuSO₄ 溶液洗气除杂；1 mol 乙炔完全加成需 2 mol Br₂ 或 H₂。', level: 'warning' as const }]
  }
  return [{ text: '【甲烷取代必考陷阱】：甲烷与氯水不反应，必须用纯净 Cl₂ 且在光照条件下反应；产物一定是 CH₃Cl、CH₂Cl₂、CHCl₃、CCl₄ 与 HCl 的混合物（其中 HCl 物质的量最多）。', level: 'danger' as const }]
}

export function getCoreMainlineGaokaoPoints(mechanism: number) {
  if (mechanism === 10) {
    return [
      { text: '【教材主线】醛基的氧化（银镜反应、新制 Cu(OH)₂）断 C—H 键，催化加氢断 C=O π 键。', importance: 'core' as const },
      { text: '定量关系：1 mol —CHO ~ 2 mol Ag（银镜）~ 1 mol Cu₂O（砖红色沉淀）；注意 HCHO 相当于含 2 个 —CHO（可还原出 4 mol Ag）。', importance: 'gaokao' as const },
      { text: '【教材主线】反例辨析：酮羰基（>C=O）碳上无 C—H 键，不被银氨溶液或新制 Cu(OH)₂ 氧化，但能断 C=O π 键催化加氢还原为仲醇。', importance: 'gaokao' as const },
    ]
  }
  return [
    { text: '【教材主线】烷烃取代规律：每取代 1 mol H 原子，消耗 1 mol Cl₂，生成 1 mol HCl 气体。', importance: 'core' as const },
    { text: '【教材主线】乙炔与 HCl 1:1 加成得氯乙烯（CH₂=CHCl），聚合可得聚氯乙烯（PVC）。', importance: 'gaokao' as const },
  ]
}

export function getCoreMainlineMnemonic(mechanism: number) {
  if (mechanism === 10) {
    return '银镜新铜碱护航，醛基断氢变羧盐；催化加氢断双键，乙醛还原乙醇现。'
  }
  return '甲烷光照逐级替，一氯一氢一比一；乙炔三键两步加，控量制得氯乙烯。'
}

export function getCoreMainlineFormulaBadge(mechanism: number, conditionMode: number) {
  if (mechanism === 10) {
    return conditionMode === 1
      ? 'CH₃CHO + H₂ → CH₃CH₂OH (催化剂, Δ)'
      : 'CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O'
  }
  return conditionMode === 1
    ? 'HC≡CH + HCl → CH₂=CHCl (催化剂, Δ)'
    : 'CH₄ + Cl₂ → CH₃Cl + HCl (光照)'
}
